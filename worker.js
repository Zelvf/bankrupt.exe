import {hasFigure} from './x-figures.mjs'
import {initReported,recordReported,reportedSnapshot} from './reported-cases.mjs'
import {receiveMentions} from './kratos-rank.mjs'
import {monitoringStats} from './monitoring-stats.mjs'
import {queueDaily,previewDaily} from './film/daily.mjs'
import {advanceFilm,urgentPending} from './film/jobs.mjs'
import {enablePublishedLinks,publicationReceipts} from './published-links.mjs'
import wasm from '@resvg/resvg-wasm/index_bg.wasm'
import {renderImage} from './art/render.mjs'
import {pollCommands,commandStatus} from './commands.mjs'
import {queueScheduled} from './post-drafts.mjs'
import {researchResponse} from './library.mjs'
import {runEditorial,editorialStatus} from './editorial.mjs'
import {ingestGNews,recoverMarkets,startRecovery,gnewsStatus,serviceWatch} from './gnews.mjs'
import {activate,reconcile,receiveReports,publicCases,xSignal,verificationStatus} from './verification.mjs'
import {startNews,stageNews,editNews,newsStatus} from './news.mjs'
import {initTelegram,deliverResearch,deliverTelegram,deliverImages,telegramStatus,pairBankrupt,privateTelegram} from './telegram.mjs'
import {initLeads,purge} from './x-leads.mjs'
import {settings} from './x-rules.mjs'
import {monitorStatus,tick} from './x-monitor.mjs'
import {begin,complete,xRoute,configured} from './x-oauth.mjs'
import {controlPublication,dispatchImmediate,dispatchNews,wireFailure,publicationStatus} from './x-publication.mjs'
import {initX,enqueue,inspect} from './x-outbox.mjs'
import {publishEdition,summarize} from './editions.mjs'
import {forecastQuestion,dailyForecast,explanationRequest} from './forecast.mjs'
import archiveFacts from './archive-facts.json'
import {limiter,apiResponse,feedRows,requestFor} from './services.mjs'
import {DurableObject,WorkerEntrypoint} from 'cloudflare:workers'
import {communityRoute} from './community-edge.mjs'
import {Community as CommunityStore} from './community-server.mjs'
import {updatesForNews} from './live-news.mjs'
import {queueAlerts} from './research-alerts.mjs'
// Never infer withdrawal from an item rolling out of RSS.
const withdrawn=new Set([])
import {collect} from './collect.mjs'
import {collectDirect} from './direct.mjs'
import {coverageReview,coverageStatus,indexCases} from './coverage.mjs'
import {gptEnvironment,reviewClient,secondClient,gptModel,secondModel} from './gpt-client.mjs'
import {snapshot,reviewVersion} from './pipeline.js'
export class Desk extends DurableObject{
 sql=this.ctx.storage.sql
 constructor(ctx,env){super(ctx,gptEnvironment(env))
 initX(this.sql)
 initLeads(this.sql)
 initReported(this.sql)
 initTelegram(this.sql)
 enablePublishedLinks(this.sql)
 this.sql.exec('CREATE TABLE IF NOT EXISTS morning(day TEXT PRIMARY KEY,body TEXT);CREATE TABLE IF NOT EXISTS daily_outlook(day TEXT PRIMARY KEY,body TEXT);CREATE TABLE IF NOT EXISTS intelligence(id INTEGER PRIMARY KEY,body TEXT);CREATE TABLE IF NOT EXISTS reports(url TEXT PRIMARY KEY,data TEXT,seen TEXT);CREATE TABLE IF NOT EXISTS revisions(url TEXT,data TEXT,seen TEXT);CREATE TABLE IF NOT EXISTS runs(at TEXT PRIMARY KEY,info TEXT)')}
 async refresh(slot){
 if(slot.slice(11,16)==='00:00'){
  purge(this.sql)
  this.sql.exec("DELETE FROM tg_delivery WHERE id NOT LIKE 'hello:%' AND attempt<?",Date.now()-32*86400000)
 }
 activate(this.sql)
 const world=this.env.AI?startNews(this.sql):null
 // Prefer the contracted search API from Workers. Google RSS remains
 // available to installations without a GNews subscription.
 const indexed=!!(world&&this.env.GNEWS_API_KEY)
 if(world)world.filingHistory=new Set(this.sql.exec("SELECT source FROM news_feeds WHERE source LIKE 'SEC EDGAR · %'").toArray().map(r=>r.source))
 if(world)world.checkedRoutes=new Set(this.sql.exec("SELECT source FROM news_routes WHERE via='Direct'").toArray().map(r=>r.source))
 if(world)world.cooldown=new Set(this.sql.exec('SELECT source FROM coverage_routes JOIN news_feeds USING(source) WHERE fails>=3 AND checked>?',Date.now()-15*60000).toArray().map(r=>r.source))
 const skip=indexed||(await this.ctx.storage.get('nextSearch')||0)>Date.now()
 const [{rows,errors,posts}]=await Promise.all([collect(slot,skip,world,this.env.SEC_CONTACT),world&&collectDirect(slot,world)])
 if(world?.pause)await this.ctx.storage.put('nextSearch',world.pause)
 if(world){
  try{await ingestGNews(this.sql,this.env,world);await recoverMarkets(this.sql,this.env,world);await startRecovery(this.sql,this.env,world)}catch{console.warn("GNews unavailable")}
  const known=indexCases(this.snapshotData()).links
  world.items=world.items.filter(i=>!known.has(i.link)).map(i=>({...i,investigate:true}))
  try{this.ctx.storage.transactionSync(()=>stageNews(this.sql,world))}
  catch{console.warn('World news staging unavailable.')}
  try{await editNews(this.sql,this.env.AI)}catch{console.warn('World news editing unavailable.')}
 }
 if(posts)await this.ctx.storage.put('social',posts)
 this.liveNews=null
 if(!world?.pause&&errors.includes('Bank search'))await this.ctx.storage.put('nextSearch',Date.now()+15*60000)
 const at=new Date().toISOString()
 let added=0,count=0,revised=0,changed=false,events=[],prior
 this.ctx.storage.transactionSync(()=>{
 const promoted=reconcile(this.sql,this.snapshotData(),Date.now(),Number(this.env.REPORT_QUORUM))
 for(const row of rows){
 count++
 const data=JSON.stringify(row),old=this.sql.exec('select * from reports where url=?',row.link).toArray()[0]
 if(old?.data===data)continue
 changed=true
 if(old)revised++
 if(old)this.sql.exec('insert into revisions values(?,?,?)',row.link,old.data,old.seen)
 else added++
 this.sql.exec('insert or replace into reports values(?,?,?)',row.link,data,at)
 }
 if(promoted||changed||this.snapshotData()?.reviewVersion!==reviewVersion||new Date(slot).getUTCMinutes()===0||!this.sql.exec('select id from intelligence where id=4').toArray().length){
 const intel=snapshot(this.reports(),[...withdrawn],publicCases(this.sql),this.snapshotData()||snapshot([], [...withdrawn]))
 const old=this.snapshotData()
 prior=old
 if(old){
 const links=new Set(old.articles.map(a=>a.link)),ids=new Set(old.events.map(r=>r.id))
 for(const r of feedRows(intel)){
 const fresh=r.reports.filter(p=>!links.has(p.link))
 if(fresh.length)events.push({id:r.id,org:r.org,kind:ids.has(r.id)?'Linked coverage':'New incident',count:fresh.length})
 }}
 const body=JSON.stringify(intel)
 this.sql.exec('delete from intelligence')
 for(let i=0;i<body.length;){
 let end=Math.min(i+200000,body.length)
 if(end<body.length&&/[\uD800-\uDBFF]/.test(body[end-1]))end--
 this.sql.exec('insert into intelligence values(?,?)',4+i,body.slice(i,end))
 i=end
 }
 this.cache=null
 }
 coverageReview(this.sql,this.snapshotData())
 this.sql.exec('insert or replace into runs values(?,?)',at,JSON.stringify({slot,at,errors,count,added,revised,events,total:this.sql.exec('select count(*) n from reports').one().n}))
 })
 try{await dispatchNews(this,Date.now(),d=>renderImage(wasm,d))}catch{wireFailure(this.sql);console.warn('Publishing check deferred')}
 try{await this.dispatchResearch()}catch{console.warn('Research delivery deferred')}
 this.forecast()
 await publishEdition(this)
 if(configured(this.env)||this.env.TELEGRAM_DRAFTS){
  try{
   const intel=this.snapshotData()
   const key=[intel?.created,this.edition?.date,this.outlook?.from].join('|')
   if(key!==this.lastXSync){enqueue(this,prior,intel);this.lastXSync=key}
  }catch{console.warn('Draft sync failed. Bank monitoring continues.')}
  try{await queueScheduled(this)}catch{console.warn('Scheduled post unavailable')}
  try{await deliverTelegram(this)}catch{console.warn('Private draft queue unavailable.')}
  try{await pollCommands(this)}catch{console.warn('Command polling unavailable')}
  try{await deliverImages(this,d=>renderImage(wasm,d))}catch{console.warn('Image queue unavailable')}
  try{await runEditorial(this)}catch{console.warn('Editorial unavailable')}
 }
 }
 async tickFilm(scheduled=true){
  try{
   try{await dispatchImmediate(this)}catch{console.warn('Priority claim deferred. Continuing queued video work.')}
   if(scheduled)try{await queueDaily(this,Date.now())}catch{console.warn('Daily recap check failed')}
   if(scheduled||urgentPending(this.sql))await advanceFilm(this)
  }finally{
   // A new urgent job is started by the relay alarm. Poll an active render
   // promptly, with the existing minute cron as a restart safety net.
   if(urgentPending(this.sql))await this.armSooner(Date.now()+3000)
  }
 }
 async recapPreview(current,weekly){return previewDaily(this,current,Date.now(),weekly)}
 async replaceRecap(remote,digest){
  return (await queueDaily(this,Date.now(),{remote,digest}))||{unavailable:true}
 }
 async xBegin(){return begin(this)}
 async xComplete(state,code){return complete(this,state,code)}
 async xAuto(enable){return controlPublication(this,enable)}
 async xStatus(){
 const contextDelivery=this.sql.exec(`SELECT a.post,t.state, t.id LIKE 'group:%' AS paired
  FROM research_alerts a LEFT JOIN tg_delivery t ON t.id IN ('research:'||a.gid,'group:research:'||a.gid)
  WHERE a.seen>? ORDER BY a.seen DESC LIMIT 200`,Date.now()-86400000).toArray()
 const confirmedDelivery=this.sql.exec("SELECT t.id,t.state,m.state AS image FROM tg_delivery t LEFT JOIN tg_media m ON m.id=t.id WHERE t.id LIKE '%verified:%' ORDER BY t.attempt DESC LIMIT 30").toArray()
 const automatic=publicationStatus(this.sql,this.env)
 return {automatic,telegramPostLinksEnabled:false,postLinks:publicationReceipts(this.sql),contextDelivery,confirmedDelivery,coverage:coverageStatus(this.sql),commands:commandStatus(this.sql),editorial:editorialStatus(this.sql),gnews:gnewsStatus(this.sql,this.env),...await inspect(this),...(automatic.enabled?{mode:'Automatic news and polls'}:{}),monitor:monitorStatus(this),telegram:telegramStatus(this),news:newsStatus(this.sql),verification:verificationStatus(this.sql)}}
 async excludedAuthor(){return (await this.ctx.storage.get('x:grant'))?.owner||null}
 async alarm(){
  const pending=this.sql.exec('DELETE FROM x_figure_wake WHERE id=1 RETURNING id').toArray().length
  await Promise.all([this.dispatchResearch(),this.tickFilm(false),pending&&
   dispatchNews(this,Date.now(),d=>renderImage(wasm,d),true).catch(()=>console.warn('Figure check deferred to next tick'))])
 }
 async armSooner(due){
  if(!Number.isFinite(due))return
  const existing=await this.ctx.storage.getAlarm()
  if(!existing||existing>due)await this.ctx.storage.setAlarm(due)
 }
 async dispatchResearch(){
  await this.armSooner(await deliverResearch(this))
 }
 async researchBatch(items,evidence=[],mentions=[],originals=[],sites=[]){
  let received=false
  const siteResults=[]
  const ack=this.ctx.storage.transactionSync(()=>{
   activate(this.sql)
   received=receiveReports(this.sql,evidence)
   const ids=queueAlerts(this.sql,items)
   receiveMentions(this.sql,mentions)
   if(sites.length&&recordReported(this.sql,sites,Date.now(),siteResults))this.publicCache=null
   if(items.some(i=>i?.edited&&ids.includes(i.gid)&&hasFigure(i.copy?.text)))
    this.sql.exec('INSERT OR IGNORE INTO x_figure_wake VALUES(1)')
   if(originals.length)queueAlerts(this.sql,originals,Date.now(),true)
   for(const item of items)if(item&&!item.access&&ids.includes(item.gid))xSignal(this.sql,item)
   return ids
  })
  if(ack.length)this.liveNews=null
  // Persist a wake-up before acknowledging Kratos. Never hold the relay
  // connection open for planning, rendering, media processing or posting.
  if(this.sql.exec('SELECT 1 FROM x_figure_wake WHERE id=1').toArray().length||
   (items.length||mentions.length||originals.length)&&this.sql.exec(`SELECT 1 FROM urgent_copy u JOIN kratos_mentions k
     ON k.gid=u.gid AND k.post=u.post AND k.published=u.stamp
     WHERE NOT EXISTS(SELECT 1 FROM news_x WHERE incident='social:'||u.gid OR source='post:'||u.post) LIMIT 1`).toArray().length)
   await this.armSooner(Date.now()+1)
  const status=telegramStatus(this)
  return {ack,received,mentions:true,sites:true,siteResults,privateReady:!!status.configured,groupReady:!!status.group,privateOnly:status.privateOnly===true}
 }
 researchReceipt(post,gid){
  if(!/^[1-9]\d{0,21}$/.test(post))return null
  const row=this.sql.exec(`SELECT state,remote,attempted,
    CASE WHEN source=? THEN 'source' ELSE 'group' END AS match
    FROM news_x WHERE source=? OR incident=? ORDER BY (source=?) DESC LIMIT 1`,
    'post:'+post,'post:'+post,'social:'+gid,'post:'+post).toArray()[0]
  return row||null
 }
 async telegramPrivate(expected,mode){return privateTelegram(this,expected,mode)}
 async pairTelegramGroup(){return pairBankrupt(this)}
 async xMonitor(){return tick(this)}
 reports(){return this.sql.exec('select * from reports order by seen desc limit 5000').toArray().filter(r=>!withdrawn.has(r.url)).map(r=>({...JSON.parse(r.data),seen:r.seen}))}
 snapshotData(){
 return this.cache??=JSON.parse(this.sql.exec('select body from intelligence order by id').toArray().map(x=>x.body).join('')||'null')
 }
 // Keep the publication/verification snapshot unchanged. Invalidate on
 // either an incoming website report or an updated intelligence snapshot.
 publicSnapshot(){
  const base=this.snapshotData()
  if(!this.publicCache||this.publicCache.base!==base)this.publicCache={base,value:reportedSnapshot(this.sql,base)}
  return this.publicCache.value
 }
 limit=limiter()
 async library(ip,query){
  if(!this.limit('read'+ip,60))return Response.json({error:'Rate limit reached'},{status:429,headers:{'Access-Control-Allow-Origin':'*'}})
  return researchResponse(this.publicSnapshot(),new URL(query))
 }
 async publicData(ip,query){
 if(!this.limit('read'+ip,60))return {error:'Rate limit reached',status:429}
 const d=this.publicSnapshot()
 if(!d)return {error:'Snapshot unavailable',status:503}
 return apiResponse(feedRows(d),new URL(query),d.created)
 }
 forecast(){
 const intel=this.snapshotData(),today=new Date().toISOString().slice(0,10)
 if(!this.outlook||this.outlook.from!==today||this.outlookSnapshot!==intel?.created){
 this.outlook=dailyForecast(this.sql,intel)
 this.outlookSnapshot=intel?.created
 }
 return this.outlook
 }
 async report(ip,ids){
 if(!this.env.VIDEO_ASTRA||this.env.REPORT_AI!=='on')return {status:503}
 if(!this.limit('chat'+ip,4)||!this.limit('pdf'+ip,2))return {status:429}
 const rows=new Map([...archiveFacts,...feedRows(this.publicSnapshot())].map(r=>[r.id,r]))
 const selected=ids.map(id=>rows.get(id))
 if(selected.some(r=>!r))return {status:400}
 const answer=await summarize(this.env.VIDEO_ASTRA,selected)
 return answer?{answer}:{status:502}
 }
 async chat(ip,q,previous,ids){
 if(!this.env.VIDEO_ASTRA)return {status:503}
 if(!this.limit('chat'+ip,4))return {status:429}
 let body,forecast
 if(forecastQuestion(q)){
 forecast=this.forecast()
 if(forecast.reason)return {forecast}
 body=explanationRequest(forecast)
 }else{
 const rows=new Map([...archiveFacts,...feedRows(this.publicSnapshot())].map(r=>[r.id,r]))
 const selected=ids.map(id=>rows.get(id)).filter(Boolean)
 if(!selected.length)return {status:400}
 body=requestFor(q,previous,selected).body
 }
 try{
 const res=await fetch('https://api.openai.com/v1/responses',{method:'POST',redirect:'manual',headers:{'Content-Type':'application/json',Authorization:'Bearer '+this.env.VIDEO_ASTRA},body:JSON.stringify(body),signal:AbortSignal.timeout(30000)})
 if(!res.ok)return {status:502}
 const d=await res.json()
 if(d.status!=='completed')return {status:502}
 const answer=d.output?.flatMap(o=>o.content||[]).filter(c=>c.type==='output_text').map(c=>c.text).join('\n')
 return answer?{answer,forecast}:{status:502}
 }catch{return {status:502}}
 }
 cachedNews(now){
  if(!this.liveNews||now-this.liveNews.at>=15000)this.liveNews={at:now,items:updatesForNews(this.sql,now)}
  return this.liveNews.items
 }
 // Only the public evidence needed to match reports. No visitor data enters Desk.
 async communityFeed(previous){
  const intel=this.snapshotData(),updates=this.cachedNews(Date.now())
  return intel?.created===previous?{updates}:{intel,updates}
 }
 async read(compact=false,previous=''){
 const serviceSignals=this.env.GNEWS_API_KEY?serviceWatch(this.sql):[]
 const intel=this.publicSnapshot()
 const runs=this.sql.exec('select info from runs order by at desc limit 24').toArray().map(r=>JSON.parse(r.info))
 const edition=this.edition??=JSON.parse(this.sql.exec('SELECT body FROM morning ORDER BY day DESC LIMIT 1').toArray()[0]?.body||'null')
 const now=Date.now()
 const updates=this.cachedNews(now)
 // A busy dashboard shares one sample per five minutes across all visitors.
 if(!this.ops||now-this.ops.at>=300000){
  try{this.ops=monitoringStats(this.sql,now)}catch{this.ops={at:now,missing:true}}
 }
 const monitoring=this.ops.missing?null:this.ops
 const posts=(await this.ctx.storage.get('social')||[]).filter(p=>!withdrawn.has(p.link))
 if(compact&&intel?.created===previous)return {unchanged:true,monitoring,updates,posts,serviceSignals,runs,forecast:this.forecast(),edition}
 return {monitoring,serviceSignals,edition,forecast:this.forecast(),posts,updates,withdrawn:[...withdrawn],runs,rows:compact&&intel?[]:this.reports(),intel}
 }}
