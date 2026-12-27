import {siteObservation} from './site-observation.mjs'
import {reportPlaces} from '../report-places.mjs'
import {accessBanks} from '../account-access.mjs'
import {observation} from '../report-evidence.mjs'
import {marketFacts,marketSummary} from '../market-brief.mjs'
import {alertPlace,spectator} from './spectator.mjs'
import {researchBanks} from '../bank-coverage.mjs'
import {financeTarget,financialDecision} from '../finance-coverage.mjs'
import {disclosure} from '../x-evidence.mjs'
import {fallback} from './editor.mjs'
import {formatDraft} from '../draft-format.mjs'
import {worthy,limitRestriction} from './screen.mjs'
import {banks} from '../signals.mjs'
import {bankAccounts,bankAuthor} from './x-rules.mjs'
import {exactByline,authorOf,verifiedSource} from '../source-identity.mjs'
const norm=value=>String(value||'').normalize('NFKD').toLowerCase().replace(/(\p{Script=Latin})\p{M}+/gu,'$1').normalize('NFC').replace(/\p{Cf}/gu,'').replace(/[αа]/g,'a').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
const aliases=[...banks,...researchBanks,...[...bankAccounts.values()].map(name=>[name,'']),['Crédit Mutuel Arkéa','FR','Arkéa'],['Maybank','MY','Maybank2u'],['Commonwealth Bank','AU','CommBank'],['Westpac','AU'],['Nationwide','GB','Nationwide Building Society']]
 .flatMap(([bank,,...names])=>[bank,...names].map(a=>[norm(a),bank])).sort(([a],[b])=>b.length-a.length)
