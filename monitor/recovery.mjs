// Search the same public originals and quotes during uncovered intervals.
// Reserve the full page in both counters before making a billable request.
const hour=3600000,page=10
export const exclude=' -from:Bankruptexe'
export const authorFields={expansions:'author_id','user.fields':'username,verified,verified_type'}
export const fields='created_at,note_tweet,edit_history_tweet_ids,referenced_tweets,author_id,entities'
export function skip(d,owner){
 return !d?.id||!!d.in_reply_to_user_id||d.referenced_tweets?.some(r=>['retweeted','replied_to'].includes(r.type))||
  !!(owner&&d.author_id===owner)||/^bankruptexe$/i.test(d.author?.username||'')||
  !!d.entities?.urls?.some(u=>/^https?:\/\/(?:www\.)?(?:x|twitter)\.com\/bankruptexe\/status\//i.test(u.expanded_url))
}
// Preserve every term and AND constraint by splitting only flat OR groups.
export function splitRule(value){
 if(value.length<=512)return [value]
 const candidates=[...value.matchAll(/\(([^()]+)\)/g)].filter(m=>m[1].includes(' OR ')).sort((a,b)=>b[0].length-a[0].length)
 if(!candidates.length)throw Error('unsplittable filter')
 const m=candidates[0],parts=m[1].split(' OR '),mid=Math.ceil(parts.length/2)
 return [parts.slice(0,mid),parts.slice(mid)].flatMap(a=>splitRule(value.slice(0,m.index)+'('+a.join(' OR ')+')'+value.slice(m.index+m[0].length)))
}
export function queries(rules){
 // The first recovery match claims the post. Preserve the exact author before broader queries.
 const priority=['by.BSCNews','bankwire','incident','transfers','press','news']
 const rank=r=>{const i=priority.indexOf(r.tag.slice(4));return i<0?99:i}
 return [...rules].sort((a,b)=>rank(a)-rank(b)).flatMap(({tag,value})=>splitRule(value).map(query=>({tag,query})))
}
const one=(db,q,...p)=>db.exec(q,...p).toArray()[0]
export function initRecovery(db){
 db.exec(`CREATE TABLE IF NOT EXISTS recovery(id INTEGER PRIMARY KEY,beat INTEGER,version TEXT,used INTEGER,requests INTEGER,matched INTEGER,blocked INTEGER,retry INTEGER,state TEXT);
 INSERT OR IGNORE INTO recovery VALUES(1,0,'',0,0,0,0,0,'waiting');
 CREATE TABLE IF NOT EXISTS gaps(id INTEGER PRIMARY KEY,start INTEGER,stop INTEGER,idx INTEGER,token TEXT,initial INTEGER);`)
}
export function summary(db,cap=1000){
 const limit=cap===Infinity?null:cap===6000?600:100
 return {...one(db,'SELECT beat,used,requests,matched,blocked,retry,state FROM recovery WHERE id=1'),...one(db,'SELECT count(*) windows FROM gaps'),limit}
}
export function heartbeat(desk,now){
 if(!desk.recoveryEnabled||now-(desk.lastBeat||0)<10000)return
 desk.lastBeat=now
 desk.sql.exec('UPDATE recovery SET beat=? WHERE id=1',now)
}
export function connected(desk,filters,now=Date.now()){
 if(!desk.recoveryEnabled)return
 const db=desk.sql,old=one(db,'SELECT beat,version FROM recovery WHERE id=1')
 const version=JSON.stringify(filters)
 if(old.version!==version){
  // An appended source gets one small lookback page. Existing gaps keep
  // their original positions and all reservations use the same two meters.
  const last=filters.at(-1)?.tag
  const index=['k2t.networks','k2t.spectator','k2t.darkweb','k2t.by.BSCNews'].includes(last)?queries(filters).findIndex(r=>r.tag===last):-1
  const before=filters.slice(0,-1)
  // The three byline filters extend the queue without replaying the feed.
  if(['k2t.access','k2t.paymentscope','k2t.notice.SaraswatBank'].includes(last)&&old.version===JSON.stringify(before)){
   // Preserve the existing queue indices and avoid replaying old alerts.
   if(old.beat&&now-old.beat>12000)db.exec('INSERT INTO gaps VALUES(NULL,?,?,0,NULL,0)',Math.max(old.beat-10000,now-6*hour),now)
  }else if(filters.length>3&&filters.slice(-3).every(r=>r.tag.startsWith('k2t.by.'))&&old.version===JSON.stringify(filters.slice(0,-3))){
   if(old.beat&&now-old.beat>12000)db.exec('INSERT INTO gaps VALUES(NULL,?,?,0,NULL,0)',Math.max(old.beat-10000,now-6*hour),now)
  }else if(index>=0&&old.version===JSON.stringify(before)){
   // The new source is appended on the live stream but first in recovery.
   // Point existing page tokens at the same query they were issued for.
   if(last==='k2t.by.BSCNews')db.exec('UPDATE gaps SET idx=idx+1')
   db.exec('INSERT INTO gaps VALUES(NULL,?,?,?,NULL,2)',now-4*hour,now,index)
   if(old.beat&&now-old.beat>12000)db.exec('INSERT INTO gaps VALUES(NULL,?,?,0,NULL,0)',Math.max(old.beat-10000,now-6*hour),now)
  }else{
   db.exec('DELETE FROM gaps')
   db.exec('INSERT INTO gaps VALUES(NULL,?,?,0,NULL,1)',now-4*hour,now)
  }
 }else if(old.beat&&now-old.beat>12000){
  db.exec('INSERT INTO gaps VALUES(NULL,?,?,0,NULL,0)',Math.max(old.beat-10000,now-6*hour),now)
 }
 db.exec('UPDATE recovery SET beat=?,version=? WHERE id=1',now,version)
 desk.lastBeat=now
}
export function eligible(desk,d){
 if(!skip(d,desk.owner))return true
 if(desk.recoveryEnabled)desk.sql.exec('UPDATE recovery SET blocked=blocked+1 WHERE id=1')
 return false
}
export async function recover(desk,opts,filters){
 if(!desk.recoveryEnabled||!opts||![1000,6000,Infinity].includes(opts.cap)||opts.until!==null||desk.recovering)return
 desk.recovering=true
 try{
  const db=desk.sql,queue=queries(filters)
  db.exec('DELETE FROM gaps WHERE stop<?',Date.now()-6*hour)
  for(let i=0;i<6;i++){
   const now=Date.now(),job=one(db,'SELECT * FROM gaps WHERE stop<=? ORDER BY initial=2 DESC,initial,stop,id LIMIT 1',now-30000)
   if(!job)return
   const s=summary(db,opts.cap),used=one(db,'SELECT n FROM x_meter WHERE start=?',opts.from)?.n||0
   if(s.retry>now)return
   if(job.initial===1&&s.used>=40){db.exec('DELETE FROM gaps WHERE id=?',job.id);db.exec("UPDATE recovery SET state='initial allowance used'");continue}
   if((s.limit!==null&&s.used+page>s.limit)||used+page+30>opts.cap){
    db.exec("UPDATE recovery SET state='live allowance protected'")
    return
   }
   const {query,tag}=queue[job.idx]
   const url=new URL('https://api.x.com/2/tweets/search/recent')
   const time=t=>new Date(Math.floor(t/1000)*1000).toISOString().replace('.000Z','Z')
   url.search=new URLSearchParams({query,start_time:time(job.start),end_time:time(job.stop+1000),max_results:String(page),...authorFields,'tweet.fields':fields,...(job.token?{next_token:job.token}:{})})
   db.exec('INSERT INTO x_meter VALUES(?,?) ON CONFLICT(start) DO UPDATE SET n=n+excluded.n',opts.from,page)
   db.exec("UPDATE recovery SET used=used+?,requests=requests+1,state='searching'",page)
   let data,res,fault
   try{
    res=await fetch(url.toString(),{redirect:'manual',headers:{Authorization:'Bearer '+desk.env.X_STREAM_BEARER},signal:AbortSignal.timeout(45000)})
    if(res.ok)data=await res.json()
   }catch(e){fault=['TimeoutError','AbortError','TypeError','SyntaxError'].includes(e?.name)?e.name:'network'}
   const knownError=res&&res.status>=400&&res.status<500
   const ok=data&&Number.isInteger(data.meta?.result_count)&&data.meta.result_count===(data.data||[]).length&&!data.errors?.length
   const refund=knownError?page:ok?Math.max(0,page-data.meta.result_count):0
   db.exec('UPDATE x_meter SET n=n-? WHERE start=?',refund,opts.from)
   db.exec('UPDATE recovery SET used=used-? WHERE id=1',refund)
   if(!ok){
    const delay=res?.status===429?Math.max(900000,(Number(res.headers.get('retry-after'))||0)*1000):knownError?hour:300000
    db.exec('UPDATE recovery SET retry=?,state=?',Date.now()+delay,'search unavailable '+(res?.status||fault||'network'))
    return
   }
   const seen=new Set(),items=[]
   for(const d of data.data||[]){
    if(!eligible(desk,d)||seen.has(d.id)||!(Date.parse(d.created_at)>=now-6*hour&&Date.parse(d.created_at)<=job.stop+1000))continue
    seen.add(d.id)
    if(one(db,'SELECT 1 FROM screening WHERE post=?',d.id)||one(db,'SELECT 1 FROM x_leads WHERE post=?',d.id))continue
    items.push({data:d,includes:data.includes,matching_rules:[{tag}]})
   }
   for(let k=0;k<items.length;k+=3)await Promise.all(items.slice(k,k+3).map(packet=>desk.review(packet,Date.now())))
   const token=data.meta.next_token
   if(job.initial===2||(!token&&job.idx+1>=queue.length))db.exec('DELETE FROM gaps WHERE id=?',job.id)
   else db.exec('UPDATE gaps SET idx=?,token=? WHERE id=?',job.idx+(token?0:1),token||null,job.id)
   db.exec("UPDATE recovery SET matched=matched+?,retry=0,state='checked'",items.length)
   if(items.length)return
  }
 }finally{desk.recovering=false}
}
