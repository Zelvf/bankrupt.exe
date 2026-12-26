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
export function storyArt(item,text){
 if(item.poll)return
 const [,symbol,topic]=themes.find(([re])=>re.test(item.plain))||[null,null,'Financial news']
 const copy=item.plain.split(/\n\nhttps?:/)[0].replace(/^🚨 (?:EARLY REPORT|BREAKING|UPDATE)[^\n]*\n+/u,'').replace(/\p{Regional_Indicator}|🚨/gu,'').trim()
 const headline=item.art?.headline||copy
 if(!headline||/[^\x20-\x7e\u00a0-\u024f’‘“”–—\n]/.test(headline))return
 return {symbol,layout:0,codes:item.art?.codes||[],label:(item.phase==='discussion'?'Discussion':text.startsWith('🚨 BREAKING')?'Breaking':'Update')+'   /   '+topic,
  headline,meta:item.source?.startsWith('https://')?new URL(item.source).hostname.replace(/^www\./,''):'',
  stamp:new Date(item.stamp).toISOString().slice(0,16).replace('T',' ')}
}
const forms={
 shield:'M0 -177 150 -117V-20Q150 100 0 183Q-150 100 -150 -20V-117Z M-68 -3 -15 50 78 -50',
 files:'M-120 -160H45L121 -84V160H-120Z M44 -158V-82H120 M-65 -23H60 M-65 31H60 M-65 85H12',
 card:'M-191 -121H191V121H-191Z M-191 -56H191 M-132 48H-76 M-38 48H12 M80 48H134',
 lock:'M-92 -31V-80A92 92 0 0 1 92 -80V-31 M-140 -31H140V161H-140Z M0 49V87',
 pulse:'M-208 7H-108L-62 -83 -9 130 46 -148 91 7H202',
 recovery:'M-150 -78A165 165 0 1 0 -65 -152 M-154 -164V-74H-66 M-68 0 -15 53 81 -47',
 chip:'M-121 -121H121V121H-121Z M-55 -55H55V55H-55Z'+[0,90,180,270].map((_,i)=>[-78,-26,26,78].map(x=>i%2?'M'+x+' '+(i===1?121:-121)+'v'+(i===1?51:-51):'M'+(i?-121:121)+' '+x+'h'+(i?-51:51)).join('')).join('')
}
export function emblem(key){
 const path=forms[key]
 if(!path)return ''
 let out='<g transform="translate(1204 312)"><circle r="269" fill="#021612" stroke="#50ec99" stroke-width="2"/><circle r="250" fill="url(#dots)" stroke="#28765b" stroke-width="2"/>'
 for(let i=0;i<120;i++)out+='<path transform="rotate('+i*3+')" d="M0 -280v'+(i%5?6:17)+'" stroke="'+(i%5?'#439a70':'#aeffdb')+'" stroke-width="3"/>'
 out+='<g transform="rotate(-9)" fill="none" stroke-linecap="round" stroke-linejoin="round">'
 for(const [y,w,c,alpha] of [[9,56,'#00ef89',.08],[5,37,'#00ef89',.15],[13,20,'#107a54',1],[0,20,'#51ffac',1],[-4,6,'#deffef',1]])
  out+='<path transform="translate(0 '+y+')" stroke="'+c+'" stroke-width="'+w+'" opacity="'+alpha+'" d="'+path+'"/>'
 return out+'</g></g>'
}
