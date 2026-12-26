// Publicly edited names are search hints only. Never send social copy,
// handles, URLs, draft text or private identifiers to the search provider.
import {DAY,HOUR} from './fresh.mjs'
import {isTracked} from './bank-targets.mjs'
import {eventKey} from './news-editor.mjs'
import {recapList} from './film/recap-list.mjs'
const incident=/cyber[ -]?(?:attack|incident)|ransomware|breach|data (?:exposure|leak|theft)|unauthori[sz]ed access|intrusion|hack(?:ed|ers?)|ciberataque|cyberattaque|サイバー攻撃|不正アクセス|漏えい|διαρροή|κυβερνοεπίθεση/i
const financial=/\b(?:insurer|insurance|financial services|retirement provider|asset manager|investment (?:manager|platform|firm)|brokerage|interbank|payment(?:s)? (?:processor|network|operator|provider)|credit union|crypto(?:currency)? exchange|fintech|digital wallet|aseguradora|assureur)\b|保険|証券|決済|διατραπεζ/i
export const relevantFinance=text=>incident.test(text)&&financial.test(text)
const one=(sql,q,...args)=>sql.exec(q,...args).toArray()[0]
const valid=name=>typeof name==='string'&&/^[\p{L}][\p{L}\p{M}\d .&'’-]{2,57}$/u.test(name)&&
 !/\b(?:the bank|several|multiple|customers?|reports?|hackers?|users?|said|says|and other|credit unions|community banks|unknown|unnamed|and|according|banks in|leaked|data breach|Bankrupt)\b|\.[a-z]{2,}\b/i.test(name)
export function findGaps(sql,snapshot,now){
 const latest=one(sql,'SELECT max(at) at FROM gap_checks')?.at
 if(latest&&now-latest<5*60000)return
 const known=new Set()
 for(const r of snapshot?.events||[])if(isTracked(r)&&Date.parse(r.date)>now-30*DAY)
  for(const n of [r.org,...r.aliases||[]])known.add(eventKey(n,n))
 const pending=new Map()
 const add=(name,stamp)=>{
  if(!valid(name)||!(stamp>now-3*DAY&&stamp<=now))return
  const key=eventKey(name,name)
  if(!key||known.has(key)||pending.has(key))return
  pending.set(key,{name,stamp})
 }
 // These jobs also run in offline tests without an X publisher.
 if(one(sql,"SELECT 1 FROM sqlite_master WHERE type='table' AND name='daily_copy'")){
  const items=sql.exec(`SELECT c.body,c.stamp,n.source,w.phase FROM daily_copy c JOIN news_x n USING(incident)
   JOIN wire_log w USING(incident) WHERE c.stamp>? AND n.state='sent'
   ORDER BY c.stamp DESC LIMIT 400`,now-2*DAY).toArray().map(r=>({...r,...JSON.parse(r.body)}))
  for(const line of recapList(items,null,now))if(line.name&&incident.test(line.text))add(line.name,line.stamp)
 }
 if(one(sql,"SELECT 1 FROM sqlite_master WHERE type='table' AND name='alert_copy'")){
  for(const row of sql.exec(`SELECT seen, json_extract(body,'$.bank') name FROM alert_copy
   WHERE seen>? AND json_extract(body,'$.edited')=1 ORDER BY seen DESC LIMIT 400`,now-DAY).toArray())add(row.name,row.seen)
 }
 for(const r of snapshot?.events||[]){
  if(r.sector==='Finance'&&!isTracked(r)&&incident.test(r.title+' '+r.impact))add(r.org,Date.parse(r.date))
 }
 for(const row of sql.exec(`SELECT published,draft FROM news_queue WHERE state='early' AND published>? AND draft IS NOT NULL`,now-DAY).toArray())add(JSON.parse(row.draft).org,row.published)
 sql.exec('DELETE FROM gap_names')
 for(const [key,{name,stamp}] of pending)sql.exec('INSERT INTO gap_names VALUES(?,?,?)',key,name,stamp)
 sql.exec('INSERT OR REPLACE INTO gap_checks VALUES(1,?,?)',now,pending.size)
}
export function gapPlan(sql,now){
 const gaps=sql.exec(`SELECT g.identity,g.name FROM gap_names g LEFT JOIN investigation i ON i.identity='gap:'||g.identity
  WHERE g.stamp>? AND (i.checked IS NULL OR i.checked<?)
  ORDER BY i.checked IS NULL DESC,i.checked,g.stamp DESC,g.identity LIMIT 4`,now-3*DAY,now-6*HOUR).toArray()
 // Several institutions can share a search within the provider's query limit.
 const names=[],identities=[]
 const terms=' AND (cyberattack OR ransomware OR breach OR hacked OR ciberataque OR cyberattaque OR 不正アクセス OR 漏えい OR κυβερνοεπίθεση)'
 const query=items=>(items.length===1?items[0]:'('+items.join(' OR ')+')')+terms
 for(const gap of gaps){
  if(!valid(gap.name))continue
  const token='"'+gap.name+'"'
  if(query([...names,token]).length>200)continue
  names.push(token)
  identities.push('gap:'+gap.identity)
 }
 if(!names.length)return
 return {identities,topic:'coverage-gap',route:'coverage-gap',q:query(names),from:now-7*DAY,until:now}
}
