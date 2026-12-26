import {queueAlert} from './cyber-briefs.mjs'
import {regional,searches,cleanText,relevant,feedDiagnostic} from './news-sources.mjs'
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
async function load([source,url,lang,host],world,privateOnly=false){
 const search=source==='Bank search'||source.startsWith('News search ')
 const attempts=privateOnly?1:2
 const articles=[]
 let seen=0
 for(let n=0;n<attempts;n++)try{
 const atom=n>0&&source==="ZATAZ"
 const res=await fetch(atom?"https://www.zataz.com/feed/atom/":url,{signal:AbortSignal.timeout(privateOnly?5500:8500),headers:{'User-Agent':'Bankrupt.exe/2.0 RSS reader'}})
 if(res.status===429&&search&&world){
  const retry=res.headers.get('retry-after')
  const until=Number.isFinite(Number(retry))?Date.now()+Number(retry)*1000:Date.parse(retry)
  world.pause=Math.max(world.pause,Date.now()+900000,until||0)
  throw Error('Rate limited')
 }
 if(!res.ok){
  await res.body?.cancel()
  throw Error('HTTP '+res.status)
 }
 const xml=await res.text()
 if(xml.length>1500000||/<!ENTITY/i.test(xml))throw Error('Invalid feed')
 const doc=new XMLParser({parseTagValue:false,ignoreAttributes:!lang&&!search,processEntities:true}).parse(xml)
 const items=doc.rss?.channel?.item||doc.feed?.entry
 if(!items){
  if(search&&doc.rss?.channel?.title){world?.checks.push({source,lang:lang||'en',seen:0,ok:true});return []}
  throw Error('Invalid feed')
 }
 const rows=[items].flat().flatMap(i=>{
 try{
 const link=Array.isArray(i.link)?i.link.find(l=>l['@_rel']==='alternate'):i.link
 const u=new URL(link?.['@_href']||link)
 const hostname=u.hostname.replace(/^www\./,'')
 const expected=host||(source==='The Hacker News'?'thehackernews.com':new URL(url).hostname.replace(/^www\./,''))
 const bbc=source.startsWith('BBC ')&&['bbc.com','bbc.co.uk'].includes(hostname)
 if(u.protocol!=='https:'||(!bbc&&hostname!==expected)||u.username||u.password)return []
 u.hash='';u.search=''
 const date=new Date(lang==='zh'&&/^.{10} .{5}$/.test(i.pubDate)?i.pubDate.replace(' ','T')+':00+08:00':i.pubDate||i.published||i.updated).toISOString()
 if(Date.parse(date)>Date.now()||!i.title)return []
 const publisher=search?cleanText(i.source,100)||'Google News':source
 let title=cleanText(i.title,400)
 if(search&&title.endsWith(' - '+publisher))title=title.slice(0,-publisher.length-3)
 if(!title)return []
 seen++
 if(world&&Date.parse(date)>=world.since&&u.href.length<=1024){
  const summary=search?'':cleanText(i.description||i.summary||i['content:encoded'],780)
  let domain=hostname
  if(search){
   try{domain=new URL(i.source?.['@_url']).hostname.replace(/^www\./,'')}catch{domain=''}
  }
  const item={title,summary,link:u.href,date,lang:lang||'en',source:publisher,search,domain}
  if(relevant(item))articles.push(item)
  else if(!queueAlert(world,item)&&!search&&item.lang==='en'&&/\b(?:bank|banking|atm|banks)\b/i.test(title)&&/\b(?:fraud|scams?|outage|security|restores?|resumes?)\b/i.test(title))(world.headlines??=[]).push(item)
 }
 if(privateOnly)return []
 if(lang&&lang!=='en'){
 const fields=translate(title)
 return fields&&Date.now()-Date.parse(date)<30*864e5?[{source,link:u.href,date,title,lang,...fields}]:[]
 }
 if((extra[source]||lang==='en')&&(!/\b(?:banks?|banque|banco|hsbc|barclays|santander|jpmorgan|wells fargo|arkéa)\b/i.test(title)||!/(?:cyber.?attack|hack|breach|ransomware|cyber incident|intrusion|data leak|ddos)/i.test(title)))return []
 if((extra[source]||lang==='en')&&(Date.now()-Date.parse(date)>7*864e5||/\b(?:no breach|no cyberattack|preventing|fight against|prevention|precaution|no evidence of)\b/i.test(title)))return []
 if(search&&/\b(?:cash|warning|advises?|alert|fears?|how to|risks?|tips|scams?|audit|bank accounts?|bank details|insurance|trojan|phishing|banking malware|preparedness|refund|seeks|simulation|drill|food bank|blood bank)\b/i.test(title))return []
 return [{link:u.href,source:publisher,title:title.slice(0,240),date,...(search?{origin:'search'}:{})}]
 }catch{return []}})
 if(seen&&(rows.length||lang||extra[source])){
  world?.items.push(...articles)
  world?.checks.push({source,lang:lang||'en',seen,ok:true,via:atom?"Atom":"RSS"})
  return rows
 }
 throw Error('No valid entries')
 }catch(e){if(n===attempts-1||e?.message==='Rate limited'){
  const detail=e?.name==='TimeoutError'?'Request timed out':feedDiagnostic(e?.message)||'Feed unavailable'
  world?.checks.push({source,lang:lang||'en',seen:0,ok:false,detail})
  if(privateOnly)return []
  console.warn(source,detail);throw Error(source)};await new Promise(r=>setTimeout(r,800))}
}
 async function social(){
 try{
 const response=await fetch('https://public.api.bsky.app/xrpc/app.bsky.feed.getAuthorFeed?actor=bleepingcomputer.com&limit=50',{signal:AbortSignal.timeout(8000)})
 if(!response.ok)throw Error()
 const feed=(await response.json()).feed
 const links=new Map()
 for(const {post:p} of feed)try{
  if(p.author.handle!=='bleepingcomputer.com')continue
  const u=new URL(p.embed.external.uri)
  if(u.origin!=='https://www.bleepingcomputer.com'||u.username||u.password||!u.pathname.startsWith('/news/'))continue
  u.search='';u.hash=''
  const title=cleanText(p.embed.external.title,240)
  const date=new Date(p.record.createdAt).toISOString()
  if(!title||Date.parse(date)>Date.now()||links.has(u.href))continue
  const url='https://bsky.app/profile/bleepingcomputer.com/post/'+encodeURIComponent(p.uri.split('/').pop())
  links.set(u.href,{title,source:'BleepingComputer · Bluesky',link:u.href,date,url})
 }catch{continue}
 if(!links.size)throw Error()
 const entries=[...links.values()]
 return {posts:entries.map(({link,date,url})=>({link,date,url})),rows:entries.map(({url,...row})=>row)}
 }catch{throw Error('Bluesky')}
 }