const desk=e=>e.DB.getByName('news')
export class Community extends DurableObject {
 constructor(ctx,env){
  super(ctx,env)
  this.store=new CommunityStore(ctx,{ASSETS:env.ASSETS,readFeed:previous=>desk(env).communityFeed(previous)})
 }
 alarm(){return this.store.alarm()}
 fetch(request){return this.store.fetch(request)}
}
// Only available to explicitly bound Cloudflare services. No public HTTP route.
export class ResearchRelay extends WorkerEntrypoint {
 // Private Kratos service binding. The monitor never receives the video key.
 async reviewPost(request){
  const client=reviewClient(this.env.VIDEO_ASTRA)
  if(!client)throw Error('Review unavailable')
  return client.run(gptModel,request)
 }
 async receipt(post,gid){return desk(this.env).researchReceipt(post,gid)}
 async secondReview(request){
  const client=secondClient(this.env.VIDEO_ASTRA)
  if(!client)throw Error('Second reviewer unavailable')
  return client.run(secondModel,request)
 }
 async excludedAuthor(){return desk(this.env).excludedAuthor()}
 async accept(items,evidence=[],mentions=[],originals=[],sites=[]){return desk(this.env).researchBatch(items,evidence,mentions,originals,sites)}
}
export default {async scheduled(c,e){
 const jobs=[desk(e).refresh(new Date(c.scheduledTime).toISOString())]
 if(e.STUDIO&&e.VIDEO_ASTRA)jobs.push(desk(e).tickFilm().catch(()=>console.warn('Video check deferred')))
 if(configured(e)&&settings(e))jobs.push(desk(e).xMonitor().catch(()=>console.warn('Monitoring paused')))
 await Promise.all(jobs)
},async fetch(r,e){
 const url=new URL(r.url)
 if(url.pathname==='/api/community'||url.pathname==='/api/community/moderate')return communityRoute(r,e)
 if(url.pathname.startsWith('/api/x/'))return xRoute(r,e,desk(e))
 const ip=r.headers.get('CF-Connecting-IP')||'local'
 if(['/api/v2/incidents','/api/v2/weekly'].includes(url.pathname)){
  if(r.method!=='GET')return new Response(null,{status:405,headers:{Allow:'GET','Access-Control-Allow-Origin':'*'}})
  return desk(e).library(ip,r.url)
 }
 if(url.pathname==='/api/v1/incidents'){
 const headers={'Access-Control-Allow-Origin':'*','Cache-Control':'no-store'}
 if(r.method!=='GET')return Response.json({error:'GET only'},{status:405,headers})
 const out=await desk(e).publicData(ip,r.url)
 return Response.json(out,{status:out.status||(out.error?400:200),headers})
 }
 if(url.pathname==='/api/chat'||url.pathname==='/api/report'){
 if(!e.VIDEO_ASTRA)return Response.json({disabled:true},{status:503})
 if(r.method!=='POST'||r.headers.get('Origin')!==url.origin||r.headers.get('Content-Type')!=='application/json'||Number(r.headers.get('Content-Length')||Infinity)>8192)return new Response(null,{status:403})
 const input=await r.json().catch(()=>null)
 if(url.pathname==='/api/report'){
 const ids=input?.ids
 if(!Array.isArray(ids)||!ids.length||ids.length>8||new Set(ids).size!==ids.length||ids.some(id=>typeof id!=='string'||id.length>120))return new Response(null,{status:400})
 const result=await desk(e).report(ip,ids)
 return Response.json(result,{status:result.status||200,headers:{'Cache-Control':'no-store'}})
 }
 if(typeof input?.q!=='string'||!input.q.trim()||input.q.length>500||!Array.isArray(input.ids)||input.ids.length>6||!input.ids.every(id=>typeof id==='string'))return new Response(null,{status:400})
 const result=await desk(e).chat(ip,input.q,String(input.previous||'').slice(0,300),input.ids)
 return Response.json(result,{status:result.status||200,headers:{'Cache-Control':'no-store'}})
 }
 if(url.pathname==='/api'){
 const data=await desk(e).read(r.headers.has('X-Intel'),r.headers.get('X-Intel'))
 return Response.json({...data,chatEnabled:!!e.VIDEO_ASTRA,reportAI:!!e.VIDEO_ASTRA&&e.REPORT_AI==='on'},{headers:{'Cache-Control':'no-store'}})
 }
 return e.ASSETS.fetch(r)}}
