import {rules,settings,releaseAllowsMonitoring} from './x-rules.mjs'
import {ingest,privateGroups,purge} from './x-leads.mjs'

const url='https://api.x.com/2/tweets/search/stream'
const ruleUrl=url+'/rules'
const headers=desk=>({Authorization:'Bearer '+desk.env.X_STREAM_BEARER})
async function provision(desk,profile,signal){
 const opts={headers:headers(desk),redirect:'manual',signal}
 const expected=rules(profile)
 const check=async()=>{
  const response=await fetch(ruleUrl,opts)
  if(!response.ok)throw Error('rules unavailable')
  const result=await response.json()
  if(result.errors?.length||result.meta?.next_token||(!result.data&&result.meta?.result_count!==0))throw Error('invalid rules')
  const active=result.data||[]
  if(!active.length)return false
  if(active.length!==expected.length||!expected.every(r=>active.some(a=>a.tag===r.tag&&a.value===r.value)))throw Error('unexpected rules')
  return true
 }
 if(await check())return
 // Only an empty, dedicated rule set can be initialized. Never remove other rules.
 const res=await fetch(ruleUrl,{...opts,method:'POST',headers:{...opts.headers,'Content-Type':'application/json'},body:JSON.stringify({add:expected})})
 if(!res.ok||(await res.json()).errors?.length||!(await check()))throw Error('rule setup failed')
}
const used=(sql,from)=>sql.exec('SELECT n FROM x_meter WHERE start=?',from).toArray()[0]?.n||0
export function monitorStatus(desk,now=Date.now()){
 const opts=settings(desk.env,now)
 const last=desk.sql.exec('SELECT start,n FROM x_meter ORDER BY start DESC LIMIT 1').toArray()[0]
 const n=opts?used(desk.sql,opts.from):last?.n||0
 return {locked:!releaseAllowsMonitoring,active:!!opts&&desk.streamState==='Listening'&&!!desk.streamJob,
  state:!opts?'Off':n>=opts.cap?'Read limit reached':desk.streamState||'Waiting for cron',
  profile:opts?.profile||'pilot',cap:opts?.cap||0,until:opts?.until,received:n,
  rules:rules(opts?.profile||'pilot').length,groups:privateGroups(desk.sql,now)}
}
// A delivery is metered before deduplication or relevance filtering.
// This is an application stop, not a provider billing guarantee.
function accept(desk,packet,opts){
 if(!packet?.data?.id)throw Error('stream message')
 const now=Date.now()
 const {sql}=desk
 const count=sql.exec('INSERT INTO x_meter VALUES(?,1) ON CONFLICT(start) DO UPDATE SET n=n+1 RETURNING n',opts.from).toArray()[0].n
 if(count<=opts.cap&&now<opts.until)ingest(sql,packet,now)
 return count<opts.cap&&now<opts.until
}
async function listen(desk,opts){
 const abort=new AbortController(),{signal}=abort
 const stop=()=>abort.abort()
 desk.endStream=stop
 const end=setTimeout(stop,Math.min(13*60000,opts.until-Date.now()))
 let idle
 function watch(ms){clearTimeout(idle);idle=setTimeout(stop,ms)}
 try{
  desk.streamState='Checking rules'
  watch(25000)
  await provision(desk,opts.profile,signal)
  if(Date.now()>=opts.until||signal.aborted)return
  const res=await fetch(url+'?tweet.fields=created_at,note_tweet,edit_history_tweet_ids',{
   headers:headers(desk),redirect:'manual',signal})
  if(!res.ok||!res.body){
   if(res.status===429)desk.nextStream=Date.now()+15*60000
   throw Error('unavailable')
  }
  desk.streamState='Listening'
  const decoder=new TextDecoder()
  let buf=''
  const reader=res.body.getReader()
  try{
   for(;;){
    watch(30000)
    const {value,done}=await reader.read()
    if(done)throw Error('closed')
    desk.failures=0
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
 }catch{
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
export async function tick(desk){
 const now=Date.now(),opts=settings(desk.env,now)
 if(!opts||now<(desk.nextStream||0)||used(desk.sql,opts.from)>=opts.cap)return
 // Hand off a long request to another minute cron before its 15-minute limit.
 if(desk.streamJob){
  if(now-desk.started<11*60000||desk.rotating)return
  desk.rotating=true
  desk.endStream?.()
  await desk.streamJob
  desk.rotating=false
  if(!settings(desk.env)||used(desk.sql,opts.from)>=opts.cap)return
 }
 if(desk.streamJob)return
 purge(desk.sql)
 desk.started=Date.now()
 desk.streamJob=listen(desk,opts).finally(()=>{desk.streamJob=null})
 await desk.streamJob
}
