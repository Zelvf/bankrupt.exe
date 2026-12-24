import {actor,first,ledger,amounts,ref,within,byDate} from './research.mjs'
import {extractive,stats,breakdown,uniqueRows,periodRows,dayBrief,timeline,seenSnapshot,changes} from './desk-data.mjs'

const load=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}}
const date=r=>first(r)?.slice(0,10)||'Undated'
const distinct=items=>[...new Set(items.filter(Boolean))].sort((a,b)=>a.localeCompare(b))
const num=n=>n.toLocaleString('en-US')
const modules=()=>import('./exports.js')
const stamp=()=>new Date().toISOString().slice(0,10)
const idFor=r=>'#incident='+encodeURIComponent(r.id)
const shareURL=r=>location.origin+'/'+idFor(r)
export function workspace({state,esc,btn,tool,icon,geo,locations,external,go,matched,listRows,launch}){
 const tabs=[['board','LayoutDashboard','My desk'],['brief','Newspaper','Daily brief'],['network','Network','Network'],['countries','Earth','Compare'],['reports','FileText','Reports']]
 const previous=load('bexe.visit',null)
 let baseline=previous,tab='board',selected='',node='',left='',right='',days=0,form={bank:'',country:'',from:'',to:''},profile=''
 let settings=load('bexe.personal',{bank:'',country:'',cat:'',watch:false})
 const rows=()=>uniqueRows(state().rows)
 const display=r=>r.org==='Not available'?'Unnamed bank'+(r.c.length?' · '+locations(r):''):r.org
 const el=s=>document.querySelector(s)
 const dx=(a,title,i,cls='dxButton')=>btn('desk:'+a,(i?icon(i):'')+esc(title),cls)
 const flags=k=>k?String.fromCodePoint(...[...k].map(c=>127397+c.charCodeAt(0)))+' ':''
 const top=(t,n=3)=>t.slice(0,n).map(([k,c])=>esc(k)+' · '+c).join(' &nbsp; / &nbsp; ')||'Unknown'
 const number=(label,v,help='')=>'<div class="dxStat"><small>'+esc(label)+'</small><b>'+esc(v)+'</b>'+(help?'<small>'+esc(help)+'</small>':'')+'</div>'
 const list=(items,max=6)=>items.length?listRows(items.slice(0,max))+(items.length>max?'<details><summary>Show '+(items.length-max)+' more</summary>'+listRows(items.slice(max))+'</details>':''):'<p class="dxEmpty">No matching reports in the available coverage.</p>'
 const filtered=(all,s)=>all.filter(r=>(!s.bank||r.org===s.bank)&&(!s.country||r.c.includes(s.country))&&(!s.cat||r.cat===s.cat)&&(!s.watch||matched(r)))
 const codes=()=>distinct(rows().flatMap(r=>r.c)).sort((a,b)=>geo(a).localeCompare(geo(b)))
 const banks=()=>distinct(rows().map(r=>r.org).filter(v=>v!=='Not available'))
 const select=(key,label,items,value,blank='',format=x=>x)=>'<label>'+esc(label)+'<select data-desk-input="'+key+'">'+(blank?'<option value="">'+esc(blank)+'</option>':'')+items.map(k=>'<option value="'+esc(k)+'" '+(value===k?'selected':'')+'>'+esc(format(k))+'</option>').join('')+'</select></label>'
 const place=k=>flags(k)+geo(k)
 function capture(){
  const all=rows()
  if(!all.some(r=>r.coverage==='Feed'))return
  const latest=seenSnapshot(all)
  if(!baseline)baseline=latest
  store('bexe.visit',latest)
 }
 function delta(){return changes(rows(),baseline)}
 function missed(){
  const {fresh,updated}=delta()
  const count=fresh.length+updated.length
  if(!count)return ''
  return btn('desk:missed',icon('History')+' Since your visit · '+fresh.length+' new · '+updated.length+' updated','watchLink')
 }
 function counter(all){
  const l=ledger(all)
  const figures=m=>Object.entries(m).map(([code,value])=>'<span>'+esc(code)+' <b data-amount="'+value+'">'+num(value)+'</b></span>').join('')||'<span>Unknown</span>'
  return '<div class="dxLedger">'+[['Documented theft',l.stolen],['Reported estimates',l.reported],['Returned funds',l.returned]].map(([k,v])=>'<div><small>'+k+'</small>'+figures(v)+'</div>').join('')+'</div>'
 }
 function animate(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const targets=[...document.querySelectorAll('#page [data-amount]')]
  if(!targets.length)return
  const start=performance.now()
  const tick=t=>{
   if(!targets[0].isConnected)return
   const progress=Math.max(0,Math.min(1,(t-start)/900))
   for(const e of targets)e.textContent=num(progress===1?+e.dataset.amount:Math.floor(+e.dataset.amount*(1-(1-progress)**3)))
   if(progress<1)requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
 }
 function board(){
  const all=rows(),s=settings,subset=filtered(all,s),a=stats(subset),{fresh,updated}=delta()
  const total=fresh.length+updated.length
  return `<div class="dxGrid">
   <section class="dxBox dxWide"><div class="dxLine"><h2>My coverage</h2><small>Saved on this device</small></div>
   <div class="dxFields">${select('personalBank','Institution',banks(),s.bank,'All banks')}${select('personalCountry','Country',codes(),s.country,'Worldwide',place)}${select('personalCategory','Category',distinct(all.map(r=>r.cat)),s.cat,'All categories')}</div>
   <div class="dxLine"><label class="dxCheck"><input type="checkbox" data-desk-input="onlyWatch" ${s.watch?'checked':''}> Watchlist only</label>${dx('reset','Reset','RotateCcw','dxPlain')}</div>
   <div class="dxStats">${number('Incidents',a.total,'All dates')}${number('Last 30 days',subset.filter(r=>within(r,30)).length,'First reports')}${number('Countries',a.countries)}${number('Records',a.records?num(a.records):'Unknown')}</div></section>
   <div class="dxStack">
   <section class="dxBox"><div class="dxLine"><h2>What you missed</h2>${total?dx('read','Mark read','Check','dxPlain'):''}</div>
   <p>${!previous?'Your first visit sets the starting point for future updates.':total?fresh.length+' new incidents and '+updated.length+' updated since '+new Date(baseline.at).toLocaleString()+'.':'You’re caught up on worldwide bank reports.'}</p>
   ${fresh.length?'<h3>Added to the feed</h3>'+list(fresh,3):''}${updated.length?'<h3>Follow-ups and revisions</h3>'+list(updated,3):''}</section>
   <section class="dxBox"><div class="dxLine"><h2>Latest in my coverage</h2>${dx('myreport','Report','FileText','dxPlain')}</div>${list(subset,5)}</section></div>
   <div class="dxStack"><section class="dxBox"><div class="dxLine"><h2>Global financial impact</h2>${tool('hub:finance','Coins','Review amounts and sources')}</div>${counter(all)}
   <p>All recorded dates. Amounts are separate, can overlap and are never converted. Totals change when evidence changes.</p></section>
   <section class="dxBox"><h2>My top categories</h2>${bars(a.types)}<p>Reported groups · ${top(a.groups)}</p></section></div></div>`
 }
 function bars(entries){
  return entries.slice(0,5).map(([k,n])=>'<div class="dxBar"><div class="dxLine"><span>'+esc(k)+'</span><b>'+n+'</b></div><i style="width:'+100*n/entries[0][1]+'%"></i></div>').join('')||'<p>Insufficient data</p>'
 }
 function brief(){
  const d=state().data.edition||dayBrief(rows())
  const locations=breakdown(d.list.flatMap(v=>v.countries.map(geo)))
  return `<section class="dxBox dxBrief"><div class="dxLine"><span class="eyebrow">Morning briefing &nbsp; / &nbsp; ${esc(d.date)} UTC</span>${dx('briefPdf','Daily PDF','Download')}</div>
  <h2>${d.fresh} first reports · ${d.updates} follow-ups</h2>
  <p>${d.publications} publications from ${d.sources} sources. The daily edition covers the previous UTC day. Further coverage can arrive later.</p>
  ${d.summary?'<div class="dxAbstract"><small>'+(d.method==='OpenAI'?'AI briefing':'TextRank · Selected headlines')+' · Check references</small><p>'+esc(d.summary)+'</p></div>':'<p>Leading categories · '+top(breakdown(d.list.map(v=>v.category)))+'</p>'}
  <small>Affected countries · ${top(locations,6)}</small></section>
  <section class="dxBox"><h2>Source register</h2>${d.list.map((v,i)=>'<div class="dxNews"><b>['+(i+1)+']</b><div>'+btn('detail:'+v.id,esc(v.org),'dxPlain')+'<small> · '+(v.fresh?'First report':'Follow-up')+' · '+esc(v.confidence)+'</small><p>'+esc(v.title)+'</p>'+external(v.link,v.source)+' · '+v.count+' publication'+(v.count===1?'':'s')+'</div></div>').join('')||'<p>No linked banking publications in this edition.</p>'}</section>`
 }
 function network(){
  const all=rows().filter(actor),groups=breakdown(all.map(actor))
  if(!groups.length)return '<p>No named groups in current coverage.</p>'
  if(!groups.some(([g])=>g===selected))selected=groups[0][0]
  const set=all.filter(r=>actor(r)===selected)
  const chosen=set.find(r=>r.id===node)||set[0]
 node=chosen.id
  const pos=set.indexOf(chosen),start=Math.floor(pos/8)*8,cluster=set.slice(start,start+8)
  const points=cluster.map((r,i)=>{
   const theta=Math.PI*2*i/cluster.length-Math.PI/2
   return {r,i,x:50+33*Math.cos(theta),y:50+35*Math.sin(theta)}
  })
  return `<div class="dxGrid"><section class="dxBox"><div class="dxLine"><h2>Reported connections</h2><small>${set.length} incidents</small></div>
  ${select('actor','Reported group',groups.map(([name])=>name),selected)}
  <div class="dxOrbit"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><circle cx="50" cy="50" r="33"/><circle cx="50" cy="50" r="18"/>${points.map(p=>'<line x1="50" y1="50" x2="'+p.x+'" y2="'+p.y+'" class="'+(p.r===chosen?'isSelected':'')+'"/>').join('')}</svg>
  <div class="dxCore">${icon('Fingerprint',22)}<b>${esc(selected)}</b></div>
  ${points.map(({r,i,x,y})=>'<button class="dxPoint '+(r===chosen?'isSelected':'')+'" style="left:'+x+'%;top:'+y+'%" data-a="desk:node" data-id="'+esc(r.id)+'" aria-pressed="'+(r===chosen)+'" aria-label="'+esc(r.org+' '+date(r))+'">'+icon('Landmark',15)+'<span>'+esc(r.c[0]||'—')+' · '+date(r).slice(0,4)+'</span></button>').join('')}</div>
  <small>Each line links a reported group to a historical bank incident. Attribution can be disputed.</small></section>
  <section class="dxBox"><div class="eyebrow">Selected incident · ${esc(date(chosen))}</div><h2>${esc(display(chosen))}</h2>
  <p>${esc(locations(chosen))} · ${esc(chosen.cat)} · ${esc(chosen.confidence)}</p>
  <p>${esc(chosen.impact||chosen.title)}</p><div class="dxLine">${dx('inspect','Open incident','ArrowUpRight')}${external(ref(chosen),'Source')}</div>
  <h3>Explore the network</h3>${set.map(r=>'<button class="dxPick '+(r===chosen?'active':'')+'" data-a="desk:node" data-id="'+esc(r.id)+'"><span>'+esc(display(r))+'</span><small>'+esc(date(r))+'</small></button>').join('')}</section></div>`
 }
 function trend(groups){
  const unit=days===30?'day':days?'month':'year'
  const key=s=>s.slice(0,days===30?10:days?7:4)
  const buckets=groups.map(group=>new Map(breakdown(group.map(r=>key(date(r))).filter(x=>/^\d/.test(x)))))
  const ticks=days?[...new Set(Array.from({length:days},(_,i)=>key(new Date(Date.now()-i*864e5).toISOString())))].reverse():distinct(buckets.flatMap(m=>[...m.keys()]))
  if(!ticks.length)return ''
  if(!days)for(let year=+ticks.at(-1)-1;year>+ticks[0];year--)if(!ticks.includes(String(year)))ticks.push(String(year))
  ticks.sort()
  const ceiling=Math.max(1,...buckets.flatMap(m=>[...m.values()]))
  return '<section class="dxBox dxWide"><div class="dxLine"><h2>First reports by '+unit+'</h2><small>'+esc(geo(left))+' · Mint &nbsp; / &nbsp; '+esc(geo(right))+' · Blue</small></div><div class="dxSequence">'+ticks.map(t=>{
   const counts=buckets.map(m=>m.get(t)||0)
   const text=t+' · '+geo(left)+' '+counts[0]+' · '+geo(right)+' '+counts[1]
   return '<div tabindex="0" aria-label="'+esc(text)+'" data-note="'+esc(text)+'">'+counts.map(n=>'<i style="height:'+100*n/ceiling+'%"></i>').join('')+'</div>'
  }).join('')+'</div><div class="dxLine"><small>'+ticks[0]+'</small><small>Peak · '+ceiling+'</small><small>'+ticks.at(-1)+'</small></div></section>'
 }
 function countries(){
  const keys=codes()
  left=left|| (keys.includes('US')?'US':keys[0]);right=right|| (keys.includes('IN')?'IN':keys[1])
  const groups=[left,right].map(k=>rows().filter(r=>r.c.includes(k)&&(!days||date(r)>=new Date(Date.now()-(days-1)*864e5).toISOString().slice(0,10)&&date(r)<=stamp())))
  const counts=groups.map(r=>r.length)
  return '<section class="dxBox"><div class="dxFields">'+select('left','First country',keys,left,'',place)+select('right','Second country',keys,right,'',place)+select('duration','Period',['0','30','365'],String(days),'',d=>+d?'Last '+d+' days':'All dates')+'</div><p>First reports and archive starts. A multi-country incident counts once in each affected country. Coverage varies across countries.</p></section>'+
   '<div class="dxGrid">'+trend(groups)+groups.map((group,i)=>{
    const k=[left,right][i],m=stats(group)
    return '<section class="dxBox"><div class="dxLine"><h2>'+esc(place(k))+'</h2>'+dx('country'+i,'PDF','FileText','dxPlain')+'</div><div class="dxStats">'+number('Incidents',m.total)+number('Bank labels',m.banks)+number('Records',m.records?num(m.records):'Unknown')+'</div><div class="dxBar"><i style="width:'+m.total*100/Math.max(...counts,1)+'%"></i></div><p>Reported amounts · '+esc(amounts(m.reported))+'<br>Documented theft · '+esc(amounts(m.stolen))+'</p><h3>Categories</h3>'+bars(m.types)+'<h3>Incident history</h3>'+list(group,4)+'</section>'
   }).join('')+'</div>'
 }
 function selection(){
  const chosen=form.incident?rows().filter(r=>r.id===form.incident):periodRows(filtered(rows(),form),form.from,form.to)
  const scope=form.incident&&chosen.length?display(chosen[0])+' · '+form.incident:[form.bank,form.country?geo(form.country):'',form.cat,form.watch?'Watchlist':''].filter(Boolean).join(' · ')||'Worldwide banking incidents'
  const range=(form.from||'Earliest record')+' to '+(form.to||stamp())+' UTC'
  return {rows:chosen,scope,range,locations}
 }
 function reports(){
  const result=selection(),n=result.rows.length
  const dateInput=(key,label)=>'<label>'+label+'<input type="date" data-desk-input="'+key+'" value="'+esc(form[key])+'"></label>'
  return `<div class="dxGrid"><section class="dxBox"><div class="eyebrow">Report builder</div><h2>Intelligence report</h2>
  <div class="dxFields dxTwo">${select('bank','Institution',banks(),form.bank,'All banks')}${select('country','Country',codes(),form.country,'Worldwide',place)}${dateInput('from','Start · UTC')}${dateInput('to','End · UTC')}${select('cat','Category',distinct(rows().map(r=>r.cat)),form.cat,'All categories')}</div>
  <label class="dxCheck"><input type="checkbox" data-desk-input="watch" ${form.watch?'checked':''}> Watchlist only</label>
  <div class="dxProof"><small>BANKRUPT.EXE &nbsp; / &nbsp; INTELLIGENCE</small><h2>${esc(result.scope)}</h2><p>${esc(result.range)}</p><strong>${n}</strong> incidents</div>
  <p>Includes totals for the selection and up to 40 recent incidents with links to original sources.</p>
  <div class="dxActions">${n?dx('pdf','Download PDF','Download')+dx('aiPdf',state().data.reportAI?'AI report PDF':'TextRank PDF','Sparkles','dxButton dxAlt'):''}${dx('clear','Reset','RotateCcw','dxPlain')}</div>
  ${state().data.reportAI?'<small>AI reports summarize up to eight incidents through OpenAI. Check the citations.</small>':'<small>TextRank selects representative headlines from the cited records on this device.</small>'}
  <div id="reportStatus" role="status"></div></section><section class="dxBox"><h2>Evidence preview</h2>${list(result.rows.slice(0,40),5)}</section></div>`
 }
 let downloading=false
 async function exportReport(b,ai,daily=false){
  if(downloading)return
  const result=selection()
  const status=el('#reportStatus')||b.parentElement.appendChild(document.createElement('small'))
  if(daily){
   const d=state().data.edition||dayBrief(rows())
   const lookup=new Map(rows().map(r=>[r.id,r]))
   result.scope='Daily briefing';result.range=d.date+' UTC · Linked coverage'
   result.rows=d.list.map(v=>{
    const r=lookup.get(v.id)
    return r?{...r,reports:[v]}:null
   }).filter(Boolean)
   if(result.rows.length===d.list.length){result.summary=d.summary;result.method=d.method}
  }
  if(!result.rows.length){status.textContent='No incidents in this selection.';return}
  b.disabled=true;downloading=true
  try{
   const {save,pdfReport}=await modules()
   if(ai&&!state().data.reportAI){
    result.summary=extractive(result.rows)
    result.method='TextRank'
   }else if(ai){
    status.textContent='Preparing an AI summary…'
    const res=await fetch('/api/report',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ids:result.rows.slice(0,8).map(r=>r.id)}),signal:AbortSignal.timeout(35000)})
    if(!res.ok){status.textContent=res.status===429?'Rate limit reached. Try again in one minute.':'AI summary unavailable. Download the standard PDF instead.';return}
    result.summary=(await res.json()).answer
   }
   status.textContent='Building report…'
   save(await pdfReport(result),'Bankrupt.exe-'+(daily?'brief-':'report-')+stamp()+'.pdf')
   status.textContent='PDF ready.'
  }catch{status.textContent='Could not create the PDF. Try again when connected.'}
  finally{b.disabled=false;downloading=false}
 }
 function render(){
  return '<div class="dxWorkspace"><div class="dxTabs">'+tabs.map(([key,i,name])=>dx(key,name,i,'dxTab '+(tab===key?'active':''))).join('')+'</div>'+({board,brief,network,countries,reports}[tab])()+'</div>'
 }
 function open(next){
  tab=next
  if(el('#detail').open)el('#detail').close()
  if(el('#hub').open)el('#hub').close()
  if(el('#notifications').matches(':popover-open'))el('#notifications').hidePopover()
  go('Workspace')
 }
 function redraw(){
  const root=el('#page .dxWorkspace')
  if(!root)return
  root.outerHTML=render();animate()
 }
 function change(target){
  const k=target.dataset.deskInput
  if(!k)return false
  if(form.incident)delete form.incident
  const v=target.type==='checkbox'?target.checked:target.value
  const keys={personalBank:'bank',personalCountry:'country',personalCategory:'cat',onlyWatch:'watch'}
  if(keys[k]){settings[keys[k]]=v;store('bexe.personal',settings)}
  else if(k==='actor'){selected=v;node=''}
  else if(k==='left'||k==='right'){
   if(k==='left'){if(v===right)right=left;left=v}
   else{if(v===left)left=right;right=v}
  }else if(k==='duration')days=Number(v)
  else form[k]=v
  redraw();el('[data-desk-input="'+k+'"]')?.focus({preventScroll:true})
  return true
 }
 function click(v,b){
  if(tabs.some(t=>v===t[0]))return open(v)
  if(v==='missed'){open('board');el('#page .dxStack')?.scrollIntoView({block:'center'});return}
  if(v==='read'){baseline=seenSnapshot(rows());el('.missedNotice')?.remove()}
  if(v==='node'){node=b.dataset.id}
  if(v==='inspect')return launch(rows().find(r=>r.id===(node||rows().find(x=>actor(x)===selected)?.id)))
  if(v==='reset'){settings={};store('bexe.personal',settings)}
  if(v==='clear')form={}
  if(v==='myreport'){form={...settings};return open('reports')}
  if(v==='bankPdf'){form=profile.org==='Not available'?{incident:profile.id}:{bank:profile.org};return open('reports')}
  if(v==='country0'||v==='country1'){form={country:v==='country0'?left:right,from:days?new Date(Date.now()-(days-1)*86400000).toISOString().slice(0,10):''};return open('reports')}
  if(v==='relations'){selected=b.dataset.group;node=b.dataset.id;return open('network')}
  if(v==='pdf'||v==='aiPdf'||v==='briefPdf')return exportReport(b,v==='aiPdf',v==='briefPdf')
  if(v==='share')return shareCard(b.dataset.id)
  redraw()
 }
 async function shareCard(id){
  const r=rows().find(r=>r.id===id)
  if(!r)return
  const target=el('#sharePreview')
  if(target.childElementCount){target.replaceChildren();return}
  target.innerHTML='<canvas aria-label="Incident graphic"></canvas><div class="dxActions"><button class="dxButton" disabled>Preparing…</button><button class="dxPlain">Copy incident link</button></div><small role="status"></small>'
  target.scrollIntoView({block:'nearest'})
  const [png,link]=target.querySelectorAll('button'),status=target.querySelector('small')
  link.onclick=async()=>{try{await navigator.clipboard.writeText(shareURL(r));status.textContent='Incident link copied.'}catch{status.textContent=shareURL(r)}}
  try{
   const {graphic,save}=await modules()
   const canvas=target.querySelector('canvas')
   await graphic(canvas,r,state().C)
   png.disabled=false;png.textContent='Download PNG'
   png.onclick=()=>canvas.toBlob(blob=>{if(blob)save(blob,'Bankrupt.exe-'+r.id+'.png')},'image/png')
  }catch{status.textContent='Graphic unavailable. You can still copy the link.';png.remove()}
 }
 function exposure(r,history){
  profile=r
  const m=stats(history),group=actor(r)
  const recordNotes=distinct(history.map(x=>x.records))
  const years=breakdown(history.map(x=>date(x).slice(0,4))).sort((a,b)=>b[0].localeCompare(a[0]))
  return `<div class="dxExposure"><div class="dxActions"><button class="dxButton" data-a="desk:share" data-id="${esc(r.id)}">${icon('Share2')} Share card</button>${dx('bankPdf','Create PDF','FileText','dxButton dxAlt')}${group?'<button class="dxPlain" data-a="desk:relations" data-group="'+esc(group)+'" data-id="'+esc(r.id)+'">'+icon('Network')+' Network</button>':''}</div>
  <div id="sharePreview"></div>
  <details open><summary>Bank exposure · ${m.total} recorded incident${m.total===1?'':'s'}</summary>
  <div class="dxStats">${number('Past year',history.filter(x=>within(x,365)).length)}${number('Affected records',m.records?num(m.records):'Unknown')}${number('Reported amounts',amounts(m.reported))}</div>
  ${recordNotes.length?'<p>Reported scope · '+recordNotes.map(esc).join(' / ')+'</p>':''}<p>Documented theft · ${esc(amounts(m.stolen))} &nbsp; / &nbsp; Returns · ${esc(amounts(m.returned))}</p>
  <small>Incident counts by year · ${top(years,10)}</small><p>Categories · ${top(m.types)}</p><small>Matching institution labels and countries. Coverage is incomplete.</small></details>
  <details open><summary>Incident timeline</summary><small>Stages follow published wording and may be unverified. Missing stages remain unknown.</small><div class="dxTrail">${timeline(r).map(p=>'<div><small>'+esc(p.date?.slice(0,10)||'Undated')+'</small><b>'+esc(p.label)+'</b><p>'+esc(p.title)+'</p>'+external(p.link,p.source||'Source')+'</div>').join('')}</div></details></div>`
 }
 return {capture,missed,render,click,change,exposure,animate}
}
