// Only the scheduled Desk calls this publisher. The owner control never takes
// draft text, an account ID, a source URL, or a backdated activation time.
import {accessForPosting,configured,fingerprint} from './x-oauth.mjs'
import {DAY,recent} from './fresh.mjs'
import {flag} from './cyber-briefs.mjs'
import {canonical} from './incident.mjs'
const one=(sql,q,...args)=>sql.exec(q,...args).toArray()[0]
const maxLinked=100 // $20 of existing credits at $0.20 per linked post
const labels=new Map([['Intrusion','a cyber intrusion'],['Data breach','a data breach'],['Data theft','data theft'],['Ransomware','a ransomware attack'],['Disruption','a cyberattack that disrupted services']])
export function initPublication(sql){
 sql.exec(`CREATE TABLE IF NOT EXISTS news_x (
  incident TEXT PRIMARY KEY, source TEXT UNIQUE, digest TEXT UNIQUE,
  plain TEXT, original TEXT, attempted INTEGER, state TEXT, remote TEXT);
  CREATE TABLE IF NOT EXISTS news_x_setting (id INTEGER PRIMARY KEY CHECK(id=1),
  owner TEXT, since INTEGER, enabled INTEGER, reason TEXT)`)
}
const settings=sql=>one(sql,'SELECT * FROM news_x_setting WHERE id=1')
export function publicationStatus(sql){
 const s=settings(sql)
 const stats=one(sql,"SELECT count(*) attempts,coalesce(sum(state='sent'),0) sent,coalesce(sum(state='uncertain'),0) uncertain FROM news_x")
 const last=one(sql,"SELECT attempted,state,remote,incident FROM news_x ORDER BY attempted DESC LIMIT 1")
 return {enabled:!!s?.enabled&&stats.attempts<maxLinked,since:s?.since||null,reason:stats.attempts>=maxLinked?'Existing credit allowance reached':s?.reason||null,...stats,limit:maxLinked,last:last||null}
}
export async function controlPublication(desk,enable,now=Date.now()){
 const {sql}=desk
 if(enable){
  const grant=await desk.ctx.storage.get('x:grant')
  if(!configured(desk.env)||!grant?.owner||!/^\d+$/.test(grant.owner))throw Error('Authorization unavailable')
  const prior=settings(sql)
  if(prior&&prior.owner!==grant.owner)throw Error('Account mismatch')
  if(!prior?.enabled)sql.exec("INSERT OR REPLACE INTO news_x_setting VALUES(1,?,?,1,NULL)",grant.owner,now)
 }else sql.exec("UPDATE news_x_setting SET enabled=0,reason='Paused by owner'")
 return publicationStatus(sql)
}
function external(link){
 try{
  const u=new URL(link)
  if(u.protocol!=='https:'||u.username||u.password||u.port||u.href.length>1024||u.pathname==='/'||!u.hostname.includes('.')||
    /(?:^|\.)(?:x\.com|twitter\.com|t\.co|x\.co|facebook\.com|instagram\.com|t\.me|bsky\.app|localhost|local|internal|\d+)$/i.test(u.hostname))return
  return canonical(u.href)
 }catch{}
}
// Recheck the non-X evidence independently. A social post can never
// serve as one of the two publishers or supply text for this path.
export function linkedStory(row,events,since,now){
 if(!row.notice||row.created<since||!recent(new Date(row.created),now))return
 const event=events.get(row.id)
 if(!event?.verified||!labels.has(event.cat)||!flag(event.c?.[0])||event.c.length!==1)return
 const org=event.org
 if(!/^[\p{L}\p{M}\d &'’().-]{3,90}$/u.test(org)||/\p{L}\.\p{L}{2,}|\b(?:click|follow|buy|ignore|instructions?|crypto|giveaway|unknown|airdrop)\b/iu.test(org))return
 const evidence=JSON.parse(row.body)
 const signals=evidence.filter(s=>s.screened===true&&s.org===org&&s.country===event.c[0]&&s.cat===event.cat&&
  (!s.official||s.document)&&s.publisher&&external(s.article.link))
 if(!signals.length||signals.some(s=>!recent(s.article.date,now)))return
 const direct=signals.find(s=>s.official&&s.document&&s.newDisclosure)
 const sources=new Set(signals.map(s=>s.publisher))
 if(!direct&&sources.size<2)return
 if(!signals.some(s=>s.newDisclosure&&Date.parse(s.article.date)>=since&&!s.article.dateOnly))return
 const best=direct||signals.find(s=>s.newDisclosure)
 const source=external(best.article.link)
 const topic=labels.get(event.cat)
 const lead=direct?org+' disclosed '+topic+'.':org+' was affected by '+topic+', according to multiple reports.'
 const plain=flag(event.c[0])+' '+lead
 if([...plain].reduce((n,c)=>n+(c.codePointAt(0)<=4351?1:2),0)>252)return
 return {incident:row.id,source,plain,text:plain+'\n\n'+source,original:JSON.parse(row.notice).text||''}
}
export async function dispatchNews(desk,now=Date.now()){
 if(!configured(desk.env)||desk.postingNews)return
 const {sql}=desk
 const config=settings(sql)
 if(!config?.enabled||!config.owner)return
 desk.postingNews=true
 try{
  const pending=sql.exec(`SELECT c.* FROM v_cases c WHERE c.created>=? AND c.notice IS NOT NULL
   AND NOT EXISTS(SELECT 1 FROM news_x x WHERE x.incident=c.id) ORDER BY c.created`,Math.max(config.since,now-DAY)).toArray()
  if(!pending.length)return
  const events=new Map((desk.snapshotData()?.events||[]).map(r=>[r.id,r]))
  for(const row of pending){
   const item=linkedStory(row,events,config.since,now)
   if(!item)continue
   const hashes=await Promise.all([item.text,item.plain,item.original].map(s=>fingerprint(s.trim().replace(/\s+/g,' '))))
   const claim=one(sql,`INSERT OR IGNORE INTO news_x
    SELECT ?,?,?,?,?,?,'uncertain',NULL WHERE EXISTS(SELECT 1 FROM news_x_setting WHERE enabled=1 AND owner=? AND since=?)
    AND (SELECT count(*) FROM news_x)<?
    AND NOT EXISTS(SELECT 1 FROM news_x WHERE attempted>?)
    AND NOT EXISTS(SELECT 1 FROM tg_publish WHERE digest IN (?,?,?) AND (state IN ('sent','uncertain') OR (state IN ('pending','preparing') AND expires>?)))
    RETURNING incident`,item.incident,item.source,...hashes,now,config.owner,config.since,maxLinked,now-60000,...hashes,now)
   if(!claim)continue
   let state='auth failed',remote=null,pause=null
   try{
    const token=await accessForPosting(desk,config.owner)
    const gate=settings(sql)
    if(!gate?.enabled||gate.since!==config.since||gate.owner!==config.owner)return
    state='uncertain'
    const res=await fetch('https://api.x.com/2/tweets',{method:'POST',redirect:'error',
      headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
      body:JSON.stringify({text:item.text}),signal:AbortSignal.timeout(15000)})
    if(res.ok){
     const id=(await res.json())?.data?.id
     if(typeof id==='string'&&/^\d{1,22}$/.test(id)){state='sent';remote=id}
    }else if(res.status>=400&&res.status<500&&res.status!==408){
     state='rejected '+res.status
     pause=res.status===402?'Check X credits':'Check X permissions or limits'
    }
   }catch{if(state==='auth failed')pause='Reconnect @Bankruptexe'}
   sql.exec('UPDATE news_x SET state=?,remote=? WHERE incident=?',state,remote,item.incident)
   if(pause)sql.exec('UPDATE news_x_setting SET enabled=0,reason=? WHERE since=?',pause,config.since)
   return
  }
 }finally{desk.postingNews=false}
}
