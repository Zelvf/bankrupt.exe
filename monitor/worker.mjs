import {monitorEnvironment,gptModel} from '../gpt-client.mjs'
import {summary,initRecovery} from './recovery.mjs'
import {reviewPacket,initAudit,auditStatus} from './second-review.mjs'
import {initRelay,flush} from './relay.mjs'
import {DurableObject} from 'cloudflare:workers'
import {monitorStatus,tick,recoverGaps} from './x-monitor.mjs'
import {initScreen,stats} from './screen.mjs'
import {initLeads,purge} from './x-leads.mjs'
import {settings} from './x-rules.mjs'
import {preview} from './x-preview.mjs'

export class Reader extends DurableObject{
 constructor(ctx,env){super(ctx,monitorEnvironment(env));this.sql=ctx.storage.sql;initLeads(this.sql);initRelay(this.sql);initScreen(this.sql);initAudit(this.sql);initRecovery(this.sql);this.recoveryEnabled=true}
 async review(packet,now){return reviewPacket(this,packet,now)}
 async relay(){await flush(this)}
 async poll(){
  this.ctx.waitUntil(flush(this))
  const before=monitorStatus(this)
  if(!settings(this.env)||before.claimed&&before.locked)return
  if(!this.owner)try{this.owner=await this.env.ALERTS.excludedAuthor()}catch{}
  if(this.streamJob)try{await recoverGaps(this)}catch{console.warn('Recovery deferred')}
  if(!this.streamJob)await this.ctx.storage.setAlarm(Date.now()+14*60000)
  try{await tick(this)}
  finally{
   const after=monitorStatus(this)
   if(!this.streamJob&&after.claimed&&!after.locked){
    const retry=Math.max(Date.now()+6000,this.nextStream||0)
    await this.ctx.storage.setAlarm(after.until===null?retry:Math.min(after.until,retry))
   }
  }
 }
 async wake(){
  const status=monitorStatus(this)
  if(!settings(this.env)||this.streamJob||this.nextStream>Date.now()||status.claimed&&status.locked)return false
  await this.ctx.storage.setAlarm(Date.now()+1000)
  return true
 }
 async alarm(){await this.poll()}
 async trace(post){
  const result=this.sql.exec(`SELECT s.seen,s.decision,l.group_id AS gid,f.stamp AS forwarded,
   json_extract(l.body,'$.bank') AS bank,json_extract(l.body,'$.lane') AS lane,
   json_extract(l.body,'$.original') AS original,json_extract(l.body,'$.byline') AS byline,
   CASE json_extract(l.body,'$.backup') WHEN 1 THEN 'held' WHEN 0 THEN 'reviewed' END AS copyStatus
   FROM screening s LEFT JOIN x_leads l ON l.post=s.post LEFT JOIN forwarded f ON f.gid=l.group_id
   WHERE s.post=?`,post).toArray()[0]
  if(!result)return {decision:null}
  const review=this.sql.exec('SELECT first_code,second_code,route FROM review_audit WHERE post=?',post).toArray()[0]
  const site=this.sql.exec('SELECT status FROM site_results WHERE post=?',post).toArray()[0]
  let receipt
  try{receipt=await this.env.ALERTS.receipt(post,result.gid)}catch{receipt={state:'unavailable'}}
  return {...result,review,site:site?.status,receipt}

 }
 status(){const m=monitorStatus(this);return {...m,secondReview:auditStatus(this.sql),reviewEngine:{model:gptModel,effort:'none',
  lastMeteredReview:this.sql.exec('SELECT max(seen) AS t FROM screening WHERE input>0 AND output>0').toArray()[0]?.t},recovery:summary(this.sql,m.unlimited?Infinity:m.cap),ownerGuard:!!this.owner,screening:stats(this.sql),marketWatch:this.sql.exec("SELECT count(*) selected,max(seen) latest FROM screening WHERE decision='MARKET'").one(),...this.sql.exec('SELECT count(*) classified,count(DISTINCT group_id) leads FROM x_leads').one(),finance:this.sql.exec("SELECT count(*) selected,count(DISTINCT group_id) groups FROM x_leads WHERE json_extract(body,'$.review') IN ('FINANCE','FINANCE_UPDATE')").one(),originalsAndQuotes:this.verifiedFilters||0,verifiedAt:this.verifiedAt||null,relay:this.relayState||null,forwarded:this.sql.exec("SELECT count(*) n FROM forwarded").one().n,heartbeat:this.heartbeat||null,reason:this.reason||null}}
 clean(){purge(this.sql);this.sql.exec('DELETE FROM review_audit WHERE seen<?',Date.now()-7*86400000);this.sql.exec('DELETE FROM site_results WHERE stamp<?',Date.now()-7*86400000);this.sql.exec('DELETE FROM screening WHERE seen<?',Date.now()-7*86400000);this.sql.exec('DELETE FROM forwarded WHERE stamp<?',Date.now()-7*86400000)}
}
const reader=e=>e.DB.get(e.DB.idFromName('single-pilot'))
const meta={'Cache-Control':'no-store','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none';style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none';form-action 'none'",'X-Content-Type-Options':'nosniff'}
async function sign(key,msg){
 const enc=new TextEncoder()
 const k=await crypto.subtle.importKey('raw',enc.encode(key),{name:'HMAC',hash:'SHA-256'},false,['sign'])
 return Array.from(new Uint8Array(await crypto.subtle.sign('HMAC',k,enc.encode(msg))),b=>b.toString(16).padStart(2,'0')).join('')
}
function eq(a,b){
 if(!a||!b||a.length!==b.length)return false
 const enc=new TextEncoder(),x=enc.encode(a),y=enc.encode(b)
 return x.length===y.length&&crypto.subtle.timingSafeEqual(x,y)
}
async function valid(key,v,purpose,ttl){
 const [ts,sig]=String(v).split('.')
 return /^\d{13}$/.test(ts)&&Date.now()<Number(ts)&&Number(ts)<=Date.now()+ttl&&eq(sig,await sign(key,purpose+ts))
}
export default {
 async scheduled(c,e){
  if(new Date(c.scheduledTime).getUTCHours()===0 && new Date(c.scheduledTime).getUTCMinutes()===0)await reader(e).clean()
  if(settings(e))await reader(e).poll()
 },
 async fetch(r,e){
  const path=new URL(r.url).pathname,key=e.X_OWNER_KEY
  const deny=()=>new Response('Private',{status:404,headers:meta})
  if(!key)return deny()
  if(path==='/session'&&r.method==='POST'&&Number(r.headers.get('content-length'))<512){
   const token=new URLSearchParams(await r.text()).get('ticket')
   if(!await valid(key,token,'login:',120000))return deny()
   const ts=Date.now()+86400000*2
   return new Response(null,{status:303,headers:{...meta,Location:'/',"Set-Cookie":'__Host-km='+ts+'.'+await sign(key,'view:'+ts)+'; Secure; HttpOnly; Path=/; SameSite=Lax; Max-Age=172800'}})
  }
  if(path==='/wake'&&r.method==='POST'&&eq(r.headers.get('authorization'),'Bearer '+key))
   return Response.json({scheduled:await reader(e).wake()},{headers:meta})
  if(path==='/trace'&&r.method==='GET'&&eq(r.headers.get('authorization'),'Bearer '+key)){
   const post=new URL(r.url).searchParams.get('post')
   if(!/^[1-9]\d{0,21}$/.test(post||''))return deny()
   return Response.json(await reader(e).trace(post),{headers:meta})
  }
  if(path==='/status'&&r.method==='GET'&&eq(r.headers.get('authorization'),'Bearer '+key))
   return Response.json(await reader(e).status(),{headers:meta})
  if(path==='/'&&r.method==='GET'&&await valid(key,(r.headers.get('cookie')||'').match(/(?:^|; )__Host-km=([^;]+)/)?.[1],'view:',172800000))
   return new Response(preview({monitor:await reader(e).status(),mode:'Read only'}),{headers:{...meta,'Content-Type':'text/html;charset=UTF-8'}})
  return deny()
 }
}
