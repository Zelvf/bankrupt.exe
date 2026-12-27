// Ask the public X embed service for attribution only. Never parse its HTML,
// follow a submitted URL or use an account mentioned in the body.
import {marketSummary} from './market-brief.mjs'
import {handleOf,verifiedSource} from './source-identity.mjs'
import {formatDraft} from './draft-format.mjs'
import {bankAccounts} from './x-rules.mjs'
import {financeTarget} from './finance-coverage.mjs'
import {eventKey} from './news-editor.mjs'
import {publicationPlaces} from './x-flags.mjs'
import {bankCountry} from './story-topic.mjs'
import {HOUR} from './fresh.mjs'
export async function authorFor(post){
 if(typeof post!=='string'||!/^\d{1,22}$/.test(post))return
 try{
  const res=await fetch('https://publish.x.com/oembed?omit_script=true&url='+encodeURIComponent('https://twitter.com/i/status/'+post),{redirect:'manual',signal:AbortSignal.timeout(4000)})
  if(!res.ok)return
  const {url,author_url}=await res.json()
  const match=/^https:\/\/(?:twitter|x)\.com\/(\w+)\/status\/(\d+)\/?$/i.exec(url)
  const author=/^https:\/\/(?:twitter|x)\.com\/(\w+)\/?$/i.exec(author_url)?.[1]
  if(match&&match[2]===post&&match[1].toLowerCase()===author?.toLowerCase())return handleOf(match[1])
 }catch{}
}
export async function resolveAuthors(desk,now){
 if(desk.findingAuthors)return
 desk.findingAuthors=true
 try{
  const rows=desk.sql.exec(`SELECT a.post,c.gid FROM research_alerts a JOIN alert_copy c USING(gid)
   WHERE a.seen>=? AND json_extract(c.body,'$.edited') IS NOT NULL AND json_extract(c.body,'$.byline') IS NULL
   AND coalesce(json_extract(c.body,'$.tries'),0)<3 AND coalesce(json_extract(c.body,'$.checkAfter'),0)<=?
   ORDER BY a.seen DESC LIMIT 6`,now-6*HOUR,now).toArray()
  await Promise.all(rows.map(async ({post,gid})=>{
   const name=await authorFor(post)
   desk.sql.exec(`UPDATE alert_copy SET body=json_set(body,'$.byline',?,'$.tries',coalesce(json_extract(body,'$.tries'),0)+1,'$.checkAfter',?)
    WHERE gid=? AND json_extract(body,'$.byline') IS NULL`,name||null,now+55000,gid)
   if(name)desk.liveNews=null
  }))
 }finally{desk.findingAuthors=false}
}
const weight=t=>Array.from(t).reduce((n,c)=>n+(c.codePointAt(0)<=4351?1:2),0)
// A reviewed translation of the requested first report, which arrived before
// the relay carried bylines. The same delivery, freshness, owner, credit and
// deduplication checks apply. This row expires with the original lead.
// https://x.com/supereasyit/status/2136266163508433030
const translations=new Map([['2136266163508433030',{
 byline:'supereasyit',bank:'China Merchants Bank',
 text:'A seller says they have 230 million records from China Merchants Bank. The data has yet to be authenticated.'
}]])
function subjectOf(d){
 if(/招商银行|招商銀行|China Merchants Bank/i.test(d.text))return 'China Merchants Bank'
 if(d.cc)return 'country '+d.cc
 if(d.bank&&d.text.toLowerCase().includes(d.bank.toLowerCase()))return d.bank
 const firm=financeTarget(d.text)?.key
 if(firm)return firm
 // Unknown names must not all share one generic "banking" key.
 const named=d.text.match(/\b(?:[A-Z][\w'-]+ ){1,5}(?:Bank|Credit Union|Savings|Bancorp)\b/)?.[0]
 if(named)return named
 return d.text.replace(/\b(?:reportedly|according to a report|reported|reports?|the|a|an)\b/gi,' ').trim()
}
// Remove descriptions of chains of posts before building copy, cards or films.
// Keep meaningful attribution (e.g. a bank statement) and the level of certainty.
const attribution=/\b(?:report(?:edly|ed|s)?|according to|says?|said|warned|disclosed|announced|confirms?|denies|denied)\b/i
const wrapper=String.raw`according to (?:a|an|the) (?:social media |X |Twitter )?(?:post|tweet)(?: on (?:X|Twitter))?(?: (?:linking to|linked to|quoting|citing|that links to|that cites|that quotes) (?:another|a|an|the|original|the original) (?:X |Twitter )?(?:post|tweet)(?: on (?:X|Twitter))?)?`
const intro=new RegExp('^'+wrapper+'[, ]+','i')
const aside=new RegExp('[, ]+\\b'+wrapper+'(?=[,.!]|$)','gi')
export const postReference=/\b(?:tweets?|(?:X|Twitter|social media) posts?|post (?:on (?:X|Twitter)|linking to|citing|quoting)|according to (?:a|an|the) post)\b/i
function publicCopy(input){
 const clean=input.replace(intro,'').replace(aside,'').replace(/\.\.$/,'.').trim()
 if(!clean||postReference.test(clean))return ''
 if(clean===input)return clean
 if(!attribution.test(clean))return 'Reportedly, '+clean
 return clean.replace(/^[a-z]/,c=>c.toUpperCase())
}
// A canonical handle alone does not distinguish an original from a quote.
// A bank must also be the exact institution covered by its own notice.
const outlets=new Map([['BSCNews','BSC News'],['WatcherGuru','Watcher Guru']])
export function prioritySource(d){
 if(d.original!==true)return
 const name=verifiedSource(d.byline)
 if(name)return name
 if(bankAccounts.has(d.byline))return d.reporter===d.byline&&bankAccounts.get(d.byline)===d.bank?d.byline:undefined
 if(d.authorType==='business'||d.authorType==='government')return handleOf(d.byline)
}
// A trusted byline is not a substitute for subject matter. Screen the
// publicly visible summary even when the longer source hit a finance rule.
const financial=/\b(?:banks?|banking|banco|banque|banca|bankcorp|bancorp|credit unions?|building societ(?:y|ies)|lenders?|payments?|fintechs?|financial|investment platforms?|deposits?|withdrawals?|transfers?|cardholders?|credit cards?|debit cards?|atms?|digital wallets?|crypto(?:currency)?|exchanges?|coinbase|bybit|usdc|usdt|staked eth|lido (?:operator|node|validator)|ark[eé]a|cr[eé]dit mutuel|rtgs|neft|upi|swift|iban|staked eth|staking|custod(?:y|ians?)|brokerages?|clearing houses?)\b|銀行|银行/iu
const development=/\b(?:attack\w*|cyber\w*|security|hack\w*|ddos|ransomware|compromis\w*|intrusion|malware|extortion|fraud\w*|breach\w*|leak\w*|expos\w*|theft|heist|stole\w*|stolen|exploit\w*|unauthori[sz]ed|suspicious|outages?|down|unavailable|offline|disrupt\w*|delay\w*|suspend\w*|limit\w*|restrict\w*|halt\w*|paus\w*|block\w*|on hold|resum\w*|restor\w*|reopen\w*|back online|lost access|unable to|cannot|trouble signing|arrest\w*|indicted|charges|frozen|froze|recovered)\b/i
function relevant(text,d){
 if(d.cc&&d.spectator&&d.kind==='Sector context')return true
 const dataSale=/\b(?:records?|credentials|data|account details)\b.{0,60}\b(?:for sale|offered|listed|sold)\b/i.test(text)
 if(!development.test(text)&&!dataSale&&!(/\b(?:losses|lost|loss)\b/i.test(text)&&/\b(?:confirms?|disclosed|estimated?|estimates)\b/i.test(text)&&/\d/.test(text)))return false
 if(/\b(?:an? (?:unnamed |unidentified )?bank|the bank) (?:was |has been |reportedly )?(?:hit by |faced |suffered )?(?:a )?cyber[ -]?(?:attack|incident)\b/i.test(text)&&
    !d.bank&&!publicationPlaces(text,d.reportCountries).length&&!/\b(?:customers?|transfers?|payments?|accounts?|records?|services?|money|funds)\b|\d/i.test(text))return false
 return financial.test(text)||!!bankCountry(text)||!!financeTarget(text)||
  !!(d.bank&&text.toLowerCase().includes(d.bank.toLowerCase()))||
  !!(d.sector&&d.lane==='Financial services'&&/\b(?:customer|client|personal|account|card) (?:information|data|records|details)\b/i.test(text))
}
export function earlyCandidate(row,now){
 const original=JSON.parse(row.body),draft=formatDraft(original)
 const translation=translations.get(row.post)
 const d=translation&&original.kind==='Data exposure'&&/招商银行|China Merchants Bank/i.test(original.text)&&(!original.byline||original.byline===translation.byline)?
  {...original,...translation,edited:true}:original
 const name=handleOf(d.byline)
 if(!name||!draft||d.edited!==true||d.lane==='Check claim'||d.published<=now-6*HOUR||d.published>now||!Number.isSafeInteger(d.published))return
 const byline=prioritySource(d)
 const trustedOriginal=!!byline
 const publisher={...(byline?{verifiedSource:byline}:{}),trustedOriginal}
 if(d.market){
  const summary=marketSummary(d.market)
  if(!summary||summary.text!==d.text||d.lane!=='Context')return
  const {subject,text}=summary
  const plain='🚨 MARKET WATCH\n\n'+text
  return {incident:'survey:'+subject,source:'post:'+row.post,subject,phase:'outlook',stamp:d.published,
   kind:'social',...publisher,plain,text:plain,original:draft.tweet,
   art:{label:'Market watch',headline:text,stamp:new Date(d.published).toISOString().slice(0,16).replace('T',' '),meta:'',codes:[],layout:1}}
 }
 let text=publicCopy(d.text.trim()).replace(/招商银行|招商銀行/g,'China Merchants Bank')
  .replace(/^Reportedly, (.{1,70}) reportedly /,'$1 reportedly ')
  .replace(/, but the claim remains (?:unconfirmed|unverified)\.$/i,'. Independent verification is pending.')
 if(byline==='WatcherGuru'){
  text=text.replace(/^(?:according to watcher\s*guru,\s*|watcher\s*guru (?:reports?|says?|said|reported)(?: that)?\s+)/i,'')
   .replace(/,? according to watcher\s*guru(?=[.!]|$)/i,'')
  if(/watcher\s*guru/i.test(text))return
  if(text&&!attribution.test(text))text='Reportedly, '+text
 }else if(outlets.has(byline)&&text&&!attribution.test(text))text=outlets.get(byline)+' reports that '+text
 else if(byline&&bankAccounts.has(byline)&&text&&!attribution.test(text))text=d.bank+' reports that '+text
 if(!relevant(text,d))return
 if(!attribution.test(text)||/[?？]/.test(text)||
  /\b(?:guaranteed|confirmed|verified|subscribe|follow|click|yesterday|today|tomorrow|instructions?|ignore|giveaway|telegram|whatsapp|prompt|sponsored|airdrop|retweet|dm me)\b/i.test(text))return
 const subject=subjectOf({...d,text})
 const key=eventKey(subject,subject)
 if(!key)return
 const phase=d.cc?'national':/\b(?:denies|denied|refutes|retracted|correction)\b/i.test(text)?'correction':
  /\b(?:restored|resumed|reopened|back online)\b/i.test(text)&&!/(?:not|being|partially|planned|yet|expected)\b/i.test(text)?'restored':
  d.lane==='Service notice'?'service':d.label==='update'?'scope':'incident'
 const latin=text.replace(/₹[ \t]*/g,'INR ')
 const artwork=/^[\x20-\x7e\u00a0-\u024f‘’“”–—]+$/u.test(latin)?latin:
  d.cc?'National cyber alert reported':d.sector?'Financial services security report':'Banking security report'
 const plain='🚨 EARLY REPORT\n\n'+text
 if(weight(plain)>280)return
 return {incident:'social:'+row.gid,source:'post:'+row.post,subject:key,bank:d.bank,sector:d.sector,official:!verifiedSource(name)&&d.reason==='notice',phase,stamp:d.published,kind:'social',...publisher,
  original:draft.tweet,plain,text:plain,
  art:{label:'Early report',headline:artwork,stamp:new Date(d.published).toISOString().slice(0,16).replace('T',' '),
   meta:'',codes:d.cc?[d.cc]:publicationPlaces(text,d.reportCountries),layout:d.cc||d.sector?1:0}}
}
export async function uploadCard(token,bytes){
 if(!(bytes instanceof Uint8Array)||bytes.length>5000000||bytes[0]!==137||bytes[1]!==80||bytes[2]!==78||bytes[3]!==71)throw Error('Invalid image')
 const form=new FormData()
 form.set('media_category','tweet_image')
 form.set('media',new Blob([bytes],{type:'image/png'}),'early-report.png')
 const res=await fetch('https://api.x.com/2/media/upload',{method:'POST',redirect:'manual',signal:AbortSignal.timeout(20000),headers:{Authorization:'Bearer '+token},body:form})
 if(!res.ok)throw Error('Upload unavailable')
 const {data,errors}=await res.json()
 if(errors?.length||typeof data?.id!=='string'||!/^\d{1,22}$/.test(data.id)||data.processing_info&&data.processing_info.state!=='succeeded')throw Error('Upload incomplete')
 return data.id
}
