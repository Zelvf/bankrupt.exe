import {formatDraft} from './draft-format.mjs'

// Only editorial paraphrases may supply facts. A template, a private note
// or the original stream packet is never a public headline.
const sensitive=/\b(?:my|our|me|we|you|your|they told me|password|pin code|one.time (?:code|password)|private key|seed phrase|contact|private|confidential|instructions?|send money|direct message|telegram|whatsapp|DM)\b|\d{4}[- .]\d{3}|[<>@#]/i
const vague=/^(?:a |an )?(?:possible |suspected )?(?:cyber|security) incident (?:involving |in the )|(?:details|scope|extent) (?:are|is|remain|remains) (?:unknown|unclear)|check the original source|no (?:further )?details|according to (?:a|an|the) (?:post|tweet|social media)/i
const specific=/\b(?:restrict\w*|cut|reduc\w*|lower\w*|suspend\w*|paus\w*|halt\w*|disrupt\w*|block\w*|freez\w*|froz\w*|debit\w*|withdraw\w*|transfer\w*|payment\w*|deposit\w*|unauthori[sz]\w*|customer\w*|accounts?|ATMs?|offline|unavailable|outage\w*|login|access|online|mobile|breach\w*|expos\w*|leak\w*|ransom\w*|extortion|hack\w*|cyber[ -]?attacks?|DDoS|theft|stole\w*|fraud\w*|stolen|heist|arrest\w*|charg\w*|refund\w*|recov\w*|restor\w*|resum\w*|reopen\w*|deni\w*|refut\w*|reimburs\w*|compromis\w*|malware|investigat\w*)\b/i
export function incidentHeadline(r,name){
 if(r.issuer)return
 if(r.cc)return name+' raises its national cyber threat level'
 // Reviewed against the bank's notice, including the scope of the limit.
 if(r.post==='2136680907277009266'&&r.byline?.toLowerCase()==='bscnews')
  return 'CIMB cuts its default online transfer limit by 80%, from RM5,000 to RM1,000'
 const text=r.summary
 if(r.edited!==1||!formatDraft({text,label:r.draftLabel,reason:r.reason})||sensitive.test(text)||vague.test(text)||!specific.test(text))return
 // Keep denial, attribution, scope and uncertainty intact. No mid-sentence
 // clipping: a qualification can be the last clause in the sentence.
 if(r.lane==='Check claim'&&!/den(?:y|ies|ied)|disput|refut|unconfirmed|no evidence|not (?:been )?(?:hacked|breached)|false|hoax/i.test(text))return
 const report=/\breportedly\b|according to (?:a|the) report\b/i.test(text)
 const line=text.replace(/^reportedly,?\s+/i,'').replace(/\s+reportedly\b/gi,'')
  .replace(/,? according to (?:a|the) report\.?$/i,'').replace(/\.$/,'').trim()
 if(!line||line.length<15||/^(?:it|they|the company|the bank|a bank|the firm|banking)\b/i.test(line)&&!r.bank)return
 const named=r.bank&&/^(?:it|the bank)\b/i.test(line)?line.replace(/^(?:it|the bank)\b/i,name):line
 const sentence=named.replace(/^[a-z]/,s=>s.toUpperCase())
 return report?'Reports say '+sentence.replace(/^(The|A|An|Several|Some|Police|Customers|Hackers|Attackers|Three)\b/,s=>s.toLowerCase()):sentence
}
