// A publisher, an "update" tag or a change of wording is not a new event.
// Use the same facts for the public reading list and both publishing paths.
import {banks} from './signals.mjs'
import {researchBanks} from './bank-coverage.mjs'
import {financeTarget} from './finance-coverage.mjs'
import {financialFollowup} from './financial-followup.mjs'
const normal=s=>String(s||'').normalize('NFKD').toLowerCase().replace(/(\p{Script=Latin})\p{M}+/gu,'$1').normalize('NFC').replace(/[^\p{L}\p{N}\p{M}]+/gu,' ').trim()
const key=name=>normal(name).replaceAll(' ','')
export const directory=[...banks,...researchBanks,['Maybank','MY','Maybank2u','Malayan Banking'],
 ['UP Gramin Bank','IN','Uttar Pradesh Gramin Bank','U.P. Gramin Bank'],['DNB Finans','NO'],
 ['Indian Bank','IN'],['Saraswat Bank','IN'],['Grameen Bank','BD'],['Snappi','GR'],['Europabank','BE'],
 ['Karur Vysya Bank','IN','Karur Vysya'],['CSG Forte','US'],
 ['Reserve Bank of India','IN','RBI'],['Central Bank of India','IN'],
 ['Union Bank of India','IN'],['Bank of Ireland','IE'],['State Bank of India','IN','SBI'],['Tomato Bank','JP'],['SBI NeoBanking','JP','SBI Neo Banking'],['Moneris','CA'],
 ['Bank of India','IN','BOI'],['Commonwealth Bank','AU','CommBank']]
const aliases=directory.flatMap(([org,,...names])=>[org,...names].map(a=>[normal(a),key(org)]))
 .sort(([a],[b])=>b.length-a.length)
