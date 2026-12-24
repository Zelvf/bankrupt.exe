import {banks} from './signals.mjs'
import {bankAccounts} from './x-rules.mjs'
const norm=value=>String(value||'').normalize('NFKD').toLowerCase().replace(/(\p{Script=Latin})\p{M}+/gu,'$1').normalize('NFC').replace(/\p{Cf}/gu,'').replace(/[αа]/g,'a').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
const aliases=[...banks,['Crédit Mutuel Arkéa','FR','Arkéa'],['Maybank','MY','Maybank2u'],['Commonwealth Bank','AU','CommBank'],['Westpac','AU'],['Nationwide','GB','Nationwide Building Society']]
 .flatMap(([bank,,...names])=>[bank,...names].map(a=>[norm(a),bank])).sort(([a],[b])=>b.length-a.length)
function identify(s){
 return aliases.find(([a])=>/[一-鿿]/u.test(a)?s.includes(a):(' '+s+' ').includes(' '+a+' '))?.[1]
}
const categories=[
 ['Ransomware',/ransomware|rancongiciel/],
 ['Theft',/heist|cyberbraquage|stolen|diverted|detourne|frauduleuses|vol de \d|unauthorized transfers/],
 ['Data exposure',/breach|data leaks?|fuite de donnees|filtracion de datos|vazamento de dados|datenleck|kebocoran data|情報漏洩|数据泄露/],
 ['Disruption',/disruption|ddos|outage|unavailability|suspendus|gangguan/],
 ['Cyber incident',/cyber ?attack|cyberattaque|piratage|cyberangriff|hackerangriff|ciberataque|ataque cibernetico|(?:serangan|insiden) siber|サイバー攻撃|網路攻擊|网络攻击|hacked|security incident|cyber incident/]
]
function amount(text){
 const m=text.toLowerCase().match(/(\$|€|usd|eur)\s*([\d,.]+)\s*(million|m\b)?|([\d,.]+)\s*millions?\s*(?:d['’])?(euros?|dollars?|usd|eur)/)
 if(!m)return ''
 const n=Number((m[2]||m[4]).replaceAll(',',''))*(m[3]||m[4]?1e6:1)
 return Number.isSafeInteger(n)&&n>0?(/€|eur/.test(m[1]||m[5])?'EUR':'USD')+n:''
}
export function classify(item){
 const text=item.data.note_tweet?.text||item.data.text
 if(typeof text!=='string')return null
 const s=norm(text.slice(0,12000).replace(/https?:\/\/\S+/g,' '))
 const tags=(item.matching_rules||[]).map(x=>x.tag||'')
 const handle=tags.find(t=>t.startsWith('bxe.notice.'))?.slice(11)
 const sender=bankAccounts.get(handle)
 const bank=sender||identify(s)||''
 const named=!!bank
 const country=/\bfrench\b|\bfrance\b/.test(s)?'FR':/\baustralia/.test(s)?'AU':''
 const context=/heightened alert|cash on hand|emergency cash|encryption standards|\d+ banks in \d+ countries|disclosed cyberattacks/.test(s)
 const category=categories.find(([,r])=>r.test(s))?.[0]
 const caution=/precaution|safeguard|safety measure|mbbalert|keselamatan|maintenance/.test(s)
 const routine=/scheduled maintenance|planned maintenance/.test(s)&&!/cyber|security incident|precaution|siber/.test(s)
 const follow=/prejudice|mis(?:es)? en examen|parquet|recover(?:ed|y)|losses|arrested/.test(s)
 if(routine||/\b(food|blood|river|power|seed) bank|crypto giveaway|airdrop|buy now|join my telegram/.test(s))return null
 if(!named&&!context&&!/\b(banks?|banking|atms?|bancos?|banques?|banken|perbankan|credit union)\b|銀行|银行/.test(s))return null
 if(!context&&!category&&!caution&&!follow&&!/fraud/.test(s))return null
 const disputed=/denies|no evidence|no (?:data )?breach|not hacked|unfounded|hoax|dement|rumou?r|simulation|hypothetical/.test(s)
 const ai=!/\b(ai|artificial intelligence|deepfake|intelligence artificielle|inteligencia artificial|ia)\b/.test(s)?'No AI mention':
  /no evidence|denies|not (?:using|used)|unconfirmed/.test(s)?'AI disputed':
  /defen[cs]e|prevent|protect|detect/.test(s)?'Possible defensive AI':'AI mentioned · unverified'
 const lane=context?'Context':disputed?'Check claim':caution?'Service notice':!named?'Unverified lead':follow?'Possible update':'Bank lead'
 const kind=context?'Sector context':caution?'Service notice':category||'Investigation'
 const source=sender?'Bank account':tags.includes('bxe.news')?'News account':'Public report'
 const money=amount(text)
 const description=lane==='Service notice'?'A service precaution has been reported. This alone does not establish a breach.':
  lane==='Check claim'?'The reported incident is disputed. Check the latest statement before drawing conclusions.':
  lane==='Possible update'?'New reporting may update an earlier incident. The impact remains under review.':
  'We are checking a report concerning '+kind.toLowerCase()+'. The scope and cause remain unverified.'
 const draft=context||!named?'':bank+' · '+description+(ai==='AI mentioned · unverified'?' AI involvement has not been verified.':'')
 return {bank,country,kind,lane,source,ai,money,draft}
}
const DAY=86400000
export function initLeads(sql){
 sql.exec('CREATE TABLE IF NOT EXISTS x_once(singleton INTEGER PRIMARY KEY CHECK(singleton=1),issued INTEGER NOT NULL,started INTEGER NOT NULL);CREATE TABLE IF NOT EXISTS x_leads(root TEXT PRIMARY KEY,post TEXT,group_id TEXT,seen INTEGER,body TEXT);CREATE INDEX IF NOT EXISTS x_lead_time ON x_leads(seen);CREATE TABLE IF NOT EXISTS x_meter(start INTEGER PRIMARY KEY,n INTEGER)')
}
function groupsTogether(a,b){
 if(['Context','Check claim'].includes(a.lane)||['Context','Check claim'].includes(b.lane)||a.kind!==b.kind)return false
 if(a.money&&b.money&&a.money!==b.money)return false
 if(a.bank&&b.bank)return a.bank===b.bank && (a.kind!=='Cyber incident'||!!a.money)
 return !!(a.country&&a.country===b.country&&a.money&&a.money===b.money)
}
export function ingest(sql,item,now){
 const d=item.data,root=d.edit_history_tweet_ids?.[0]||d.id
 if(!/^\d{1,22}$/.test(root)||!/^\d{1,22}$/.test(d.id))return
 const old=sql.exec('SELECT post,group_id FROM x_leads WHERE root=?',root).toArray()[0]
 if(old&&BigInt(old.post)>=BigInt(d.id))return
 const lead=classify(item)
 if(!lead){
  if(old)sql.exec('DELETE FROM x_leads WHERE root=?',root)
  return
 }
 const prior=sql.exec('SELECT group_id,body FROM x_leads WHERE seen>? AND root<>? ORDER BY seen DESC LIMIT 250',now-2*DAY,root).toArray()
 // A vague report cannot join two named banks via an intermediate unnamed match.
 const related=prior.find(x=>groupsTogether(lead,JSON.parse(x.body))&&
  !prior.some(y=>y.group_id===x.group_id&&lead.bank&&JSON.parse(y.body).bank&&JSON.parse(y.body).bank!==lead.bank))
 sql.exec('INSERT OR REPLACE INTO x_leads VALUES(?,?,?,?,?)',root,d.id,related?.group_id||(old?d.id:root),now,JSON.stringify(lead))
}
export function privateGroups(sql,now=Date.now()){
 const groups=new Map()
 for(const row of sql.exec('SELECT * FROM x_leads WHERE seen>? ORDER BY seen DESC LIMIT 500',now-7*DAY).toArray()){
  const lead=JSON.parse(row.body)
  let group=groups.get(row.group_id)
  if(!group){
   group={...lead,seen:row.seen,links:[],claims:[]}
   groups.set(row.group_id,group)
  }
  if(!group.bank&&lead.bank)Object.assign(group,lead)
  group.links.push('https://x.com/i/status/'+row.post)
  if(!group.claims.includes(lead.ai))group.claims.push(lead.ai)
 }
 return [...groups.values()].slice(0,40)
}
export function purge(sql,now=Date.now()){
 sql.exec('DELETE FROM x_leads WHERE seen<?',now-7*DAY)
 sql.exec('DELETE FROM x_meter WHERE start<?',now-32*DAY)
}
