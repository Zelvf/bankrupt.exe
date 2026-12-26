import {limitRestriction} from './screen.mjs'
import {attack,signature} from '../report-evidence.mjs'
import {reportPlaces} from '../report-places.mjs'
import {exactByline,handleOf} from '../source-identity.mjs'

// This is a reported incident, never a verification vote or publishing cue.
// Do not copy anonymous text into the headline or infer where an attack occurred.
const exclude=/[?？]|\b(?:rumou?rs?|unconfirmed|unverified|unsubstantiated|alleg\w*|claims?|suspected|disputed|den(?:y|ies|ied)|false|hoax|debunked|correction|retracted|fake|simulation|exercise|drill|hypothetical|may|might|could|would|if|possible|potential|attempt\w*|prevent\w*|foiled|thwarted|blocked|precaution\w*|threats?(?! actors?\b)|warning|risk|advisory|scams?|for sale|selling|seller|dark web|maintenance|last (?:year|month|week)|years? ago|recap|anniversary|historical|retrospective|restored|resumed|arrest\w*|survey|giveaway|airdrop|(?:food|blood|river|seed) banks?|no evidence|never|not|no (?:cyberattack|data breach|breach|hack|attack|intrusion))\b/i
const payment=/\bpayments? (?:firms?|compan(?:y|ies)|institutions?|processors?|providers?|platforms?|networks?|gateways?|services?)\b|第三方支付|支付(?:公司|机构|機構)/iu
const banking=/\b(?:banks?(?! (?:details|information))|banking|lenders?|credit unions?|bancos?|banques?|banken|perbankan)\b|銀行|银行/iu
const facts=/\b(?:settlement accounts?|fraudulent (?:transfers?|orders?)|unauthori[sz]ed (?:transfers?|transactions?)|(?:leaked|exposed|stole|encrypted|compromised) (?:customer|client|bank|payment|account)|(?:customer|client) (?:data|records?)|suspended|disrupted|offline|halted|shut down|outage|drained|disabled|locked out|dozens of (?:\w+ ){0,3}(?:firms|companies|banks|platforms|providers))\b/i
const labels={'Data breach':'Data breach',Intrusion:'Cyberattack',Theft:'Theft',Disruption:'Service disruption',Ransomware:'Ransomware attack'}
const targets={Bank:'a bank','Payment processor':'a payment firm',Fintech:'a fintech','Investment platform':'an investment platform','Wealth management':'a wealth manager','Financial services':'a financial institution'}

function category(s){
 if(/\b(?:stole|stolen|theft|drained|diverted|fraudulent transfers?|unauthori[sz]ed transfers?)\b/i.test(s)&&!/\b(?:data|records?|information|credentials?)\b/i.test(s))return 'Theft'
 if(/\b(?:data breach(?:es)?|data leaks?|(?:data|records?|credentials?) (?:was |were )?(?:exposed|leaked)|(?:exposed|leaked) .{0,40}(?:data|records?|information|credentials?)|stolen records?|stole (?:customer |client )?data)\b/i.test(s))return 'Data breach'
 return attack(s)||(/\b(?:cyber[ -]?attacks?|hack(?:ed|s)?|ai[ -](?:assisted|powered|driven) attacks?|(?:hackers?|threat actors?) .{0,70}(?:target|hit|attack|breach|infiltrat|gained access|compromis)\w*|(?:targeted|attacked|hit) by (?:hackers|threat actors)|breached|unauthori[sz]ed access)\b/i.test(s)?'Intrusion':'')
}

// Keep the original qualifier in the title, but normalize equivalent units
// for matching across sources. Never retain arbitrary phrases or loss amounts.
function extent(s){
 const m=s.match(/(?<![\d.,]|[$€£¥₦₹] ?|(?:USD|EUR|GBP|CNY) )\b(?:(more than|over|at least|nearly|around|about|up to) )?(\d{1,9}(?:,\d{3})*)(\+?) (?:(thousand|million|billion) )?(?:[\p{L}-]+ ){0,3}?(firms|companies|institutions|providers|processors|platforms|banks|fintechs|customers|clients|users|accounts|records)\b/iu)
 if(!m||/\b(?:from|of|at|by|for|to|in|across|through|between|via|with|dollars?|euros?|yuan|rupees?|USD|EUR|GBP|CNY)\b/i.test(m[0]))return {}
 const n=Number(m[2].replaceAll(',',''))
 if(!Number.isSafeInteger(n)||!n||n>999999999)return {}
 const unit=m[5].toLowerCase().replace(/^(companies|institutions|providers|processors|platforms)$/,'firms').replace(/^clients$/,'customers')
 const count=n+(m[4]?' '+m[4].toLowerCase():'')
 const amount=(m[1]?m[1].toLowerCase()+' ':m[3]?'over ':'')+count.replace(/^\d+/,n.toLocaleString('en-US'))
 return {scope:count+' '+unit,amount,unit}
}

