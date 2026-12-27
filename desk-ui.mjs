import {lossOverview,lossChart} from "./money-view.mjs"
import {first,ledger,caseAmounts,amounts} from './research.mjs'
import {contextView,showCSB} from './context.mjs'
import {patternView} from './patterns.mjs'
import {weeklySummary} from './weekly.mjs'

export function deskUI({banksNow,esc,btn,icon,geo,external,chat,signals}){
 const tabs=[['watchdesk','Radio','Service watch'],['patterns','ChartNoAxesCombined','Patterns & weekly'],['finance','Coins','Money trail'],['directory','Landmark','Bank profiles'],['api','Code','Research API']]
 const name=r=>r.org==='Not available'?'Unnamed bank':r.org
 function ribbon(){
  const rows=banksNow(),money=lossOverview(rows),week=weeklySummary(rows)
  const card=(k,symbol,t,v,label)=>btn('hub:'+k,'<span>'+icon(symbol,16)+t+icon('ArrowUpRight',15)+'</span><strong>'+esc(v)+'</strong><small>'+esc(label)+'</small>','rdTile')
  const item=signals()[0]
  return '<section class="rdRibbon" aria-label="Research desk">'+
   card('watchdesk','Radio','Service watch',item?geo(item.country)+' · '+item.topic:showCSB(rows)?'CSB Bank · India':'Cash access in Canada',item?'View corroborating reports':showCSB(rows)?'Digital services restored · Cause under review':'Branch checks and the central bank response')+
   card('patterns','ChartNoAxesCombined','Last full week',week.total+' reviewed cases',week.start+' – '+week.end+' UTC')+
   card('finance','Coins',money.title,money.amount,money.note)+
   card('directory','Landmark','Bank profiles',rows.length+' cases in the library','Since 2007 · All periods')+'</section>'
 }
 function financial(){
  const rows=banksNow(),l=ledger(rows)
  const kinds=[['stolen','Documented thefts'],['returned','Returned funds'],['frozen','Frozen funds'],['transferred','Unauthorized transfers'],['reported','Reported estimates']]
  const known=rows.filter(r=>Object.keys(caseAmounts(r)).length)
  const box=([k,label])=>'<div><small>'+label+'</small>'+Object.entries(l[k]).map(([c,n])=>'<strong>'+esc(c)+' '+n.toLocaleString('en-US')+'</strong>').join('')+'</div>'
  return '<div class="rdTitle">Losses by country and date</div>'+lossChart(rows,{geo,esc,icon,btn})+'<div class="rdTitle">All financial records</div><p>'+known.length+' of '+rows.length+' cases have a classified amount across all periods. Amounts stay in their original currencies. Estimates are listed separately from documented thefts. Unknown amounts are excluded. A frozen balance may later be returned, so categories must never be added together.</p><div class="metrics rdMoney">'+kinds.map(box).join('')+'<div><small>Exact record counts</small><strong>'+l.records.toLocaleString('en-US')+'</strong><small>Customers and bookings excluded</small></div></div>'+
  known.map(r=>btn('detail:'+r.id,'<span><b>'+esc(name(r))+'</b><small>'+esc(r.period||r.date)+'</small></span><span>'+kinds.filter(([k])=>caseAmounts(r)[k]).map(([k,label])=>{const [code,n]=caseAmounts(r)[k];return '<small>'+label+'</small><b>'+esc(amounts({[code]:n}))+'</b>'}).join('')+'</span>'+icon('ArrowUpRight',17),'rdCase')).join('')+
  '<p>'+external('https://indianexpress.com/article/cities/pune/bank-of-maharashtra-cyberattack-17-crore-frozen-recovered-bcci-11013732/','Bank of Maharashtra · recovery and frozen funds')+'</p>'
 }
 function directory(){
  const rows=banksNow(),groups=new Map()
  for(const r of rows){
   const key=r.org==='Not available'||/\bbanks\b/i.test(r.org)?r.id:r.c[0]+'|'+r.org
   if(!groups.has(key))groups.set(key,[])
   groups.get(key).push(r)
  }
  return '<div class="rdTitle">Explore the bank archive</div><p>'+rows.length+' incidents across all periods. Multi-bank campaigns stay grouped. Open a profile to view sources, connections and share graphics.</p>'+
   '<input class="rdSearch" id="rdSearch" type="search" placeholder="Find an institution, country or year…" aria-label="Filter bank profiles"><div id="rdCount" aria-live="polite"></div>'+
   [...groups.values()].map(list=>{
    const r=list[0]
    const search=list.flatMap(x=>[x.org,x.title,x.date,...x.c.map(geo),...(x.aliases||[])]).join(' ').toLowerCase()
    return '<button class="rdCase" data-pr="bank" data-rid="'+esc(r.id)+'" data-bank-search="'+esc(search)+'"><span><b>'+esc(name(r))+'</b><small>'+esc(r.c.map(geo).join(' · '))+'</small></span><span>'+list.length+' case'+(list.length>1?'s':'')+'<small>'+esc(r.period||first(r)?.slice(0,10)||'Undated')+'</small></span>'+icon('ChevronRight')+'</button>'
   }).join('')
 }
 const api=()=>'<div class="rdTitle">Public research API</div><p>Explore all recorded bank incidents, including the historical archive. Each case includes the source links, reported attribution, original currencies, date basis and share links. News coverage varies. Cite each original publisher. Historical EuRepoC material is subject to CC BY-NC 4.0.</p><div class="rdLinks">'+
  [['incidents?limit=500','View JSON'],['incidents?format=csv','Download CSV'],['weekly','Weekly report']].map(([q,l])=>'<a target="_blank" rel="noopener" href="/api/v2/'+q+'">'+esc(l)+icon('ArrowUpRight',16)+'</a>').join('')+'</div>'+
  '<pre>GET /api/v2/incidents?country=KR&amp;since=2026-11-01\nGET /api/v2/incidents?bank=Jeju&amp;format=csv\nGET /api/v2/weekly</pre><p>Filter by bank, country, category, group, id, coverage (all, feed, archive), since or until. Use YYYY-MM-DD, two-letter country codes and a limit of 1–500. Continue with offset. The original feed is available at /api/v1/incidents. Production allows 60 reads per minute per IP.</p>'
 function service(){
  const fresh=signals().map(s=>'<article class="swEntry"><div class="swRail"><span>'+esc(geo(s.country))+'</span><span>'+esc(s.date.slice(0,10))+'</span></div><h3>'+esc(s.topic)+'</h3><p>Two publishers reported on this topic. Check the source dates and locations for details. This signal does not establish an attack.</p><div class="swLinks">'+s.links.map(l=>external(l.link,l.source)).join(' · ')+'</div></article>').join('')
  return fresh+contextView(banksNow(),esc,btn,geo)
 }
 const render=key=>'<div class="rdBar">'+tabs.map(([k,s,l])=>btn('hub:'+k,icon(s,15)+l,k===key?'rdOn':'')).join('')+'</div>'+
 ({watchdesk:service,patterns:()=>patternView(banksNow(),geo,esc,btn,Date.now(),chat()),finance:financial,directory,api})[key]()
 document.addEventListener('input',e=>{
  if(e.target.id!=='rdSearch')return
  const q=e.target.value.toLowerCase().trim()
  let n=0
  for(const row of document.querySelectorAll('[data-bank-search]')){
   row.hidden=!row.dataset.bankSearch.includes(q)
   if(!row.hidden)n++
  }
  document.getElementById('rdCount').textContent=n?n+' results':'No matching profiles'
 })
 return {tabs,ribbon,render,has:key=>tabs.some(([k])=>key===k)}
}
