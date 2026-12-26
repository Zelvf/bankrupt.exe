export function initRelay(sql){
 sql.exec('CREATE TABLE IF NOT EXISTS sent_evidence(root TEXT PRIMARY KEY,post TEXT,stamp INTEGER)')
 sql.exec('CREATE TABLE IF NOT EXISTS forwarded(gid TEXT PRIMARY KEY, stamp INTEGER)')
}
export async function flush(desk){
 if(!desk.env.ALERTS)return
 if(desk.inFlight){desk.flushAgain=true;return}
 desk.inFlight=true
 try{
  const now=Date.now()
  const items=desk.sql.exec(`SELECT group_id,post,seen,body FROM x_leads WHERE json_extract(body,'$.review') IN ('ACCESS','INCIDENT','UPDATE','NOTICE','FINANCE','FINANCE_UPDATE','NATIONAL','MARKET') AND seen>=? AND group_id NOT IN (SELECT gid FROM forwarded) ORDER BY seen LIMIT 25`,now-86400000).toArray()
  // Keep source-level acknowledgements independent of the notification group.
  desk.sql.exec('DELETE FROM sent_evidence WHERE stamp<?',now-86400000)
  const evidence=desk.sql.exec(`SELECT x.root,x.post,x.body FROM x_leads x
   LEFT JOIN sent_evidence e ON e.root=x.root
   WHERE x.seen>? AND (e.post IS NULL OR e.post<>x.post)
    AND json_type(x.body,'$.observation') IS NOT NULL ORDER BY x.seen LIMIT 25`,now-86400000).toArray()
   .map(({root,post,body})=>({root,post,report:JSON.parse(body).observation}))
  if(!items.length&&!evidence.length&&desk.lastAck&&now-desk.lastAck<600000)return
  const leads=[...new Map(items.map(x=>[x.group_id,x])).values()].map(x=>{
   const {access,bank,kind,lane,ai,copy,disclosure,sector,cc,spectator,published,reporter,citation,byline,backup,market}=JSON.parse(x.body)
   return {...(access?{access}:{}),gid:x.group_id,post:x.post,seen:x.seen,bank,kind,lane,ai,copy,disclosure,...(market?{market}:{}),...(sector?{sector}:{}),...(cc?{cc}:{}),...(spectator?{spectator:true}:{}),...(published?{published}:{}),...(reporter?{reporter}:{}),...(citation?{citation}:{}),...(byline?{byline}:{}),...(backup===false?{edited:true}:{})}
  })
  const res=await desk.env.ALERTS.accept(leads,evidence)
  if(res.received)for(const {root,post} of evidence)
   desk.sql.exec('INSERT OR REPLACE INTO sent_evidence VALUES(?,?,?)',root,post,now)
  if(!res.privateReady||!res.groupReady)throw Error('Pairing incomplete')
  for(const gid of res.ack){
   if(leads.some(x=>x.gid===gid))desk.sql.exec('INSERT OR IGNORE INTO forwarded VALUES(?,?)',gid,now)
  }
  desk.lastAck=now
  desk.relayState=res.ack.length===leads.length&&(!evidence.length||res.received)?'Both paired':'Validation issue'
 }catch{desk.relayState='Retry pending'}finally{
  desk.inFlight=false
  if(desk.flushAgain){desk.flushAgain=false;await flush(desk)}
 }
}
