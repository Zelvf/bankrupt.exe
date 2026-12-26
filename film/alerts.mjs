import {countryCodes} from '../x-flags.mjs'
import {flag} from '../cyber-briefs.mjs'
import countries from '../public/countries.json' with {type:'json'}

// Use the screened copy directly. The live feed is independently grouped and
// can be several refreshes behind the private relay, or have no map pin.
const topics=[
 [/\b(?:denies|denied|correction|refutes|retracted)\b/i,'Bank security','Claim','disputed','What does the original statement say?','Check the','statement','Read the full correction before sharing the original claim.'],
 [/\b(?:restored|resumed|reopened|back online)\b/i,'Service update','Services','resuming','Which services are back online?','Check your','last payment','Review pending transactions before trying a payment again.'],
 [/\bransomware\b/i,'Ransomware report','Ransomware','reported','What systems have been affected?','Watch for','impersonation','Use the official app to check messages about your account.'],
 [/\b(?:breach(?:es)?|leak\w*|exposed|data theft|stolen data|records)\b/i,'Data security','Data security','alert','Which records were affected?','Watch for','impersonation','A caller who knows your details may still be an impostor.'],
 [/\b(?:stole|stolen|theft|siphon\w*|drained)\b/i,'Payment update','Theft','reported','Which safeguards failed to stop the theft?','Check recent','transactions','Report unfamiliar transfers through your bank’s official channels.'],
 [/\b(?:unauthori[sz]ed|fraudulent)\b/i,'Payment update','Fraud','alert','What checks are in place to catch fraud?','Check recent','transactions','Report unfamiliar transfers through your bank’s official channels.'],
 [/\b(?:cyber.?attacks?|hack\w*|intrusion|ddos|malware|compromised)\b/i,'Bank security','Cyberattack','reported','Which systems were affected?','Check official','notices','Look for details on what happened and which services are affected.'],
 [/\b(?:limits?|caps?|restrict\w*)\b/i,'Payment update','Payment','restrictions','Which payments are affected?','Check your','limits','Check the latest limits in the official banking app before sending money.'],
 [/\b(?:outage|offline|access|disrupt\w*|unavailable|suspend\w*|halt\w*|paused)\b/i,'Service disruption','Service','disruption','When will customers regain access?','Before you','retry','Check the status of pending payments in the official app.'],
 [/./,'Bank security','Financial','alert','What happens next for customers?','Follow official','updates','Check the institution’s own notices for details on who is affected.']
]
const weight=s=>Array.from(s).reduce((n,c)=>n+(c.codePointAt(0)<=4351?1:2),0)
function divide(s){
 if(s.length<=108)return [s,'']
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
 const [,category,a,b,question,c,d,action]=topics.find(([re])=>re.test(summary))
 const ai=/\b(?:AI(?:[- ](?:assisted|powered|driven|enabled))? (?:cyber.?attacks?|attacks?)|(?:hackers?|attackers?) .{0,25}(?:used|using|deployed) (?:AI|artificial intelligence))\b/i.test(summary)
 const title=ai&&(a==='Theft'||a==='Cyberattack')?['AI-assisted','cyberattack']:[a,b]
 const [lead,detail]=divide(summary)
 const scenes=[
  [place,...title,lead,''],
  detail?['Report details','What was','reported',detail,'']:['Key question','What comes','next?',question,''],
  ['Customer guidance',c,d,action,'']]
 const intro='🚨 BREAKING: '+title.join(' ').toUpperCase()+(iso!=='XX'&&place.length<=24?' IN '+place.toUpperCase():'')
 const body=(flag(iso)?flag(iso)+' ':'')+summary
 const candidates=[intro+'\n\n'+body+'\n\n'+question,intro+'\n\n'+body,'🚨 BREAKING\n\n'+summary]
 const caption=candidates.find(s=>weight(s)<=280)
 if(!caption)throw Error('Alert exceeds post length')
 return {caption,category,videoOnly:true,art:{landscape:true,urgent:true,source:'',iso,place,numeric,
  location:[lon,lat],early:!item.official,chip:iso==='XX'?'ALERT':iso,scenes,
  dateLabel:date.toUTCString().slice(5,16).toUpperCase(),
  fields:[place,date.toISOString().slice(5,10).replace('-',' / '),category,'Breaking']}}
}
