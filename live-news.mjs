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
function topic(r){
 if(countries[r.cc])return [countries[r.cc][0],r.cc]
 const text=r.summary||''
 if(/\bcambodia(?:n)?\b/i.test(text)&&/\b(?:banks?|khqr)\b/i.test(text))return ['Cambodian banks','KH',true]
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
// The public feed gets category labels and original links only. Never
// return raw X posts, private Telegram copy, internal scores or recipients.
export function updatesForNews(sql,now=Date.now()){
 const updates=accessUpdates(sql,now)
 const rows=sql.exec(`SELECT a.post,a.seen,
  json_extract(c.body,'$.text') AS summary,json_extract(c.body,'$.kind') AS kind,json_extract(c.body,'$.lane') AS lane,
  json_extract(c.body,'$.cc') AS cc,json_extract(c.body,'$.bank') AS bank,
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
  const [name,cc,bank]=r.issuer?[r.issuer]:topic(r)
  const title=r.issuer?name+' · '+r.outlook+' market risk survey':name+' · '+subject(r)
  const trusted=verifiedSource(r.byline)||(institutional(r.authorType)||bankAccounts.has(r.byline)?handleOf(r.byline):undefined)
  const handle=trusted||handleOf(r.byline)||(r.spectator?'spectatorindex':/^[a-z0-9_]{1,15}$/i.test(r.reporter||'')?r.reporter:'')
  const link='https://x.com/'+(handle||'i')+'/status/'+r.post
  const topicKey=!r.issuer&&!r.cc&&reportTopic(r.summary||title,{...r,bank:bank?name:r.bank})
  updates.push({...(topicKey?{topic:topicKey}:{}),social:true,unconfirmed:!r.issuer,...(r.issuer?{label:'Market Watch'}:{}),...(trusted?{verifiedSource:trusted}:{}),link,title,headline:publicHeadline(r,name),date:new Date(stamp).toISOString(),source:handle?'X · @'+handle:'X',
    ...(cc?{cc}:{}),...(bank?{bank:true}:{})})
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

// Only expose a topic assembled from recognized facts, never private drafts.
function publicHeadline(r,name){
 const text=r.summary||''
 if(r.cc||r.lane==='Check claim'||/denies|disputed|denied|no evidence|refutes/i.test(text))return
 const detail=/\bIBANs?\b/i.test(text)?'Reported exposure of bank account identifiers':
  /(?:personal|customer) (?:information|data|records)/i.test(text)&&/expos|leak|breach|stolen/i.test(text)?'Report of customer data exposure':
  /transfer/i.test(text)&&/restrictions?|limit|caps?/i.test(text)?'Reported limits on bank transfers':
  /transfer/i.test(text)&&/suspend|paus|halt/i.test(text)?'Report of suspended transfers':
  /ransomware/i.test(text)?'Ransomware report':
  /unauthori[sz]ed (?:transactions|transfers)/i.test(text)?'Report of unauthorized transactions':''
 if(detail)return name+' · '+detail
}
