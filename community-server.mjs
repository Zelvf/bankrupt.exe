import {initSocial,socialAction,socialState,notifyRoom,flaggedMessages} from './community-social.mjs'
import {initReports,reportAction,recheckReports,listReports,reportExists,verifiedCount,reportPins} from './community-reports.mjs'
import {communityDirectory,canonicalBank} from './community-directory.mjs'
import {Presence} from './community-presence.mjs'
import {clean} from './community-safety.mjs'
import {limiter} from './services.mjs'
import archive from './archive-facts.json' with {type:'json'}

const reportActions=new Set(['report','affected','withdraw','edit','review'])
const limits={message:20,profile:6,report:4,edit:10,flag:8,follow:30,read:30,remove:18,withdraw:6,affected:24}
const fail=(status,error)=>Response.json({error},{status})
const objectName='https://bankruptdotexe.xyz'
// A dedicated SQLite object. Its only upstream call reads the same public,
// sanitized feed as the map. No submitter text or URLs are sent upstream.
export class Community{
 presence=new Presence()
 limit=limiter()
 directory=communityDirectory(archive)
 nextSync=0
 pins=null
 constructor(ctx,env){
  this.ctx=ctx
  this.storage=ctx.storage
  this.sql=ctx.storage.sql
  this.env=env
  initSocial(this.sql)
  initReports(this.sql)
  this.sql.exec('CREATE TABLE IF NOT EXISTS cm_coverage(id TEXT PRIMARY KEY, last TEXT)')
 }
 coverage(ctx){
  // Store one publication watermark per incident so a cold start cannot
  // replay an earlier story to people who just followed a discussion.
  const sql=this.sql
  const previous=new Map(sql.exec('SELECT id,last FROM cm_coverage').toArray().map(r=>[r.id,r.last]))
  const followed=new Set(sql.exec('SELECT DISTINCT room FROM cm_follows').toArray().map(r=>r.room))
  const byCase=new Map()
  for(const a of ctx.intel.articles){
   if(!a.id||!Number.isFinite(Date.parse(a.date))||Date.parse(a.date)>ctx.now)continue
   if(!byCase.has(a.id)||Date.parse(a.date)>Date.parse(byCase.get(a.id).date))byCase.set(a.id,a)
  }
  for(const [id,a] of byCase){
   const e=this.directory.cases.get(id)
   if(!e||previous.has(id)&&Date.parse(a.date)<=Date.parse(previous.get(id)))continue
   sql.exec('INSERT OR REPLACE INTO cm_coverage VALUES(?,?)',id,a.date)
   if(!previous.size||ctx.now-Date.parse(a.date)>86400000)continue
   for(const room of ['incident:'+id,'bank:'+canonicalBank(e.org,e.id)]){
    if(followed.has(room))ctx.notify(room,'New coverage · '+(a.title||e.title).slice(0,165),'')
   }
  }
 }
 // While a community report is pending, keep checking for first-party
 // coverage even after every browser closes. Stop at the 24-hour boundary.
 async schedule(){
  if(!this.storage.setAlarm)return
  const now=Date.now(),day=86400000
  const pending=this.sql.exec("SELECT 1 FROM cm_reports WHERE status IN ('pending','multiple') AND at>? LIMIT 1",now-day).toArray().length
  const first=this.sql.exec("SELECT min(at) t FROM cm_support WHERE text<>''").one().t
  const next=pending?now+300000:first?Math.max(now+60000,first+7*day+1000):0
  if(next){
   const current=await this.storage.getAlarm()
   if(!current||current>next)await this.storage.setAlarm(next)
  }
 }
 async alarm(){
  const now=Date.now()
  if(this.sql.exec("SELECT 1 FROM cm_reports WHERE status IN ('pending','multiple') AND at>? LIMIT 1",now-86400000).toArray().length)await this.sync(now)
  this.sql.exec("UPDATE cm_support SET text='',link='' WHERE at<? AND text<>''",Date.now()-7*86400000)
  await this.schedule()
 }
 async previewFeed(previous){
  const res=await this.env.PUBLIC_FEED.fetch(new Request(objectName+'/api',{
   headers:{'X-Intel':previous},redirect:'error',signal:AbortSignal.timeout(8000)
  }))
  if(!res.ok)throw Error('No feed')
  return res.json()
 }
 async loadFeed(){
  const previous=this.intel?.created||'initial'
  const data=this.env.readFeed?await this.env.readFeed(previous):await this.previewFeed(previous)
  if(data.intel?.events&&data.intel?.articles){
   this.intel=data.intel
   this.directory=communityDirectory([...archive,...(data.intel.history||[]),...data.intel.events])
  }
  this.updates=Array.isArray(data.updates)?data.updates:[]
  if(this.intel)this.storage.transactionSync(()=>{
   const ctx=this.context('',false,Date.now())
   recheckReports(this.sql,ctx)
   if(data.intel)this.coverage(ctx)
  })
  this.pins=null
 }
 async sync(now){
  if(!this.syncing&&now>=this.nextSync){
   this.nextSync=now+60000
   this.syncing=this.loadFeed().catch(()=>{
    this.nextSync=now+15000
    console.warn('Community evidence check deferred')
   }).finally(()=>{this.syncing=null})
  }
  if(this.syncing)await this.syncing
 }
 // The full historical non-bank archive is needed only for those rooms.
 async ensureHistory(room){
  if(!/^incident:E\d+$/.test(room)||this.directory.cases.has(room.slice(9))||this.history)return
  if(!this.historyLoading)this.historyLoading=(async()=>{
   const res=await this.env.ASSETS.fetch(new Request(objectName+'/archive.json'))
   if(res.ok)this.history=new Map((await res.json()).map(({id,title})=>[id,title]))
  })().catch(()=>{}).finally(()=>{this.historyLoading=null})
  return this.historyLoading
 }
 context(uid,admin,now){
  const {banks,cases}=this.directory,sql=this.sql
  const titles=new Map()
  const roomTitle=room=>{
   if(typeof room!=='string'||room.length>160)return ''
   if(room==='global')return 'Global chat'
   if(titles.has(room))return titles.get(room)
   let title=''
   if(room.startsWith('bank:')&&banks.has(room.slice(5)))title=room.slice(5)
   else if(room.startsWith('incident:')){
    const key=room.slice(9)
    title=cases.get(key)?.title||this.history?.get(key)||''
   }else if(room.startsWith('report:')&&room.length>7&&reportExists(sql,room.slice(7))){
    const r=listReports(sql,ctx,'',room.slice(7))[0]
    if(r)title=r.bank+' · '+r.kind
   }
   titles.set(room,title)
   return title
  }
  const ctx={uid,admin,now,clean,banks,intel:this.intel||{events:[],articles:[]},updates:this.updates||[],
   roomTitle,validRoom:room=>!!roomTitle(room),verifiedCount:id=>verifiedCount(sql,id),
   closed:room=>sql.exec('DELETE FROM cm_follows WHERE room=?',room),
   notify:(room,text,actor)=>notifyRoom(sql,ctx,room,text,actor)}
  return ctx
 }
 async fetch(req){
  const {uid,admin,input,ip}=await req.json()
  const {action,tab}=input
  const now=Date.now()
  if(!admin&&(!this.limit('edge:'+ip,360)||!this.limit('read:'+uid,150)||
    (limits[action]&&(!this.limit(action+':ip:'+ip,limits[action]*3)||!this.limit(action+':user:'+uid,limits[action])))))
    return fail(429,'Please slow down and try again in a minute.')
  if(action==='leave'){
   this.presence.update({uid,tab,now,leave:true})
   return Response.json({})
  }
  const room=input.room??(action==='pulse'?'':'global')
  if(typeof room!=='string'||room.length>160)return fail(400,'Invalid discussion.')
  if(action==='pulse')this.ctx.waitUntil?.(this.sync(now))
  else await Promise.all([this.sync(now),this.ensureHistory(room)])
  const ctx=this.context(uid,admin,Date.now()),sql=this.sql
  if(admin){
   if(action==='queue')return Response.json({reports:listReports(sql,ctx),flags:flaggedMessages(sql,ctx)})
   const res=this.storage.transactionSync(()=>action==='review'?reportAction(sql,ctx,input):socialAction(sql,ctx,input))
   this.pins=null
   return Response.json(res,{status:res.status||200})
  }
  if(action!=='pulse'&&!ctx.validRoom(room))return fail(404,'This discussion is unavailable. Return to the community.')
  const incident=room.startsWith('incident:')&&this.directory.cases.get(room.slice(9))
  const reportId=room.startsWith('report:')?room.slice(7):''
  const selection=room.startsWith('bank:')?room.slice(5):incident?canonicalBank(incident.org,incident.id):
    reportId?listReports(sql,ctx,'',reportId)[0]?.bank:input.bank
  const bank=ctx.banks.has(selection)?selection:''
  if(!this.presence.update({uid,tab,now:ctx.now,room:input.activeTab&&input.activeTab!=='chat'?'':room,bank}))return fail(400,'Reload to reconnect.')
  let result={}
  if(!['pulse','state'].includes(action)){
   result=this.storage.transactionSync(()=>reportActions.has(action)?reportAction(sql,ctx,input):socialAction(sql,ctx,input))
   if(result.error)return fail(result.status||400,result.error)
   if(reportActions.has(action)){
    this.pins=null
    if(action==='report'||action==='edit')await this.schedule()
   }
  }
  if(!this.pins||ctx.now-this.pins.at>=20000)this.pins={at:ctx.now,rows:reportPins(sql,ctx.now)}
  const shared={...this.presence.count(bank,room),pins:this.pins.rows}
  if(action==='pulse')return Response.json({...shared,unread:socialState(sql,ctx,'').unread})
  const scope=action==='report'||action==='edit'?'':room.startsWith('bank:')?bank:(ctx.banks.has(input.bank)?input.bank:'')
  const reports=listReports(sql,ctx,scope)
  if(reportId&&!reports.some(r=>r.id===reportId))reports.unshift(...listReports(sql,ctx,'',reportId))
  return Response.json({...shared,...socialState(sql,ctx,room),room,title:ctx.roomTitle(room),reports,id:result.id})
 }
}
