import {banks,related,enrich} from './signals.mjs'
// Use only public reporting. Do not locate a target from the publisher or the attacker.
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']s\b/g,'').replace(/[^a-z0-9]+/g,' ').trim()
export function canonical(s){
 const u=new URL(s);u.hash=''
 for(const k of [...u.searchParams.keys()])if(/^(utm_|fbclid|gclid|ref$|mc_)/i.test(k))u.searchParams.delete(k)
 u.searchParams.sort()
 return u.href.replace(/\/$/,'')
}
const directory=[...banks.map(([org,c,...names])=>[org,c,'Finance',org,...names].map((s,i)=>i<3?s:norm(s)).filter(Boolean)),
 ['OMEGA','CH','Business','omega'],['US Justice Department','US','Government','us justice department','department of justice','doj'],
 ['Redis','US','Technology','redis'],['Booking.com','NL','Technology','booking com'],['1Password','CA','Technology','1password'],
 ['Deloitte','','Business','deloitte'],['Polish energy companies','PL','Energy','polish energy'],['Quest Diagnostics','US','Health','quest diagnostics'],
 ['Konami','JP','Technology','konami'],['Eurostar','GB','Transportation','eurostar'],['Coinbase','US','Finance','coinbase'],
 ['Zenith Bank','NG','Finance','zenith bank'],['Access Bank','NG','Finance','access bank'],['First Bank of Nigeria','NG','Finance','first bank of nigeria'],['Guaranty Trust Bank','NG','Finance','gtbank','guaranty trust bank'],['United Bank for Africa','NG','Finance','united bank for africa'],
 ['MoneyGram','US','Finance','moneygram'],['JPMorgan Chase','US','Finance','jpmorgan','jp morgan chase'],
 ['Bank of America','US','Finance','bank of america'],['HSBC','GB','Finance','hsbc'],['Barclays','GB','Finance','barclays'],
 ['Wells Fargo','US','Finance','wells fargo'],['Deutsche Bank','DE','Finance','deutsche bank'],['Santander','ES','Finance','santander'],
 ['Microsoft','US','Technology','microsoft'],['Google','US','Technology','google'],['Apple','US','Technology','apple'],
 ['Amazon','US','Technology','amazon'],['OpenAI','US','Technology','openai'],['Meta','US','Technology','meta platforms'],
 ['PayPal','US','Finance','paypal'],['Equifax','US','Finance','equifax'],['Capital One','US','Finance','capital one'],
 ['Bank of Canada','CA','Finance','bank of canada'],['Bank of England','GB','Finance','bank of england']
]
const aliases={L27:['bangladesh bank finds','bb probes 12 banks','banking in bangladesh'],L1:['sompo'],L3:['voya'],L9:['nestle'],L10:['casio','yotpo'],L13:['digicert','barnes and noble'],L20:['dicker data'],L23:['usps','us postal service'],L36:['omaha'],L37:['fidelity uk'],E3830:['moneygram']}
const places={US:['united states','american','u s','us based'],GB:['uk','british','united kingdom','england'],FR:['french'],AU:['australian'],DE:['german'],JP:['japanese'],BR:['brazilian'],CA:['canadian'],PL:['polish'],NL:['dutch'],IT:['italian'],ES:['spanish'],IN:['indian'],KR:['south korean'],UA:['ukrainian'],NG:['nigerian'],SG:['singaporean'],CH:['swiss'],ZA:['south african']}
const includes=(t,k)=>(' '+t+' ').includes(' '+k+' ')
const sector=t=>/bank|credit union|financial|insurance/.test(t)?'Finance':/hospital|clinic|health|pharma/.test(t)?'Health':/university|school|college/.test(t)?'Education':/government|ministry|city of|council/.test(t)?'Government':/rail|airport|airline/.test(t)?'Transportation':'Unknown'
const keyOf=s=>norm(s).replace(/^(?:the |a |an |major |leading |global |giant |company |firm |retailer |software |tech |financial services |insurance |luxury watchmaker |watchmaker |giant |provider |group |us |uk )+/,'').replace(/ (?:plc|inc|llc|ltd|corp|corporation|limited|group|company)$/,'')
function hash(s){
 let h=0
 for(const c of s)h=(Math.imul(h,31)+c.charCodeAt(0))>>>0
 return h.toString(36)
}
export function cluster(incidents,news,C){
 const targets=new Map(),byTitle=new Map(),active=new Map()
 function register(id,r){
 if(!r)return
 const keys=[norm(r.org),...(r.aliases||[]),...(aliases[id]||[])]
 for(const k of keys)if(k.length>2&&!['kansas','unknown','not available'].includes(k))targets.set(k,id)
 }
 for(const [id,r] of incidents)if(r.aliases||id.startsWith('L')||aliases[id])register(id,r)
 for(const p of news)if(p.id&&incidents.has(p.id))byTitle.set(p.title.normalize().toLowerCase().trim(),p.id)
 const countries=[...Object.entries(C).flatMap(([c,v])=>[norm(v[0]),...(places[c]||[])].map(n=>[n,c]))].sort((a,b)=>b[0].length-a[0].length)
 function attach(p,id){
 const r=incidents.get(id)
 if(!r)return
 p.item=r;p.id=id;r.reports.push({normalized:p.normalized,lang:p.lang,link:p.link,source:p.source,title:p.title,date:p.date,seen:p.seen})
 byTitle.set(p.title.normalize().toLowerCase().trim(),id)
 }
 for(const p of [...news].reverse()){
 if(p.id||p.seeded)continue
 if(p.origin==='filing')continue
 const title=p.normalized||p.title
 const t=norm(title)
 const titleKey=p.title.normalize().toLowerCase().trim()
 if(byTitle.has(titleKey)&&related(incidents.get(byTitle.get(titleKey)),p)){attach(p,byTitle.get(titleKey));continue}
 if(!/\b(?:breach(?:es|ed)?|ransomware|cyber ?attacks?|cyber incident|hacked|hacks|hack|data (?:leak|theft)|stolen|stole|steal|leak(?:s|ed)?|expos(?:es|ed|ing)|ddos|unauthorized access|compromised|attack on|cyber intrusion|hit by|intrusion)\b/.test(t))continue
 if(/\b(?:analysis|rethinking|opinion|regulatory|preparing|simulation|behind a wave|could|might|would|prevents?|thwart|fears?|vulnerabilit\w*|flaws?|tips|how to|simulation|drill|patches|training|at risk of|denies|averted|foiled|avoids?|no evidence of|no breach|no cyberattack|precautionary|disaster recovery plan|not breached)\b/.test(t))continue
 const follow=/\b(?:settlement|lawsuit|arrested|sentenced|indicted|guilty|fined|roundup|recap|anniversary|dies|charged|extradited|charges|conviction|last year)\b/.test(t)
 const orgMatch=title.match(/(?:\b(?:at|against|on|hits?|targeting|targets?|breach(?:es)?|compromises?|hacks?|from|attacks?)\s+)([^,;:]{2,72}?)(?=\s+(?:exposes?|affects?|impacts?|disrupts?|in |after |as |leaves|leaks?|confirmed|affecting |exposed |records |data |customer |and |using )|[,;:]|$)/i)
 const prefix=title.split(/(?:['’]s)?\s+(?:hit by|targeted by|falls victim|reports?|suffers?|faces?|was |confirms?|discloses?|warns?|announces?|acknowledges?|reveals?|says?|breached|hacked|attacked|notifies|investigates?|shuts|systems? |customer |victim of|dealing with|experiences?|ransomware|security breach|cyber ?attack|data (?:theft|breach|leak)|breach|compromised|has been|strike|leaks?|exposes?)\b|[:;,]/i)[0]
 const raw=(/^(hackers?|cyber|breach|attack|ransomware|data |unknown|threat |criminal|suspected|new |[a-z]+ gang)/i.test(prefix)&&orgMatch?orgMatch[1]:prefix).replace(/^(the |a |an )/i,'').trim()
 // A supplier or customer attack is not evidence that the bank itself was breached.
 if(/\b(?:bank|hsbc|santander|barclays|citibank) (?:customers|users|vendors?|contractors?|service providers?|suppliers?|accounts?)\b/.test(t))continue
 const direct=[...targets].filter(([name])=>includes(t,name)).sort(([a],[b])=>t.indexOf(a)-t.indexOf(b)||b.length-a.length)[0]
 const repeated=/\b(?:another|second|separate|again|unrelated|new incident)\b/.test(t)
 if(direct&&!repeated){
 const previous=active.get(keyOf(incidents.get(direct[1]).org))
 if(previous&&related(previous,p,follow)){attach(p,previous.id);continue}
 const r=incidents.get(direct[1])
 if(!previous&&related(r,p,follow)){attach(p,r.id);continue}
 }
 if(p.origin==='search'&&!direct&&!/^(?:[\p{Lu}][\p{L}&.-]* +){1,5}Bank(?: of [\p{Lu}][\p{L}]+)? (?:reports?|confirms?|discloses?|suffers?|hit by|hacked|breached|data breach|cyberattack|investigates?)\b/iu.test(p.title)&&!directory.some(d=>d[2]==='Finance'&&d.slice(3).some(n=>t.startsWith(n+' '))))continue
 if(follow){
 const previous=[...active].find(([k])=>k.length>=5&&includes(t,k))?.[1]
 if(previous)attach(p,previous.id)
 continue
 }
 if(/\b(?:202[0-5]|201\d)\b/.test(t)&&!/dating back/.test(t))continue
 const known=directory.find(d=>p.target&&d[0]===p.target)||directory.find(d=>d.slice(3).some(n=>includes(norm(raw),n)||includes(t,n)&&/^(?:hackers?|data breach|ransomware)/.test(t)))
 let org=known?.[0]||incidents.get(direct?.[1])?.org||raw
 if(!known&&(org===p.title||org.length>72||/^(?:hackers?|police|investigation|officials?|companies|victims|ransomware|security|threat actors?|data|cyberattack|breach|cyber|new|researchers|how|why|attack|report|over |\d)/i.test(org)||!/\p{Lu}/u.test(org)))continue
 const target=norm(raw)
 const found=countries.find(([n])=>n&&includes(target,n))
 const code=p.country||known?.[1]||found?.[1]||(/^(?:US|U\.S\.)\s/.test(raw)?'US':known?.[1]||incidents.get(direct?.[1])?.c[0])
 const key=keyOf(known?org:found&&target.startsWith(found[0]+' ')?target.slice(found[0].length+1):org)
 if(!key||/^(?:bank|hospital|victim|organization|government|agency|company|firm|users|employees|customers|personal information|unknown|university|major bank|data breach)$/.test(key))continue
 const cat=p.category||(/ransomware/.test(t)?'Ransomware':/ddos|disrupt|offline/.test(t)?'Disruption':/stole|theft|steal/.test(t)?'Data theft':/breach|leak|expos/.test(t)?'Data breach':'Intrusion')
 const old=active.get(key)||[...active].find(([k])=>k.length>=5&&includes(t,k)&&!(/^(?:bank|city|university|hospital|energy|government|technology|schools|banks|institutions)$/.test(k)))?.[1]
 if(old&&(!code||!old.c.length||old.c.includes(code))&&!repeated&&related(old,p)){
 if(!old.c.length&&code)old.c=[code]
 attach(p,old.id);continue
 }
 const id='A'+hash(key)+'-'+hash(p.link)
 const r={id,title:p.title,date:p.date.slice(0,10),org,c:code?[code]:[],cat,sector:known?.[2]||sector(target),impact:'Publisher headline indicates a possible incident. Scale, attribution and consequences have not been independently verified.',coverage:'Feed',confidence:'Automated',evidence:'Automatically grouped by named target and reporting window. '+(code?found?'Country named in the target description.':'Country from the organization directory or target label.':'Target location unresolved.'),reports:[],links:[],actor:'Unknown',motive:'Unknown',ai:/\bai (assisted|driven|powered|enabled)\b/.test(t)?'Explicit AI involvement in publisher headline':undefined}
 incidents.set(id,r);active.set(key,r);attach(p,id)
 }
 for(const r of incidents.values())if(r.reports.length){r.reports.sort((a,b)=>b.date.localeCompare(a.date));enrich(r)}
}
