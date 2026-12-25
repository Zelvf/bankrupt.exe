// One manually checked cross-reference, with the original publication times.
// It remains searchable in News after leaving the rolling 24-hour panel.
export const diasReport={verifiedSource:'MarioNawfal',social:true,cc:'GR',source:'X · @MarioNawfal',date:'2026-12-24T22:30:02.209Z',
 link:'https://x.com/MarioNawfal/status/2136227929348620729',label:'Payment network',topic:'GR-DIAS-20261221',
 title:'Greece’s DIAS payment network reported a data leak. Payments continued.',
 detail:'DIAS said names, phone numbers, tax IDs and IBANs were exposed. It reported no loss of funds or change to account balances.',
 references:[{source:'Kathimerini',link:'https://www.kathimerini.gr/society/564676792/kyvernoepithesi-sti-dias-me-chrisi-ai-dierreysan-afm-iban-kai-arithmoi-kiniton/'},
 {source:'To Vima',link:'https://www.tovima.com/society/dias-hit-by-ai-assisted-cyberattack-personal-data-leaked'},
 {source:'X · @CodeRedAlertUS',link:'https://x.com/CodeRedAlertUS/status/2136221894336459144'}]}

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
// Groups are topics, not incident assertions. Preserve the URLs of every
// distinct source. Exact URL matches in the incident library take priority.
export function liveReports(updates,news,f,C,fields,archive=false,now=Date.now()){
 const used=new Set(news.map(x=>sourceId(x.link)))
 const limit=now-dayMs
 const reportTime=Date.parse(diasReport.date)
 const rows=[...updates]
 if(reportTime<=now&&(archive||reportTime>limit)){
  rows.unshift(diasReport)
  for(const x of diasReport.references)used.add(sourceId(x.link))
 }
 const byTopic=new Map()
 for(const p of rows.sort((a,b)=>Date.parse(b.date)-Date.parse(a.date))){
  const id=sourceId(p.link),t=Date.parse(p.date)
  if(!id||used.has(id)||!Number.isFinite(t)||t>now||t<=limit&&p!==diasReport)continue
  if((f.start&&p.date.slice(0,10)<f.start)||(f.end&&p.date.slice(0,10)>f.end))continue
  if(f.country&&f.country!==p.cc||f.region&&f.region!==C[p.cc]?.[1]||f.banks&&!p.bank)continue
  if(Object.keys(fields).some(k=>k!=='country'&&k!=='region'&&f[k]))continue
  const title=p.headline||p.title
  const search=[title,p.title,p.source,p.label,p.link,C[p.cc]?.[0],...(p.references||[]).map(x=>x.source)].join(' ').toLowerCase()
  if(f.q&&!search.includes(f.q.toLowerCase().trim()))continue
  used.add(id)
  const key=p.topic||(p.social&&(!p.cc||p.verifiedSource||/^Banking ·/.test(title))?id:null)||[p.cc,p.social?'x':'news',title.toLowerCase().replace(/[^\p{L}\d]/gu,'')].join('|')
  if(byTopic.has(key))byTopic.get(key).also.push(p)
  else byTopic.set(key,{...p,title,also:[],supplement:!p.social,unconfirmed:p.unconfirmed??(p.social&&!p.label)})
 }
 return [...byTopic.values()]
}
