import {financialFollowup,followupTitles} from './financial-followup.mjs'
// Select a heading from the published facts only. News never requests
// or appends an engagement question, including previously cached copy.
const themes=[
 [/\b(?:denies|denied|correction|no evidence|ruled out|unrelated)\b/i,'FACT CHECK'],
 [/\b(?:arrested|arrests?)\b/i,'ARRESTS REPORTED'],
 [/\b(?:restored|resumed|reopened|back online|working again)\b/i,'SERVICE RECOVERY'],
 [/\b(?:breach(?:es)?|leak\w*|exposed|data theft|stolen data|records)\b/i,'DATA SECURITY'],
 [/\b(?:fraud|scam\w*|unauthori[sz]ed|impersonat\w*)\b/i,'FRAUD ALERT'],
 [/\b(?:outage\w*|offline|disrupt\w*|unavailable|suspend\w*|paused|interrupt\w*|restricted|transfers?|delays?|payroll)\b/i,'BANKING ACCESS'],
 [/\b(?:cyber[ -]?attacks?|ransomware|intrusion|hack\w*|ddos|malware)\b/i,'CYBERSECURITY'],
 [/./,'BANKING NEWS'],
]
export function topicTitle(text){
 const facts=text.replace(/https?:\/\/\S+/g,'').trim()
 const action=financialFollowup(facts)
 if(action)return followupTitles[action].toUpperCase()
 return (themes.find(([re])=>re.test(facts))||themes.at(-1))[1]
}
export function discussion(item){
 const body=item.plain||item.text
 if(!item.poll)return body
 const heading=item.heading||item.topic||'Banking security'
 const parts=body.split(/(?<=\.)\s+(?=[^.]+\?$)/)
 return ['🚨 POLL: '+heading.toUpperCase(),...parts].join('\n\n')
}
