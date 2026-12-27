// Called inside the read-only stream worker. A match must come from an exact
// from: rule. Never infer the author from text, a mention or the draft.
const names=new Map([
 ['MyMaybank',['Maybank','MY']],['AskCiti',['Citibank','US']],['BankofAmerica',['Bank of America','US']],
 ['HSBC_UK',['HSBC','GB']],['BarclaysUKHelp',['Barclays','GB']],['AskNationwide',['Nationwide','GB']],
 ['CommBank',['Commonwealth Bank','AU']],['Westpac',['Westpac','AU']],['HDFCBank_Cares',['HDFC Bank','IN']],
 ['TheOfficialSBI',['State Bank of India','IN']],['ZenithBank',['Zenith Bank','NG']],['SaraswatBank',['Saraswat Bank','IN']]
])
export function issuer(handle){return names.get(handle)}
export function disclosure(packet,decision,prefix,now=Date.now()){
 const d=packet?.data
 if(!d||!['INCIDENT','NOTICE'].includes(decision)||d.in_reply_to_user_id||d.referenced_tweets?.length)return
 const matched=packet.matching_rules?.map(r=>r.tag).filter(tag=>tag?.startsWith(prefix)&&names.has(tag.slice(prefix.length)))||[]
 if(matched.length!==1)return
 const handle=matched[0].slice(prefix.length)
 const time=Date.parse(d.created_at)
 if(!(time>=now-6*3600000&&time<=now+30000))return
 const text=(d.note_tweet?.text||d.text||'').replace(/https?:\/\/\S+/g,' ').replace(/\s+/g,' ')
 if(/\b(?:den(?:y|ies|ied)|not|never|no evidence|possible|potential|suspected|alleged|threats?|may|might|could|if|exercise|test|drill|attempt(?:ed)?|prevented|blocked|foiled|scam|impersonat\w*|phishing|third.party|provider|vendor|partner|customer accounts?|last (?:year|month)|anniversary|precaution\w*|maintenance|bukan|tiada|tidak|kemungkinan|penipuan|latihan)\b|\?/i.test(text))return
 const attack='(?:cyber[ -]?attack|ransomware attack|data breach|ddos attack|denial.of.service attack|unauthori[sz]ed access)'
 const subject='(?:we (?:have |are |were |are currently |have been )?(?:suffered|experienced|detected|identified|hit by|affected by|responding to|dealing with|targeted by)|our (?:bank|network|systems?|servers?|services?|platform|infrastructure) (?:was|were|has been|have been|experienced|suffered))'
 const explicit=new RegExp('\\b'+subject+' (?:an? |the |a sustained |a targeted )?'+attack+'\\b|\\b'+attack+' (?:has |is )?(?:on|against|targeting|disrupted|affected|compromised|impacting) our (?:bank|systems?|servers?|services?|platform|network|infrastructure)\\b','i')
 if(!explicit.test(text)&&!/serangan siber (?:terhadap|ke atas) (?:sistem|rangkaian|perkhidmatan) kami/i.test(text))return
 const cat=/ransomware attack/i.test(text)?'Ransomware':/ddos|denial.of.service/i.test(text)?'Disruption':/data breach/i.test(text)?'Data breach':'Intrusion'
 return {handle,cat,time}
}
