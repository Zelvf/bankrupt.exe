import {first,byDate} from './research.mjs'
import {isBank} from './bank-targets.mjs'

// These links are editorial annotations, never additional incident evidence.
// Le Parisien embedded this bank notice in its report on the December outage.
const notices={
 B_postale:[
  'https://x.com/LaBanquePostale/status/2003001246698131494',
  'https://www.leparisien.fr/economie/un-incident-technique-entraine-un-dysfonctionnement-a-la-banque-postale-la-caisse-depargne-et-la-banque-populaire-22-12-2025-7XPVOHVD7JA5NBDKMT52WNAPDE.php'
 ]
}
// Matched coverage by bank, event and publication date. The publisher X
// links are cited for context only. Their posts never enter the evidence set.
// Source embeds: https://www.helloheadlines.com/story/82627 and
// https://adnm.live/2026/06-11-2026-edition-speciale-la-cyberattaque-qui-va-changer-le-monde/
const media={
 B_boi_20261224:[['https://x.com/BSCNews/status/2136138582553419961','BSC News']],
 B_maha:[
  ['https://x.com/PTI_News/status/2134941971076763697','Press Trust of India'],
  ['https://x.com/fpjindia/status/2134587607694856368','Free Press Journal']
 ],
 B_arkea:[['https://x.com/le20hfrancetele/status/2118087587814351207','France Télévisions']]
}
const localReport='https://globalnews.ca/news/12203704/canada-bank-cash-shortages-emergency-adviceberattack-warning/'
const centralResponse='https://globalnews.ca/news/12205141/canada-bank-withdrawal-advice/'
const submitted='https://x.com/Tablesalt13/status/2135825869881188473'
const out='<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 12 12 4M4 4h8v8"/></svg>'
function link(url,text,esc,style=''){
 return '<a class="swLink '+style+'" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(text)+out+'</a>'
}
function status(input){
 try{
  const url=new URL(input)
  if(url.protocol!=='https:'||url.username||url.password||url.port||!/^(?:(?:mobile|www)\.)?(?:twitter|x)\.com$/.test(url.hostname))return
  const m=url.pathname.match(/^\/([a-zA-Z0-9_]{1,15}|i\/web)\/status\/([1-9]\d{0,19})\/?$/)
  if(m)return {id:m[2],url:'https://x.com/'+(m[1]==='i/web'?'i':m[1])+'/status/'+m[2]}
 }catch{}
}
export function social(r){
 const entries=new Map()
 const add=(input,label,context=false)=>{
  const post=status(input)
  if(post&&!entries.has(post.id))entries.set(post.id,{...post,label,context})
 }
 const note=notices[r.id]
 if(note)add(note[0],'Bank notice on X')
 for(const p of r.reports||[])add(p.link,'Source on X')
 for(const [url,source] of media[r.id]||[])add(url,source+' on X',true)
 for(const url of Array.isArray(r.relatedX)?r.relatedX:[r.relatedX])if(url)add(url,'Related X post',true)
 return [...entries.values()]
}
export function relatedMarkup(r,esc){
 const items=social(r)
 if(!items.length)return ''
 const note=notices[r.id]
 return '<aside class="swRelated" aria-label="Related posts on X"><div class="swLinks">'+items.map((p,i)=>{
  const label=p.label+(items.filter(x=>x.label===p.label).length>1?' '+(1+items.slice(0,i).filter(x=>x.label===p.label).length):'')
  return link(p.url,label,esc,p.context?'swAmber':'')
 }).join('')+(note?link(note[1],'Le Parisien',esc):'')+'</div>'+
 (items.some(p=>p.context)?'<div class="swCaution">Related posts are unverified context. Their claims may differ from the reporting.</div>':'')+'</aside>'
}
function coverage(r,esc){
 const hosts=new Map()
 const reports=[...(r.reports||[])].sort((a,b)=>Number(a.link?.startsWith('https://news.google.'))-Number(b.link?.startsWith('https://news.google.')))
 const publishers=new Set()
 for(const p of reports){
  try{
   const u=new URL(p.link),host=u.hostname.replace(/^www\./,'')
   if(u.protocol!=='https:'||u.username||u.password||/(^|\.)(?:twitter|x)\.com$/.test(host)||hosts.has(host)||publishers.has(p.source||host))continue
   publishers.add(p.source||host)
   hosts.set(host,link(u.href,p.source||host,esc))
  }catch{}
 }
 return '<div class="swLinks">'+[...hosts.values()].slice(0,3).join('')+'</div>'
}
// The bank verified unauthorized transactions. The cause remains suspected.
// Retire this standalone note if the same event becomes a verified case.
const csbFiling='https://nsearchives.nseindia.in/corporate/CSBBANK_24122026173012_BSENSEReg30Intimation24122026f.pdf'
const csbReporting='https://www.business-standard.com/industry/banking/csb-bank-detects-unauthorised-transactions-in-suspected-cyber-incident-126122401112_1.html'
export function showCSB(rows){
 return !rows.some(r=>r.reports?.some(p=>[csbFiling,csbReporting].includes(p.link?.split(/[?#]/)[0]))||
  r.c?.includes('IN')&&/^(?:csb bank|catholic syrian bank|csbbank)(?: (?:ltd\.?|limited))?$/i.test(r.org)&&
  Math.abs(Date.parse(r.date)-Date.parse('2026-12-24'))<14*86400000)
}
function csb(esc){
 return '<article class="swEntry" id="csb-disclosure"><div class="swRail"><span>India · CSB Bank</span><span>24 Dec 2026</span></div>'+
  '<h3>CSB Bank restored digital services after unauthorized transactions</h3>'+
  '<p>CSB Bank found unauthorized transactions in some customer accounts. It temporarily suspended several digital services and restored them before filing its notice. The bank suspected a cyber incident but did not establish the cause.</p>'+
  '<div class="swLinks">'+link(csbFiling,'CSB Bank filing · NSE',esc)+link(csbReporting,'Business Standard',esc)+
  link('https://x.com/AimInvestments/status/2136145105199468683','AIM Investments on X · Context only',esc,'swAmber')+'</div>'+
  '<div class="swCaution">The bank did not disclose the number of affected customers or the amounts involved.</div></article>'
}
function canada(esc){
 return '<article class="swCanada"><div class="swRail"><span>CA &nbsp; / &nbsp; Branch access</span><span>22–23 Dec 2026</span></div>'+
  '<h3>Canadian branches faced uneven demand for cash</h3>'+
  '<p>After Ottawa issued cyber preparedness guidance, some branches ran low on notes. These reports describe local demand and do not establish a bank attack.</p>'+
  '<div class="swSample"><div><strong>4 of 5</strong><span>TD branches visited in Ottawa reported no withdrawal restrictions.</span></div>'+
  '<div class="swBars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>'+
  '<small>The fifth lacked $5 and $10 notes. Global News checked these five branches on 22 December. This sample covers only those locations.</small></div>'+
  '<div class="swEvents"><div><b>Ottawa · 22 Dec</b><span>A Royal Bank teller said cash deliveries had increased and the branch had lifted restrictions.</span></div>'+
  '<div><b>Bank of Canada · 23 Dec</b><span>The central bank said it had enough cash to meet the extra demand and was arranging deliveries with banks.</span></div></div>'+
  '<div class="swLinks">'+link(localReport,'Global News · Branch checks',esc)+link(centralResponse,'Global News · Bank response',esc)+link(submitted,'X · Unverified discussion',esc,'swAmber')+'</div>'+
  '<div class="swCaution">Reports are dated observations. Current branch availability may differ.</div></article>'
}
export function contextView(rows,esc,btn,geo){
 const seen=new Set()
 const selected=rows.filter(r=>{
  if(!isBank(r)||r.coverage!=='Feed'||!r.org||/^(?:not available|unknown|unnamed|unidentified|undisclosed)\b|\bbanks\b/i.test(r.org)||seen.has(r.id))return false
  if(!social(r).length&&!(r.cat==='Disruption'&&r.reports?.length))return false
  seen.add(r.id)
  return true
 }).sort(byDate)
 const entry=r=>'<article class="swEntry"><div class="swRail"><span>'+esc(r.c.map(geo).join(' · ')||'Country unknown')+'</span><span>'+esc(first(r)?.slice(0,10)||'Undated')+'</span></div>'+
  btn('detail:'+r.id,esc(r.org)+out,'swCase')+
  '<div class="swCaution">'+esc([r.cat,r.confidence].filter(Boolean).join(' · '))+'</div>'+
  coverage(r,esc)+relatedMarkup(r,esc)+'</article>'
 return '<section class="swPanel"><div class="swLabel">Service context · Excluded from attack totals</div>'+(showCSB(rows)?csb(esc):'')+canada(esc)+
  (selected.length?'<div class="swHeading">Linked bank incidents</div><p>Service disruptions and related X posts from existing records. Open each case to check the evidence.</p>'+
  selected.slice(0,6).map(entry).join('')+(selected.length>6?'<details><summary>Earlier records ('+(selected.length-6)+')</summary>'+selected.slice(6).map(entry).join('')+'</details>':''):'')+'</section>'
}
