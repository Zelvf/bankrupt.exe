// Private matching metadata only. Do not retain the original social text.
const clean=s=>s.replace(/https?:\/\/\S+|@[\w_]+/gi,' ').normalize('NFKC').toLowerCase()
 .replace(/\b(?:breaking|update|just in|exclusive|news|alert|urgent)\b/g,' ').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
function fingerprint(s){
 let h=0
 for(let i=0;i<s.length;i++)h=(Math.imul(h,31)+s.charCodeAt(i))>>>0
 return h
}
export function signature(text){
 const s=clean(text)
 const words=s.split(' ').slice(0,100)
 if(words.length<4)return [fingerprint(s)]
 return [...new Set(words.slice(1).map((w,i)=>fingerprint(words[i]+' '+w)))]
}
export function copied(a,b){
 const set=new Set(a)
 return b.filter(n=>set.has(n)).length>=0.76*Math.min(a.length,b.length)
}
export function domainKey(domain){
 const parts=domain.toLowerCase().split('.')
 return parts.slice(parts.at(-1).length===2&&/^(com|co|net|or|org|gov)$/.test(parts.at(-2))?-3:-2).join('.')
}
const wire=/\b(?:reuters|associated press|bloomberg|agence france.presse|afp|press trust of india|pti|bbc)\b/i
export function attribution(text){
 const name=text.match(wire)?.[0].toLowerCase()
 if(name)return ({'associated press':'apnews.com','press trust of india':'pti','agence france-presse':'afp','agence france presse':'afp',afp:'afp',pti:'pti'})[name]||name+'.com'
 const mention=text.match(/(?:\bvia|\bsource|\baccording to|\bfrom)\s*[:\-]?\s*@(\w+)/i)
 if(mention)return 'via:'+mention[1].toLowerCase()
}
const weak=/[?？]|\b(?:attempt\w*|claim\w*|alleg\w*|reportedly attempted|rumou?rs?|suspect\w*|possibly|possible|potential|might|may have|would|could|if|unverified|unconfirmed|disputed|den(?:y|ies|ied)|false|never|no|not|hoax|fake|simulation|drill|prevent\w*|avoid\w*|blocked|foiled|thwarted|precaution\w*|threatens?|warning|exercise|third.party|supplier|vendor|phishing|scam\w*|for sale|selling|seller|dark web|darknet|listed|auction|last (?:year|month|week)|recap|anniversary|retrospective|restored|resumed|recovered|arrest\w*|maintenance)\b/i
const attacks=[
 ['Ransomware',/\b(?:ransomware|rançongiciel)\b/i],
 ['Disruption',/\b(?:ddos|denial.of.service)\b/i],
 ['Data breach',/\b(?:data (?:breach|leak|theft)|leaked (?:data|records)|exposed (?:customer|client) data|fuite de données|datenleck|filtración de datos|vazamento de dados)\b|数据泄露|情報漏洩/iu],
 ['Intrusion',/\b(?:cyber[ -]?attack|cyberattaque|cyberangriff|ciberataque|hacked|hackers (?:breached|broke into|infiltrated)|unauthori[sz]ed access|ataque cibernético)\b|網路攻擊|网络攻击|サイバー攻撃/iu]
]
export function attack(text){
 return !weak.test(text)&&attacks.find(([,pattern])=>pattern.test(text))?.[0]
}
export function observation(d,lead){
 if(lead.review!=='INCIDENT'||lead.lane!=='Bank lead'||!lead.bank||lead.sector||lead.backup||
  !lead.published||lead.event?.institutions.length!==1||lead.event.institutions[0]!==lead.bank||
  d.in_reply_to_user_id||d.referenced_tweets?.length||!/^[1-9]\d{0,19}$/.test(d.author_id||''))return
 const text=d.note_tweet?.text||d.text||''
 const cat=attack(text.replace(/https?:\/\/\S+/gi,' '))
 if(!cat||/^RT\s|(?:https?:\/\/)?(?:www\.)?(?:x|twitter)\.com\/\w+\/status\//i.test(text))return
 const urls=d.note_tweet?.entities?.urls||d.entities?.urls||[]
 const refs=new Set()
 for(const e of urls){
  try{
   const u=new URL(e.unwound_url||e.expanded_url)
   if(/(^|\.)(x\.com|twitter\.com)$/.test(u.hostname)){
    if(!u.pathname.startsWith('/i/')&&!u.pathname.includes('/status/'+d.id+'/'))return
    continue
   }
   refs.add(domainKey(u.hostname))
  }catch{return}
 }
 if(/https?:\/\//i.test(text)&&!urls.length)return
 const origin=attribution(text)||refs.values().next().value
 if(!origin&&/\b(?:via|according to|source:)\s+/i.test(text))return
 return {author:String(fingerprint("account:"+d.author_id)+1),bank:lead.bank,cat,origin,signature:signature(text),
  amount:lead.money||'',scope:lead.event.scope||''}
}
