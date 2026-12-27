import {countryCodes} from '../x-flags.mjs'
import {financialFollowup,followupTitles} from '../financial-followup.mjs'
import {flag} from '../cyber-briefs.mjs'
import countries from '../public/countries.json' with {type:'json'}

// Use the screened copy directly. The live feed is independently grouped and
// can be several refreshes behind the private relay, or have no map pin.
const topics=[
 [/\b(?:denies|denied|correction|refutes|retracted)\b/i,'Bank security','Claim','disputed'],
 [/\b(?:arrested|arrests?)\b/i,'Investigation','Arrests','reported'],
 [/\b(?:restored|resumed|reopened|back online)\b/i,'Service update','Services','resuming'],
 [/\bransomware\b/i,'Ransomware report','Ransomware','reported'],
 [/\b(?:breach(?:es)?|leak\w*|exposed|data theft|stolen data|records)\b/i,'Data security','Data security','alert'],
 [/\b(?:stole|stolen|theft|siphon\w*|drained)\b/i,'Payment update','Theft','reported'],
 [/\b(?:unauthori[sz]ed|fraudulent)\b/i,'Payment update','Fraud','alert'],
 [/\b(?:cyber.?attacks?|hack\w*|intrusion|ddos|malware|compromised)\b/i,'Bank security','Cyberattack','reported'],
 [/\b(?:limits?|caps?|restrict\w*)\b/i,'Payment update','Payment','restrictions'],
 [/\b(?:outage|offline|access|disrupt\w*|unavailable|suspend\w*|halt\w*|paused)\b/i,'Service disruption','Service','disruption'],
 [/./,'Bank security','Financial','alert'],
]
// The studio's bundled fonts lack the rupee glyph. Keep the original
// currency and amount in the caption and spell out INR on screen.
export const screenText=text=>text.replace(/₹[ \t]*/g,'INR ')
export const reportTime=date=>['Report time',date.toISOString().slice(11,16),'UTC',date.toUTCString().slice(5,16).toUpperCase(),'']
const weight=s=>Array.from(s).reduce((n,c)=>n+(c.codePointAt(0)<=4351?1:2),0)
function divide(s){
 if(s.length<=118)return [s,'']
 const cuts=Array.from(s.matchAll(/ /g),m=>m.index).filter(i=>i>=s.length*.33&&i<=s.length*.67)
 const cost=i=>Math.abs(s.length/2-i)-(/[.,:!?]$/.test(s.slice(0,i))?18:/^(?:and|as|after|while|when|but|with|affecting|including) /.test(s.slice(i+1))?12:0)
 const cut=cuts.sort((a,b)=>cost(a)-cost(b))[0]??Math.floor(s.length/2)
 return [s.slice(0,cut).trim(),s.slice(cut).trim()]
}
export function alertFilm(item){
 const summary=item.plain.replace(/^🚨\s*(?:EARLY REPORT|BREAKING|UPDATE|ALERT)?\s*/u,'').trim()
 const codes=countryCodes(summary,item.cc||item.art?.codes?.[0])
 const iso=codes.length===1&&countries[codes[0]]?codes[0]:'XX'
 const [place,,numeric,lat,lon]=countries[iso]||['Global',null,0,15,0]
 const date=new Date(item.stamp)
 const action=financialFollowup(summary)
 const [,category,a,b]=action?[null,'Investigation',...followupTitles[action].split(' ')]:topics.find(([re])=>re.test(summary))
 const ai=/\b(?:AI(?:[- ](?:assisted|powered|driven|enabled))? (?:cyber.?attacks?|attacks?)|(?:hackers?|attackers?) .{0,25}(?:used|using|deployed) (?:AI|artificial intelligence))\b/i.test(summary)
 const title=ai&&(a==='Theft'||a==='Cyberattack')?['AI-assisted','cyberattack']:[a,b]
 const [lead,detail]=divide(screenText(summary))
 const focus=category==='Investigation'&&summary.match(/(?:₹|INR )\s*([\d,.]+) (crore|lakh) cyber heist\b/i)
 const context=focus?['Case details','INR '+focus[1],focus[2],'Reported value of the cyber heist.','']:
  ['Report context',category,place,item.official?'Institution statement':'Published report','']
 const scenes=[
  [place,...title,lead,''],
  detail?['Report details','What was','reported',detail,'']:context,
  reportTime(date)]
 const intro='🚨 BREAKING: '+title.join(' ').toUpperCase()+(iso!=='XX'&&place.length<=24?' IN '+place.toUpperCase():'')
 const body=(flag(iso)?flag(iso)+' ':'')+summary
 const candidates=[intro+'\n\n'+body,'🚨 BREAKING: '+title.join(' ').toUpperCase()+'\n\n'+summary,'🚨 BREAKING\n\n'+summary]
 const caption=candidates.find(s=>weight(s)<=280)
 if(!caption)throw Error('Alert exceeds post length')
 return {caption,category,videoOnly:true,art:{landscape:true,urgent:true,source:'',iso,place,numeric,
  location:[lon,lat],early:!item.official,chip:iso==='XX'?'ALERT':iso,scenes,
  dateLabel:date.toUTCString().slice(5,16).toUpperCase(),
  fields:[place,date.toISOString().slice(5,10).replace('-',' / '),category,'Breaking']}}
}
