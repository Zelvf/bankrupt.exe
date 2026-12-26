import {chinaPayments} from './china-payments.mjs'
import {storyTopic,storyFact} from './story-topic.mjs'

// Feed matching is scoped to the rolling wire. Never use a category label
// alone as evidence that two events are the same, or as a new victim name.
const aliases=[
 [/\b(?:bankofindia|bank ofindia)\b|インド銀行/gi,'Bank of India'],
 [/\bcsbbank\b/gi,'CSB Bank'],
 [/\b(?:CGD|Portugal[’']s largest bank|largest bank in Portugal)\b/gi,'Caixa Geral de Depósitos'],
 [/\bBOB\b(?=.{0,60}\b(?:leak|data|breach|banking)\b)/g,'Bank of Baroda']
]
function clean(text){
 let s=String(text||'').replace(/https?:\/\/\S+/gi,'')
 for(const [pattern,name] of aliases)s=s.replace(pattern,name)
 return s
}
function target(text){
 if(!text)return
 if(/^(?:banks in cambodia|cambodian banks)$/i.test(text))return 'banksinkh'
 if(/^DIAS$/i.test(text))return 'dias'
 if(/^bank of baroda$/i.test(text))return 'bankofbaroda'
 if(/^cr[eé]dit mutuel ark[eé]a$/i.test(text))return 'creditmutuelarkea'
 return storyTopic(text,{kind:'Cyber incident'})?.split(':')[0]
}
// Only known identifiers can leave the Worker. The structured subject takes
// precedence over incidental mentions of another bank in a roundup.
export function reportTopic(text,opts={}){
 const s=clean(text)
 const topic=storyTopic(s,opts)
 const subject=target(opts.bank)
 if(!subject&&topic?.startsWith('indianbank:')&&/\b(?:a|an|unnamed|another|major|large) indian bank\b/i.test(s))return
 const extra=!topic&&(/\bbank of baroda\b/i.test(s)?'bankofbaroda':
  /\bcr[eé]dit mutuel ark[eé]a\b/i.test(s)?'creditmutuelarkea':undefined)
 const org=subject||topic?.split(':')[0]||extra
 if(!org)return
 return topic?org+topic.slice(topic.indexOf(':')):storyFact(s,org,{...opts,kind:'Cyber incident'})
}
export function coverageKey(row){
 if(row.item?.id===chinaPayments.id||row.id===chinaPayments.id||row.topic===chinaPayments.topic)return chinaPayments.topic
 if(row.label==='Market Watch'||row.title?.endsWith(' · National cyber alert'))return
 const name=row.item?.org||(row.social&&row.title?.includes(' · ')?row.title.split(' · ')[0]:'')
 const topic=row.topic==='GR-DIAS-20261221'?'dias:exposure':row.topic||reportTopic(row.title,{bank:name})
 if(!topic)return
 const org=target(name)
 const key=org&&topic.includes(':')?org+topic.slice(topic.indexOf(':')):topic
 if(/:(?:arrest|scope|response|restored)$/.test(key))return key
 if(row.social&&/ · Service recovery$/.test(row.title))return key.split(':')[0]+':restored'
 if(row.social&&/ · (Disputed account|Response to a claim)$/.test(row.title))return key.split(':')[0]+':response'
 return key.replace(/:(?:restriction|transactions|exposure|ransomware|incident)$/,':incident')
}
