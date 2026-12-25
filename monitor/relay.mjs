export function initRelay(sql){
 sql.exec('CREATE TABLE IF NOT EXISTS forwarded(gid TEXT PRIMARY KEY, stamp INTEGER)')
}
export async function flush(desk){
 if(!desk.env.ALERTS)return
 if(desk.inFlight){desk.flushAgain=true;return}
 desk.inFlight=true
 try{
  const now=Date.now()
  const items=desk.sql.exec(`SELECT group_id,post,seen,body FROM x_leads WHERE json_extract(body,'$.review') IN ('INCIDENT','UPDATE','NOTICE','FINANCE','FINANCE_UPDATE','NATIONAL','MARKET') AND seen>=? AND group_id NOT IN (SELECT gid FROM forwarded) ORDER BY seen LIMIT 25`,now-86400000).toArray()
  if(!items.length&&desk.lastAck&&now-desk.lastAck<600000)return
  const leads=[...new Map(items.map(x=>[x.group_id,x])).values()].map(x=>{
   const {bank,kind,lane,ai,copy,disclosure,sector,cc,spectator,published,reporter,citation,byline,backup,market}=JSON.parse(x.body)
   return {gid:x.group_id,post:x.post,seen:x.seen,bank,kind,lane,ai,copy,disclosure,...(market?{market}:{}),...(sector?{sector}:{}),...(cc?{cc}:{}),...(spectator?{spectator:true}:{}),...(published?{published}:{}),...(reporter?{reporter}:{}),...(citation?{citation}:{}),...(byline?{byline}:{}),...(backup===false?{edited:true}:{})}
  })
  const res=await desk.env.ALERTS.accept(leads)
  if(!res.privateReady||!res.groupReady)throw Error('Pairing incomplete')
  for(const gid of res.ack){
   if(leads.some(x=>x.gid===gid))desk.sql.exec('INSERT OR IGNORE INTO forwarded VALUES(?,?)',gid,now)
  }
  desk.lastAck=now
  desk.relayState=res.ack.length===leads.length?'Both paired':'Validation issue'
 }catch{desk.relayState='Retry pending'}finally{
  desk.inFlight=false
  if(desk.flushAgain){desk.flushAgain=false;await flush(desk)}
 }
}
