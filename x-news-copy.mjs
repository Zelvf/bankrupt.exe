// Only format the reviewed story. No raw post, article headline, or model
// output enters this path. The caption and its artwork share one lead.
import {flag} from './cyber-briefs.mjs'
import {financialFollowup,followupTitles} from './financial-followup.mjs'
import {brief} from './art/brief.mjs'
import {cardAmount} from './art/amount.mjs'
import countries from './public/countries.json' with {type:'json'}

const cap=s=>s.replace(/^[a-z]/,c=>c.toUpperCase())
const upper=s=>s.trim().replace(/\.$/,'').toUpperCase()
const screen=s=>s.replace(/₹\s*/g,'INR ').replace(/₦\s*/g,'NGN ').replace(/\p{Regional_Indicator}/gu,'').trim()
const supported=s=>!!s&&/^[\x20-\x7e\u00a0-\u00ffŒœ‘’“”–—€•]+$/u.test(screen(s))
const disputed=/\b(?:denies|denied|disput\w*|refutes?|false|retracted|correction|ruled out)\b/i
const caution=/\b(?:suspected|potential|risk|possible|possibly|could|may|might|alleged|unverified|unconfirmed|claims?|rumou?rs?|under investigation)\b/i
const negative=/\b(?:no|not|without|never|unaffected|prevented|blocked|avoided|attempted|warning|planned|scheduled)\b/i
const sourceLabel=link=>{
 if(!link)return ''
 try{return new URL(link).hostname.replace(/^(?:www|amp|m)\./,'')}catch{return ''}
}
const distinct=(a,b)=>upper(a)!==upper(b)
const weight=s=>Array.from(s.replace(/https?:\/\/\S+/g,'x'.repeat(23))).reduce((n,c)=>n+(c.codePointAt(0)<=4351?1:2),0)
const topics=[
 [/\bransomware\b/i,'Ransomware reported'],
 [/\b(?:data breach|breach of (?:customer|personal) data)\b/i,'Data breach reported'],
 [/\b(?:data leak|leaked data|data theft|exposed|data exposure)\b/i,'Data exposure reported'],
 [/\b(?:unauthori[sz]ed transfers?|unauthori[sz]ed transactions?)\b/i,'Unauthorized transactions reported'],
 [/\b(?:an? )?(?:ai[- ](?:assisted )?)?cyber[ -]?attack\b/i,'Cyberattack reported'],
 [/\b(?:theft|stole|stolen|heist)\b/i,'Theft reported'],
 [/\b(?:fraud|scam)\b/i,'Fraud reported'],
 [/\b(?:cut|cuts|lowered|reduced)\b.{0,42}\btransfer limit\b/i,'Lower transfer limit reported'],
 [/\b(?:outage|offline|disrupt\w*|interrupted|unavailable)\b/i,'Service disruption reported'],
 [/\b(?:malware|unauthori[sz]ed access|hack\w*|intrusion)\b/i,'Security incident reported']
]
function eventName(body,item,action){
 if(disputed.test(body)||item.phase==='correction')return 'Claim disputed'
 if(action)return followupTitles[action]
 if(!negative.test(body)){
  if(/\b(?:restored|resumed|back online|reopened)\b/i.test(body)&&!caution.test(body))return 'Service recovery reported'
  if(/\bmaintenance\b/i.test(body))return 'Service maintenance reported'
  if(/\b(?:paused|suspended|halted|took|stopped)\b/i.test(body)&&!/\b(?:might|may|could|plans? to)\b/i.test(body)){
   if(/\b(?:web|internet|online) banking\b/i.test(body))return 'Web banking suspended'
   if(/\btransfers?\b/i.test(body))return /some transfers/i.test(body)?'Some transfers paused':'Transfer pause reported'
   if(/\b(?:apps?|services?|banking)\b/i.test(body))return 'Service suspension reported'
  }
  if(!caution.test(body)){
   const title=topics.find(([re])=>re.test(body))?.[1]
   if(title)return title
  }
 }
 if(/\b(?:suspected|possible|potential) cyber[ -]?attack\b/i.test(body)&&!negative.test(body))return 'Possible cyberattack'
 if(/\b(?:attempted|prevented|blocked)\b.*\b(?:attack|cyberattack|intrusion)\b/i.test(body))return 'Attempted attack reported'
 if(/\b(?:no evidence|no signs?)\b/i.test(body))return 'Security checks'
 if(/\b(?:data|breach|leak)\b/i.test(body))return 'Data security'
 if(/\b(?:app|online|banking|services?|maintenance)\b/i.test(body))return 'Banking access'
 if(/\b(?:payments?|transfers?|accounts?)\b/i.test(body))return 'Payment security'
 return 'Security alert'
}

