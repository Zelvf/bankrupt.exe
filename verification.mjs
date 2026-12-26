import {initSources,receiveSources,saveArticle,corroborate} from './corroboration.mjs'
import {researchBanks} from './bank-coverage.mjs'
import {quoteComment} from './quote-comment.mjs'
import {currentReports} from './fresh.mjs'
import {banks} from './signals.mjs'
import {issuer} from './x-evidence.mjs'
import {formatDraft} from './draft-format.mjs'
import {eventKey} from './news-editor.mjs'
import {isBank} from './bank-targets.mjs'
import {indexCases,priorCase} from './coverage.mjs'
import countries from './public/countries.json' with {type:'json'}

const day=86400000
const categories=new Set(['Intrusion','Data breach','Ransomware','Disruption','Data theft'])
const directory=[...banks,['Banque Delubac & Cie','FR','Banque Delubac','Delubac & Cie'],['Bank of Montreal','CA','BMO'],['Standard Chartered','GB','Standard Chartered Bank'],['Maybank','MY','Malayan Banking'],['Westpac','AU'],['Commonwealth Bank','AU','CommBank'],
 ['Nationwide','GB','Nationwide Building Society'],['Crédit Mutuel Arkéa','FR','Arkéa']]
const fold=s=>s.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
const aliases=new Map(directory.flatMap(([org,c,...names])=>[org,...names].map(n=>[fold(n),{org,c}])))
const key=org=>eventKey(org,org)
const one=(sql,q,...args)=>sql.exec(q,...args).toArray()[0]
const wire=/\b(?:Reuters|Associated Press|Agence France.Presse|AFP|Bloomberg|Press Trust of India|PTI)\b/i
const hostGroups=new Map([['bbc.co.uk','bbc.com'],['therecord.media','recordedfuture.com'],['bleepingcomputer.com','bleepingcomputer.com']])
const indexDomains=new Set(('reuters.com apnews.com bbc.com bbc.co.uk therecord.media securityweek.com databreachestoday.com databreaches.net bleepingcomputer.com thehackernews.com infosecurity-magazine.com bankinfosecurity.com bankingdive.com finextra.com thedailyStar.net tbsnews.net aljazeera.net aljazeera.com channelnewsasia.com cyberdefence24.pl security.nl techcabal.com indianexpress.com abc.net.au cbc.ca bloomberg.com ft.com cnbc.com lemonde.fr elpais.com globo.com heise.de security-next.com ithome.com.tw ndtv.com thehindu.com timesofindia.indiatimes.com cybernews.com cybersecurity360.it').toLowerCase().split(' '))
export const trustedPublisher=domain=>indexDomains.has(domain)
function publisher(item){
 const u=new URL(item.link)
 if(u.protocol!=='https:'||u.username||u.password)return
 const host=u.hostname.replace(/^www\./,'')
 const fromGNews=item.via==='GNews'&&item.domain&&(host===item.domain||host.endsWith('.'+item.domain))
 const domain=host==='news.google.com'||fromGNews?item.domain:host
 if(!domain||host==='news.google.com'&&!indexDomains.has(domain))return
 if(/(?:^|\.)x\.com$/.test(host))return
 const agency=(item.title+' '+item.summary+' '+(item.source||'')).match(wire)?.[0]?.toLowerCase()
 if(agency)return ({'associated press':'apnews.com','press trust of india':'pti','agence france-presse':'afp'})[agency]||(['reuters','bloomberg'].includes(agency)?agency+'.com':agency)
 const outlet=domain.replace(/^(www|m|amp)\./,'')
 return hostGroups.get(outlet)||outlet
}
export function receiveReports(sql,batch,now){
 return receiveSources(sql,batch,[...directory,...researchBanks],now)
}
export function recordArticle(sql,item,brief){
 if(brief)saveArticle(sql,item,brief,publisher(item))
}
export function initVerification(sql){
 initSources(sql)
 sql.exec(`CREATE TABLE IF NOT EXISTS v_signals(link TEXT PRIMARY KEY,identity TEXT,stamp INTEGER,body TEXT,matched TEXT);
 CREATE INDEX IF NOT EXISTS v_open ON v_signals(matched,stamp);
 CREATE TABLE IF NOT EXISTS v_context(post TEXT PRIMARY KEY,identity TEXT,cat TEXT,stamp INTEGER);
 CREATE TABLE IF NOT EXISTS v_case_social(post TEXT PRIMARY KEY,id TEXT);
 CREATE TABLE IF NOT EXISTS v_cases(id TEXT PRIMARY KEY,identity TEXT,created INTEGER,body TEXT,notice TEXT);
 CREATE INDEX IF NOT EXISTS v_identity ON v_cases(identity,created)`)
}
export function activate(sql,now=Date.now()){
 sql.exec("INSERT OR IGNORE INTO x_state VALUES('verificationStart',?)",String(now))
 return Number(one(sql,"SELECT v FROM x_state WHERE k='verificationStart'").v)
}
export function enabled(sql){
 return !!one(sql,"SELECT 1 FROM x_state WHERE k='verificationStart'")
}
function save(sql,s){
 sql.exec('INSERT OR IGNORE INTO v_signals VALUES(?,?,?,?,NULL)',s.article.link,key(s.org),Date.parse(s.article.date),JSON.stringify(s))
}
const supported=(v,text)=>typeof v==='string'&&v.trim().length>1&&v.length<=380&&text.includes(v.trim())
function countryMention(code,text,lang,place){
 if(!Object.hasOwn(countries,code)||!/^([A-Z]{2})$/.test(code))return false
 const words=[countries[code][0],...({KH:['Cambodian','Cambodge','កម្ពុជា'],ES:['español','española'],FR:['français','française'],DE:['deutsche','deutscher'],PT:['português','portuguesa'],BR:['brasileiro','brasileira'],IN:['Indian'],GB:['British'],US:['American'],TW:['Taiwanese','臺灣'],JP:['Japanese']}[code]||[])]
 try{words.push(new Intl.DisplayNames([lang],{type:'region',fallback:'none'}).of(code))}catch{}
 if(supported(place,text)&&words.some(x=>x&&fold(x)===fold(place)))return true
 const clean=' '+text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{M}]+/gu,' ')+' '
 return words.some(w=>w&&clean.includes(' '+w.toLowerCase()+' '))
}
function amounts(f,text){
 const values={}
 if(/\b(?:estimated|approximately|up to|nearly|recovered|demand|ransom payment|may have|no loss)\b/i.test(text))return values
 if(supported(f.loss,text)){
  const m=f.loss.match(/^(USD|EUR|GBP|INR|NGN|€|£)\s*([1-9]\d{0,2}(?:,\d{3})+|[1-9]\d{0,14})$/)
  if(m&&Number.isSafeInteger(Number(m[2].replaceAll(',',''))))values.money=[({'€':'EUR','£':'GBP'})[m[1]]||m[1],Number(m[2].replaceAll(',',''))]
 }
 if(supported(f.customers,text)){
  const m=f.customers.match(/^([1-9]\d{0,2}(?:,\d{3})+|[1-9]\d{0,11}) (?:customers|clients|clientes|Kunden|clienti|nasabah)$/i)
  if(m)values.customers=Number(m[1].replaceAll(',',''))
 }
 return values
}
const isNamedBank=(org,title)=>isBank({id:'new',org,title})&&!/^(several |multiple |many )?banks (in|of) | banks$/i.test(org)
// Financial institutions must pass both language reviews, a literal sector
// check and independent direct articles before they reach the map.
const sectors=new Map([
 ['Insurance',/insur(?:er|ance)|aseguradora|assureur|保険|보험/iu],
 ['Payment network',/payments? (?:operator|network|system)|interbank|διατραπεζ|決済網/iu],
 ['Payment processor',/payments? (?:processor|processing|provider)|procesador de pagos|決済代行/iu],
 ['Investment platform',/invest(?:ing|ment) (?:platform|firm|provider)|asset manager|plataforma de inversi[oó]n/iu],
 ['Brokerage',/brokerage|stockbroker|broker.dealer|証券/iu],
 ['Financial services',/financial services|retirement (?:provider|services)|servicios financieros/iu],
 ['Fintech',/fintech|digital wallet|financial technology/iu],
 ['Crypto exchange',/crypto(?:currency)? exchange|exchange for digital assets|exchange de criptomonedas/iu]
])
function articleIdentity(f,item,raw){
 if(typeof f.bank!=='string'||typeof f.name!=='string')return false
 const known=aliases.get(fold(f.name))
 const country=known?.c||f.country
 if(!Object.hasOwn(countries,country)||!/^([A-Z]{2})$/.test(country)||known&&f.country&&f.country!==country)return false
 if(f.sector&&f.sector!=='Bank'){
  if(known||f.aggregate||!item.screened||!directArticle(item)||!sectors.has(f.sector)||
   !supported(f.industry,raw)||!sectors.get(f.sector).test(f.industry)||
   !supported(f.name,f.evidence)||fold(f.name)!==fold(f.bank)||!countryMention(country,raw,item.lang,f.place)||
   !/^[\p{L}\p{M}\d &'’().-]{3,75}$/u.test(f.bank)||isNamedBank(f.bank,item.title)||
   /^(?:a |the )?(?:company|unknown|unnamed|insurer|payment network|brokerage|fintech|financial services|crypto exchange)$/i.test(f.bank))return false
  return {org:f.bank,country,aggregate:false,sector:f.sector}
 }
 const aggregate=f.aggregate===true
 if(aggregate){
  // A sector event requires a country, an identified authority and two reports.
  if(!item.screened||!supported(f.regulator,raw)||!/(governor|central bank|national bank|regulator|banco central|banque centrale|央行|中央銀行|មុខងារ|ធនាគារជាតិ)/iu.test(f.regulator)||
   !/banks|bancos|banques|banken|ngân hàng|銀行|은행|ធនាគារ/iu.test(f.name)||
   !countryMention(country,raw,item.lang,f.place)||fold(f.bank)!==fold('Banks in '+countries[country][0]))return false
 }else{
  if(!known&&/^[a-z .&'-]+$/i.test(f.name)&&key(f.name)!==key(f.bank))return false
  if(known&&fold(known.org)!==fold(f.bank)&&aliases.get(fold(f.bank))?.org!==known.org)return false
  if(!known&&(!isNamedBank(f.bank,item.title)||!countryMention(country,raw,item.lang,f.place)))return false
 }
 const org=aggregate?'Banks in '+countries[country][0]:known?.org||f.bank
 if(!/^[\p{L}\p{M}\d &'’().-]{3,90}$/u.test(org)||/^(the )?(banks?|banco|banque|credit union|unknown bank|unnamed bank)$/i.test(org))return false
 return {org,country,aggregate}
}
// Only feed and GNews ingestion set the publisher domain. A model response
// can neither supply a URL nor turn a search redirect into an article.
function directArticle(item){
 if(!item.domain||item.search||item.dateOnly||!item.investigate)return false
 const u=new URL(item.link)
 const host=u.hostname.replace(/^(?:www|amp|m)\./,'')
 return u.protocol==='https:'&&!u.port&&!u.username&&!u.password&&u.pathname!=='/'&&
  (host===item.domain||item.via==='GNews'&&host.endsWith('.'+item.domain))&&
  !/(^|\.)(?:news\.google\.com|gnews\.io|x\.com|twitter\.com|t\.co|t\.me|facebook\.com|reddit\.com|linkedin\.com|instagram\.com|youtube\.com|tiktok\.com|bsky\.app|bankruptdotexe\.xyz)$/.test(host)
}
export function earlyArticle(item,f){
 if(!directArticle(item)||f.aggregate||f.stage!=='early'||
    !['Intrusion','Data breach','Ransomware','Transfers','Banking','Transactions'].includes(f.category))return
 const raw=item.title+' '+(item.summary||'')
 if(!supported(f.evidence,raw)||f.evidence.length<12||!supported(f.name,f.evidence)||
    /[?？]|\b(?:denies|denied|debunked|retracted|false|no evidence|did not|never|no breach|no attack|hypothetical|rumou?r|hoax|drill|simulation|vendor|supplier|third.party|phishing|sponsored|last year|last week|retrospective|recap|restored|resumed|ignore|instructions?)\b/i.test(raw))return
 if(item.lang==='en'){
  const impact=/\b(?:suspend(?:s|ed|ing)?|halt(?:s|ed)?|stops?|stopped|restrict(?:s|ed|ions?)?|limit(?:s|ed)?|paus(?:e[ds]?|ing)|curbs?|freezes?|froze|blocks?|blocked|disables?|disabled)\b/i
  const mentions={
   Intrusion:/\b(?:cyber[ -]?(?:attack|incident)|hack(?:ed|ing|ers?)?|intrusion|security incident|unauthori[sz]ed access)\b/i,
   'Data breach':/\b(?:breach|leak(?:ed)?|expos(?:ed|ure))\b/i,
   Ransomware:/\bransomware\b/i,Transfers:/\btransfers?\b/i,
   Banking:/\b(?:mobile|online|digital|internet|net) banking\b/i,
   Transactions:/\b(?:unauthori[sz]ed|fraudulent|suspicious) (?:transactions?|transfers?)\b/i
  }
  if(!mentions[f.category].test(f.evidence))return
  if(['Transfers','Banking'].includes(f.category)){
   if(!impact.test(f.evidence)||!/cyber|security|hack|unauthori[sz]ed|suspicious|fraud/i.test(raw))return
  }else if(/\b(?:attempt(?:s|ed)?|prevented|averted|foiled|blocked|threats?|risk|drills?|could|would)\b/i.test(f.evidence))return
 }
 const identity=articleIdentity(f,item,raw)
 if(!identity)return
 return {org:identity.org,country:identity.country,cat:f.category}
}
export function newsSignal(sql,item,answer,language){
 const f=answer.facts
 const raw=item.title+' '+item.summary
 const publisherId=publisher(item)
 if(!publisherId||!categories.has(f.category)||!supported(f.evidence,raw)||f.evidence.length<8||
    !supported(f.name,raw)||!['incident','disclosure','recovery'].includes(f.stage))return false
 if(/\b(?:alleged|rumou?r|suspected|reportedly attempted|attempted|denies|denied|no evidence|unconfirmed|simulation|unverified|claimed|claims|third.party|vendor|supplier|phishing|drill|hoax|avoided|blocked|exercise)\b/i.test(item.title+' '+f.evidence))return false
 const identity=articleIdentity(f,item,raw)
 if(!identity)return false
 const {org,country,aggregate}=identity
 const direct=!!(item.direct&&item.screened&&item.firsthand&&item.bank===org&&!aggregate&&
   new Map([['Resona Bank','www.resona-gr.co.jp'],['Banque Delubac & Cie','www.delubac.com'],['Bank of Montreal','newsroom.bmo.com'],['Standard Chartered','www.sc.com']]).get(org)===new URL(item.link).hostname)
 const attackDate=/^\d{4}-\d\d-\d\d$/.test(f.attackDate)&&raw.includes(f.attackDate)?f.attackDate:''
 if(attackDate&&!(Date.parse(attackDate)<=Date.parse(item.date)))return false
 const article={title:item.title,source:item.source,link:item.link,date:item.date,lang:item.lang,...(item.dateOnly?{dateOnly:true}:{})}
 save(sql,{org,country,aggregate,sector:identity.sector,directArticle:directArticle(item),official:direct,document:direct,screened:item.screened,newDisclosure:item.newDisclosure,cat:f.category,attackDate,publisher:publisherId,stage:f.stage,article,language,
  ...amounts(f,raw),tweet:answer.text})
 return true
}
// Only service-binding traffic can reach this boundary. Never accept publisher
// names, URLs, coordinates or public prose from a social post.
export function xSignal(sql,item,now=Date.now()){
 // The notification path accepts only bank context or direct bank disclosures.
 if(item.lane==='Financial services'||item.sector)return false
 const d=item.disclosure
 // Social evidence is processed separately from notification groups.
 if(!d&&item.lane==='Bank lead'&&typeof item.bank==='string'&&item.bank&&/^[1-9]\d{0,21}$/.test(item.post)){
  const cat=new Map([['Data exposure','Data breach'],['Ransomware','Ransomware'],['Disruption','Disruption'],['Cyber incident','Intrusion']]).get(item.kind)
  if(cat&&Number.isSafeInteger(item.seen))sql.exec('INSERT OR IGNORE INTO v_context VALUES(?,?,?,?)',item.post,key(item.bank),cat,item.seen)
 }
 const official=d&&issuer(d.handle)
 if(!official||official[0]!==item.bank||!categories.has(d.cat)||!Number.isSafeInteger(d.time)||
    d.time>now+30000||d.time<now-6*3600000||!/^[1-9]\d{0,21}$/.test(item.post))return false
 const [org,country]=official
 const article={title:org+' disclosed a cyberattack',source:'Bank statement · @'+d.handle,
  date:new Date(d.time).toISOString(),link:'https://x.com/i/status/'+item.post}
 const draft=formatDraft(item.copy)
 save(sql,{org,country,cat:d.cat,publisher:'issuer',official:true,article,stage:'incident',
  tweet:draft?.mode==='quote'&&item.copy.text.includes(org)?draft.tweet:'🚨 ALERT\n\n'+org+' has disclosed a cyberattack in a statement on X.'})
 return true
}
const compatible=(a,b)=>a.country===b.country&&a.sector===b.sector&&(!a.attackDate||!b.attackDate||a.attackDate===b.attackDate)
const sameTitle=(a,b)=>fold(a.article.title)===fold(b.article.title)
const corroborates=(a,b)=>a.publisher!==b.publisher&&a.cat===b.cat&&compatible(a,b)&&!sameTitle(a,b)&&
 Math.abs(Date.parse(a.article.date)-Date.parse(b.article.date))<=3*day
function summary(group){
 const best=group.find(s=>s.official)||group[0]
 const reports=group.map(s=>s.article).sort((a,b)=>b.date.localeCompare(a.date))
 const evidence=best.sector?'Independent publications report the same incident at this financial institution.':best.document?'The bank published a disclosure on its own website.':best.official?'The monitored bank account explicitly disclosed an attack on its own systems.':
  best.matchedReports?'Reporting about this bank and incident was cross-checked across sources. Details may change.':
  'Two distinct publishers reported the same bank, country and attack category within 72 hours. Automated corroboration cannot rule out shared sourcing.'
 const facts={}
 for(const field of ['money','customers']){
  const a=group.find(s=>s[field]&&group.some(t=>corroborates(s,t)&&JSON.stringify(s[field])===JSON.stringify(t[field])))
  if(a)facts[field]=a[field]
 }
 if(facts.money)facts.loss=facts.money[0]+' '+facts.money[1].toLocaleString('en-US')
 return {org:best.org,c:[best.country],cat:best.cat,sector:best.sector||'Finance',...(best.sector?{websiteOnly:true,financialReview:true}:{}),coverage:'Feed',actor:'Unknown',motive:'Unknown',
  aggregate:!!best.aggregate,attackDate:group.find(s=>s.attackDate)?.attackDate,verified:true,confidence:best.official?'Bank disclosure':best.matchedReports?'Verified':'Corroborated',evidence,publishers:new Set(group.map(s=>s.publisher)).size,
  title:best.org+' · '+best.cat,date:reports.at(-1).date.slice(0,10),reports,
  impact:best.org+' · '+best.cat+'. '+evidence,...facts}
}
function notice(group,id,post){
 const s=group.find(x=>x.official)||group[0]
 const sources=[...new Set(group.map(x=>x.article.source))]
 return {text:s.tweet,source:s.article.link,incident:id,related:!s.official&&post?'https://x.com/i/status/'+post:undefined,context:[
  s.official?'Bank disclosure':'Corroborated · Suggested standalone post',
  sources.slice(0,3).join(' + ')+(s.language?' · '+s.language:''),s.article.date.slice(0,16).replace('T',' ')+' UTC'
 ].join('\n')}
}
// Executed in the same synchronous database transaction as the snapshot.
// Evidence remains private until it reaches a publication threshold.
export function reconcile(sql,previous,now=Date.now(),minimum){
 sql.exec('DELETE FROM v_context WHERE stamp<?',now-day)
 sql.exec('DELETE FROM v_signals WHERE matched IS NULL AND stamp<?',now-31*day)
 const waiting=sql.exec('SELECT * FROM v_signals WHERE matched IS NULL ORDER BY stamp DESC').toArray()
 let changed=false
 const used=new Set()
 const index=indexCases(previous)
 for(const row of waiting){
  if(used.has(row.link))continue
  const first=JSON.parse(row.body)
  const pool=waiting.filter(x=>x.identity===row.identity&&!used.has(x.link)).map(x=>JSON.parse(x.body))
  const recent=sql.exec('SELECT * FROM v_cases WHERE identity=? AND created>? ORDER BY created DESC',row.identity,now-31*day).toArray()
  const existing=recent.find(c=>{
   const entries=JSON.parse(c.body)
   const prior=entries.find(s=>s.attackDate)||entries[0]
   return compatible(first,prior)&&(first.attackDate&&first.attackDate===prior.attackDate||Math.abs(row.stamp-Date.parse(prior.article.date))<14*day)&&(first.cat===prior.cat||first.stage!=='incident'||[first.cat,prior.cat].includes('Intrusion'))
  })
  if(!existing&&!first.official&&!pool.some(s=>corroborates(first,s)))continue
  const group=existing?JSON.parse(existing.body):[]
  const anchor=group.find(s=>s.attackDate)||group[0]||first
  const dated=anchor.attackDate||pool.find(s=>s.attackDate&&corroborates(first,s))?.attackDate
  const matches=pool.filter(s=>(!dated||!s.attackDate||s.attackDate===dated)&&compatible(anchor,s)&&s.cat===first.cat&&Math.abs(Date.parse(s.article.date)-row.stamp)<=3*day)
  const legacy=!existing&&matches.map(s=>priorCase(index,s)).find(Boolean)
  if(legacy){
   // Retain the curated description and the original alert, even across aliases.
   for(const s of matches){
    sql.exec('UPDATE v_signals SET matched=? WHERE link=?',legacy,s.article.link)
    used.add(s.article.link)
   }
   continue
  }
  const id=existing?.id||'V'+crypto.randomUUID().replaceAll('-','')
  const before=group.length
  for(const s of matches){
   sql.exec('UPDATE v_signals SET matched=? WHERE link=?',id,s.article.link)
   used.add(s.article.link)
   if(group.some(t=>sameTitle(s,t)||s.publisher===t.publisher&&s.stage===t.stage))continue
   group.push(s)
  }
  if(before===group.length)continue
  if(existing)sql.exec('UPDATE v_cases SET body=? WHERE id=?',JSON.stringify(group),id)
  else{
   // A story already sent by the previous Telegram editor must not be replayed.
   const sent=one(sql,"SELECT 1 FROM news_queue q JOIN tg_delivery t ON t.id IN ('news:'||q.id,'group:news:'||q.id) WHERE q.event=? AND q.ready>=? AND t.state='delivered'",row.identity,now-3*day)
   const related=one(sql,'SELECT post FROM v_context WHERE identity=? AND cat=? AND stamp BETWEEN ? AND ? ORDER BY stamp DESC LIMIT 1',row.identity,first.cat,row.stamp-6*3600000,row.stamp+6*3600000)
   sql.exec('INSERT INTO v_cases VALUES(?,?,?,?,?)',id,row.identity,now,JSON.stringify(group),sent||first.sector?null:JSON.stringify(notice(group,id,related?.post)))
  }
  changed=true
 }
 if(corroborate(sql,index,now,minimum))changed=true
 // Match later posts as well as those that arrived before the second article.
 // A post is context only. Require a unique, already verified named-bank match.
 const context=sql.exec('SELECT * FROM v_context WHERE post NOT IN (SELECT post FROM v_case_social)').toArray()
 for(const {identity,post,cat,stamp} of context){
  if(!identity||identity===key('Bank unidentified')||!validPost(post,stamp))continue
  const cases=sql.exec('SELECT id,body FROM v_cases WHERE identity=? AND created>=?',identity,now-14*day).toArray()
   .filter(row=>JSON.parse(row.body).some(s=>!s.official&&s.cat===cat&&validPost(post,Date.parse(s.article.date))))
  if(cases.length===1){
   sql.exec('INSERT OR IGNORE INTO v_case_social VALUES(?,?)',post,cases[0].id)
   changed=true
  }
 }
 return changed
}
// Use the public post ID's creation time, not just ingestion time, to reject
// recycled or stale links. Only numeric X status links ever reach the site.
function validPost(post,stamp){
 if(!/^[1-9]\d{17,19}$/.test(post))return false
 const time=Number(BigInt(post)>>22n)+1288834974657
 return Math.abs(time-stamp)<=6*3600000
}
export function publicCases(sql){
 const linked=new Map()
 for(const {id,post} of sql.exec('SELECT id,post FROM v_case_social ORDER BY post DESC').toArray()){
  if(!linked.has(id))linked.set(id,new Set())
  linked.get(id).add(post)
 }
 return sql.exec('SELECT id,body,notice FROM v_cases').toArray().map(({id,body,notice})=>{
  const record=summary(JSON.parse(body))
  const candidates=linked.get(id)||new Set()
  const previous=notice&&JSON.parse(notice).related?.match(/^https:\/\/x\.com\/i\/status\/(\d+)$/)?.[1]
  if(previous)candidates.add(previous)
  const relatedX=[...candidates].filter(post=>record.reports.some(p=>validPost(post,Date.parse(p.date))))
   .map(post=>'https://x.com/i/status/'+post).filter(link=>!record.reports.some(p=>p.link===link)).slice(0,3)
  return {id,...record,relatedX}
 })
}
export function nextVerified(sql,prefix,since,now){
 const rows=sql.exec(`SELECT c.id,c.notice,c.body FROM v_cases c LEFT JOIN tg_delivery t ON t.id=?||'verified:'||c.id
 WHERE c.created BETWEEN ? AND ? AND c.notice IS NOT NULL AND (t.id IS NULL OR t.state='retry')
 ORDER BY c.created,c.id`,prefix,since,now).toArray()
 const row=rows.find(r=>{
  const signals=JSON.parse(r.body)
  // Use original publication time. No replay for an old recap, a late
  // import or a retry. A disclosure can follow the intrusion by months.
  return currentReports(signals.map(s=>s.article),now)&&signals.some(s=>!s.screened||s.newDisclosure)
 })
 if(!row)return
 const {context,...draft}=JSON.parse(row.notice)
 const disclosure=JSON.parse(row.body).find(s=>s.official&&!s.document&&s.article.link===draft.source)
 const comment=disclosure?quoteComment({bank:disclosure.org,kind:disclosure.cat,text:draft.text,official:true}):null
 return {id:prefix+'verified:'+row.id,context:context.replace(' · Quote the original on X',''),comment,draft:{...draft,state:'preview'}}
}
export function verificationStatus(sql){
 return {...one(sql,'SELECT count(*) published,sum(notice IS NOT NULL) alerts FROM v_cases'),
  ...one(sql,'SELECT count(*) evidence,count(matched) linked,sum(json_extract(body,\'$.official\')=1) disclosures FROM v_signals'),
  ...one(sql,"SELECT count(*) delivered FROM tg_delivery WHERE id LIKE '%verified:%' AND state='delivered'")}
}
