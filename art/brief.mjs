// Image copy comes from the edited report, never from a raw headline, URL,
// generated closing question or the publisher's scheduling window.
const supported=s=>/^[\x20-\x7e\u00a0-\u024f’‘“”–—]+$/u.test(s)
function facts(copy){
 return copy.replace(/https?:\/\/\S+/gi,'')
  .replace(/^🚨\s*(?:BREAKING|EARLY REPORT|UPDATE|CORRECTION|MARKET WATCH|ALERT)(?::[^\n]*)?\s*/u,'')
  .replace(/^(?:\p{Regional_Indicator}{2}\s*)+[^\n·]{1,45}(?:\s*·\s*|\n+)/u,'')
  .replace(/\p{Regional_Indicator}|🚨/gu,'').replace(/\s+/g,' ').trim()
}
function subjectFor(item,body){
 for(const name of [item.org,item.bank]){
  if(typeof name==='string'&&name.length<=54&&body.includes(name)&&supported(name))return name
 }
 const m=body.match(/^([\p{Lu}\d][\p{L}\d’'.& -]{1,52}?) (?=(?:(?:has|is|was|reportedly|may|could|will) )?(?:says?|said|has|was|is|may|faces?|faced|reports?|denies|denied|refutes?|disputed|disclosed|confirmed|restored|resumed|suspended|paused|restricted|warns?|notified|reported|suffered|experienced|halted|investigates?|investigating)\b)/u)
 return m&&supported(m[1])&&!/^(?:A |An |Several |Reports? |According |Authorities|Officials|Police|Customers|Hackers|Attackers)/i.test(m[1])?m[1]:''
}
function topic(item,s){
 if(/\b(?:disputes?|denies|denied|refutes?)\b/i.test(s))return 'Claim disputed'
 if(item.phase==='correction'||/\b(?:retracted|correction)\b/i.test(s))return 'Correction issued'
 if(/\b(?:no|not|ruled out|unrelated|never|without|unaffected)\b/i.test(s))return 'Security update'
 if(/\b(?:attempted|prevented|thwarted)\b/i.test(s))return /cyberattack/i.test(s)?'Attempted cyberattack reported':'Attempt reported'
 if(/\b(?:rumou?rs?|allegations?|claims?|unverified|disputed|investigation|investigates|investigating|unlikely|planned|expected|scheduled|denial|denying|fake|false|hoax|has not|have not|no indication)\b/i.test(s))return 'Report update'
 if(/\b(?:partially|some services|limited access|intermittent)\b/i.test(s))return 'Service update'
 if(/\b(?:planned|scheduled|forecast|warning|warns|possible|potential|risk of|could|may|might|expected|suspected|alleged|investigating|unconfirmed)\b/i.test(s)){
  if(/breach|data leak|exposure/i.test(s))return 'Data security alert'
  if(/suspension|outage|disrupt|service/i.test(s))return 'Service alert'
  return 'Security alert'
 }
 if(item.phase==='restored'||/\b(?:restored|resumed|back online|reopened)\b/i.test(s))
  return /\btransfers? (?:have )?(?:resumed|restored)\b|resumed transfers/i.test(s)?'Transfers resumed':'Service recovery'
 if(/\b(?:paus\w*|suspend\w*|halt\w*) (?:some |digital |online |international )?transfers?|transfers? (?:paused|suspended|halted)\b/i.test(s))return 'Transfer pause reported'
 if(/\b(?:restricted|limited) access\b/i.test(s))return 'Access restrictions reported'
 if(/\bransomware\b/i.test(s))return 'Ransomware reported'
 if(/\bdata breach\b/i.test(s))return 'Data breach reported'
 if(/\b(?:data leak|leaked data|data exposure|exposed records|leak of (?:personal |customer )?data)\b/i.test(s))return 'Data exposure reported'
 if(/\b(?:outage|offline|unavailable|disruption)\b/i.test(s))return 'Service disruption reported'
 if(/\b(?:cyber[ -]?attack|cyber intrusion|hack(?:ed)?|ddos)\b/i.test(s))return 'Cyberattack reported'
 if(/\b(?:fraud|scam|unauthori[sz]ed transactions?)\b/i.test(s))return 'Fraud report'
 return ''
}
export function brief(item,copy,compact=false){
 const body=facts(copy)
 const subject=subjectFor(item,body)
 const limit=compact?62:104
 const ledByBank=subject&&body.startsWith(subject+' ')
 const detail=ledByBank?body.slice(subject.length+1):body
 const short=detail
  .replace(/^was affected by a (data breach|cyberattack|service disruption), according to multiple reports\.$/i,'$1 reported')
  .replace(/^paused digital transfers after an attempted cyberattack[.]?$/i,'Digital transfers paused after attempted cyberattack')
  .replace(/^has reportedly suspended some transfers\.$/i,'Some transfers reportedly suspended')
  .replace(/^has reportedly restricted access to some digital banking services\.$/i,'Some digital banking access reportedly restricted')
 const description=topic(item,body)
 const cap=v=>v.charAt(0).toUpperCase()+v.slice(1)
 // Keep negation and the status of claims intact. Never split a sentence mid-claim.
 const sensitive=/\b(?:denies|denied|disputes?|refutes?|alleged|not|no|unconfirmed|suspected|could|reportedly|partially|may|might|possible|attempt|attempted|warns?|warnings?|planned|expected)\b/i.test(body)
 const first=body.match(/^(.{12,103}?[^A-Z ][.!?])\s+(?=[A-Z])/u)?.[1]
 const amount=body.match(/Reports put the number of affected customers at ([0-9,]+)\.$/)?.[1]
 const loss=body.match(/Reported losses total ([A-Z]{3} [0-9,]+)\.$/)?.[1]
 const figure=amount?amount+' customers affected':loss?loss+' in reported losses':''
 let headline=ledByBank&&detail!==short?subject+' · '+cap(short):body
 if(!compact&&headline.length>limit&&!sensitive&&first)headline=first
 if(!supported(headline)||headline.length>limit){
  const title=description||'Financial update'
  headline=subject?subject+' · '+title:title
 }
 let fact=ledByBank&&short.length<=limit&&supported(short)?cap(short):description||'Financial update'
 if(figure&&description&&!sensitive){
  fact=description+' · '+figure
  headline=[subject,fact].filter(Boolean).join(' · ')
 }
 return {subject,headline,fact}
}