// Omit editorial status sentences only at display time. Keep the evidence,
// dispute and estimate checks on the complete reviewed text.
export function reportText(raw){
 const text=raw.replace(/, but the claim remains (?:unconfirmed|unverified)\.(?=\s|$)/gi,'.')
  .replace(/(^|[.!?]\s+)(?:(?:the |this )?(?:report|claim|story|incident) is (?:still )?(?:undergoing|pending) (?:independent )?verification|(?:independent )?verification is (?:still )?pending|we (?:could not|couldn['’]t|cannot|can['’]t) (?:independently )?verify (?:it|this|the (?:claim|report))(?: independently)?|the latest details remain unverified)\.(?=\s|$)/gi,'$1').trim()
 if(!text||text===raw)return raw
 return /\b(?:says?|said|disclosed|reports?|reported|reportedly|according to|may|could|suspected|claims?|denies|denied|alleged)\b/i.test(text)?text:'Reports say '+text
}
const speech=/\breportedly (?:said|says?|stated|reported|disclosed)(?: that)?\s+/i
// Sparse leads have no second sentence. Separate the reported event,
// the affected party and the attribution without inventing an impact.
function shortReport(first,institution,event,place){
 if(!institution||!first.startsWith(institution+' ')||!event.endsWith(' REPORTED'))return
 const rest=first.slice(institution.length+1)
 const disclosure=rest.match(/^reportedly (?:said|says?|disclosed|reported) (?:that )?((?:customer|client|employee|personal)(?: personal)? (?:data|information|records)) (?:was|were) (exposed|leaked)(?: in a data breach)?\.$/i)
 if(disclosure){
  const affected=disclosure[1].replace(/ personal /i,' ')
  return {title:event+' AT '+upper(institution),middle:upper(affected+' may have been '+disclosure[2])+'.',
   detail:'Reports say '+institution+' disclosed the '+(event==='DATA BREACH REPORTED'?'breach':'exposure')+'.'}
 }
 if(/^(?:reportedly )?(?:faced|suffered|was hit by) an? (?:cyberattack|ransomware attack), according to a third-party report\.$/i.test(rest)){
  return {title:event+(place?' IN '+upper(place):''),middle:upper(institution)+' NAMED AS THE TARGET.',
   detail:'A third-party report says '+institution+' '+rest.replace(/^reportedly /i,'').replace(/, according to a third-party report\.$/i,'.')}
 }
}
function detailLine(body,first,second,subject,event,action){
 if(action==='arrest'){
  const arrest=body.match(/\b((?:\d+|one|two|three|four|five|six|seven|eight|nine|ten) (?:more )?arrests)\b/i)
  if(arrest)return arrest[1]+' reported'
 }
 if(/^Reported losses total /i.test(second||''))return event.replace(/ REPORTED$/,'')+' · REPORTED LOSSES'
 if(second&&second.length<=104&&!/^(?:it|they|he|she|this)\b/i.test(second))return second
 if(/\b(?:denies|denied|refutes?|disputes?)\b/i.test(first))return first.length<=104?first:'The reported claim is disputed'
 if(/\b(?:suspected|possible|potential) cyber[ -]?attack\b/i.test(first)&&event==='WEB BANKING SUSPENDED'){
  if(/\bJoey app and insurance apps\b/i.test(first))return 'Joey and insurance apps also suspended'
  return 'Banking access affected amid a possible cyberattack'
 }
 if(!negative.test(first)&&!caution.test(first)){
  const later=first.match(/\bbranches were attacked and (.{10,95})[.]$/i)?.[1]
  if(later)return later
  if(/\bpayment firm\b/i.test(first)&&/\blost\b/i.test(first)&&/cyberattack/i.test(first))return 'Payment firm reportedly lost funds after cyberattack'
  if(/lost access to online payments/i.test(first))return 'Online payment access reportedly disrupted'
  const tail=first.match(/, (?:leaving |with )?((?:millions|thousands|customers|some|[0-9,]+)\b.{8,82})[.]$/i)?.[1]
  if(tail)return tail
  if(/under maintenance/i.test(first)&&/after (?:a |the )?cyberattack/i.test(first))return 'Digital services under maintenance after reported cyberattack'
  if(/according to multiple reports/i.test(first))return 'Multiple sources report '+(event.startsWith('DATA')?'a ':'')+event.replace(/ reported$/i,'').toLowerCase()
  const loss=first.match(/\b(?:stole|stolen)\s+((?:millions|billions|thousands) of [a-z]+)\b/i)
  if(loss)return loss[1]+' reportedly stolen'
 }
 const detail=subject&&first.startsWith(subject+' ')?first.slice(subject.length+1):first
 if(detail.length<=100&&distinct(detail,event))return detail
 if(first.length<=108)return first
 return subject?subject+' · '+event:event
}

