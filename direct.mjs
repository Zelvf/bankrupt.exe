// Fixed allowlist only. Never follow an AI-provided URL or a publisher redirect.
import {XMLParser} from 'fast-xml-parser'
import {cleanText,relevant} from './news-sources.mjs'
import {canonical} from './incident.mjs'
const day=86400000
export const routes=[
 ['NSE India','en','https://nsearchives.nseindia.in/content/RSS/Online_announcements.xml','nse'],
 ['Resona Bank','ja','https://www.resona-gr.co.jp/holdings/news/','resona','Resona Bank'],
 ['Standard Chartered','en','https://www.sc.com/en/press-release/feed/','rss','Standard Chartered'],
 ['Bank of Montreal','en','https://newsroom.bmo.com/index.php?s=2429&pagetemplate=rss','rss','Bank of Montreal'],
 ['Banque Delubac & Cie','fr','https://www.delubac.com/actualites-sitemap.xml','sitemap','Banque Delubac & Cie'],
 ['Reserve Bank of India','en','https://www.rbi.org.in/pressreleases_rss.xml','rbi'],
 ['Bank of England','en','https://www.bankofengland.co.uk/rss/news'],
 ['European Central Bank','en','https://www.ecb.europa.eu/rss/press.html'],
 ['Federal Reserve','en','https://www.federalreserve.gov/feeds/press_all.xml'],
 ['Japan Financial Services Agency','ja','https://www.fsa.go.jp/fsaNewsListAll_rss2.xml'],
 ['Kampucheathmey Daily','en','https://en.kampucheathmey.com/feed/'],
 ['ORF','de','https://rss.orf.at/news.xml', 'rdf'],
 ['DER STANDARD','de','https://www.derstandard.at/rss'],
 ['Europa Press','es','https://www.europapress.es/rss/rss.aspx?ch=136'],
 ['CIO Africa','en','https://cioafrica.co/feed/'],
 ['Bangkok Post','en','https://www.bangkokpost.com/rss/data/business.xml'],
 ['Malay Mail','en','https://www.malaymail.com/feed/rss/money'],
 ['Japan Exchange · TDnet','ja','https://www.release.tdnet.info/inbs/','tdnet'],
 ['Nasdaq Company News','en','https://www.nasdaq.com/feed/rssoutbound?category=Company%20News']
]
const alternate={
 'NSE India':'https://nsearchives.nseindia.com/content/RSS/Online_announcements.xml',
 'Resona Bank':'https://www.resonabank.co.jp/about/newsrelease/'
}
const pdfHosts=new Set(['www.release.tdnet.info','nsearchives.nseindia.com','nsearchives.nseindia.in','www.resona-gr.co.jp','www.rbi.org.in','www.fsa.go.jp','www.bankofengland.co.uk','www.ecb.europa.eu','www.federalreserve.gov'])
const valid=(u,host)=>u.protocol==='https:'&&u.hostname===host&&!u.port&&!u.username&&!u.password&&u.pathname!=='/'&&u.href.length<1024
async function read(url,max,timeout=8000){
 const res=await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(timeout),headers:{'User-Agent':'Bankrupt.exe news desk (https://bankruptdotexe.xyz)'}})
 if(!res.ok||Number(res.headers.get('Content-Length'))>max){await res.body?.cancel();throw Error('HTTP '+res.status)}
 const reader=res.body.getReader(),parts=[]
 let n=0
 while(true){
  const {value,done}=await reader.read()
  if(done)break
  n+=value.length
  if(n>max){await reader.cancel();throw Error('Large document')}
  parts.push(value)
 }
 return new Blob(parts)
}
export async function readPDF(item,ai){
 if(item.filing){
  const u=new URL(item.filing)
  if(!valid(u,'www.sec.gov')||!/^\/Archives\/edgar\/data\/\d+\/\d{18}\/[a-z0-9_-]+\.html?$/i.test(u.pathname))throw Error('Invalid filing')
  const html=await (await read(u.href,3000000)).text()
  const plain=cleanText(html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,''),300000)
  const hit=plain.search(/item\s*1\.05|cybersecurity incident|unauthorized access/i)
  if(hit<0)throw Error('Missing filing text')
  return {...item,summary:plain.slice(hit,hit+1500)}
 }
 const u=new URL(item.link)
 if(!item.direct||!pdfHosts.has(u.hostname)||!valid(u,u.hostname)||!u.pathname.toLowerCase().endsWith('.pdf'))return item
 const blob=await read(u.href,4000000)
 if(!(await blob.slice(0,5).text()).startsWith('%PDF-'))throw Error('Invalid PDF')
 const [file]=await ai.toMarkdown([{name:'disclosure.pdf',blob:blob.slice(0,blob.size,'application/pdf')}])
 const content=cleanText(file?.data,60000)
 if(!content)throw Error('Unreadable PDF')
 const hit=content.search(/cyber|hack|unauthori[sz]ed|intrusion|data breach|不正アクセス|情報漏|security incident/i)
 const excerpt=content.slice(Math.max(0,hit-180),Math.max(0,hit-180)+1450)
 return {...item,summary:cleanText(item.summary,220)+' '+excerpt,pdf:true}
}
function parse(raw,kind){
 if(kind==='tdnet'){
  const d=raw.match(/id="kaiji-date-1">(\d{4})年(\d{1,2})月(\d{1,2})日/)
  if(!d)return []
  const date=[d[1],d[2].padStart(2,'0'),d[3].padStart(2,'0')].join('-')
  return raw.split('<tr>').flatMap(row=>{
   const time=row.match(/kjTime"[^>]*>(\d\d:\d\d)/)?.[1]
   const org=row.match(/kjName"[^>]*>([^<]+)/)?.[1].trim()
   const doc=row.match(/kjTitle"[^>]*><a href="(\d+\.pdf)"[^>]*>([^<]+)/)
   return time&&org&&doc?[{title:org+' · '+doc[2],link:doc[1],pubDate:date+'T'+time+':00+09:00'}]:[]
  })
 }
 if(kind==='resona'){
  const items=[]
  for(const [,link,body] of raw.matchAll(/<a\b[^>]*?\bhref=["']((?:https:\/\/www\.resona-gr\.co\.jp)?\/holdings\/news\/newsrelease[^"']+?\.pdf)["'][^>]*>([\s\S]*?)<\/a>/gi)){
   const date=link.match(/\/(20\d{2})([01]\d)([0-3]\d)[^/]*\.pdf$/i)
   const title=cleanText(body.replace(/<[^>]+>/g,' '),360)
   if(date&&title)items.push({link,title,pubDate:date.slice(1).join('-')+'T00:00:00Z',dateOnly:true})
  }
  return items
 }
 if(/<!ENTITY/i.test(raw))throw Error('Invalid feed')
 const doc=new XMLParser({parseTagValue:false}).parse(raw)
 if(kind==='sitemap')return [doc.urlset?.url||[]].flat().map(r=>({link:r.loc,title:decodeURI(r.loc).split('/').filter(Boolean).pop().replaceAll('-',' '),pubDate:r.lastmod}))
 return [doc.rss?.channel?.item||doc['rdf:RDF']?.item||[]].flat()
}
export async function directFeed(route,now=Date.now()){
 const [source,lang,url,kind,bank]=route
 let raw
 if(kind==='tdnet'){
  // The exchange may have no publications yet on a weekend or before market open.
  const today=now+9*3600000
  for(let offset=0;offset<=4;offset++){
   const d=new Date(today-offset*day)
   if(d.getUTCDay()===0||d.getUTCDay()===6)continue
   const stamp=d.toISOString().slice(0,10).replaceAll('-','')
   try{
    raw=await (await read(url+'I_list_001_'+stamp+'.html',2000000,4500)).text()
    if(raw.includes('kjTitle'))break
   }catch(e){if(e.message!=='HTTP 404')throw e}
  }
 }else raw=await (await read(url,2000000)).text()
 if(!raw)throw Error('No bulletin')
 let seen=0
 const items=[]
 const base=new URL(url)
 for(const i of parse(raw,kind))try{
  const link=new URL(i.link,kind==='resona'?'https://www.resona-gr.co.jp':url)
  const host=kind==='rdf'?'orf.at':kind==='resona'?'www.resona-gr.co.jp':base.hostname
  if(!valid(link,host)&&!(kind==='nse'&&['nsearchives.nseindia.in','nsearchives.nseindia.com'].some(h=>valid(link,h))))continue
  if(kind==='nse'&&!link.pathname.startsWith('/corporate/'))continue
  let stamp=String(i.pubDate||i['dc:date']||'').replace(/ JST$/,' +0900')
  if(['nse','rbi'].includes(kind)&&/\d\d:\d\d:\d\d$/.test(stamp))stamp=stamp.replace(/(\d+)-(\w+)-(\d+)/,'$1 $2 $3')+' +0530'
  const t=Date.parse(stamp)
  const title=cleanText(i.title,380)
  if(!title||!Number.isFinite(t)||t>now)continue
  seen++
  if(t<now-30*day)continue
  const summary=cleanText(i.description,760)
  const item={title:bank?bank+' · '+title:title,lang,summary,link:canonical(link.href),date:new Date(t).toISOString(),
   source,direct:true,domain:link.hostname.replace(/^www\./,''),bank,dateOnly:i.dateOnly}
  if(kind==='sitemap'&&!/intrusion|cyberatta|piratage|fuite/i.test(title))continue
  if(relevant(item)||kind==='tdnet'&&/りそな|フィナンシャル|バンク|ほくほく|みずほ/.test(title)&&/不正アクセス|情報漏|サイバー攻撃/.test(title)||kind==='nse'&&/\bbank\b/i.test(title)&&/cyber|security incident|unauthor|data breach/i.test(summary+' '+link.pathname))
    items.push(item)
 }catch{continue}
 if(!seen)throw Error('No valid entries')
 return {seen,items}
}
export async function collectDirect(slot,world){
 const minute=Math.floor(Date.parse(slot)/60000)
 const pending=new Set(world.checkedRoutes?routes.filter(r=>!world.checkedRoutes.has(r[0])).slice(0,5):[])
 await Promise.all(routes.map(async(route,i)=>{
  if(!pending.has(route)&&(i===0?minute%2:i%5!==minute%5))return
  if(world.cooldown?.has(route[0]))return
  const [source,lang]=route
  const check={source,lang,via:'Direct',seen:0,ok:false}
  for(let n=0;n<2;n++)try{
   const alt=n&&alternate[source]
   const {items,seen}=await directFeed(alt?[source,lang,alt,...route.slice(3)]:route)
   Object.assign(check,{ok:true,seen,detail:alt?'Official alternate feed':''})
   world.items.push(...items)
   break
  }catch(e){
   check.detail=/^HTTP \d{3}$/.test(e.message)?e.message:'No valid response'
   if(!alternate[source]&&/HTTP [34]/.test(check.detail))break
  }
  world.checks.push(check)
 }))
}
