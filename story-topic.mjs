// A publisher, an "update" tag or a change of wording is not a new event.
// Use the same facts for the public reading list and both publishing paths.
import {banks} from './signals.mjs'
import {researchBanks} from './bank-coverage.mjs'
import {financeTarget} from './finance-coverage.mjs'
const normal=s=>String(s||'').normalize('NFKD').toLowerCase().replace(/(\p{Script=Latin})\p{M}+/gu,'$1').normalize('NFC').replace(/[^\p{L}\p{N}\p{M}]+/gu,' ').trim()
const key=name=>normal(name).replaceAll(' ','')
const directory=[...banks,...researchBanks,['Maybank','MY','Maybank2u','Malayan Banking'],
 ['China Merchants Bank','CN','招商银行','招商銀行'],['Indian Bank','IN'],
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
export function storyTopic(text,{bank,phase,lane,kind,allowNames=false}={}){
 if(['outlook','discussion','national'].includes(phase))return
 const t=normal(String(text||'').replace(/https?:\/\/\S+/ig,'').replace(/\nFrom \w+ on X\s*$/i,''))
 let org=institution(t,bank)
 if(/\bcambodia(?:n)?\b/.test(t)&&/\b(?:khqr|interbank|cross bank|multiple banks|several banks|cambodian banks|banks in cambodia|central bank|national bank)\b/.test(t)&&!org)org='banksinkh'
 if(!org&&allowNames){
  // Unlisted institutions are private matching hints, never public labels.
  const name=String(text).match(/\b(?:[A-Z][\w’-]+ ){1,4}(?:Bank|Bancorp|Credit Union)\b|\bBank of (?:[A-Z][a-z]+ ?){1,3}\b/u)?.[0]
  if(name&&!/^(?:The |A |Reports |Central |National |Major |One )?(?:Central |National |Major |Unnamed )?Bank$/i.test(name))org=key(name.replace(/^(?:The|Reportedly|Reports|At) /,''))
 }
 if(!org)return
 const topic=fact=>org+':'+fact
 if(lane==='Check claim'||phase==='correction'||denied.test(t))return topic('response')
 if((phase==='restored'||resumed.test(t))&&!/\b(?:not|partial\w*|plan\w*|yet|expect\w*|working to|will|aims? to|hopes? to)\b/.test(t))return topic('restored')
 if(/\b(?:arrested|arrests|indicted|charged with)\b/.test(t))return topic('arrest')
 if(/\b(?:expanded|revised|additional|increased|newly|raised|lowered)\b/.test(t)&&/\b(?:customers?|records?|accounts?|victims?|clients?|losses)\b/.test(t)&&/\d|additional (?:customers|victims|records)|revised (?:toll|estimate|losses)/.test(t))return topic('scope')
 if(channel.test(t)&&(paused.test(t)||/\b(?:security measures|service notice)\b/.test(t)))return topic('restriction')
 if(/\bransomware\b/.test(t))return topic('ransomware')
 if(/\b(?:breach|leak\w*|expos\w*|data theft|stolen data|data security)\b/.test(t)||kind==='Data exposure')return topic('exposure')
 if(/\b(?:unauthori[sz]ed|suspicious|fraudulent) (?:transfers?|transactions?)\b/.test(t))return topic('transactions')
 if(/\b(?:cyber ?attacks?|cyber incident|security incident|intrusion|hacked)\b/.test(t)||kind==='Cyber incident')return topic('incident')
}