function mentions(s,a){
 return /[一-鿿]/u.test(a)?s.includes(a):(' '+s+' ').includes(' '+a+' ')
}
function identify(s){
 return aliases.find(([a])=>mentions(s,a))?.[1]
}
const transferPause=/\b(?:(?:suspended|halted|paused) (?:online )?(?:(?:funds?|money) )?transfers|transfers (?:suspended|halted)|suspended (?:digital|internet) banking)\b/
const transactionReport=/\bunauthori[sz]ed (?:transactions|transfers)\b/
const categories=[
 ['Ransomware',/ransomware|rancongiciel/],
 ['Theft',/heist|cyberbraquage|stolen|diverted|detourne|frauduleuses|vol de \d/],
 ['Data exposure',/breach|data leaks?|leaked (?:records|data)|database (?:leak|for sale)|customer records for sale|fuite de donnees|filtracion de datos|vazamento de dados|datenleck|kebocoran data|情報漏洩|数据泄露/],
 ['Disruption',/disruption|ddos|outage|unavailability|suspendus|gangguan/],
 ['Cyber incident',/cyber ?attack|cyberattaque|piratage|cyberangriff|hackerangriff|ciberataque|ataque cibernetico|(?:serangan|insiden) siber|サイバー攻撃|網路攻擊|网络攻击|hacked|security incident|cyber incident/]
]
function amount(text){
 const m=text.toLowerCase().match(/(\$|€|usd|eur)\s*([\d,.]+)\s*(million|m\b)?|([\d,.]+)\s*millions?\s*(?:d['’])?(euros?|dollars?|usd|eur)/)
 if(!m)return ''
 const n=Number((m[2]||m[4]).replaceAll(',',''))*(m[3]||m[4]?1e6:1)
 return Number.isSafeInteger(n)&&n>0?(/€|eur/.test(m[1]||m[5])?'EUR':'USD')+n:''
}
// A report can name a bank by handle and later mention its regulator.
// Only resolve handles that are the grammatical subject of a disclosure.
// This never supplies a source, byline or trust decision.
export function disclosureSubject(text){
 const m=text.replace(/https?:\/\/\S+/g,' ').match(/(?:^|\s)@(\w{1,15}) (?:has )?(?:now )?(?:officially )?(?:confirmed|disclosed|acknowledged|reported) (?:an? |its )?(?:cyber(?:security)? incident|data breach|cyberattack|ransomware attack)\b/i)
 if(m)return [...bankAccounts].find(([key])=>key.toLowerCase()===m[1].toLowerCase())?.[1]
}
export function classify(item){
 if(item.data.in_reply_to_user_id||item.data.referenced_tweets?.some(t=>['replied_to','retweeted'].includes(t.type)))return null
 const text=item.data.note_tweet?.text||item.data.text
 if(typeof text!=='string')return null
 const s=norm(text.slice(0,12000).replace(/https?:\/\/\S+/g,' '))
 const tags=(item.matching_rules||[]).map(x=>x.tag||'')
 const handle=bankAuthor(item)
 const sender=bankAccounts.get(handle)
 // A payment network is not the Peruvian bank named Interbank.
 const bank=sender||disclosureSubject(text)||identify(s.replace(/\binterbank (?=payments?|network|transfers?|system)/g,''))||''
 const named=!!bank
 const country=/\bfrench\b|\bfrance\b/.test(s)?'FR':/\baustralia/.test(s)?'AU':''
 const context=/heightened alert|cash on hand|emergency cash|encryption standards|\d+ banks in \d+ countries|disclosed cyberattacks/.test(s)
 const target=financeTarget(s)
 const pause=transferPause.test(s),transactions=transactionReport.test(s)
 const category=categories.find(([,r])=>r.test(s))?.[0]||(transactions?'Investigation':pause?'Disruption':null)
 const caution=limitRestriction(text)||/precaution|safeguard|safety measure|mbbalert|keselamatan|maintenance/.test(s)
 const routine=/scheduled maintenance|planned maintenance/.test(s)&&!/cyber|security incident|precaution|siber/.test(s)
 const follow=/prejudice|mis(?:es)? en examen|parquet|recover(?:ed|y)|losses|\barrest(?:ed|s)?\b/.test(s)
 if(routine||/\b(food|blood|river|power|seed) bank|crypto giveaway|airdrop|buy now|join my telegram/.test(s))return null
 if(!named&&!context&&!target&&!/\b(banks?|banking|atms?|bancos?|banques?|banken|perbankan|credit union)\b|銀行|银行/.test(s))return null
 if(!context&&!category&&!caution&&!follow&&!/fraud|cybersecurity incident|unauthori[sz]ed access/.test(s))return null
 const disputed=/denies|no evidence|no (?:data )?breach|not hacked|unfounded|hoax|dement|rumou?r|simulation|hypothetical/.test(s)
 const ai=!/\b(ai|artificial intelligence|deepfake|intelligence artificielle|inteligencia artificial|ia)\b/.test(s)?'No AI mention':
  /no evidence|denies|not (?:using|used)|unconfirmed/.test(s)?'AI disputed':
  /defen[cs]e|prevent|protect|detect/.test(s)?'Possible defensive AI':'AI mentioned · unverified'
 const lane=context?'Context':disputed?'Check claim':caution?'Service notice':!named?'Unverified lead':follow?'Possible update':'Bank lead'
 const kind=context?'Sector context':caution?'Service notice':category||'Investigation'
 const source=sender?'Bank account':(exactByline(tags)||tags.includes('k2t.news')||tags.includes('k2t.press')||tags.includes('k2t.bankwire')||tags.includes('k2t.darkweb'))?'News account':'Public report'
 const money=amount(text)
 const description=lane==='Service notice'?'A service precaution has been reported. This alone does not establish a breach.':
  lane==='Check claim'?'The reported incident is disputed. Check the latest statement before drawing conclusions.':
  lane==='Possible update'?'New reporting may update an earlier incident. The impact remains under review.':
  'We are checking a report concerning '+kind.toLowerCase()+'. The scope and cause remain unverified.'
 const draft=context||!named?'':bank+' · '+description+(ai==='AI mentioned · unverified'?' AI involvement has not been verified.':'')
 if(target&&!named&&!context)return {bank:'',country,kind,lane:'Financial services',source,ai,money,draft:'',sector:target.sector,firm:target.key}
 // Keep a report covering two different banks distinct from a single-bank
 // alert. Avoid storing post text or collapsing separate material updates.
 const transferKey=named&&(pause||transactions)?
  [bank,pause,transactions,...names(s,bank)].join('|'):undefined
 return {bank,country,kind,lane,source,ai,money,draft,transferKey}
}
const DAY=86400000
export function initLeads(sql){
 sql.exec('CREATE TABLE IF NOT EXISTS x_once(singleton INTEGER PRIMARY KEY CHECK(singleton=1),issued INTEGER NOT NULL,started INTEGER NOT NULL);CREATE TABLE IF NOT EXISTS x_leads(root TEXT PRIMARY KEY,post TEXT,group_id TEXT,seen INTEGER,body TEXT);CREATE INDEX IF NOT EXISTS x_lead_time ON x_leads(seen);CREATE TABLE IF NOT EXISTS x_meter(start INTEGER PRIMARY KEY,n INTEGER)')
}
// Preserve a sorted set of institutions. Longest names consume their spans
// first so State Bank of India never becomes a second Bank of India hit.
export function names(text,bank){
 let rest=' '+norm(text.replace(/https?:\/\/\S+/g,' '))+' '
 const found=new Set()
 for(const [alias,canonical] of aliases){
  const needle=/[一-鿿]/u.test(alias)?alias:' '+alias+' '
  if(rest.includes(needle)){
   found.add(canonical)
   rest=rest.replaceAll(needle,' ')
  }
 }
 if(!found.size&&bank)found.add(bank)
 return [...found].sort()
}
function cluster(lead,text){
 const institutions=names(text,lead.bank)
 const t=norm(text)
 const family=/ransomware|rancongiciel/.test(t)?'ransom':
  /\bddos\b|denial of service/.test(t)?'ddos':
  /transfers?|transactions?|payee|beneficiar|qr payments?|mobile banking|internet banking/.test(t)?'payments':
  /data (?:leak|breach|exposure)|records leaked/.test(t)?'data':
  /\bheist\b|stolen funds/.test(t)?'theft':lead.kind
 const change=/\b(restored|resumed|reopened|back online)\b/.test(t)?'restored':
  /\b(denied|denies|correction|retracted)\b/.test(t)?'correction':
  /\b(arrest(?:ed|s)?|charged|indicted)\b/.test(t)?'arrest':
  /\b(confirmed|confirms)\b/.test(t)&&lead.review==='UPDATE'?'confirmed':''
 const scope=t.match(/\b(\d{2,}) (customers|accounts|records|clients)\b/)?.[0]||''
 return {institutions,family,change,scope}
}
function groupsTogether(a,b){
 if(a.access||b.access)return !!(a.access&&b.access&&a.access.join('|')===b.access.join('|'))
 if(a.review==='MARKET'||b.review==='MARKET')return a.review===b.review&&a.market?.issuer===b.market?.issuer&&a.market?.year===b.market?.year
 if(a.review==='NATIONAL'||b.review==='NATIONAL')return a.review===b.review&&a.cc===b.cc
 if(a.disclosure||b.disclosure)return false
 // A verified confirmation is a new development even if the amount and
 // the review lane are unchanged. A repeat of either still shares its ID.
 const confirmsFigure=x=>!x.backup&&/\bconfirms\b/i.test(x.copy?.text)&&/\d/.test(x.copy?.text)
 if(confirmsFigure(a)!==confirmsFigure(b))return false
 if(a.sector||b.sector)return !!(a.sector&&b.sector&&a.firm&&a.firm===b.firm&&a.review===b.review&&a.money===b.money&&a.event?.change===b.event?.change)
 if(worthy(a.review)!==worthy(b.review))return false
 if(['Context','Check claim'].includes(a.lane)||['Context','Check claim'].includes(b.lane))return false
 if(a.money&&b.money&&a.money!==b.money)return false
 if(a.bank&&b.bank&&worthy(a.review)){
  const x=a.event||cluster(a,a.copy?.text||''),y=b.event||cluster(b,b.copy?.text||'')
  if(!x.institutions.length||x.institutions.join('|')!==y.institutions.join('|'))return false
  if(a.review!==b.review||x.change!==y.change||(x.scope&&x.scope!==y.scope)||(a.money&&!b.money))return false
  if(x.family===y.family)return true
  return [x.family,y.family].every(f=>['Cyber incident','payments','Disruption','Investigation','Service notice'].includes(f))
 }
 if(a.kind!==b.kind)return false
 if(a.transferKey||b.transferKey)return !!(a.transferKey&&a.transferKey===b.transferKey&&a.review===b.review)
 if(a.bank&&b.bank)return a.bank===b.bank && (a.kind!=='Cyber incident'||!!a.money)
 return !!(a.country&&a.country===b.country&&a.money&&a.money===b.money)
}
export function ingest(sql,item,now,decision,copy){
 const d=item.data,root=d.edit_history_tweet_ids?.[0]||d.id
 if(!/^\d{1,22}$/.test(root)||!/^\d{1,22}$/.test(d.id))return
 if(d.in_reply_to_user_id||d.referenced_tweets?.some(t=>['replied_to','retweeted'].includes(t.type)))return
 const old=sql.exec('SELECT post,group_id,body FROM x_leads WHERE root=?',root).toArray()[0]
 if(old&&BigInt(old.post)>=BigInt(d.id))return
 const previous=old&&JSON.parse(old.body)
 let lead=classify(item)
 const place=alertPlace(item)
 if(decision==='ACCESS'){
  const access=accessBanks(d.note_tweet?.text||d.text||'')
  if(!access||!Number.isFinite(Date.parse(d.created_at))||Date.parse(d.created_at)<=now-DAY||Date.parse(d.created_at)>now+30000)return
  lead={access,bank:access[0],kind:'Disruption',lane:'Service notice',source:'Public report',ai:'No AI mention',draft:''}
 }
 if(decision==='MARKET'){
  const market=marketFacts(item,now),summary=marketSummary(market)
  if(!summary)return
  lead={market,bank:'',country:'',kind:'Sector context',lane:'Context',source:'News account',ai:'No AI mention',money:'',draft:''}
  copy=summary.copy
 }
 if(decision==='NATIONAL'){
  if(!place)return
  lead={bank:'',country:place.cc,cc:place.cc,place:place.subject,kind:'Sector context',lane:'Context',source:'News account',ai:'No AI mention',money:'',draft:''}
  if(!copy?.text?.includes(place.subject))copy=null
 }

 if(!lead&&decision){
  const sender=bankAccounts.get(bankAuthor(item))
  lead={bank:sender||'',country:'',kind:!worthy(decision)?'For review':decision==='NOTICE'?'Service notice':'Cyber incident',lane:decision==='UPDATE'?'Possible update':decision==='NOTICE'?'Service notice':'Unverified lead',source:sender?'Bank account':'Public report',ai:'No AI mention',money:'',draft:''}
 }
 if(lead&&decision){
  if(spectator(item)){lead.spectator=true;lead.source='News account'}
  const published=Date.parse(d.created_at)
  if(Number.isFinite(published)&&published<=now+30000){
   // A later edit must not move the same report into a new publication window.
   const original=root!==d.id&&root.length>=18?Number((BigInt(root)>>22n)+1288834974657n):now
   lead.published=Math.min(now,published,previous?.published??now,original)
  }
  if(!lead.access&&(financialDecision(decision)||lead.sector&&worthy(decision))){
   const target=financeTarget(d.note_tweet?.text||d.text||'')
   lead.bank=''
   lead.lane='Financial services'
   const payments=/\bpayments? (?:firms?|companies|institutions?|processors?|providers?)\b|第三方支付|支付(?:公司|机构|機構)/iu.test(d.note_tweet?.text||d.text||'')
   lead.sector=target?.sector||(payments?'Payment processor':'Financial services')
   lead.firm=copy?.firm||target?.key
   if(!financialDecision(decision))decision=decision==='UPDATE'?'FINANCE_UPDATE':'FINANCE'
  }
  lead.review=decision
  if(decision==='UNCLEAR')delete lead.money
  if(!lead.access&&!lead.sector&&!lead.market&&decision!=='NATIONAL')lead.disclosure=disclosure(item,decision,'k2t.notice.',now)
  if(lead.access||!worthy(decision))lead.draft=''
  else{
   // Keep explicit places before summarization drops them. Never reuse cc
   // (national warnings) or country (private grouping) for website pins.
   if(!lead.market&&decision!=='NATIONAL')lead.reportCountries=reportPlaces(d.note_tweet?.text||d.text)
   if(lead.sector&&copy&&!copy.firm)copy=null
   lead.copy=formatDraft(copy)?{label:copy.label,reason:copy.reason,text:copy.text}:fallback(lead)
   lead.backup=!formatDraft(copy)
   // Metadata from the matching stream rule only. Never take a byline
   // from a mention in the post, a quoted account, or generated text.
   const tags=item.matching_rules?.map(x=>x.tag)||[]
   const sender=bankAuthor(item)
   const author=authorOf(item)
   const handle=d.author_id&&item.includes?.users?.find(u=>u.id===d.author_id)?.username
   const byline=exactByline(tags)||verifiedSource(handle)||sender||author?.name|| (tags.includes('k2t.darkweb')?'DarkWebInformer':undefined)|| (bankAccounts.has(sender)?sender:lead.spectator?'spectatorindex':undefined)
   if(byline)lead.byline=byline
   if(author&&byline?.toLowerCase()===author.name.toLowerCase())lead.authorType=author.type
   if((lead.authorType||verifiedSource(byline)||bankAccounts.has(byline))&&!d.referenced_tweets?.length)lead.original=true
   if(!lead.backup&&!d.referenced_tweets?.length&&!lead.sector&&lead.published){
    const reporter=bankAccounts.has(byline)&&bankAccounts.get(byline)===lead.bank?byline:lead.spectator?'spectatorindex':''
    if(reporter)lead.reporter=reporter
    if(tags.some(t=>['k2t.news','k2t.press','k2t.bankwire','k2t.spectator'].includes(t))){
     // Only a reference to public reporting crosses the binding, never raw content.
     const urls=(d.note_tweet?.entities?.urls||d.entities?.urls||[])
     const u=urls.map(e=>e.expanded_url).find(v=>/^https:\/\/(?:www\.)?(?:reuters\.com|apnews\.com|bbc\.com|bloomberg\.com|cnbc\.com|therecord\.media|securityweek\.com|bleepingcomputer\.com|databreaches\.net|ft\.com)\/[a-z0-9_-]+\//i.test(v)&&v.length<512)
     if(u)lead.citation=u.split(/[?#]/)[0]
    }
   }
   lead.draft=formatDraft(lead.copy)?.tweet||''
  }
 }
 if(!lead){
  if(old)sql.exec('DELETE FROM x_leads WHERE root=?',root)
  return
 }
 if(worthy(decision)&&!lead.sector&&!lead.market)lead.event=cluster(lead,d.note_tweet?.text||d.text||'')
 // The private alert classifier has a smaller vocabulary (e.g. “stole”).
 // Recover a known target for the site without changing alert grouping.
 const siteBank=decision==='INCIDENT'&&!lead.bank&&!lead.sector&&identify(norm((d.note_tweet?.text||d.text||'').slice(0,12000).replace(/https?:\/\/\S+/g,' ')))
 const site=siteObservation(item,siteBank?{...lead,bank:siteBank}:lead,now)
 if(site)lead.site=site
 else if(previous?.site!==undefined)lead.site=null
 const evidence=observation(d,lead)
 if(evidence)lead.observation=evidence
 else if(old)lead.observation=null
 const prior=sql.exec('SELECT group_id,body,seen FROM x_leads WHERE seen>? AND root<>? ORDER BY seen DESC LIMIT 1000',now-2*DAY,root).toArray()
 const related=prior.find(row=>{
  const other=JSON.parse(row.body)
  if(!groupsTogether(lead,other))return false
  // Anchor the window at the first report, not the latest repeat.
  return !prior.some(r=>r.group_id===row.group_id&&
   (r.seen<now-DAY||(!lead.event&&lead.bank&&JSON.parse(r.body).bank&&JSON.parse(r.body).bank!==lead.bank)))
 })
 // A wording edit may be the only row in its group. Preserve that alert's
 // receipt even when there is no other root for the related search to find.
 const sameGroup=old&&(decision==='NATIONAL'||previous.backup===false&&groupsTogether(lead,previous))
 const group=lead.disclosure?d.id:sameGroup?old.group_id:related?.group_id||(old?d.id:root)
 sql.exec('INSERT OR REPLACE INTO x_leads VALUES(?,?,?,?,?)',root,d.id,group,now,JSON.stringify(lead))
}
export function privateGroups(sql,now=Date.now()){
 const groups=new Map()
 for(const row of sql.exec('SELECT * FROM x_leads WHERE seen>? ORDER BY seen DESC LIMIT 500',now-7*DAY).toArray()){
  const lead=JSON.parse(row.body)
  if(lead.review==='UNCLEAR'&&(lead.firm||lead.bank)&&reviewKinds.has(lead.kind))continue
  let group=groups.get(row.group_id)
  if(!group){
   const {observation,site,...details}=lead
   group={...details,seen:row.seen,links:[],claims:[]}
   groups.set(row.group_id,group)
  }
  if(worthy(lead.review))group.review=lead.review
  if(!group.bank&&lead.bank)Object.assign(group,lead)
  group.links.push('https://x.com/i/status/'+row.post)
  if(!group.claims.includes(lead.ai))group.claims.push(lead.ai)
 }
 return [...groups.values()].slice(0,40)
}
export function purge(sql,now=Date.now()){
 sql.exec('DELETE FROM x_leads WHERE seen<?',now-7*DAY)
 // The single claimed meter is cumulative, including across restarts and cleanup.
 sql.exec('DELETE FROM x_meter WHERE start<? AND start NOT IN (SELECT started FROM x_once)',now-32*DAY)
}

// High-impact claims stay visible to the owner even after the last 40 groups
// roll off. Read the stored classifications only, so older held reports can
// surface without replaying a post or queuing a public story.
const reviewKinds=new Set(['Cyber incident','Ransomware','Theft','Disruption','Data exposure'])
export function reviewQueue(sql,now=Date.now()){
 const rows=sql.exec(`SELECT post,seen,body FROM x_leads WHERE seen>? AND seen<=?
  AND json_extract(body,'$.review')='UNCLEAR'
  AND json_extract(body,'$.kind') IN ('Cyber incident','Ransomware','Theft','Disruption','Data exposure')
  AND (json_extract(body,'$.firm') IS NOT NULL OR length(json_extract(body,'$.bank'))>0)
  ORDER BY seen DESC LIMIT 300`,now-DAY,now).toArray()
 const targets=new Map()
 for(const {post,seen,body} of rows){
  const {sector,firm,bank,kind,published,ai}=JSON.parse(body)
  const target=bank||firm
  if(!target||!/^\d+$/.test(post)||published&&published<=now-DAY)continue
  const key=target+'|'+kind
  if(!targets.has(key))targets.set(key,{target,sector:sector||'Bank',kind,seen,links:[],ai})
  targets.get(key).links.push('https://x.com/i/status/'+post)
 }
 return [...targets.values()].sort((a,b)=>b.links.length-a.links.length||b.seen-a.seen).slice(0,40)
}