const known=new Map(aliases.map(([a,b])=>[key(a),b]))
function institution(t,bank){
 const full=' '+t+' '
 let first=Infinity,found=''
 for(const [alias,id] of aliases){
  if(alias==='interbank'&&/interbank (?:payments?|transfers?|transactions?)/.test(t))continue
  if(alias==='sbi'&&/sbi (?:neo|life|securities|sumishin)/.test(t))continue
  if(alias==='boi'&&/ireland|irish|israel/.test(t))continue
  const pos=/[一-鿿]/u.test(alias)?full.indexOf(alias):full.indexOf(' '+alias+' ')
  if(pos>=0&&pos<first){first=pos;found=id}
 }
 // Do not turn a longer name such as State Bank of India into Bank of India.
 if(found)return found
 if(bank&&known.has(key(bank)))return known.get(key(bank))
 return financeTarget(t)?.key||''
}
export function bankCountry(text){
 const id=institution(normal(text))
 return id&&directory.find(([org])=>key(org)===id)?.[1]||undefined
}
const channel=/\b(?:transfers?|transactions?|payments?|payees?|beneficiar\w*|banking|digital|electronic|online|internet|mobile|upi|neft|imps|rtgs|withdrawals?|khqr|services?)\b/
const paused=/\b(?:halt\w*|suspend\w*|suspension|stop(?:s|ped|ping)?|paus\w*|block\w*|freez\w*|froz\w*|restrict\w*|limit\w*|cap(?:s|ped|ping)?|shut\w*|disable\w*|unavailable|offline|disrupt\w*|outage|down|curb\w*|interrupt\w*|barred|temporarily off|unable to|cannot|on hold)\b/
const resumed=/\b(?:restor(?:es|ed|ation)|resum(?:es|ed|ption)|reopen(?:s|ed)|reinstated|back (?:up|online|to normal)|lifted|re enabled)\b/
const denied=/\b(?:denies|denied|refutes|retracted|correction|debunked|disputed account)\b/
// Publishing hints only. These do not identify victims for the globe, assign
// a country to a post, or turn a short name into a public assertion.
function publicationTarget(text,t,bank){
 if(/インド銀行/.test(t))return 'bankofindia'
 if(/\bbank of baroda\b/.test(t)||(/\b(?:BOB|BoB)\b/.test(text)&&/\b(?:leak\w*|breach\w*|expos\w*|data|accounts?|banking|cyber\w*)\b/.test(t)))return 'bankofbaroda'
 if(/\b(?:credit mutuel arkea|arkea|credit akea bank)\b/.test(t))return 'creditmutuelarkea'
 if(/\bcoinbase\b/.test(t)&&/\b(?:hack\w*|exploit\w*|breach|theft|stolen)\b/.test(t))return 'coinbase'
 if(/\b(?:p and s|p s|psb) bank\b/.test(t)&&/\b(?:punjab|sind|kotak|india|indian)\b/.test(t))return 'punjabsindbank'
 if(/\b(?:third|another|unnamed|an|major|large) indian bank\b/.test(t)&&!t.includes('indian bank ltd'))return 'sectorin'
 const name=institution(t,bank)
 if(name)return name
 if(/\bfidelity international\b/.test(t)||/\bfidelity (?:email|reportedly|warned|clients|customers|disclosed|says|said|was|has)\b/.test(t)&&!t.includes('fidelity bank'))return 'fidelityinternational'
 if(/\bcoinbase\b/.test(t)&&/\b(?:withdraw\w*|outflows?|pull\w*|moved|drain\w*|eth|usdc)\b/.test(t))return 'coinbaseflows'
 if(/\b(?:my number portal|mynaportal)\b/.test(t))return 'mynaportal'
 if(/\b(?:portugal s largest bank|largest bank in portugal|largest portuguese bank)\b/.test(t))return 'ptlargest'
 // Only group broad roundups if a named institution wasn't identified.
 if(/\b(?:indian banks|banks (?:in|across) india|india s banks|india s banking (?:sector|system))\b/.test(t)&&
   !/\b(?:[A-Z][a-z]+ ){1,3}Bank\b/.test(text))return 'sectorin'
 if(/\b(?:asian banks|banks (?:in|across) asia)\b/.test(t))return 'sectorasia'
 if(/\b(?:china|chinese)\b/.test(t)&&/\bpayments? (?:companies|firms|institutions|processors|providers)\b/.test(t))return 'paymentscn'
 if(/\b(?:bangladeshi banks|banks in bangladesh)\b/.test(t))return 'sectorbd'
 // Preserve unfamiliar names when a financial firm leads the sentence.
 // Require an explicit reporting verb. Do not key on a generic noun or an outlet.
 const lead=text.replace(/^🚨\s*(?:EARLY REPORT|BREAKING|ALERT|UPDATE)?/u,'')
  .replace(/\p{Regional_Indicator}/gu,'').trim().replace(/^(?:Reportedly,? |The |A )/i,'')
 const firm=lead.match(/^([\p{Lu}][\p{L}\d-]*(?: [\p{Lu}][\p{L}\d-]*){0,3})(?:['’]s)? (?:reportedly|says it|was hacked|suffered|disclosed|warned|has suspended|has halted|has resumed)\b/u)?.[1]
 if(firm&&key(firm).length>=3&&!/\b(?:a|an|the|bank|banks|customers|hackers|reports|attacks|authorities|police|users|investors|funds|services|group|government|regulator|data)\b/i.test(firm))
  return key(firm)
 return ''
}
export function storyTopic(text,{bank,phase,lane,kind,allowNames=false}={}){
 if(['outlook','discussion','national'].includes(phase))return
 const t=normal(String(text||'').replace(/https?:\/\/\S+/ig,'').replace(/\nFrom \w+ on X\s*$/i,''))
 let org=allowNames?publicationTarget(String(text),t,bank):institution(t,bank)
 if(/\bcambodia(?:n)?\b/.test(t)&&/\b(?:khqr|interbank|cross bank|multiple banks|several banks|cambodian banks|banks in cambodia|central bank|national bank)\b/.test(t)&&!org)org='banksinkh'
 if(!org&&allowNames){
  // Unlisted institutions are private matching hints, never public labels.
  const name=String(text).replace(/^🚨\s*(?:EARLY REPORT|UPDATE|BREAKING|ALERT)?\s*/u,'').match(/\b(?:[A-Z][\w’-]+ ){1,4}(?:Bank|Bancorp|Credit Union)\b|\bBank of (?:[A-Z][a-z]+ ?){1,3}\b|\b(?:Banco|Banque|Banca) (?:\p{Lu}[\p{L}’-]+ ?){1,3}\b/u)?.[0]
  if(name&&!/^(?:The |A |Reports |Central |National |Major |One )?(?:Central |National |Major |Unnamed )?Bank$/i.test(name))org=key(name.replace(/^(?:The|Reportedly|Reports|At) /,''))
 }
 if(!org)return
 return storyFact(t,org,{phase,lane,kind,allowNames})
}
export function storyFact(text,org,{phase,lane,kind,allowNames=false}={}){
 const t=normal(text)
 const topic=fact=>org+':'+fact
 if(lane==='Check claim'||phase==='correction'||denied.test(t))return topic('response')
 if((phase==='restored'||resumed.test(t))&&!/\b(?:not|being restored|being resumed|currently restoring|partial\w*|plan\w*|yet|expect\w*|working to|will|aims? to|hopes? to)\b/.test(t))return topic('restored')
 const followup=financialFollowup(t)
 if(followup)return topic(followup)
 if(/\b(?:expanded|revised|additional|increased|newly|raised|lowered)\b/.test(t)&&/\b(?:customers?|records?|accounts?|victims?|clients?|losses)\b/.test(t)&&/\d|additional (?:customers|victims|records)|revised (?:toll|estimate|losses)/.test(t))return topic('scope')
 if(channel.test(t)&&(paused.test(t)||/\b(?:security measures|service notice)\b/.test(t)))return topic('restriction')
 if(/\bransomware\b/.test(t))return topic('ransomware')
 if(/\b(?:breach|leak\w*|expos\w*|data theft|stolen data|data security)\b/.test(t)||kind==='Data exposure')return topic('exposure')
 if(/\b(?:unauthori[sz]ed|suspicious|fraudulent) (?:transfers?|transactions?)\b/.test(t))return topic('transactions')
 if(/\b(?:cyber ?attacks?|cyber incident|security incident|intrusion|hacked)\b/.test(t)||kind==='Cyber incident'||(allowNames&&['incident','scope','service','restored'].includes(phase)))return topic('incident')
}

// Different descriptions of the opening event share a publication slot.
// Retain separate slots for a correction, completed recovery or changed scope.
const initial=/:(?:restriction|transactions|exposure|ransomware|incident)$/
export function publicationTopic(text,options={}){
 const topic=storyTopic(text,{...options,allowNames:true})
 return topic?.replace(initial,':incident')
}
