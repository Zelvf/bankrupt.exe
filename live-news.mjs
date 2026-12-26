import {reportPlaces} from './report-places.mjs'
import {chinaPayments,chinaPaymentPosts} from './china-payments.mjs'
import {broadCoverage,incidentHeadline} from './feed-headline.mjs'
import {accessUpdates} from './account-access.mjs'
import {reportTopic} from './report-topic.mjs'
import {appendEarly} from './early-reports.mjs'
import {banks} from './signals.mjs'
import {researchBanks} from './bank-coverage.mjs'
import {bankAccounts} from './x-rules.mjs'
import {handleOf,verifiedSource,institutional} from './source-identity.mjs'
import countries from './public/countries.json' with {type:'json'}
import {DAY} from './fresh.mjs'
import {safeSource} from './weekly.mjs'

// Only permit known names. A mention is not an attribution of responsibility
// or evidence that this institution was the target of an attack.
const institutions=[...banks,...researchBanks].map(([name,cc])=>[name,cc]).filter(([name])=>name!=='Interbank')
 .sort(([a],[b])=>b.length-a.length)
function topic(r,places){
 if(countries[r.cc])return [countries[r.cc][0],r.cc]
 const text=r.summary||''
 if(!r.bank&&places.length===1&&places[0]==='KH'&&/\b(?:cambodian banks?|banks? in cambodia|khqr)\b/i.test(text))return ['Cambodian banks','KH']
 if(/\bDIAS\b/.test(text)&&/IBAN|Greece|Greek|interbank|IRIS/i.test(text))return ['DIAS','GR']
 if(r.bank)return [r.bank,institutions.find(([name])=>name===r.bank)?.[1],true]
 if(!r.sector){
  const match=institutions.find(([name])=>text.includes(name))
  if(match)return [...match,true]
 }
 for(const name of ['Praemium','Powerwrap','BankID','Swish','DIAS','Stripe','Mastercard','PayPal','Worldpay','Paystack']){
  if(text.split(/[^a-zA-Z]+/).includes(name))return [name]
 }
 return [r.sector||'Banking']
}
function subject(r){
 if(r.cc)return 'National cyber alert'
 if(r.lane==='Check claim')return 'Disputed account'
 if(r.lane==='Possible update')return 'Follow-up report'
 const text=r.summary||''
 if(/\b(?:denies|denied|refutes|no evidence of)\b/i.test(text))return 'Response to a claim'
 if(/\b(?:cap|caps|limits?|restrictions?)\b/i.test(text)&&/transfer|payment/i.test(text))return 'Transfer limits'
 if(/\b(?:restored|resumed|reopened)\b/i.test(text))return 'Service recovery'
 if(/DDoS|denial.of.service/i.test(text))return 'Denial of service'
 if(/transfer|payment/i.test(text)&&/suspend|halt|paus|block|freez|disrupt/i.test(text))return 'Payment disruption'
 if(/unauthori[sz]ed transactions?|suspicious transactions?/i.test(text))return 'Transaction investigation'
 if(/ransomware/i.test(text))return 'Ransomware'
 // A broad theft keyword can also occur in a denial, or refer to data.
 if(r.kind==='Theft')return /expos|personal data|phone numbers|IBAN/i.test(text)?'Data security':'Financial security'
 return r.kind||'Security report'
}
// The public feed gets public headlines, category labels and links. Never
// return raw X posts, private Telegram copy, internal scores or recipients.
export function updatesForNews(sql,now=Date.now()){
 const updates=accessUpdates(sql,now)
 const rows=sql.exec(`SELECT a.post,a.seen,
  json_extract(c.body,'$.edited') AS edited,json_extract(c.body,'$.label') AS draftLabel,json_extract(c.body,'$.reason') AS reason,
  json_extract(c.body,'$.text') AS summary,json_extract(c.body,'$.kind') AS kind,json_extract(c.body,'$.lane') AS lane,
  json_extract(c.body,'$.cc') AS cc,json_extract(c.body,'$.bank') AS bank,
  json_extract(c.body,'$.reportCountries') AS reportCountries,
  json_extract(c.body,'$.sector') AS sector,json_extract(c.body,'$.published') AS published,
  json_extract(c.body,'$.market.issuer') AS issuer,json_extract(c.body,'$.market.year') AS outlook,
  json_extract(c.body,'$.authorType') AS authorType,json_extract(c.body,'$.byline') AS byline,json_extract(c.body,'$.reporter') AS reporter,json_extract(c.body,'$.spectator') AS spectator
  FROM research_alerts a LEFT JOIN alert_copy c USING(gid)
  WHERE a.seen>? AND a.seen<=? AND NOT EXISTS(SELECT 1 FROM v_case_social WHERE post=a.post)
  AND NOT EXISTS(SELECT 1 FROM v_signals WHERE link='https://x.com/i/status/'||a.post AND matched IS NOT NULL)
  ORDER BY a.seen DESC`,now-DAY,now).toArray()
 for(const r of rows){
  if(!/^[1-9]\d{0,21}$/.test(r.post))continue
  const posted=Number((BigInt(r.post)>>22n)+1288834974657n)
  const stamp=r.published||(posted>1577836800000?posted:r.seen)
  if(stamp<=now-DAY||stamp>now)continue
  const related=chinaPaymentPosts.has(r.post)
  // The original post can mention a place omitted from the short summary.
  // Only pre-migration rows need recovery from the reviewed copy.
  const explicit=r.issuer?[]:r.reportCountries?JSON.parse(r.reportCountries):reportPlaces(r.summary)
  const target=related?[chinaPayments.org,chinaPayments.cc]:r.issuer?[r.issuer]:topic(r,explicit)
  const broad=target[2]&&broadCoverage(r,target[0])
  const [name,knownCC,bank]=broad?['Banking']:target
  const places=knownCC?[knownCC]:explicit
  const cc=places[0]
  const title=r.issuer?name+' · '+r.outlook+' market risk survey':name+' · '+subject(r)
  const headline=incidentHeadline(r,name)||(!broad?publicHeadline(r,name):undefined)
  const pendingDetails=!r.issuer&&!headline
  const trusted=verifiedSource(r.byline)||(institutional(r.authorType)||bankAccounts.has(r.byline)?handleOf(r.byline):undefined)
  const handle=trusted||handleOf(r.byline)||(r.spectator?'spectatorindex':/^[a-z0-9_]{1,15}$/i.test(r.reporter||'')?r.reporter:'')
  const link='https://x.com/'+(handle||'i')+'/status/'+r.post
  const topicKey=related?chinaPayments.topic:!broad&&!r.issuer&&!r.cc&&reportTopic(r.summary||title,{...r,bank:bank?name:r.bank})
  updates.push({...(topicKey?{topic:topicKey}:{}),social:true,unconfirmed:!r.issuer,...(r.issuer?{label:'Market Watch'}:{}),...(trusted?{verifiedSource:trusted}:{}),link,title,headline,...(pendingDetails?{pendingDetails:true}:{}),date:new Date(stamp).toISOString(),source:handle?'X · @'+handle:'X',
    ...(cc?{cc}:{}),...(places.length>1?{reportCountries:places}:{}),...(bank?{bank:true}:{})})
 }
 for(const {body} of sql.exec('SELECT body FROM post_headlines WHERE stamp>? AND stamp<=? ORDER BY stamp DESC',now-DAY,now).toArray()){
  const {link,headline,stamp,source,label,cc}=JSON.parse(body)
  if(!safeSource(link))continue
  updates.push({link,title:headline,date:new Date(stamp).toISOString(),source,label,...(cc?{cc}:{})})
 }
 appendEarly(sql,updates,now)
 for(const row of updates){
  if(!row.social){
   const key=reportTopic(row.title)
   if(key)row.topic=key
  }
 }
 return updates.sort((a,b)=>b.date.localeCompare(a.date))
}

// Older rows can have a known subject without an edited sentence.
function publicHeadline(r,name){
 const text=r.summary||''
 if(!text||r.cc||r.lane==='Check claim'||/denies|disputed|denied|no evidence|refutes|not (?:been )?|without|no (?:data|funds)|rumou?r/i.test(text))return
 const at=name==='Banking'?'':' at '+name
 if(/\bIBANs?\b/i.test(text)&&/expos|leak|breach/i.test(text))return 'Bank account identifiers may have been exposed'+at
 if(/(?:personal|customer) (?:information|data|records)/i.test(text)&&/expos|leak|breach|stolen/i.test(text))return 'Customer data may have been exposed'+at
 if(/transfer/i.test(text)&&/restrictions?|limit|caps?/i.test(text))return 'Reports of new limits on bank transfers'+at
 if(/transfer/i.test(text)&&/suspend|paus|halt/i.test(text))return 'Reports of a pause in bank transfers'+at
 if(/ransomware/i.test(text))return 'Possible ransomware attack'+at
 if(/unauthori[sz]ed (?:transactions|transfers)/i.test(text))return 'Reports of unauthorized transactions'+at
}
