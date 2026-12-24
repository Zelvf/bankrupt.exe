import backfill from './backfill.json'
import {canonical,cluster} from './incident.mjs'
// Indexes refer to immutable URLs in seed.json.
const labels=[
[[0],'Aerospace and defense firms','US','Defence industry','Campaign','A reported AI-assisted campaign targeted firms in the US and Europe. Other countries are unspecified.','Reported','AI-assisted campaign in SecurityWeek headline'],
[[1,19,30],'Sompo','JP','Finance','Data breach','A supplier breach may have put insurance customer information at risk.','Reported','','Up to 27.57 million at risk'],
[[3,16],'Voya Financial','US','Finance','Data breach','The company disclosed a breach involving financial advisors.','Disclosed'],
[[5],'Yazio','DE','Technology','Data breach','A nutrition app reportedly lost control of user information.','Reported','','26.5 million users'],
[[9],'Nestlé','CH','Business','Data breach','The report describes exposure of email addresses.','Reported','','1 million addresses'],
[[10],'Casio','JP','Business','Data breach','Casio says a breach at its provider Yotpo exposed customer information.','Disclosed','','1.35 million records'],
[[12],'W3C','','Technology','Data breach','The standards body reset account passwords after unauthorized access.','Disclosed'],
[[13],'DigiCert and Barnes & Noble','US','Business','Data theft','Compromised websites put payment card information at risk. Theft totals remain unclear.'],
[[15],'itch.io','US','Technology','Data breach','The game marketplace disclosed exposure affecting early adopters.','Disclosed'],
[[20],'Dicker Data','AU','Technology','Intrusion','A report describes unauthorized access to cloud partner environments.'],
[[23,34],'USPS','US','Transportation','Intrusion','USPS acknowledged an attack. The reported theft remains a separate claim.','Disclosed'],
[[25],'Jacksonville University','US','Education','Data theft','Qilin reportedly published documents with personal information about students and families.','Claim'],
[[26],'Total Waste Solutions','BE','Business','Intrusion','A listing linked to a supplier hack named 143 municipalities. The extent of exposure is unclear.'],
[[27],'Banks in Bangladesh','BD','Finance','Disruption','Bangladesh Bank inspectors reported disruptions at 13 of 14 targeted banks and financial institutions. The report does not identify each bank.'],
[[28],'Allstate','US','Finance','Intrusion','Reporting examines staffing changes preceding an incident. A causal connection is unproven.'],
[[29],'CloudSEK','IN','Technology','Data theft','WhiteArmor claims it took company data. Independent confirmation is pending.','Claim'],
[[31],'Kansas','US','Government','Disruption','Kansas declared a disaster in response to a cyberattack.'],
[[32],'Ivanti','US','Technology','Disruption','The provider halted IT service management cloud services following an attack.','Reported','DataBreaches describes the attack as AI-driven'],
[[36],'City of Omaha','US','Government','Ransomware','Omaha acknowledged a ransomware incident amid state emergency declarations.','Disclosed'],
[[37],'Fidelity UK','GB','Finance','Data breach','A UK investment platform reported a breach.','Disclosed'],
[[39],'French accounting software provider','FR','Technology','Intrusion','Bank account testing was reported after a provider was attacked.']
]
export function assemble(archive,seed,rows,withdrawn=[],C={}){
 const map=new Map(seed.map(r=>[canonical(r.link),r]))
 for(const r of rows){
 if(map.has(canonical(r.link))&&r.source.includes('Bluesky'))continue
 map.set(canonical(r.link),{...r,date:new Date(r.date).toISOString()})
 }
 const bd={title:'BB probes 12 banks after cyberattack reports',source:'The Daily Star',date:'2026-12-23T18:34:07.000Z',link:'https://www.thedailystar.net/business/news/bb-probes-12-banks-after-cyberattack-reports-4366911'}
 if(!withdrawn.includes(bd.link))map.set(canonical(bd.link),bd)
 const idx=new Map(seed.map((r,i)=>[canonical(r.link),i]))
 for(const url of withdrawn)map.delete(canonical(url))
 const incidents=new Map(archive.map(r=>[r.id,{...r,coverage:'Archive',reports:[]}]))
 for(const [id,title,date,org,c,sector,impact,link,published] of [
 ['H1','Morris worm disrupts early internet research networks','1988-11-02','US universities and research centers',['US'],'Science','A rapidly spreading worm interrupted work on connected academic and government systems.','https://www.fbi.gov/history/cases-and-criminals/morris-worm'],
 ['H2','Melissa virus overwhelms email systems','1999-03-26','Multiple organizations',['US'],'Business','The spread of infected messages disrupted mail service. The US is one documented location, and the full geographic extent is uncertain.','https://www.fbi.gov/history/cases-and-criminals/melissa-virus'],
 ['H3','Marks & Spencer reports service disruption','2025-04-23','Marks & Spencer',['GB'],'Business','The retailer changed operations to protect customers while responding to a cyber incident. The date is an update, not the start of the disruption.','https://corporate.marksandspencer.com/newsroom/press-releases/cyber-incident-further-update','2025-04-23']
 ])incidents.set(id,{id,title,date,org,c,sector,impact,links:[link],reports:[],published,coverage:'Archive',cat:'Disruption',actor:'Unknown',motive:'Unknown',confidence:published?'Disclosed':'Reviewed',evidence:published?'Company update':'FBI historical account'})
 const linked=new Map()
 for(const {articles,...r} of backfill){
 const first=[...articles].sort((a,b)=>a.date.localeCompare(b.date))[0]
 incidents.set(r.id,{...r,title:first.title,date:first.date.slice(0,10),coverage:'Feed',sector:'Finance',actor:'Unknown',motive:'Unknown',evidence:'Selected bank reporting. Dates reflect the earliest linked publication.',reports:[],links:[]})
 for(const article of articles){
 const key=canonical(article.link)
 if(withdrawn.some(url=>canonical(url)===key))continue
 map.set(key,{...article,seen:map.get(key)?.seen})
 linked.set(key,r.id)
 }}
 const directReports=new Set([...map.values()].filter(p=>!p.link.includes('news.google.com/')).map(p=>p.source+'|'+p.title.toLowerCase()))
 const news=[]
 for(const p of [...map.values()].sort((a,b)=>b.date.localeCompare(a.date))){
 if(p.origin==='search'&&!linked.has(canonical(p.link))&&directReports.has(p.source+'|'+p.title.toLowerCase()))continue
 const n=idx.get(canonical(p.link)),tag=labels.find(l=>l[0].includes(n))
 let id=linked.get(canonical(p.link))||(n===35?'E3830':'')
 if(tag){
 const [nums,org,c,sector,cat,impact,confidence='Reported',ai,records]=tag
 id='L'+nums[0]
 if(!incidents.has(id))incidents.set(id,{id,org,c:c?[c]:[],sector,cat,impact,confidence,ai,records,title:p.title,date:p.date.slice(0,10),coverage:'Feed',evidence:'Editorial classification from attributed reporting. Location refers to organization or named target.',reports:[],links:[],actor:'Unknown',motive:'Unknown'})
 }
 const item=incidents.get(id)
 if(item)item.reports.push(p)
 news.push({...p,id,item,seeded:n!==undefined})
 }
 cluster(incidents,news,C)
 for(const [id,r] of incidents)if(id.startsWith('B_')&&!r.reports.length)incidents.delete(id)
 return {all:[...incidents.values()],news}
}