export function newsLead(item,line,codes){
 const [raw,link]=line.split(/\n+(?=https:\/\/)/)
 const body=reportText(raw.replace(/^(?:\p{Regional_Indicator}{2}\s*)+[^·\n]{1,45}(?:\s*·\s*|\n+)/u,'')
  .replace(/^(?:\p{Regional_Indicator}{2}\s*)+/u,'').replace(/^·\s*/,'').replace(/^Banking news · /,'').replace(/\s+/g,' ').trim())
 const place=countries[codes[0]]?.[0]||''
 const action=financialFollowup(body)
 const sentences=body.split(/(?<=[.!])\s+(?=[\p{Lu}\d])/u)
 const [first,second]=sentences
 const org=item.name||brief(item,body.replace(/^(?:Reports? say |Reportedly, )/i,'')).subject
 const institution=org&&org.length<=58&&supported(org)&&!/\b(?:reports?|news|police|prosecutors?|reuters|according to|reportedly)\b/i.test(org)?org:''
 const subject=institution||place
 const amount=cardAmount(raw,item)
 const event=upper(eventName(first,item,action))
 let title=upper(first)
 const short=upper(subject?subject+' · '+event:event)
 if(action)title=upper(followupTitles[action]+(place?' in '+place:''))
 else if(!negative.test(first)&&!disputed.test(first)){
  const cy=first.match(/^(?:Reports say )?(.{3,50}?) (?:has )?suspended web banking(?:, the Joey app and insurance apps)? after (?:detecting )?a (possible|suspected) cyberattack\b/i)
  if(cy)title=upper(cy[1]+' takes web banking'+(/Joey app/i.test(first)?' and apps':'')+' offline over '+cy[2]+' cyberattack')
  else if(first.includes(', leaving '))title=upper(first.split(', leaving ')[0])
  else if(/ and hackers stole /i.test(first))title=upper(first.split(/ and hackers stole /i)[0]).replace(/^REPORTEDLY, /,'REPORTS SAY ')
  else if(/\bbranches were attacked and /i.test(first))title=upper(first.split(' and ')[0])
  else if(first.endsWith(', according to multiple reports.'))title=upper(event+(institution?' at '+institution:''))
 }
 if(title.length>100||(!supported(title)&&title.length>68))title=short
 const split=!second&&shortReport(first,institution,event,place)
 if(split)title=split.title
 let middle=split?.middle||upper(detailLine(body,first,second,institution,event,action))
 if(speech.test(middle)){
  const [speaker,claim]=middle.split(speech)
  if(speaker.trim()&&speaker.trim()!==upper(institution))middle=middle.replace(speech,'IS REPORTED TO HAVE SAID ')
  else middle=/\b(?:may|could|might|possibly|suspected|alleged|reportedly)\b/i.test(claim)?claim:'REPORTS SAY '+claim
 }
 if(speech.test(title))title=short
 if(middle.length>115||!supported(middle)||!distinct(middle,title))middle=short
 if(!distinct(middle,title))middle=event
 if(!distinct(middle,event)&&institution&&distinct(short,title))middle=short
 if(!/[.!]$/.test(middle))middle+='.'
 // Only move sentences out of the details when the full facts survive
 // in the two upper lines. A shortened heading cannot replace its source.
 let detail=split?.detail||body
 if(second&&upper(second)===upper(middle)){
  if(sentences.length>=3&&upper(first)===title)detail=sentences.slice(2).join(' ')
  else if(sentences.length===2&&institution&&event.endsWith(' REPORTED')&&!action&&
    !negative.test(first)&&!caution.test(first)&&!disputed.test(first)){
   title=event+' AT '+upper(institution)
   detail=first
  }
 }
 const cover={codes,institution,amount:amount.amount,qualifier:amount.qualifier,event,middle:screen(middle),source:sourceLabel(link)}
 const earlier=/^[1-9]\d{0,21}$/.test(item.estimateRemote||'')?'https://x.com/Bankruptexe/status/'+item.estimateRemote:''
 return {body,link,earlier,cover,title,middle,short,flags:codes.map(flag).join(''),amount,
  score:item.rating??item.score??0,detail}
}

