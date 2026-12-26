import {caseAmounts} from './research.mjs'

// Each case contributes one gross amount. Documented amounts supersede
// estimates. Do not add freezes, returns or transfer instructions to losses.
export function lossRows(rows){
 const entries=new Map()
 for(const r of rows){
  const {stolen,reported}=caseAmounts(r)
  const valid=p=>Array.isArray(p)&&/^[A-Z]{3}$/.test(p[0])&&Number.isFinite(p[1])&&p[1]>0
  const documented=valid(stolen)
  if(!documented&&!valid(reported))continue
  const key=r.id||r
  if(entries.get(key)?.documented||entries.has(key)&&!documented)continue
  const [currency,value]=documented?stolen:reported
  const places=[...new Set(r.c||[])]
  const country=places.length===1?places[0]:places.length?'multi':'unknown'
  // Preserve date precision and distinguish a report from a known occurrence.
  const date=String(r.period||r.date||'Unknown').slice(0,10)
  entries.set(key,{r,currency,value,documented,country,date})
 }
 return [...entries.values()].sort((a,b)=>b.date.localeCompare(a.date))
}
export function lossTotals(entries,currency){
 let documented=0,estimated=0
 for(const e of entries){
  if(currency&&e.currency!==currency)continue
  if(e.documented)documented+=e.value
  else estimated+=e.value
 }
 return {documented,estimated,total:documented+estimated}
}
const compact=value=>value.toLocaleString('en-US',{notation:'compact',maximumFractionDigits:2})
export function usdSummary(rows){
 const {total,documented,estimated}=lossTotals(lossRows(rows),'USD')
 return {title:estimated?'Thefts & estimates':'Documented theft',amount:total?'$'+compact(total):'—',
  note:estimated?'$'+compact(documented)+' documented · $'+compact(estimated)+' est.':'USD · All time'}
}
export function lossChart(rows,{geo,esc,btn,icon},options={}){
 const entries=lossRows(rows)
 if(!entries.length)return '<p>No classified losses in the current records.</p>'
 const codes=[...new Set(entries.map(e=>e.currency))].sort()
 const currency=codes.includes(options.currency)?options.currency:codes.includes('USD')?'USD':codes[0]
 const group=options.group==='date'?'date':'country'
 const mode=['documented','estimated'].includes(options.mode)?options.mode:'all'
 const name=cc=>cc==='multi'?'Multiple countries':cc==='unknown'?'Unknown':geo(cc)||cc
 const label=k=>group==='date'?k:name(k)
 const fmt=n=>n.toLocaleString('en-US',{maximumFractionDigits:2})
 const value=n=>(currency==='USD'?'$':currency+' ')+compact(n)
 const relevant=entries.filter(e=>e.currency===currency&&(mode==='all'||e.documented===(mode==='documented')))
 const grouped=new Map()
 for(const e of relevant){
  const k=e[group]
  if(!grouped.has(k))grouped.set(k,[])
  grouped.get(k).push(e)
 }
 const series=[...grouped].map(([k,list])=>({k,...lossTotals(list)}))
 if(group==='country')series.sort((a,b)=>b.total-a.total||label(a.k).localeCompare(label(b.k)))
 const max=Math.max(1,...series.map(g=>g.total))
 const active=grouped.has(options.pick)?options.pick:''
 const selected=grouped.get(active)||relevant
 const all=lossTotals(relevant)
 const selector=(key,title,items,v)=>'<label>'+title+'<select data-money="'+key+'" aria-label="'+title+'">'+items.map(([id,t])=>'<option value="'+esc(id)+'"'+(v===id?' selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label>'
 const filters=selector('group','Group by',[['country','Country'],['date','Date']],group)+selector('currency','Currency',codes.map(c=>[c,c]),currency)+
  selector('mode','Amounts',[['all','All amounts'],['documented','Documented'],['estimated','Estimates']],mode)
 const bar=(v,cls)=>v?'<i class="'+cls+'" style="width:'+v/max*100+'%"></i>':''
 const bars=series.map(({k,documented,estimated,total})=>'<button type="button" data-pick="'+esc(k)+'" aria-pressed="'+(active===k)+'" title="'+esc(label(k)+' · '+currency+' '+fmt(total))+'"><span>'+esc(label(k))+'</span><span class="lossTrack">'+bar(documented,'lossDoc')+bar(estimated,'lossEst')+'</span><b>'+value(total)+'</b></button>').join('')
 const list=selected.map(({r,documented,value:n,date,country})=>{
  const org=r.org&&r.org!=='Not available'?r.org:'Unnamed bank'
  const when=r.coverage==='Archive'?'Incident date':'Reported'
  return btn('detail:'+r.id,'<span><b>'+esc(org)+'</b><small>'+esc(name(country)+' · '+when+' ')+ '<time>'+esc(date)+'</time>'+'</small></span><span><b>'+fmt(n)+'</b><small>'+(documented?'Documented':'Estimate')+'</small></span>'+icon('ArrowUpRight',16),'lossEntry')
 }).join('')
 const reset=active?'<button type="button" data-pick="">Clear filter ×</button>':''
 return '<section class="lossChart" data-selected="'+esc(active)+'" aria-label="Losses by date and country">'+
  '<div class="lossControls">'+filters+'</div><div class="lossSummary" aria-live="polite"><div><small>'+(all.estimated?'Incl. estimates':'Documented')+' · '+currency+'</small><strong>'+fmt(all.total)+'</strong></div>'+
  '<div><small><i class="lossDoc"></i>Documented</small><b>'+fmt(all.documented)+'</b></div><div><small><i class="lossEst"></i>Estimated</small><b>'+fmt(all.estimated)+'</b></div></div>'+
  '<div class="lossBars">'+(bars||'<p>No matching amounts for this currency.</p>')+'</div>'+
  '<div class="lossCaption">'+(group==='date'?'Dates use the incident date where known and the report date otherwise.':'Countries refer to the affected institutions. Each case counts once.')+' Select a bar to see its cases.</div>'+
  '<div class="lossHeading"><b>'+esc(active?label(active):'All cases')+' · '+selected.length+'</b>'+reset+'</div>'+list+
  (selected.some(e=>e.r.id==='F_coinbase_20261225'&&!e.documented)?'<p>Coinbase confirmed a theft of company funds. The chart uses Lookonchain’s estimate of withdrawals. Coinbase has not confirmed how much was stolen or whether those withdrawals were related.</p>':'')+
  '</section>'
}

// The dashboard and money ledger share the same interactive drill-down.
export function bindLossChart(rows,helpers){
 function update(el,pick){
  const root=el.closest('.lossChart')
  if(!root)return
  const options=Object.fromEntries([...root.querySelectorAll('select')].map(s=>[s.dataset.money,s.value]))
  options.pick=pick===root.dataset.selected?'':pick
  const parent=root.parentElement
  root.outerHTML=lossChart(rows(),helpers,options)
  const controls=parent.querySelectorAll('.lossChart select,.lossBars button')
  const focus=[...controls].find(b=>el.dataset.money?b.dataset.money===el.dataset.money:b.dataset.pick===(pick||root.dataset.selected))
  focus?.focus({preventScroll:true})
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('.lossChart [data-pick]')
  if(b)update(b,b.dataset.pick)
 })
 document.addEventListener('change',e=>{
  if(e.target.matches('.lossChart select'))update(e.target)
 })
 return ()=>{
  for(const root of document.querySelectorAll('dialog[open] .lossChart')){
   const options=Object.fromEntries([...root.querySelectorAll('select')].map(s=>[s.dataset.money,s.value]))
   root.outerHTML=lossChart(rows(),helpers,{...options,pick:root.dataset.selected})
  }
 }
}