export async function collect(slot,skipSearch=false,world=null,secContact=''){
 const sources={...feeds,...extra}
 if(skipSearch)delete sources['Bank search']
 const minute=Math.floor(Date.parse(slot)/60000)
 const jobs=Object.entries(sources).map(entry=>load(entry,world))
 // Poll lightweight international feeds each minute. Stagger larger sources.
 for(const [j,[source,lang,url]] of partners.entries()){
  if(!world&&Math.floor(j/3)!==minute%3)continue
  if(world&&lang==='pt'&&minute%3!==0)continue
  // The Worker derives this cooldown from the last real attempt. A skipped
  // minute must leave that timestamp intact so the next probe becomes due.
  if(source==='iThome'&&world?.cooldown?.has(source))continue
  jobs.push(load([source,url,lang],world))
 }
 if(world){
  for(const [i,[source,lang,url,host]] of regional.entries()){
   if(i%3===minute%3)jobs.push(load([source,url,lang,host],world,true))
  }
  if(!skipSearch)for(const [i,[source,lang,url]] of searches.entries()){
   if(i%9===minute%9)jobs.push(load([source,url,lang],world,true))
  }
 }
 if(minute%15===0)jobs.push(load(['Greater Belize Media','https://www.greaterbelize.com/feed/','en'],world))
 const due=minute%5===0?[filings[Math.floor(minute/5)%filings.length]]:[]
 // Register each issuer once, then return to the staggered 30-minute cycle.
 if(world?.filingHistory)for(const issuer of filings){
  if(due.length>=2)break
  if(!due.includes(issuer)&&!world.filingHistory.has('SEC EDGAR · '+issuer[1]))due.push(issuer)
 }
 let prior
 for(const issuer of due){
  const wait=prior
  prior=(async()=>{
   if(wait){
    await wait.catch(()=>{})
    await new Promise(resolve=>setTimeout(resolve,500))
   }
   return readSEC(issuer,world,secContact)
  })()
  jobs.push(prior)
 }
 const results=await Promise.allSettled([...jobs,social()])
 const posts=results.at(-1).value?.posts
 const errors=results.filter(r=>r.status==='rejected').map(r=>r.reason.message)
 const rows=results.flatMap(r=>r.status==='fulfilled'?r.value.rows||r.value:[])
 if(world){
  const official=results.at(-1).value?.rows||[]
  const direct=world.checks.find(c=>c.source==='BleepingComputer')
  if(direct&&!direct.ok&&official.some(r=>Date.parse(r.date)>=Date.now()-48*3600000)){
   Object.assign(direct,{ok:true,seen:official.length,via:'Bluesky',detail:'Direct RSS unavailable. Using official publisher links.'})
  }
  const known=new Set(world.items.map(i=>i.link))
  for(const row of official){
   if(!known.has(row.link)&&Date.parse(row.date)>=world.since&&relevant(row))
    world.items.push({...row,lang:'en',summary:'',domain:'bleepingcomputer.com'})
  }
 }
 return {rows,errors,posts}
}
export async function readSEC(issuer,world,contact=''){
 const source='SEC EDGAR · '+issuer[1]
 const url='https://data.sec.gov/submissions/CIK'+String(issuer[0]).padStart(10,'0')+'.json'
 const headers={'User-Agent':'Bankrupt.exe public reporting '+(contact||'https://bankruptdotexe.xyz')}
 let detail='SEC submissions unavailable'
 for(let n=0;n<2;n++){
  try{
   const res=await fetch(url,{headers,signal:AbortSignal.timeout(12000)})
   if(!res.ok){
    detail='SEC HTTP '+res.status
    await res.body?.cancel()
    if(res.status<500||res.headers.has('Retry-After'))break
   }else{
    const data=await res.json()
    const rows=notices(issuer,data)
    if(world)for(const row of rows){
     if(Date.parse(row.date)<Date.now()-30*86400000)continue
     const f=data.filings.recent
     const index=f.accessionNumber.findIndex(k=>row.link.endsWith(k+'-index.htm'))
     const primary=f.primaryDocument?.[index]
     if(!primary||!/^[-a-z0-9_]+\.html?$/i.test(primary))continue
     world.items.push({...row,domain:'sec.gov',lang:'en',direct:true,
      filing:row.link.slice(0,row.link.lastIndexOf('/')+1)+primary})
    }
    world?.checks.push({source,lang:'en',via:'SEC submissions',ok:true,seen:data.filings.recent.form.length})
    return rows
   }
  }catch{detail='SEC response unavailable or invalid'}
  if(!n)await new Promise(resolve=>setTimeout(resolve,800))
 }
 world?.checks.push({source,lang:'en',via:'SEC submissions',ok:false,seen:0,detail})
 throw Error(source)
}
