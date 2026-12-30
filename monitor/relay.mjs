import {earlyCandidate} from '../early-x.mjs'
import {socialScore} from '../x-priority.mjs'

export function initRelay(sql){
 sql.exec('CREATE TABLE IF NOT EXISTS site_results(post TEXT PRIMARY KEY,status TEXT,stamp INTEGER)')
 sql.exec('CREATE TABLE IF NOT EXISTS sent_site(root TEXT PRIMARY KEY,post TEXT,stamp INTEGER)')
 sql.exec('CREATE TABLE IF NOT EXISTS sent_evidence(root TEXT PRIMARY KEY,post TEXT,stamp INTEGER)')
 sql.exec('CREATE TABLE IF NOT EXISTS sent_mentions(root TEXT PRIMARY KEY,post TEXT,gid TEXT,published INTEGER,stamp INTEGER)')
 sql.exec('CREATE TABLE IF NOT EXISTS forwarded(gid TEXT PRIMARY KEY, stamp INTEGER)')
}
// An alert is delivered once per group. Counting is independent of that
// receipt and follows every reviewed original through its edit history.
function reviewedLead(x,d){
   const {access,bank,kind,lane,ai,copy,disclosure,sector,cc,reportCountries,spectator,published,reporter,citation,byline,original,authorType,backup,market}=d
   return {...(access?{access}:{}),gid:x.gid,post:x.post,seen:x.seen,bank,kind,lane,ai,copy,disclosure,...(market?{market}:{}),...(sector?{sector}:{}),...(cc?{cc}:{}),...(reportCountries?{reportCountries}:{}),...(spectator?{spectator:true}:{}),...(published?{published}:{}),...(reporter?{reporter}:{}),...(citation?{citation}:{}),...(byline?{byline}:{}),...(original===true?{original}:{}),...(original===true&&(authorType==='business'||authorType==='government')?{authorType}:{}),...(backup===false?{edited:true}:{})}
}
function pendingMentions(sql,now,originals){
 const since=now-3600000
 sql.exec('DELETE FROM sent_mentions WHERE stamp<?',since)
 return sql.exec(`WITH recent AS (
   SELECT root,post,group_id AS gid,json_extract(body,'$.published') AS published,
    CASE WHEN json_type(body,'$.original')='true' THEN body END AS lead
   FROM x_leads WHERE seen>=?
    AND json_extract(body,'$.review') IN ('INCIDENT','UPDATE','NOTICE','FINANCE','FINANCE_UPDATE','NATIONAL')
    AND json_extract(body,'$.lane')<>'Check claim' AND json_type(body,'$.backup')='false'
    AND json_type(body,'$.published')='integer' AND json_extract(body,'$.published') BETWEEN ? AND ?
  )
  SELECT r.root,r.post,r.gid,r.published,r.lead FROM recent r LEFT JOIN sent_mentions s USING(root)
    WHERE s.post IS NULL OR length(r.post)>length(s.post)
      OR (length(r.post)=length(s.post) AND r.post>s.post)
  UNION ALL
  SELECT s.root,coalesce(x.post,s.post),s.gid,0,NULL FROM sent_mentions s
   LEFT JOIN x_leads x USING(root) LEFT JOIN recent r USING(root)
    WHERE s.published>=? AND r.root IS NULL
  ORDER BY 4,1 LIMIT 25`,since,since,now,since).toArray().map(({lead,...mention})=>{
   // A later original may increase a group's rank after the first alert.
   // Score its own edited copy. Keep the numeric vote independent of the alert.
   if(lead){
    const d=JSON.parse(lead)
    const body=JSON.stringify({...d,...d.copy,edited:true})
    const item=earlyCandidate({...mention,body},now)
    if(item?.verifiedSource)mention.impact=socialScore(item,now)
    if(item?.trustedOriginal)originals.push(reviewedLead({...mention,seen:now},d))
   }
   return mention
  })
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
  // An explicit JSON null withdraws this source after a correction.
  desk.sql.exec('DELETE FROM sent_site WHERE stamp<?',now-86400000)
  const sites=desk.sql.exec(`SELECT x.root,x.post,x.group_id AS gid,json_extract(x.body,'$.site') AS report
   FROM x_leads x LEFT JOIN sent_site s USING(root)
   WHERE x.seen>? AND (s.post IS NULL OR s.post<>x.post)
    AND json_type(x.body,'$.site') IS NOT NULL ORDER BY x.seen LIMIT 25`,now-86400000).toArray()
   .map(({report,...ids})=>({...ids,report:JSON.parse(report)}))
  const originals=[],mentions=pendingMentions(desk.sql,now,originals)
  if(!items.length&&!evidence.length&&!mentions.length&&!sites.length&&desk.lastAck&&now-desk.lastAck<600000)return
  const leads=[...new Map(items.map(x=>[x.group_id,x])).values()].map(x=>{
   return reviewedLead({...x,gid:x.group_id},JSON.parse(x.body))
  })
  // Do not transfer raw posts. Only a later trusted author's reviewed summary
  // needs a separate delivery when this group's first lead was already sent.
  const extra=originals.filter(o=>!leads.some(l=>l.post===o.post))
  const res=await desk.env.ALERTS.accept(leads,evidence,mentions,extra,sites)
  let missing=false
  if(res.sites===true)for(const {root,post} of sites){
   // Older receivers only acknowledged the batch. Keep this distinct from
   // a positive outcome. Missing per-item replies are retried on the next tick.
   const status=Array.isArray(res.siteResults)?res.siteResults.find(r=>r.post===post&&r.root===root)?.status:'batch'
   if(!['accepted','withdrawn','unchanged','invalid','batch'].includes(status)){missing=true;continue}
   desk.sql.exec('INSERT OR REPLACE INTO site_results VALUES(?,?,?)',post,status,now)
   desk.sql.exec('INSERT OR REPLACE INTO sent_site VALUES(?,?,?)',root,post,now)
  }
  if(res.mentions===true)for(const {root,post,gid,published} of mentions)
   desk.sql.exec('INSERT OR REPLACE INTO sent_mentions VALUES(?,?,?,?,?)',root,post,gid,published,now)
  if(res.received)for(const {root,post} of evidence)
   desk.sql.exec('INSERT OR REPLACE INTO sent_evidence VALUES(?,?,?)',root,post,now)
  // A missing group alone must not count as an intentional private-only cutover.
  const privateOnly=res.privateOnly===true
  if(res.privateReady!==true||(!privateOnly&&res.groupReady!==true))throw Error('Pairing incomplete')
  for(const gid of res.ack){
   if(leads.some(x=>x.gid===gid))desk.sql.exec('INSERT OR IGNORE INTO forwarded VALUES(?,?)',gid,now)
  }
  desk.lastAck=now
  const ready=privateOnly?'Private only':'Both paired'
  desk.relayState=!missing&&res.ack.length===leads.length&&(!evidence.length||res.received)&&(!mentions.length||res.mentions===true)&&(!sites.length||res.sites===true)?ready:'Validation issue'
 }catch{desk.relayState='Retry pending'}finally{
  desk.inFlight=false
  if(desk.flushAgain){desk.flushAgain=false;await flush(desk)}
 }
}
