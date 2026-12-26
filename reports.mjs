import {coverageKey} from './report-topic.mjs'
// One manually checked cross-reference, with the original publication times.
// It remains searchable in News after leaving the rolling 24-hour panel.
export const diasReport={verifiedSource:'MarioNawfal',social:true,cc:'GR',source:'X · @MarioNawfal',date:'2026-12-24T22:30:02.209Z',
 link:'https://x.com/MarioNawfal/status/2136227929348620729',label:'Payment network',topic:'GR-DIAS-20261221',
 title:'Greece’s DIAS payment network reported a data leak. Payments continued.',
 detail:'DIAS said names, phone numbers, tax IDs and IBANs were exposed. It reported no loss of funds or change to account balances.',
 references:[{source:'Kathimerini',link:'https://www.kathimerini.gr/society/564676792/kyvernoepithesi-sti-dias-me-chrisi-ai-dierreysan-afm-iban-kai-arithmoi-kiniton/'},
 {source:'To Vima',link:'https://www.tovima.com/society/dias-hit-by-ai-assisted-cyberattack-personal-data-leaked'},
 {source:'X · @CodeRedAlertUS',link:'https://x.com/CodeRedAlertUS/status/2136221894336459144'}]}

// One public story can cover several markets. Keep a single source URL
// and allow any of its affected countries to open that same story.
export const reportMarkets=row=>row.item?.reportedOnly?row.item.c:row.reportCountries?.length?row.reportCountries:row.cc?[row.cc]:[]
const dayMs=86400000
export const postId=url=>/^https:\/\/(?:www\.)?(?:x|twitter)\.com\/(?:\w+|i\/web)\/status\/(\d{1,22})(?:[/?#]|$)/i.exec(url)?.[1]
export function sourceId(url){
 try{
  const u=new URL(url)
  if(u.protocol!=='https:'||u.username||u.password)return
  if(postId(url))return 'x:'+postId(url)
  u.hash=''
  for(const k of [...u.searchParams.keys()])if(/^(utm_|fbclid|gclid|ref$|mc_)/i.test(k))u.searchParams.delete(k)
  u.searchParams.sort()
  return u.href.replace(/\/$/,'')
 }catch{}
}
// Rebuild the incident -> publication links from a public snapshot.
// An X status can have several author URLs and also appear in the links array.
export function linkArticles(all,articles){
 const byId=new Map(all.map(r=>[r.id,r]))
 const used=new Set()
 const fresh=link=>{
  const key=sourceId(link)
  if(!key||used.has(key))return false
  used.add(key)
  return true
 }
 const news=[]
 for(const p of articles){
  const item=byId.get(p.id)
  if(item?.reportedOnly&&!fresh(p.link))continue
  if(item)item.reports.push(p)
  news.push({...p,item})
 }
 for(const r of all)if(r.reportedOnly){
  r.reports.sort((a,b)=>b.date.localeCompare(a.date))
  r.links=(r.links||[]).filter(fresh)
 }
 return news
}
// Groups are topics, not incident assertions. Preserve the URLs of every
// distinct source. Exact URL matches in the incident library take priority.
export function liveReports(updates,news,f,C,fields,archive=false,now=Date.now(),background=[]){
 const used=new Set(news.map(x=>sourceId(x.link)))
 const limit=now-dayMs
 const reportTime=Date.parse(diasReport.date)
 const context=new Set(background.filter(p=>!used.has(sourceId(p.link))&&Date.parse(p.date)<=now&&(archive||Date.parse(p.date)>limit)))
 const rows=[...context,...updates]
 for(const r of context)for(const x of r.references||[])used.add(sourceId(x.link))
 if(reportTime<=now&&(archive||reportTime>limit)){
  rows.unshift(diasReport)
  for(const x of diasReport.references)used.add(sourceId(x.link))
 }
 const byTopic=new Map()
 for(const p of rows.sort((a,b)=>Date.parse(b.date)-Date.parse(a.date))){
  const id=sourceId(p.link),t=Date.parse(p.date)
  if(!id||used.has(id)||!Number.isFinite(t)||t>now||t<=limit&&p!==diasReport&&!context.has(p))continue
  if((f.start&&p.date.slice(0,10)<f.start)||(f.end&&p.date.slice(0,10)>f.end))continue
  const markets=reportMarkets(p)
  if(f.banks&&!p.bank)continue
  if((f.country||f.region)&&!markets.some(cc=>(!f.country||cc===f.country)&&(!f.region||C[cc]?.[1]===f.region)))continue
  if(Object.keys(fields).some(k=>k!=='country'&&k!=='region'&&f[k]))continue
  const title=p.headline||p.title
  const search=[title,p.title,p.source,p.label,p.link,...markets.map(cc=>C[cc]?.[0]),...(p.references||[]).map(x=>x.source)].join(' ').toLowerCase()
  if(f.q&&!search.includes(f.q.toLowerCase().trim()))continue
  used.add(id)
  const key=(p===diasReport&&t<=limit?p.topic:coverageKey(p))||(p.social&&(!p.cc||p.verifiedSource||/^Banking ·/.test(title))?id:null)||[p.cc,p.social?'x':'news',title.toLowerCase().replace(/[^\p{L}\d]/gu,'')].join('|')
  const prev=byTopic.get(key)
  if(prev&&context.has(p)){
   byTopic.set(key,{...p,supplement:true,also:[{...prev,also:undefined},...prev.also]})
  }
  else if(prev&&p===diasReport){
   byTopic.set(key,{...p,also:[{...prev,also:undefined},...prev.also],unconfirmed:false})
  }
  else if(prev&&prev.pendingDetails&&!p.pendingDetails){
   // Keep the timestamp and author attached to the more informative source.
   const {also,...lead}=prev
   byTopic.set(key,{...p,title,also:[lead,...also],supplement:!p.social,unconfirmed:p.unconfirmed??!!p.social})
  }else if(prev)prev.also.push({...p,title})
  else byTopic.set(key,{...p,title,also:[],supplement:!p.social,unconfirmed:p.unconfirmed??(p.social&&!p.label)})
 }
 return [...byTopic.values()]
}

// Collapse secondary coverage into the corresponding incident record.
// The original publication time and confidence remain those of the record.
export function mergeCoverage(records,live){
 const groups=new Map(),reported=new Map(),out=[],seen=new Set()
 for(const row of records){
  const url=sourceId(row.link)
  if(url&&seen.has(url))continue
  if(url)seen.add(url)
  // The desk already grouped these sources by incident. No bank name,
  // country or inferred topic is required to keep them together.
  const item=row.item
  if(item?.reportedOnly&&reported.has(item.id)){
   reported.get(item.id).also.push(row)
   continue
  }
  const key=coverageKey(row)
  const entry=item?.reportedOnly?{...row,id:item.id,cc:item.c[0],reportCountries:item.c,label:'Reported',also:[]}:{...row,also:[]}
  if(item?.reportedOnly)reported.set(item.id,entry)
  if(!key){out.push(entry);continue}
  const candidates=groups.get(key)||[]
  const id=row.id||row.item?.id
  const prev=id&&candidates.find(p=>(p.id||p.item?.id)===id&&near(p,row))
  if(prev){prev.also.push(row);continue}
  candidates.push(entry)
  groups.set(key,candidates)
  out.push(entry)
 }
 for(const row of live){
  const matches=groups.get(coverageKey(row))?.filter(p=>near(p,row))
  // Never choose between two independent cases at the same institution.
  if(matches?.length!==1){out.push(row);continue}
  matches[0].also.push(row,...row.also)
 }
 return out
}
const near=(a,b)=>Math.abs(Date.parse(a.date)-Date.parse(b.date))<=3*dayMs

// Several unrelated leads can carry the same generic caption. Present
// these as a collection, never as corroborating reports of one attack.
export function foldHeadlines(rows){
 const labels=new Map(),out=[]
 for(const r of rows){
  if(r.item||!r.social||!r.unconfirmed||!r.title.includes(' · ')||r.detail){out.push(r);continue}
  const key=[...reportMarkets(r),r.title].join('|')
  const group=labels.get(key)
  if(group){
   group.collection??=[]
   group.collection.push(r)
  }else{
   const head={...r}
   labels.set(key,head)
   out.push(head)
  }
 }
 return out
}
// A publisher can lead a grouped story. Keep its social sources accessible
// through the X-only tab without creating an extra entry in the main feed.
export function socialReports(rows){
 return rows.flatMap(r=>{
  if(r.social)return [r]
  const sources=(r.also||[]).filter(a=>a.social)
  return sources.length?[{...sources[0],also:sources.slice(1)}]:[]
 })
}