// Same-currency ties can be resolved by exact value. Never rank yuan as
// dollars, add unrelated losses, or blend figures and pins across stories.
export function featured(stories){
 const rated=stories.map(story=>({story,rank:story.score+(story.amount.amount?10:0)}))
 const best=Math.max(...rated.map(r=>r.rank))
 const ties=rated.filter(r=>r.rank===best).map(r=>r.story)
 if(ties.length>1&&ties[0].amount.currency&&ties.every(s=>s.amount.currency===ties[0].amount.currency))
  return ties.reduce((a,b)=>a.amount.value>=b.amount.value?a:b)
 return ties[0]
}
export function headlineLine(label,title){return '🚨 '+label+': '+title+' 🚨'}
export function middleLine(lead){return [lead.flags,lead.middle].filter(Boolean).join(' ')}
export function newsCaption(lead,label){
 const {title,middle,flags,short,body,link,cover}=lead
 const main=headlineLine(label,title)
 const earlier=lead.earlier?'Earlier estimate ↓\n'+lead.earlier:''
 const join=(...lines)=>[...lines,link,earlier].filter(Boolean).join('\n\n')
 // Prefer full copy. Shorten the headline before sacrificing a complete,
 // attributed sentence. The image always uses the actual middle line.
 const options=[
  [main,middle,lead.detail],
  [headlineLine(label,short),middle,body],
  [headlineLine(label,cover.institution?upper(cover.institution):cover.event),middle,body],
  [headlineLine(label,cover.event),short,body]
 ]
 for(const [heading,summary,detail] of options){
  if(heading.includes(': '+upper(summary)+' 🚨'))continue
  const caption=join(heading,[flags,summary].filter(Boolean).join(' '),detail)
  if(weight(caption)<=280){lead.cover.middle=screen(summary);return caption}
 }
 const compact=join(headlineLine(label,cover.event),[flags,body].filter(Boolean).join(' '))
 if(weight(compact)<=280)return compact
 const plain=join('🚨 '+label,[flags,body].filter(Boolean).join(' '))
 if(weight(plain)<=280)return plain
 if(lead.earlier){
  // The previous post takes precedence over a second external link.
  for(const caption of ['🚨 '+label+'\n\n'+body+'\n\n'+earlier,body+'\n\n'+lead.earlier])
   if(weight(caption)<=280)return caption
  throw Error('Confirmation exceeds post length')
 }
 return join('🚨 '+label,body)
}
