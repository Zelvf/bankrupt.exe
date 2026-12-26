import {eligible,exclude,fields,authorFields,heartbeat,connected,recover} from './recovery.mjs'
import {rules,settings,credentialReady,deliveryLimit} from './x-rules.mjs'
import {ingest,privateGroups,purge,reviewQueue} from './x-leads.mjs'

const url='https://api.x.com/2/tweets/search/stream'
const ruleUrl=url+'/rules'
const headers=desk=>({Authorization:'Bearer '+desk.env.X_STREAM_BEARER})
export async function provision(desk,profile,signal){
 const opts={headers:headers(desk),redirect:'manual',signal}
 const expected=rules(profile)
 const previous=expected.map(r=>({...r,value:r.value.replace(exclude,'')}))
 const prior=[...previous,...[...expected,...previous].map(r=>({tag:r.tag.replace(/^k2t[.]/,'kmt.'),value:r.value.replace(/ -is:reply$/,'')}))]
 const same=(r,s)=>s.tag===r.tag&&s.value===r.value
 const contains=(arr,r)=>arr.some(s=>same(r,s))
 async function list(){
  const res=await fetch(ruleUrl,opts)
  if(!res.ok)throw Error('rule listing '+res.status)
  const result=await res.json()
  if(result.errors?.length||result.meta?.next_token||(!Array.isArray(result.data)&&result.meta?.result_count!==0))throw Error('invalid response')
  const active=result.data||[]
  if(active.some(r=>!contains(expected,r)&&!contains(prior,r)))throw Error('unexpected rule')
  return active
 }
 async function update(body){
  const res=await fetch(ruleUrl,{...opts,method:'POST',headers:{...opts.headers,'Content-Type':'application/json'},body:JSON.stringify(body)})
  const payload=await res.json()
  if(!res.ok||payload.errors?.length)throw Error('rule update '+res.status)
 }
 let active=await list()
 const missing=expected.filter(r=>!contains(active,r))
 if(missing.length){
  await update({add:missing})
  active=await list()
 }
 if(!expected.every(r=>contains(active,r)))throw Error('incomplete rule set')
 // Only retire this pilot’s previous filters after verifying every replacement.
 const old=active.filter(r=>contains(prior,r))
 if(old.length){
  if(old.some(r=>!/^\d{1,22}$/.test(r.id)))throw Error('invalid rule id')
  await update({delete:{ids:old.map(r=>r.id)}})
  active=await list()
 }
 if(active.length!==expected.length||!expected.every(r=>contains(active,r)))throw Error('rule verification failed')
 desk.verifiedFilters=active.length
 desk.verifiedAt=Date.now()
 if(old.length)desk.replaced=true
}
const used=(sql,from)=>sql.exec('SELECT n FROM x_meter WHERE start=?',from).toArray()[0]?.n||0
const previous=sql=>sql.exec('SELECT issued,started FROM x_once WHERE singleton=1').toArray()[0]
function windowFor(desk,now,claim=false){
 const a=settings(desk.env,now)
 if(!a)return null
 // A grant can first be consumed for 15 minutes. One row survives deploys,
 // billing-cycle changes, meter purges, repeated cron events and replacement grants.
 if(claim&&now-a.issued<900000)
  desk.sql.exec('INSERT OR IGNORE INTO x_once VALUES(1,?,?)',a.issued,now)
 const row=previous(desk.sql)
 if(!row||a.issued!==row.issued||now<row.started)return null
 const until=a.continuousFrom===row.started?null:row.started+86400000
 if(until!==null&&now>=until)return null
 return {...a,from:row.started,until}
}
export function monitorStatus(desk,now=Date.now()){
 const row=previous(desk.sql),opts=windowFor(desk,now)
 const until=opts?opts.until:row?row.started+86400000:null
 const cap=deliveryLimit(desk.env)
 const n=row?used(desk.sql,row.started):0
 const pending=!row&&settings(desk.env,now)
 const state=n>=cap?'Read limit reached':until!==null&&now>=until?'Trial ended':opts?desk.streamState||'Waiting for cron':
  row?'Stopped':pending&&now-pending.issued<900000?'Approved · awaiting cron':'Off'
 return {credentialReady:credentialReady(desk.env),locked:!opts||n>=cap,claimed:!!row,
  active:!!opts&&n<cap&&desk.streamState==='Listening'&&!!desk.streamJob,
  state,continuous:!!opts&&until===null,profile:'pilot',cap:cap===Infinity?null:cap,unlimited:cap===Infinity,from:row?.started||null,until,received:n,
  rules:rules('pilot').length,groups:privateGroups(desk.sql,now),reviewQueue:reviewQueue(desk.sql,now)}
}
// A delivery is metered before deduplication or relevance filtering.
// This is an application stop, not a provider billing guarantee.
function accept(desk,packet,opts){
 if(!packet?.data?.id)throw Error('stream message')
 const now=Date.now()
 const {sql}=desk
 const count=sql.exec('INSERT INTO x_meter VALUES(?,1) ON CONFLICT(start) DO UPDATE SET n=n+1 RETURNING n',opts.from).toArray()[0].n
 if(count<=opts.cap&&(opts.until===null||now<opts.until)){
  if(!eligible(desk,packet.data))return count<opts.cap
  if(desk.review)desk.ctx.waitUntil(desk.review(packet,now))
  else ingest(sql,packet,now)
 }
 return count<opts.cap&&(opts.until===null||now<opts.until)
}
async function listen(desk,opts){
 const abort=new AbortController(),{signal}=abort
 const stop=()=>abort.abort()
 desk.endStream=stop
 const end=setTimeout(stop,opts.until===null?13*60000:Math.min(13*60000,opts.until-Date.now()))
 let idle
 function watch(ms){clearTimeout(idle);idle=setTimeout(stop,ms)}
 try{
  desk.streamState='Checking rules'
  watch(45000)
  await provision(desk,opts.profile,signal)
  if((opts.until!==null&&Date.now()>=opts.until)||signal.aborted)return
  if(desk.replaced){
   desk.replaced=false
   desk.streamState='Reconnecting after filter update'
   desk.nextStream=Date.now()+40000
   return
  }
  desk.streamState='Connecting'
  watch(45000)
  const res=await fetch(url+'?tweet.fields='+fields+'&'+new URLSearchParams(authorFields),{
   headers:headers(desk),redirect:'manual',signal})
  if(!res.ok||!res.body){
   const detail=(await res.text()).slice(0,500)
   let info
   try{const msg=JSON.parse(detail);info=msg.detail||msg.title||msg.errors?.[0]?.message}catch{info=detail.replace(/<[^>]+>/g,' ')}
   desk.reason='stream '+res.status+' '+String(info||'').replace(/[A-Za-z0-9_%]{22,}/g,'[hidden]').replace(/\s+/g,' ').slice(0,180)
   if(res.status===429){
    const retry=Number(res.headers.get('retry-after'))
    const limit=String(info).includes('maximum allowed connection limit')
    desk.nextStream=Date.now()+1000*Math.max(limit?60:900,Number.isFinite(retry)?retry:0)
   }
   throw Error('unavailable')
  }
  desk.streamState='Listening';desk.reason=null
  connected(desk,rules(opts.profile))
  const decoder=new TextDecoder()
  let buf=''
  const reader=res.body.getReader()
  try{
   for(;;){
    watch(30000)
    const {value,done}=await reader.read()
    if(done)throw Error('closed')
    desk.heartbeat=Date.now();heartbeat(desk,desk.heartbeat);desk.failures=0
    buf+=decoder.decode(value,{stream:true})
    if(buf.length>1024*1024)throw Error('large frame')
    let at
    while((at=buf.indexOf('\n'))>=0){
     const line=buf.slice(0,at).trim()
     buf=buf.slice(at+1)
     if(!line)continue
     if(!accept(desk,JSON.parse(line),opts)){
      desk.streamState='Read limit reached'
      stop()
      return
     }
    }
   }
  }finally{await reader.cancel().catch(()=>{})}
 }catch(error){
  if(!desk.rotating){
   if(!desk.reason)desk.reason=String(error.name)+' '+(signal.aborted?'timeout':String(error.message).slice(0,95).replace(/[A-Za-z0-9_%]{20,}/g,'[hidden]'))
  }
  if(!desk.rotating){
   desk.failures=Math.min(5,(desk.failures||0)+1)
   desk.nextStream=Math.max(desk.nextStream||0,Date.now()+30000*2**desk.failures)
   desk.streamState='Paused · stream or rules unavailable'
  }
 }finally{
  clearTimeout(end);clearTimeout(idle);stop()
  desk.endStream=null
  if(desk.streamState==='Listening')desk.streamState='Waiting for cron'
 }
}
export function recoverGaps(desk){
 const opts=windowFor(desk,Date.now())
 if(!opts||!desk.verifiedFilters||!desk.owner)return
 return recover(desk,opts,rules(opts.profile))
}
export async function tick(desk){
 const now=Date.now(),opts=windowFor(desk,now,true)
 if(!opts||now<(desk.nextStream||0)||used(desk.sql,opts.from)>=opts.cap)return
 // Hand off a long request to another minute cron before its 15-minute limit.
 if(desk.streamJob){
  if(now-desk.started<11*60000||desk.rotating)return
  desk.rotating=true
  desk.endStream?.()
  await desk.streamJob
  desk.rotating=false
  if(!windowFor(desk,Date.now())||used(desk.sql,opts.from)>=opts.cap)return
 }
 if(desk.streamJob)return
 purge(desk.sql)
 desk.started=Date.now()
 desk.streamJob=listen(desk,opts).finally(()=>{desk.streamJob=null})
 await desk.streamJob
}
