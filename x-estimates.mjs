// Only a successful publisher receipt can supply a public link. Neither a
// source tweet ID nor a link from the editor is an outbound post receipt.
import {cardAmount} from './art/amount.mjs'
import {publicationTopic} from './story-topic.mjs'
import {DAY} from './fresh.mjs'

const provisional=/\b(?:estimat\w*|nearly|almost|approximately|roughly|around|about|(?:over|under)(?=\s+(?:[A-Z]{3}\s*)?[\p{Sc}\d])|at least|at most|more than|less than|up to|close to|as many as|preliminary|initial|unconfirmed|unverified|alleged\w*|claims?|pending verification|verification is pending)\b/iu
const attribution=/\b(?:reportedly|reports? (?:say|suggest)|according to (?:a |the )?report|reported (?:losses|theft))\b/i
const confirmation=/\b(?:confirms?|confirmed|final (?:tally|total|figure)|official (?:tally|total|figure))\b/i
const blocked=/\b(?:denies|denied|no evidence|unrelated|disputed|retracted|not confirmed|has not|never|false|hoax|separate|another|second attack|new incident|different incident|simulation|hypothetical|would|could|might|attempted|prevented)\b/i
const danger=/\b(?:ransom demand|demanded|reward|paid|bail|arrests?|arrested|charged|recovered|froze|frozen|seized|blocked|transfer limits?|refunds?|reimbursed|compensation|fines?|for sale)\b/i
const count=/\b(\d[\d,.]*(?:\s*(?:million|billion|thousand|[km]))?)\s+(?:affected |customer |bank )?(customers?|clients?|records?|accounts?|cards?|users?|people|victims?|transactions?|branches?|banks?|files?|depositors?)\b/gi
const percentage=/\b\d+(?:\.\d+)?\s*(?:%|percent\b|per cent\b)/i
function metrics(text,item){
 const result=new Set()
 const amount=cardAmount(text,item)
 if(amount.currency&&!danger.test(text)&&/\b(?:loss(?:es)?|lost|theft|stolen|stole|heist|drained|siphoned|fraud|damages?)\b/i.test(text))
  result.add('loss-'+(amount.currency==='$'?'USD':amount.currency))
 for(const [, ,unit] of text.matchAll(count)){
  const name=unit.toLowerCase().replace(/s$/,'').replace(/^client$/,'customer')
  result.add('count-'+name)
 }
 if(/\b(?:of affected customers at|customers affected (?:at|was|is)) \d/i.test(text))result.add('count-customer')
 if(percentage.test(text)){
  if(/\btransfer (?:limit|cap)/i.test(text))result.add('transfer-percent')
  else if(/\b(?:customers|clients|users)\b/i.test(text))result.add('affected-percent')
 }
 return [...result]
}
function family(text){
 if(/\bransomware\b/i.test(text))return 'ransomware'
 if(/\b(?:data (?:breach|leak|exposure|theft)|records (?:leaked|exposed))\b/i.test(text))return 'breach'
 if(/\b(?:phishing|scams?)\b/i.test(text))return 'scam'
 if(/\b(?:outage|offline|disruption)\b/i.test(text))return 'service'
 return ''
}
export function figureFacts(item,copy){
 if(!['incident','scope','service'].includes(item.phase)||blocked.test(copy))return
 const text=copy.replace(/https?:\/\/\S+/g,'').replace(/\s+/g,' ').trim()
 const topic=publicationTopic(text,{phase:item.phase,bank:item.bank||item.org||item.subject})
 const org=topic?.split(':')[0]
 if(!org||/^(?:sector|paymentscn|banksin|ptlargest|country)/.test(org)||!/:incident$|:scope$/.test(topic))return
 const units=metrics(text,item)
 if(!units.length)return
 // A verified incident, a high rating or a trusted publisher alone cannot
 // establish its amount. Require a final figure or a direct disclosure.
 const explicit=text.split(/(?<=[.!?])\s+|,\s*(?:but|while|however)\s+/i).some(clause=>
   confirmation.test(clause)&&!provisional.test(clause)&&metrics(clause,item).length)
 const confirmed=!provisional.test(text)&&(explicit||
   item.official===true&&!attribution.test(text)||
   item.kind==='verified'&&(item.loss&&units.some(u=>u.startsWith('loss-'))||
    item.customers>0&&units.includes('count-customer')))
 if(!confirmed&&!provisional.test(text)&&!attribution.test(text))return
 return {org,units,confirmed:!!confirmed,family:family(text)}
}
export function initEstimates(sql){
 sql.exec('CREATE TABLE IF NOT EXISTS x_estimates(incident TEXT,org TEXT,unit TEXT,family TEXT,stamp INTEGER,confirmation TEXT,PRIMARY KEY(incident,unit));CREATE INDEX IF NOT EXISTS x_estimate_event ON x_estimates(org,unit,stamp)')
}
// Reuse prior summaries if the first estimate predates this release. Never
// synthesize a figure from stored tokens, headlines or the current report.
export function estimateFor(sql,facts,item,now){
 if(!facts?.confirmed)return
 const since=now-14*DAY
 const prior=sql.exec("SELECT d.incident,d.body,n.source,w.phase,w.stamp,w.subject FROM daily_copy d JOIN news_x n USING(incident) JOIN wire_log w USING(incident) WHERE n.state='sent' AND d.stamp>=? AND json_extract(d.body,'$.key') IN (?,?) AND NOT EXISTS(SELECT 1 FROM x_estimates e WHERE e.incident=d.incident)",since,facts.org+':incident',facts.org+':scope').toArray()
 for(const r of prior)storeEstimate(sql,figureFacts(r,JSON.parse(r.body).text),r)
 const matches=[]
 for(const unit of facts.units){
  const rows=sql.exec("SELECT e.*,n.remote FROM x_estimates e JOIN news_x n USING(incident) WHERE e.org=? AND e.unit=? AND e.stamp>=? AND e.stamp<? AND n.attempted<=? AND n.state='sent' AND n.remote IS NOT NULL AND n.source<>? AND (e.family='' OR ?='' OR e.family=?) ORDER BY n.attempted,e.stamp",facts.org,unit,since,item.stamp,now,item.source,facts.family,facts.family).toArray()
  const first=rows.find(r=>/^[1-9]\d{0,21}$/.test(r.remote))
  if(first)matches.push(first)
 }
 if(!matches.length||new Set(matches.map(r=>r.remote)).size!==1)return
 const [first]=matches
 return {remote:first.remote,incident:first.incident,units:matches.map(m=>m.unit),used:matches.every(m=>m.confirmation)}
}
export function storeEstimate(sql,facts,item,original){
 if(original){
  for(const unit of original.units)
   sql.exec('UPDATE x_estimates SET confirmation=? WHERE incident=? AND unit=? AND confirmation IS NULL',item.incident,original.incident,unit)
 }else if(facts&&!facts.confirmed){
  for(const unit of facts.units)
   sql.exec('INSERT OR IGNORE INTO x_estimates VALUES(?,?,?,?,?,NULL)',item.incident,facts.org,unit,facts.family,item.stamp)
 }
}
