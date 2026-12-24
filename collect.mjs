import {XMLParser} from 'fast-xml-parser'
import {translate,partners,filings,notices} from './signals.mjs'
const feeds={'The Record':'https://therecord.media/feed','SecurityWeek':'https://www.securityweek.com/feed/','DataBreaches':'https://www.databreaches.net/feed/'}
const extra={
 'Banking Dive':'https://www.bankingdive.com/feeds/news/',
 'Finextra':'https://www.finextra.com/rss/headlines.aspx',
 'FinTech Futures':'https://www.fintechfutures.com/rss.xml',
 'GBHackers News':'https://gbhackers.com/feed/',
 'Love FM Belize':'https://lovefm.com/feed/',
 'Cyber Security News':'https://cybersecuritynews.com/feed/','The Hacker News':'https://feeds.feedburner.com/TheHackersNews','Infosecurity Magazine':'https://www.infosecurity-magazine.com/rss/news/','Bank search':'https://news.google.com/rss/search?q='+'%22bank%22%20%28%22cyberattack%22%20OR%20%22hacked%22%20OR%20%22data%20breach%22%29%20when%3A1d'+'&hl=en-US&gl=US&ceid=US:en'}
async function load([source,url,lang]){
 for(let n=0;n<2;n++)try{
 const res=await fetch(url,{signal:AbortSignal.timeout(8500),headers:{'User-Agent':'Bankrupt.exe/2.0 RSS reader'}})
 if(!res.ok)throw Error('HTTP '+res.status)
 const xml=await res.text()
 if(xml.length>1500000||/<!ENTITY/i.test(xml))throw Error()
 const doc=new XMLParser({parseTagValue:false,ignoreAttributes:!lang,processEntities:true}).parse(xml)
 const items=doc.rss?.channel?.item||doc.feed?.entry
 if(!items)throw Error('Invalid feed')
 const rows=[items].flat().flatMap(i=>{
 try{
 const u=new URL(i.link?.['@_href']||i.link)
 if(u.protocol!='https:'||u.hostname.replace(/^www\./,'')!=(source==='The Hacker News'?'thehackernews.com':new URL(url).hostname.replace(/^www\./,''))||u.username||u.password)return []
 u.hash='';u.search=''
 const date=new Date(lang==='zh'&&/^.{10} .{5}$/.test(i.pubDate)?i.pubDate.replace(' ','T')+':00+08:00':i.pubDate||i.updated).toISOString()
 if(Date.parse(date)>Date.now()||!i.title)return []
 const search=source==='Bank search'
 const publisher=search?String(i.source||'Google News').slice(0,100):source
 let title=(i.title['#text']||i.title).replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').trim()
 if(lang&&lang!=='en'){
 const fields=translate(title)
 return fields&&Date.now()-Date.parse(date)<30*864e5?[{source,link:u.href,date,title,lang,...fields}]:[]
 }
 if(search&&title.endsWith(' - '+publisher))title=title.slice(0,-publisher.length-3)
 if((extra[source]||lang==='en')&&(!/\b(?:banks?|banque|banco|hsbc|barclays|santander|jpmorgan|wells fargo|arkéa)\b/i.test(title)||!/(?:cyber.?attack|hack|breach|ransomware|cyber incident|intrusion|data leak|ddos)/i.test(title)))return []
 if((extra[source]||lang==='en')&&(Date.now()-Date.parse(date)>7*864e5||/\b(?:no breach|no cyberattack|preventing|fight against|prevention|precaution|no evidence of)\b/i.test(title)))return []
 if(search&&/\b(?:cash|warning|advises?|alert|fears?|how to|risks?|tips|scams?|audit|bank accounts?|bank details|insurance|trojan|phishing|banking malware|preparedness|refund|seeks|simulation|drill|food bank|blood bank)\b/i.test(title))return []
 return [{link:u.href,source:publisher,title:title.slice(0,240),date,...(search?{origin:'search'}:{})}]
 }catch{return []}})
 if(rows.length||(lang||extra[source])&&items)return rows
 throw Error()
 }catch(e){if(n){console.warn(source,e.name,e.message.slice(0,90));throw Error(source)};await new Promise(r=>setTimeout(r,800))}
}
 async function social(){
 try{
 const response=await fetch('https://public.api.bsky.app/xrpc/app.bsky.feed.getAuthorFeed?actor=bleepingcomputer.com&limit=50',{signal:AbortSignal.timeout(8000)})
 const feed=(await response.json()).feed
 const responseRows=feed.map(({post:p})=>({title:p.embed?.external?.title?.slice(0,240),source:'BleepingComputer · Bluesky',link:p.embed?.external?.uri,date:new Date(p.record.createdAt).toISOString()}))
 const posts=feed.flatMap(({post:p})=>p.author.handle==='bleepingcomputer.com'&&p.embed?.external?.uri?.startsWith('https://www.bleepingcomputer.com/')?[{link:p.embed.external.uri,date:new Date(p.record.createdAt).toISOString(),url:'https://bsky.app/profile/bleepingcomputer.com/post/'+encodeURIComponent(p.uri.split('/').pop())}]:[])
 if(!posts.length)throw Error()
 
 return {posts,rows:[...new Map(responseRows.filter(r=>r.title&&posts.some(p=>p.link===r.link)).reverse().map(r=>[r.link,r])).values()]}
 }catch{throw Error('Bluesky')}
 }

export async function collect(slot,skipSearch=false){
 const sources={...feeds,...extra}
 if(skipSearch)delete sources['Bank search']
 const minute=Math.floor(Date.parse(slot)/60000)
 const jobs=Object.entries(sources).map(load)
 // Stagger the larger international feeds and issuer filings.
 for(let j=0;j<3;j++){
 const [source,lang,url]=partners[(minute%3)*3+j]
 jobs.push(load([source,url,lang]))
 }
 if(minute%15===0)jobs.push(load(['Greater Belize Media','https://www.greaterbelize.com/feed/','en']))
 if(minute%5===0)jobs.push(readSEC(filings[Math.floor(minute/5)%filings.length]))
 const results=await Promise.allSettled([...jobs,social()])
 const posts=results.at(-1).value?.posts
 const errors=results.filter(r=>r.status==='rejected').map(r=>r.reason.message)
 const rows=results.flatMap(r=>r.status==='fulfilled'?r.value.rows||r.value:[])
 return {rows,errors,posts}
}
async function readSEC(issuer){
 try{
 const url='https://data.sec.gov/submissions/CIK'+String(issuer[0]).padStart(10,'0')+'.json'
 const res=await fetch(url,{headers:{'User-Agent':'Bankrupt.exe public reporting (https://bankruptdotexe.xyz)'},signal:AbortSignal.timeout(12000)})
 if(!res.ok)throw Error()
 return notices(issuer,await res.json())
 }catch{throw Error('SEC EDGAR · '+issuer[1])}
}