// The private grouping key is lowercase and may identify a parent company.
// Use a bounded display name only where that key occurs in the approved copy.
function firmName(lead,text){
 const key=lead.firm
 if(!key||!/^[\p{L}\d ]{3,80}$/u.test(key)||/^(?:unnamed|unknown|several|multiple|payment |financial )/i.test(key))return ''
 const pattern=new RegExp('(?<![\\p{L}\\d])'+key.split(' ').join('[ .’\\x27-]+')+'(?![\\p{L}\\d])','iu')
 return lead.copy?.text.match(pattern)?.[0]||text.match(pattern)?.[0]||''
}
function citation(d){
 for(const entry of d.note_tweet?.entities?.urls||d.entities?.urls||[]){
  try{
   const u=new URL(entry.unwound_url||entry.expanded_url)
   if(u.protocol==='https:'&&!u.username&&!u.password&&u.pathname.length>1&&u.href.length<=512&&
    !/(?:^|\.)(?:x\.com|twitter\.com|t\.co|twimg\.com)$/i.test(u.hostname))return u.origin+u.pathname
  }catch{}
 }
 return ''
}
export function siteObservation(item,lead,now){
 const d=item.data,{published,review}=lead
 if(!['SITE','FINANCE','INCIDENT','NOTICE'].includes(review)||!published||published<=now-86400000||
    d.referenced_tweets?.length||['Check claim','Possible update'].includes(lead.lane))return
 const text=(d.note_tweet?.text||d.text||'').slice(0,12000).normalize('NFKC').replace(/https?:\/\/\S+|@\w+/gi,' ').replace(/\s+/g,' ').trim()
 // A disclosure can explicitly rule out theft without disputing the breach.
 const factsOnly=text.replace(/\b(?:no (?:customer )?(?:funds?|money|assets?|data) (?:have been |were |was )?(?:stolen|lost|taken|exposed)|(?:funds?|money|assets?) (?:were|was) not (?:stolen|lost|taken)|no (?:financial )?loss(?:es)?)\b/gi,' ')
 if(!factsOnly||/^RT\s/i.test(text)||exclude.test(factsOnly)||limitRestriction(text))return
 const cat=category(factsOnly)||lead.disclosure?.cat
 if(!cat)return
 const sector=lead.sector||(lead.bank?'Bank':(payment.test(text)||/\bsettlement accounts?\b/i.test(text))?'Payment processor':banking.test(text)?'Bank':/\bfinancial (?:services|institutions?)\b/i.test(text)?'Financial services':'')
 if(!sector)return
 const c=lead.reportCountries||reportPlaces(text)
 const {scope='',amount,unit}=extent(text)
 const org=lead.bank||firmName(lead,text)
 if(!org&&!scope&&!facts.test(factsOnly)&&!lead.money)return
 const ai=cat==='Intrusion'&&/\b(?:(?:used?|using|with) (?:ai|artificial intelligence)|ai[ -](?:powered|driven|assisted|enabled))\b/i.test(text)
 const what=ai?'AI-assisted attack':labels[cat]
 const target=org||(/\b(?:firms|companies|banks|providers|platforms|processors|institutions)\b/i.test(text)?
  (sector==='Payment processor'?'payment firms':sector==='Bank'?'banks':'financial institutions'):targets[sector])
 let title=what+' reported at '+target
 if(['banks','firms','fintechs'].includes(unit)){
  title=what+' reported against '+amount+' '+(unit==='firms'&&sector==='Payment processor'?'payment ':'')+unit
 }else if(unit)title=what+' at '+target+' reportedly '+(/\btarget(?:ed|s)?\b/i.test(text)?'targeted ':'affected ')+amount+' '+unit
 else if(!org&&/\bsettlement accounts?\b/i.test(text))title=what+' reported against settlement accounts'
 if(org&&lead.backup===false&&lead.copy?.text)title=lead.copy.text
 const handle=d.author_id&&item.includes?.users?.find(u=>u.id===d.author_id)?.username
 return {published,c,org,sector,cat,title,sig:signature(text),scope,citation:lead.citation||citation(d),
  byline:handleOf(lead.byline)||exactByline(item.matching_rules?.map(t=>t.tag)||[])||handleOf(handle)||''}
}
