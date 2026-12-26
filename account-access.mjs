// Keep account-access reports out of attack verification and publishing.
// Only known bank names and public status IDs may cross this boundary.
import {banks} from './signals.mjs'
import {researchBanks} from './bank-coverage.mjs'
const normal=s=>s.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
const places=new Map([...banks,...researchBanks].map(([bank,cc])=>[bank,cc]))
const aliases=[...banks,...researchBanks].flatMap(([bank,,...other])=>[bank,...other].map(name=>[normal(name),bank]))
 .filter(([name])=>name.length>=3).sort(([a],[b])=>b.length-a.length)
aliases.push(['chase','JPMorgan Chase'],['bankofamerica','Bank of America'],['wellsfargo','Wells Fargo'])
const day=86400000
export function accessBanks(post){
 const s=normal(post.replace(/https?:\/\/\S+/gi,' '))
 if(/\b(?:maintenance|scheduled|drill|hypothetical|simulation|prank|hoax|last year|restored|resolved|back online|giveaway|airdrop|cyberattacks?|cyber attacks?|breach|ransomware|hack(?:ed|ers?)?|ddos|stolen|unauthori[sz]ed)\b/.test(s))return
 if(!/\b(?:customers|users|clients|account holders|depositors|thousands|hundreds|millions|widespread|nationwide|multiple banks|several banks)\b/.test(s))return
 if(!/\b(?:(?:can not|cannot|can t|unable to|could not|couldn t) (?:access|log ?in|sign ?in)|locked out|lost access|login (?:issues|failures|problems)|(?:banking|apps?) (?:is |are )?(?:down|offline|unavailable|outage)|outages?)\b/.test(s))return
 const found=new Set()
 let rest=' '+s+' '
 for(const [alias,bank] of aliases){
  if(alias==='chase'&&/\b(?:police chase|chase down|to chase)\b/.test(s))continue
  const needle=' '+alias+' '
  if(rest.includes(needle)){found.add(bank);rest=rest.replaceAll(needle,' ')}
 }
 if(found.size&&found.size<=8)return [...found].sort()
}
export function initAccess(sql){
 sql.exec('CREATE TABLE IF NOT EXISTS access_reports(gid TEXT PRIMARY KEY,post TEXT UNIQUE,stamp INTEGER,institutions TEXT)')
 sql.exec('CREATE INDEX IF NOT EXISTS access_time ON access_reports(stamp)')
}
export function saveAccess(sql,item,now){
 const a=item.access
 if(!Array.isArray(a)||!a.length||a.length>8||new Set(a).size!==a.length||!a.every(b=>places.has(b)))return false
 if(item.kind!=='Disruption'||item.lane!=='Service notice'||item.disclosure||item.copy||item.market||item.sector)return false
 if(!Number.isSafeInteger(item.published)||item.published>item.seen||item.published<=now-day)return false
 sql.exec('INSERT OR IGNORE INTO access_reports VALUES(?,?,?,?)',item.gid,item.post,item.published,JSON.stringify([...a].sort()))
 return true
}
export function accessUpdates(sql,now){
 const rows=sql.exec('SELECT post,stamp,institutions FROM access_reports WHERE stamp>? AND stamp<=? ORDER BY stamp DESC',now-day,now).toArray()
 return rows.map(({post,stamp,institutions})=>{
  const names=JSON.parse(institutions),cc=places.get(names[0])
  return {social:true,unconfirmed:true,bank:true,source:'X',topic:'access:'+names.join('|'),link:'https://x.com/i/status/'+post,
   title:names.join(', ')+' · Reported account access problems',headline:'Customers report trouble accessing accounts at '+names.join(', '),date:new Date(stamp).toISOString(),
   ...(names.every(n=>places.get(n)===cc)?{cc}:{})}
 })
}
