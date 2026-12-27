import {brief} from './brief.mjs'
import {countryCodes} from '../x-flags.mjs'
import countries from '../public/countries.json' with {type:'json'}
import {flag} from '../cyber-briefs.mjs'
const flags=new Map(Object.keys(countries).map(cc=>[flag(cc),cc]))
export function places(item,text){
 const codes=new Set([item.cc,...(item.art?.codes||[])])
 for(const m of text.matchAll(/\p{Regional_Indicator}{2}/gu))codes.add(flags.get(m[0]))
 // A foreign bank's home country is not necessarily where the story happened.
 const prose=text.replace(/https?:\/\/\S+/g,'').replace(/\b(?:Bank of (?:India|China|America|Ireland|Canada|England|Japan)|State Bank of India|China Merchants Bank|Deutsche Bank)\b/gi,'')
 for(const cc of countryCodes(prose))codes.add(cc)
 return [...codes].filter(cc=>countries[cc])
}
// Select a visual from the edited copy. No external image requests or generated claims.
const themes=[
 [/restored|resumed|back online|reopened/i,'recovery','Service update'],
 [/ransomware|extortion/i,'lock','Ransomware'],
 [/breach|records|data (?:theft|leak|stolen)|exposed/i,'files','Data security'],
 [/\bAI\b|deepfake|voice clon/i,'chip','AI & security'],
 [/outage|offline|disrupt|downtime|unavailable|cannot access/i,'pulse','Service disruption'],
 [/payment|transfer|card|ATM|debit|withdraw/i,'card','Payments'],
 [/cyber|attack|intrusion|hack|malware/i,'shield','Cybersecurity'],
 [/login|access|identity|fraud|scam|account/i,'lock','Account security']
]
export function storyArt(item,text,cover){
 if(item.poll||item.phase==='discussion')return
 if(cover)return {world:true,layout:0,codes:cover.codes,cover,
  label:text.startsWith('🚨 BREAKING')?'Breaking':'Update',headline:cover.middle,meta:'',
  stamp:new Date(item.stamp).toISOString().slice(0,10)}
 const [,symbol,topic]=themes.find(([re])=>re.test(item.plain))||[null,null,'Financial news']
 const copy=item.plain.split(/\n\nhttps?:/)[0].replace(/^🚨 (?:EARLY REPORT|BREAKING|UPDATE)[^\n]*\n+/u,'').replace(/\p{Regional_Indicator}|🚨/gu,'').trim()
 const edited=/^🚨 (?:BREAKING|UPDATE|CORRECTION):/.test(text)?text.split('\n\n')[1]:null
 const original=edited||item.art?.headline||copy
 const headline=item.phase==='history'?original:brief(item,original).headline
 if(!headline||/[^\x20-\x7e\u00a0-\u024f’‘“”–—\n]/.test(headline))return
 return {world:true,symbol,layout:0,codes:places(item,edited||text),label:(item.phase==='history'?'Archive':text.startsWith('🚨 BREAKING')?'Breaking':'Update')+'   /   '+topic,
  headline,meta:'',
  ...(item.phase==='history'?{dateOnly:true,stamp:item.year}:{stamp:new Date(item.stamp).toISOString().slice(0,16).replace('T',' ')})}
}
