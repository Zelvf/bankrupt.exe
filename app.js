import {trends,warnings} from './signals.mjs'
import {bank} from './bank'
import {isBank,bankTarget,bankAlerts} from './bank-targets.mjs'
import {globe} from './globe'
import {assemble} from './stories'
import {Search,ChevronDown,CalendarDays,Earth,Globe,SlidersHorizontal,Download,Shield,Activity,Radio,ArrowRight,ArrowUpRight,Plus,Minus,Maximize,Rotate3d,Mountain,Satellite,RotateCcw,Info,Layers,Building2,X,ChevronRight,Sparkles,Share2,MapPin,ChartNoAxesCombined,Landmark,Newspaper,Telescope,BrainCircuit,Infinity as AllTime,ArrowLeft,Clock,CalendarRange,MapPinOff,ScanEye,Box,Bell,History,Volume2,VolumeX,Play,Pause} from 'lucide'
const icons={Search,ChevronDown,CalendarDays,Earth,Globe,SlidersHorizontal,Download,Shield,Activity,Radio,ArrowRight,ArrowUpRight,Plus,Minus,Maximize,Rotate3d,Mountain,Satellite,RotateCcw,Info,Layers,Building2,X,ChevronRight,Sparkles,Share2,MapPin,ChartNoAxesCombined,Landmark,Newspaper,Telescope,BrainCircuit,AllTime,ArrowLeft,Clock,CalendarRange,MapPinOff,ScanEye,Box,Bell,History,Volume2,VolumeX,Play,Pause}
const $=s=>document.querySelector(s),html=(s,v)=>$(s).innerHTML=v
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const icon=(k,size=17)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k].map(([tag,a])=>'<'+tag+' '+Object.entries(a).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')}</svg>`
const btn=(a,v,cls='',title='')=>`<button data-a="${esc(a)}" class="${cls}" ${title?'title="'+esc(title)+'" aria-label="'+esc(title)+'"':''}>${v}</button>`
const tool=(a,i,label,cls='',extra='')=>'<button data-a="'+esc(a)+'" class="tool '+cls+'" aria-label="'+esc(label)+'" data-hint="'+esc(label)+'">'+icon(i,20)+extra+'</button>'
const pages=['Overview','Incidents','Analytics','Insights','News','Outlook'],era='2022-11-30',day=d=>new Date(d).toISOString().slice(0,10),now=()=>day(Date.now()),ago=n=>day(Date.now()-864e5*n)
let f={start:era,...Object.fromEntries(new URLSearchParams(location.search))},page=pages.includes(f.view)?f.view:pages[0],pg=0,sort='Newest',mode=0,spin=false,send=()=>{},data={},all=[],news=[],filtered=[],visible=[],counts={},metric='Incidents',posts=false
delete f.view
metric=f.metric==='Reports'?'Reports':'Incidents'
delete f.metric
if(f.start&&!/^\d{4}-\d{2}-\d{2}$/.test(f.start))f.start=era
if(f.end&&!/^\d{4}-\d{2}-\d{2}$/.test(f.end))f.end=''

const fmt=n=>n.toLocaleString('en-US'),time=d=>`<time tabindex="0" data-time="${esc(d)}" title="${esc(new Date(d).toString()+' · '+new Date(d).toUTCString())}">${age(d)}</time>`
function age(d){let m=Math.max(0,Math.floor((Date.now()-Date.parse(d))/60000));return m<1?'Just now':m<60?m+' min ago':m<1440?Math.floor(m/60)+' hr ago':Math.floor(m/1440)+' days ago'}
const fields={country:'Country',region:'Region',sector:'Sector',cat:'Attack type',actor:'Actor type',motive:'Motive',ai:'AI involvement',confidence:'Confidence',coverage:'Coverage'}
const unique=a=>[...new Set(a)].sort(),get=async url=>{const r=await fetch(url,{signal:AbortSignal.timeout(25000)});if(!r.ok)throw Error();return r.json()}
const geo=k=>C[k]?.[0]||'Unlocated',flag=k=>C[k]?String.fromCodePoint(...[...k].map(c=>127397+c.charCodeAt(0))):'◌'
let C,archive,seed
const locations=r=>r.c.map(geo).join(', ')||'Unlocated'
const weight=r=>metric==='Reports'?r.reports.length:1,total=a=>a.reduce((s,r)=>s+weight(r),0)
function tally(k,a=filtered){
 const t={}
 for(const r of a)for(const v of k==='country'?r.c:[r[k]])if(weight(r))t[v]=(t[v]||0)+weight(r)
 return t
}
const rank=t=>Object.entries(t).sort((a,b)=>b[1]-a[1])
function matches(r,b,skip=false){
 if(b.banks&&!isBank(r))return false
 if(!skip&&((b.start&&r.date<b.start)||(b.end&&(!r.date||r.date>b.end))))return false
 if(b.q&&!skip&&!r.search.includes(b.q.toLowerCase()))return false
 for(const k in fields)if(b[k]){
 if(k==='country'){if(b[k]==='??'?r.c.length:!r.c.includes(b[k]))return false}
 else if(k==='region'){if(!r.c.some(c=>C[c]?.[1]===b[k]))return false}
 else if(k==='ai'){if(!!r.ai!==(b.ai==='Explicit'))return false}
 else if(b[k]!==r[k])return false
 }
 return true
}
function filter(b){
 if(page==='Overview')b={...b,banks:'1'}
 const stories=new Set()
 const reports=new Map()
 visible=news.filter(p=>{
 if((b.start&&p.date.slice(0,10)<b.start)||(b.end&&p.date.slice(0,10)>b.end))return false
 if(b.q&&!(p.title+' '+p.source+' '+(p.item?.search||'')).toLowerCase().includes(b.q.toLowerCase()))return false
 if(p.item?!matches(p.item,b,true):b.banks||Object.keys(fields).some(k=>b[k]))return false
 if(p.item){stories.add(p.id);if(!reports.has(p.id))reports.set(p.id,[]);reports.get(p.id).push(p)}
 return true})
 return all.filter(r=>r.coverage==='Feed'||metric==='Reports'?stories.has(r.id):matches(r,b)).map(r=>({...r,reports:reports.get(r.id)||[]}))
}
function intelligence(){
 const banks=all.filter(r=>isBank(r)&&r.date)
 const events=filtered.filter(isBank)
 const t=trends(banks)
 const money={},groups=new Map()
 let records=0,n=0
 for(const r of events){
 if(r.money){const [code,value]=r.money;money[code]=(money[code]||0)+value}
 if(r.recordCount>0){records+=r.recordCount;n++}
 if(r.group)groups.set(r.group,(groups.get(r.group)||0)+1)
 }
 const values=Object.entries(money).map(([code,value])=>esc(code)+' '+fmt(value)).join(' · ')
 const tile=(label,v,note)=>'<div><small>'+label+'</small><strong>'+v+'</strong><small>'+note+'</small></div>'
 const activity=t.periods.map(([days,v,prev])=>tile(days+' days',fmt(v),fmt(prev)+' in prior '+days+' days')).join('')
 const risk=t.warning?'Elevated reporting volume':'48-hour reporting volume'
 const actors=[...groups].sort((a,b)=>b[1]-a[1]).slice(0,4).map(([g,v])=>esc(g)+' × '+v).join(' · ')
 return '<section class="card pulse"><div class="line"><h2>Bank activity worldwide</h2>'+tool('method','Info','Calculation details')+'</div><div class="metrics">'+activity+'</div><div class="signal '+(t.warning?'high':'')+'">'+icon('Activity')+'<span><b>'+risk+'</b> · '+t.recent+' distinct incidents · '+t.baseline.toFixed(1)+' per 48 hours in the previous 28 days</span></div><small>First reports and historical incident dates. Coverage varies across periods.</small><h2>Bank impact in selection</h2><div class="metrics">'+tile('Reported amounts',values||'Unknown','Includes provisional amounts before recovery')+tile('Exposed records',n?fmt(records):'Unknown',n+' incidents with exact record counts')+tile('Explicit AI mentions',events.filter(r=>r.ai).length,'Linked bank incidents')+'</div><small>Named groups in reports · '+(actors||'None identified')+'</small></section>'
}
function restore(intel){
 const all=[...archive.map(r=>({...r,coverage:'Archive',reports:[]})),...intel.history.map(r=>({...r,reports:[]})),...intel.events.map(r=>({...r,reports:[]}))]
 const byId=new Map(all.map(r=>[r.id,r]))
 const news=intel.articles.map(p=>{
 const item=byId.get(p.id)
 if(item)item.reports.push(p)
 return {...p,item}
 })
 return {all,news}
}

function ingest(){
 ;({all,news}=data.intel?.version===2?restore(data.intel):assemble(archive,seed,data.rows||[],data.withdrawn,C))
 for(const r of all)if(isBank(r))Object.assign(r,bankTarget(r))
 updateCenter()
 for(const r of all)r.search=[r.title,r.org,r.impact,r.cat,r.sector,r.actor,locations(r),r.id,...r.reports.map(p=>p.title+' '+p.source)].join(' ').toLowerCase()
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
let historyOpen=false,audio,sound=false,knownAlerts,toastTimer,flight,playing,steps=[],step=0
const notice=document.createElement('div')
notice.id='arrival';notice.setAttribute('role','status');document.body.append(notice)
function chime(){
 if(!sound||!audio)return
 for(const [i,hz] of [587,880].entries()){
 const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+i*.12
 osc.frequency.value=hz;osc.connect(gain).connect(audio.destination)
 gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(.064,t+.025);gain.gain.exponentialRampToValueAtTime(.001,t+.36);osc.start(t);osc.stop(t+.4)
 }}
function notify(list){
 const fresh=list.filter(p=>p.date&&!knownAlerts?.has(p.id)&&Date.now()-Date.parse(p.date)<864e5)
 if(knownAlerts&&fresh.length){
 const p=fresh[0]
 notice.innerHTML=btn('arrival:'+p.id,icon('Bell')+'<span>New bank incident<br><b>'+esc(p.item.org)+' · '+esc(locations(p.item))+'</b></span>'+icon('ArrowRight'))+tool('dismiss','X','Dismiss')
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>notice.replaceChildren(),9000)
 chime()
 }
 knownAlerts=new Set([...(knownAlerts||[]),...list.map(p=>p.id)])
}
function visit(r,rows=[]){
 if(!r)return
 clearTimeout(flight)
 if(!isBank(r)||!C[r.c[0]]||$('#detail').open)return detail(r,rows)
 stopReplay()
 if(page!=='Overview'||!filtered.some(x=>x.id===r.id)){
 page='Overview';metric='Incidents';update({start:''},true)
 }
 if(!document.fullscreenElement)$('#middle').scrollIntoView({block:'center',behavior:'instant'})
 spin=false;send('spin',false);controls();send('fly',r.c[0])
 if(reduced)return detail(r,rows)
 flight=setTimeout(()=>detail(r,rows),620)
}
function stopReplay(){
 clearInterval(playing);playing=null
 const b=$('[data-a="replay"]')
 if(b){b.innerHTML=icon('Play');b.dataset.hint='Play timeline';b.setAttribute('aria-label',b.dataset.hint)}
}
function timeline(){
 steps=filtered.filter(r=>r.date&&C[r.c[0]]).sort((a,b)=>a.date.localeCompare(b.date))
 step=0
 if(!steps.length)return ''
 return '<div class="replay">'+tool('replay','Play','Play timeline')+'<input id="scrub" aria-label="Incident timeline" type="range" min="0" max="'+(steps.length-1)+'" value="0"><button data-a="event" id="event">'+esc(steps[0].date+' · '+steps[0].org)+'</button></div>'
}
function seek(n){
 step=n
 const r=steps[n]
 $('#scrub').value=n;$('#event').textContent=r.date+' · '+r.org
 send('fly',r.c[0])
}
function impact(){
 const rows=filtered.filter(r=>r.loss||r.records).sort((a,b)=>b.date.localeCompare(a.date))
 if(!rows.length)return ''
 return '<section class="card impact"><h2>Reported losses & exposure</h2><small>Figures by incident · estimates may change</small>'+rows.map(r=>btn('detail:'+r.id,'<b>'+esc(r.org)+'</b><span>'+esc([r.loss,r.records].filter(Boolean).join(' · '))+'</span>'+icon('ChevronRight'))).join('')+'</section>'
}
function animateCount(){
 const el=$('#summary .big'),n=total(filtered)
 if(reduced||!el||!n)return
 const t=performance.now()
 function tick(now){
 if(!el.isConnected)return
 const a=Math.min(1,Math.max(0,(now-t)/550))
 el.textContent=fmt(Math.round(n*(1-(1-a)**3)))
 if(a<1)requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}

const center=$('#notifications')
let newest=[],seenIds=new Set()
try{seenIds=new Set(JSON.parse(localStorage.getItem('bankocalypse.seen')||'[]'))}catch{}
function markSeen(){
 for(const r of newest)seenIds.add(r.id)
 try{localStorage.setItem('bankocalypse.seen',JSON.stringify([...seenIds].slice(-200)))}catch{}
 updateBadge()
}
function updateBadge(){
 const n=newest.filter(r=>!seenIds.has(r.id)).length
 const badge=$('#alertCount')
 badge.hidden=!n;badge.textContent=n||''
 $('#bell').setAttribute('aria-label','Notifications'+(n?', '+n+' unread':''))
}
function setupCenter(){
 html('#right','<button class="tool" id="bell" popovertarget="notifications" data-hint="Notifications" aria-label="Notifications">'+icon('Bell',21)+'<span id="alertCount" hidden></span></button>'+tool('export','Download','Export CSV','export'))
 html('footer',btn('method','Data & methodology · EuRepoC / CC BY-NC 4.0','link')+tool('share','Share2','Copy view link'))
 center.innerHTML='<div class="line"><div><h2>Notifications</h2><small>Latest 3 bank incidents worldwide</small></div><div id="noticeTools"></div><button class="tool" popovertarget="notifications" popovertargetaction="hide" aria-label="Close notifications">'+icon('X',18)+'</button></div><div id="alerts"></div>'
 center.addEventListener('beforetoggle',e=>{if(e.newState==='open'){hideHint();historyOpen=false;updateCenter();markSeen()}})
}
function updateCenter(){
 // Use the earliest publication in each incident group, so follow-ups do not revive old events.
 const list=bankAlerts(all,Infinity)
 const signals=warnings(all.filter(isBank),C)
 const warning=signals.map(s=>'<div class="signal high">'+icon('Activity')+'<span>'+esc(s.region)+' · '+s.recent+' incidents in 48 hours · prior average '+s.baseline.toFixed(1)+' · leading type '+esc(s.top)+'</span></div>').join('')
 if(!center.querySelector('#warnings'))$('#alerts').insertAdjacentHTML('beforebegin','<div id="warnings"></div>')
 html('#warnings',warning)
 newest=list.slice(0,3)
 notify(list)
 html('#noticeTools',tool('sound',sound?'Volume2':'VolumeX',sound?'Mute alerts':'Enable alert sound',sound?'on':'')+tool('history',historyOpen?'Bell':'History',historyOpen?'Latest three':'Incident history'))
 center.querySelector('small').textContent=historyOpen?'Bank incident history':'Latest 3 bank incidents worldwide'
 const prev=document.activeElement?.dataset.a
 const focused=center.contains(document.activeElement)
 html('#alerts',(historyOpen?list:newest).map(p=>report(p,p.date?undefined:'Archive · '+p.item.date,true)).join('')||'<p>No bank reports available.</p>')
 if(focused&&prev)[...center.querySelectorAll('[data-a]')].find(n=>n.dataset.a===prev)?.focus({preventScroll:true})
 if(center.matches(':popover-open'))markSeen();else updateBadge()
}
async function refresh(){
 try{const res=await fetch('/api',{headers:{'X-Intel':data.intel?.created||'initial'},signal:AbortSignal.timeout(15000)})
 if(!res.ok)return
 const d=await res.json()
 if(!d){if(page==='Overview')mapData();return}
 const changed=d.intel?.created!==data.intel?.created||['rows','posts','withdrawn'].some(k=>JSON.stringify(d[k])!==JSON.stringify(data[k]))
 data=d;try{localStorage.desk=JSON.stringify(d)}catch{}
 if(changed){ingest();render(false)}else if(page==='Overview')mapData()
 }catch{/* Retain the last successful snapshot. */}
}
function update(patch,reset=false){f={...reset?{start:era}:f,...patch};pg=0;render()}
let focus
function render(sync=true){
 stopReplay();clearTimeout(flight)
 filtered=filter(f);counts=tally('country')
 if(sync){const u=new URLSearchParams({...f,view:page,metric});history.replaceState(null,'','?'+u)}
 html('#nav',pages.map((p,i)=>tool('go:'+p,['Landmark','Shield','ChartNoAxesCombined','BrainCircuit','Newspaper','Telescope'][i],p,page===p?'active':'')).join(''))
 const overview=page==='Overview'
 const preset=f.start===era&&!f.end?'AI era':!f.start&&!f.end?'All time':f.start===ago(6)&&!f.end?'Last 7 days':f.start===ago(29)&&!f.end?'Last 30 days':'Custom dates'
 const pick=(a,i,t)=>tool(a,i,t,'pill')
 const active=Object.keys(fields).filter(k=>f[k])
 if(document.activeElement!==$('#search')||!$('#search'))html('#toolbar',`<label class="field">${icon('Search',19)}<input type="search" aria-label="Search incidents" id="search" placeholder="${overview?'Search banks or countries…':'Search incidents or countries…'}" value="${esc(f.q)}"></label>`+pick('dates','CalendarDays',preset)+tool('alltime','AllTime',preset==='All time'?'AI era':'All time',preset==='All time'?'on':'')+pick('country','Earth',f.country?geo(f.country):'All locations')+pick('cat','Layers',f.cat||'Attack types')+(overview?tool('banklist','Landmark','Browse 3D banks'):tool('banks','Landmark',f.banks?'Show all sectors':'Banks only',f.banks?'on':''))+tool('filters','SlidersHorizontal','Filters','solid','<b class="badge">'+(active.length+(f.start||f.end?1:0)+(f.banks&&!overview?1:0))+'</b>'))
 html('#chips',(!overview&&f.banks?btn('banks','Banks ×')+btn('banklist',icon('Landmark')+' Browse 3D banks'):'')+[...active,...(f.q?['q']:[]),...(preset==='Custom dates'?['dates']:[])].map(k=>btn('remove:'+k,esc(k==='country'?geo(f.country):k==='dates'?(f.start||'Any')+' – '+(f.end||now()):f[k])+' ×')).join('')+(active.length||f.q||preset==='Custom dates'?btn('reset','Reset view'):''))
 $('#hero').hidden=$('#below').hidden=!overview;$('#page').hidden=overview
 if(overview){
 mapData()
 if(focus!==f.country){focus=f.country;send('focus',focus)}
 const label=f.country?geo(f.country):f.region||'Bank incidents'
 html('#summary',`<div class="eyebrow">${icon('Activity',16)} Bank observatory</div><h1>${esc(label)}</h1><div class="big">${fmt(total(filtered))}</div><div class="dim">${metric==='Reports'?'Linked reports':'Reported incidents'}</div><div class="stats">${btn('country','<b>'+Object.keys(counts).length+'</b>'+icon('Earth',15)+'Countries')}${btn('banklist','<b>'+Object.keys(tally('org')).length+'</b>'+icon('Landmark',15)+'Targets')}</div>`+btn('method',icon('Info',14)+' '+(preset==='AI era'?'Since 30 Nov 2022 · AI era':'Selected coverage')+'<br>Public reports · Coverage varies','note')+`<div class="legend"><div class="eyebrow">${metric} per country</div><div class="scale"></div><div class="line"><span>1–3</span><span>4–9</span><span>10–24</span><span>25+</span></div></div>`)
 animateCount();html('.legend','<div class="eyebrow">'+icon('Landmark',16)+' 3D banks</div><p class="note">Select a bank marker to explore its reports and rotate the building.</p>')
 const seen=new Set()
 const recent=filtered.filter(r=>r.coverage==='Feed'&&r.reports.length)
 .map(r=>({...r.reports[0],update:r.reports[0].date!==all.find(x=>x.id===r.id)?.reports.at(-1)?.date,item:r,id:r.id})).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,4)
 for(const p of recent)seen.add(p.id)
 const latest=recent.map(p=>report(p)).concat([...filtered].filter(r=>!seen.has(r.id)).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,4-recent.length).map(r=>report({title:r.title,id:r.id,item:r},r.date)))
 html('#latest','<div class="line"><h2>Latest bank reports</h2></div>'+(latest.length?latest.join(''):empty())+btn('allbanks',icon('ArrowRight',19),'more','View all bank incidents'))
 html('#below',(filtered.length?intelligence()+impact()+charts():empty()))
 controls()
 $('#replaySlot').innerHTML=timeline()
 }else showPage()
}
function report(p,d,global=false){
 const k=!global&&f.country&&p.item?.c.includes(f.country)?f.country:p.item?.c[0]
 return btn(p.id?'detail:'+p.id:'news:'+news.indexOf(p),'<strong>'+(p.item&&isBank(p.item)?icon('Landmark',15)+' ':'')+esc(p.title)+'</strong><div class="meta">'+(k?flag(k)+' '+esc(geo(k)):p.item?'Unlocated':esc(p.source?.includes('Bluesky')?'Bluesky post':p.source||'Unlocated'))+' '+(p.update?'<span class="tag">Update</span>':tag(p.item))+' '+(p.date?time(p.date):'<small>'+esc(d||'Undated')+'</small>')+'</div>','report')
}
const tag=r=>'<span class="tag '+(r?.confidence||'')+'">'+(r?.confidence||'News')+'</span>'
const empty=()=>'<div class="empty"><h3>No matching records</h3><p>Try a wider date range or clear the filters.</p>'+btn('clear','Show all time','pill')+'</div>'
function controls(){
 html('#tools',tool('world','Earth','World · reset camera and location')+tool('plus','Plus','Zoom in')+tool('minus','Minus','Zoom out')+tool('spin','Rotate3d','Toggle rotation',spin?'on':'')+tool('full','Maximize','Full screen'))
 html('#modes',['Signals','Terrain','Satellite'].map((v,i)=>tool('mode:'+i,['Activity','Mountain','Satellite'][i],v,mode===i?'on':'')).join(''))
}
function insight(k){
 const [v,n]=rank(tally(k))[0]||[],s=total(filtered)
 if(!n)return ''
 return btn('drill:'+k+'='+v,icon('Sparkles',20)+'<span class="eyebrow">Key insight</span><span><b>'+esc(k==='country'?geo(v):v)+'</b> accounts for '+fmt(n)+' of '+fmt(s)+' '+metric.toLowerCase()+' ('+Math.round(n/s*100)+'%) in this selection. '+(s<20?'Small sample.':k==='sector'?'Public reporting can favor regulated sectors.':'This reflects coverage, not risk.')+'</span>'+icon('ArrowRight'),'strip')
}
function charts(){
 const s=total(filtered)
 const card=(title,body)=>'<div class="card"><h2>'+title+'</h2><small>'+fmt(s)+' '+metric.toLowerCase()+' · '+esc(f.start||'All time')+' – '+esc(f.end||now())+'</small>'+body+'</div>'
 function bars(k){
 const a=rank(tally(k)).slice(0,6)
 return a.map(([v,n])=>{const label=k==='country'?geo(v):v;return btn(k==='org'?'target:'+encodeURIComponent(v):'set:'+k+'='+v,'<span>'+esc(label)+'</span><div><i style="width:'+n/a[0][1]*100+'%"></i></div><small>'+fmt(n)+'</small>','bar',label+' · '+n+' / '+s)}).join('')||'<p>No country identified.</p>'
 }
 const dates=filtered.flatMap(r=>metric==='Reports'?r.reports.map(p=>p.date.slice(0,10)):[r.date]).filter(Boolean).sort()
 const begin=f.start||dates[0]||now(),end=f.end||now(),months=(Date.parse(end)-Date.parse(begin))/26298e5
 const len=months>60?4:months>1.5?7:10,bins={}
 for(const d of dates)bins[d.slice(0,len)]=(bins[d.slice(0,len)]||0)+1
 let x=new Date(begin.slice(0,len)),series='',max=Math.max(1,...Object.values(bins))
 for(let i=0;i<80&&x<=new Date(end);i++){
 const key=day(x).slice(0,len),a=day(x),n=bins[key]
 if(len===4)x.setUTCFullYear(x.getUTCFullYear()+1);else if(len===7)x.setUTCMonth(x.getUTCMonth()+1);else x.setUTCDate(x.getUTCDate()+1)
 let b=day(+x-864e5)
 series+=n?btn('range:'+(a<begin?begin:a)+'='+(b>end?end:b),'<i style="height:'+Math.max(2,n/max*100)+'%"></i>','column',key+' · '+n):'<button disabled class="column" title="'+key+' · No data"></button>'
 }
 return '<div class="grid">'+card(metric+' over time','<div class="chart">'+series+'</div><div class="line"><small>'+esc(begin)+'</small><small>'+esc(end)+'</small></div><p class="note">Hatching indicates missing observations.</p>')+card('Top countries',bars('country'))+(page==='Overview'?card('Top bank targets',bars('org')):card('Top sectors',bars('sector')))+card('Attack types',bars('cat'))+card('Actor types',bars('actor'))+card('Reported AI involvement','<div class="big">'+total(filtered.filter(r=>r.ai))+'</div><p>Explicit mentions only. Date alone is insufficient evidence.</p><br>'+btn('set:ai=Explicit','See evidence →','link'))+'</div>'
}
const external=(url,label)=>{try{const u=new URL(url);if(u.protocol==='https:'&&!u.username&&!u.password)return '<a target="_blank" rel="noopener noreferrer" href="'+esc(u.href)+'">'+esc(label||u.hostname)+' ↗</a>'}catch{}return ''}
const outlook=`<div class="card bodycopy"><div class="eyebrow">Scenarios · outside the historical record</div>
<h2>2027 outlook</h2><h3>Shared providers could magnify the reach of a breach</h3><p>The Casio and Sompo disclosures describe exposure through suppliers. Better isolation could limit future spillover. Watch for separate customers naming the same provider and for corrected exposure totals.</p>
<h3>AI use may become easier to document</h3><p>Reports on defense targets and Ivanti explicitly mention AI. Attribution can rest on indirect evidence, and ordinary automation may explain similar behavior. Watch for independent investigations that document actual model use.</p>
<h3>More visible disruptions could reflect disclosure practices</h3><p>Omaha and Kansas illustrate how emergency responses bring incidents into view. Quieter interruptions may go unreported. Compare outage durations and disclosure requirements within the same jurisdictions.</p><small>Editorial scenarios based on December 2026 coverage. No probabilities assigned.</small></div>`
function brief(p){
 if(p.origin==='filing')return 'Regulatory disclosure. The filing alone does not establish a direct attack against the bank.'
 if(p.normalized)return 'Automated summary · '+p.normalized+' · source language '+p.lang
 if(p.id==='E3830')return 'A later settlement concerns the 2024 MoneyGram incident. Settlement value and stolen funds are distinct.'
 if(p.item)return p.item.impact
 const t=p.title.toLowerCase()
 if(/sentenc|prison|extradit|plead|convict/.test(t))return 'A legal development is being tracked separately from the underlying activity. No additional incident is counted.'
 if(/patch|vulnerabilit|zero.day|flaw/.test(t))return 'Coverage concerns a software security issue. The headline alone does not establish how many organizations were affected.'
 if(/breach|ransomware|cyberattack|attack|theft/.test(t))return 'The publisher describes a possible security incident. Its scope and any overlap with previous reports still need review.'
 return 'Security news from '+p.source+'. The newsroom has not linked this item to a distinct incident.'
}
function showPage(){
 let body='',actions='',items=filtered
 if(page==='Analytics'){actions=['Incidents','Reports'].map(x=>tool('metric:'+x,x==='Incidents'?'Shield':'Newspaper',x,metric===x?'on':'')).join('');body=intelligence()+'<p>Reports counts linked feed publications only. Country totals can overlap. Dates use archive starts or feed publications.</p>'+(items.length?charts():empty())}
 if(page==='Insights')body=items.length?['country','sector','cat','actor'].map(k=>insight(k)+'<br>').join('')+'<p>Base period '+esc(f.start||'All time')+' through '+esc(f.end||now())+'. See Analytics for worldwide bank activity over comparable time windows.</p>':empty()
 if(page==='Outlook')body=outlook
 if(page==='Incidents'||page==='News'){
 const isNews=page==='News'
 if(isNews){
 actions=tool('articles','Newspaper','Articles',!posts?'on':'')+tool('posts','Radio','Social posts',posts?'on':'')
 items=posts?(data.posts||[]).map(p=>({...p,article:visible.find(n=>n.link===p.link)})).filter(p=>p.article):visible
 body='<p>'+(posts?'Publisher posts on Bluesky · same-source links provide context, not independent corroboration.':'Chronological coverage includes unclassified news. Automated incidents are provisional. Several headlines can refer to one incident.')+'</p>'
 }else{
 actions='<select id="sort" aria-label="Sort incidents">'+['Newest','Oldest','Organization'].map(v=>'<option '+(sort===v?'selected':'')+'>'+v+'</option>').join('')+'</select>'
 items=[...filtered].sort((a,b)=>sort==='Organization'?a.org.localeCompare(b.org):sort==='Newest'?b.date.localeCompare(a.date):a.date.localeCompare(b.date))
 body='<p>Archive start dates · feed publication dates · '+fmt(items.length)+' incidents</p>'
 }
 pg=Math.min(pg,Math.max(0,Math.ceil(items.length/12)-1))
 body+='<div class="card" style="margin-top:18px">'+items.slice(pg*12,pg*12+12).map(r=>{
 if(!isNews)return btn('detail:'+r.id,'<small>'+esc(r.date||'Undated')+'</small><span>'+esc(r.title)+'</span><span class="dim">'+esc(r.c.length>1?r.c.length+' countries':locations(r))+'</span><span>'+tag(r)+'</span>'+icon('ChevronRight'),'listrow')
 const p=r.article||r
 return '<article class="story"><div class="meta">'+esc(posts?'@bleepingcomputer.com':p.source)+' · '+time(r.date)+' '+tag(p.item)+'</div><h2>'+esc(p.title)+'</h2><p>'+esc(brief(p))+'</p>'+external(r.url||r.link,posts?'View post':'Read source')+(posts?external(p.link,'Related article'):'')+(p.id?btn('detail:'+p.id,'Incident details','link'):'')+'</article>'
 }).join('')+(items.length?'<div class="line" style="margin-top:20px">'+(pg?tool('prev','ArrowLeft','Previous'):'<span></span>')+'<small>Page '+(pg+1)+' / '+Math.ceil(items.length/12)+'</small>'+(items.length>12*(pg+1)?tool('next','ArrowRight','Next'):'<span></span>')+'</div>':empty())+'</div>'
 }
 html('#page','<div class="line sectionTitle"><h1>'+page+'</h1><div class="controls">'+actions+'</div></div>'+body)
}
function modal(title,body,drawer=false){
 const d=$(drawer?'#drawer':'#detail');if(document.fullscreenElement&&!document.fullscreenElement.contains(d))document.fullscreenElement.append(d)
 d.innerHTML='<div class="line"><h2>'+esc(title)+'</h2>'+btn('close',icon('X',22),'','Close')+'</div>'+body
 if(!d.open)d.showModal()
 d.scrollTop=0
}
function mapData(){
 if(page!=='Overview')return
 send('data',counts)
 send('recent',new Set(filtered.filter(r=>r.coverage==='Feed'&&r.reports.length&&Date.now()-Date.parse(all.find(x=>x.id===r.id)?.reports.at(-1)?.date)<864e5).flatMap(r=>r.c)))
 const pins=new Map()
 for(const r of filtered.filter(isBank).sort((a,b)=>b.date.localeCompare(a.date))){
 for(const k of r.c){
 if(!counts[k])continue
 if(!pins.has(k))pins.set(k,[])
 pins.get(k).push(r)
 }}
 send('banks',{only:true,pins:new Map([...pins].map(([k,rows])=>[k,bankName(rows[0])+' · '+geo(k)+' · Open 3D bank']))})
}
function bankList(k){
 const list=filtered.filter(r=>isBank(r)&&(!k||r.c.includes(k))).sort((a,b)=>b.date.localeCompare(a.date))
 if(list.length===1)return detail(list[0])
 modal(k?'Banks · '+geo(k):'Bank incidents',list.length?'<div class="options">'+list.map(r=>btn('detail:'+r.id,icon('Landmark')+' '+esc(bankName(r))+'<br><small>'+esc(r.date)+' · '+esc(locations(r))+'</small>')).join('')+'</div>':empty())
}
function bankName(r){return r.org&&r.org!=='Not available'?r.org.replace(/ and other institutions$/i,''):r.title.match(/(?:[A-Z][a-z]+ ){0,3}Bank(?: of [A-Z][a-z]+)?/)?.[0]||'Bank'}
let disposeBank
function cleanBank(){disposeBank?.();disposeBank=null;$('#detail').classList.remove('bankDialog')}
$('#detail').addEventListener('close',()=>{if($('#detail').classList.contains('bankDialog'))send('focus',f.country);cleanBank()})
function detail(r,related=[]){
 if(!r)return
 cleanBank()
 const archive=r.coverage==='Archive'
 const building=isBank(r)?'<section class="model"><div id="bank" tabindex="0" aria-label="Interactive bank illustration. Use arrows to rotate, plus and minus to zoom."></div><div class="modelKeys">'+[['left','ArrowLeft','Rotate left'],['right','ArrowRight','Rotate right'],['in','Plus','Zoom in'],['out','Minus','Zoom out'],['reset','RotateCcw','Reset view']].map(([a,i,t])=>'<button data-bank="'+a+'" data-hint="'+t+'" aria-label="'+t+'" class="tool">'+icon(i)+'</button>').join('')+'</div></section>':''
 
 const picker=related.length>1?'<label class="bankPicker">Bank reports<select id="chooseBank">'+related.map(row=>'<option value="'+esc(row.id)+'" '+(row.id===r.id?'selected':'')+'>'+esc(bankName(row))+' · '+esc(row.date)+'</option>').join('')+'</select></label>':''
 const hud=building?'<aside class="hud"><div class="eyebrow">'+icon('Landmark')+' '+esc(r.c[0]||'—')+'</div><h3>'+esc(r.org)+'</h3>'+[r.cat,r.date,r.confidence,r.loss,r.records].filter(Boolean).map(v=>'<div>'+esc(v)+'</div>').join('')+'</aside>':''
 modal(r.title,(building?'<div class="scene">'+building+hud+'</div>':'')+picker+'<div class="bodycopy">'+tag(r)+' <small>'+r.id+'</small><p>'+esc(r.impact)+'</p><dl>'+Object.entries({'Organization':r.org,'Country':locations(r),'Precision':r.c.length?'Country only':'Unknown','Sector':r.sector,'Category':r.cat,'Actor':r.actor,'Motive':r.motive,'Start date':archive&&!r.published?r.date:'','Reported':r.reports[0]?.date||r.published||'','Named group':r.group,'Publishers':r.publishers,'Assessment':r.evidence,'AI evidence':r.ai||'No explicit evidence coded','Loss / recovery':r.loss,'Affected records':r.records,'Retrieved':r.reports[0]?.seen}).map(([k,v])=>'<dt>'+k+'</dt><dd>'+esc(v||'Not established')+'</dd>').join('')+'</dl><h3>Sources</h3>'+r.reports.map(p=>'<p>'+external(p.link,p.source)+' · '+time(p.date)+'<br><small>'+esc(p.normalized?p.normalized+' · '+p.title:p.title)+'</small>'+'</p>').join('')+r.links.map(l=>'<p>'+external(l)+'</p>').join('')+(r.id.startsWith('E')?external('https://zenodo.org/records/14965395','EuRepoC · '+r.id):'')+'</div>')
 if(picker)$('#chooseBank').onchange=e=>detail(related.find(row=>row.id===e.target.value),related)
 if(building){$('#detail').classList.add('bankDialog');disposeBank=bank($('#bank'),bankName(r))}
}
const method=`<div class="bodycopy"><p>30 November 2022 marks the public launch of ${external('https://openai.com/index/chatgpt/','ChatGPT')}. The AI era is a date preset. Only explicit claims appear in the AI subset.</p>
<h3>Reporting trends</h3><p>Worldwide counts use distinct first reports and historical start dates across all filters. A worldwide or regional signal appears at four or more cases in 48 hours, at least twice the prior 28-day rate, with a baseline of at least one event per 48 hours. Sparse archives, new sources and delayed reports can distort comparisons. Signals describe reporting activity and do not predict attacks.</p><p>Amounts include selected reported thefts and initial estimates grouped by currency. Recoveries, demands and approximate economic impact bands are excluded. Records exclude estimates and counts of people. Group names reflect mentions in headlines or linked reporting. Multiple publishers can repeat a single source.</p><p>Selected international headlines are matched against bank names and local incident terms. The English summary is a classification. SEC Item 1.05 filings for selected US issuers appear in News. Filing alone does not establish a direct bank attack.</p><h3>What is counted?</h3><p>The globe and notifications include attacks targeting banks, including central banks. The bell uses the first linked report per incident and fills remaining slots with dated archive records. Archive dates refer to incident starts. Other views retain wider coverage.</p><p>One incident per archive ID or grouped event. The archive uses recorded start dates, which may be approximate. All time includes undated entries. Feed incidents use publication dates. Boundaries include both UTC calendar dates. News also includes unclassified coverage and follow-ups.</p>
<p>The ${external('https://zenodo.org/records/14965395','EuRepoC Global Dataset v1.3.2')} by Zettl-Schabath et al. covers politically relevant incidents in 2000–2024. Adapted, shortened and regrouped under ${external('https://creativecommons.org/licenses/by-nc/4.0/','CC BY-NC 4.0')}. Selected FBI histories extend the timeline to 1988. A Marks & Spencer update uses the company’s publication date. Selected 2025 and 2026 reports supplement the archive. Additional sources include Banking Dive, Finextra, FinTech Futures, Cyber Security News, Infosecurity Magazine and The Hacker News. Google News search is supplementary and subject to availability. The report panel uses the latest publication per incident. Playback visits dated targets in sequence, skipping gaps. No continuous historical monitoring is implied.</p>
<p>Country centers indicate named targets or organizational bases, never attack origins or street addresses. One event may affect several countries. Heat uses absolute counts and four fixed bands. Sector, actor and type summarize primary classifications. Missing data is not a measured zero.</p>
<p>Reviewed means archive research. Disclosed indicates reported acknowledgment, Reported indicates press coverage, Claim indicates an allegation. Automated incidents appear on import without manual review. They use named targets and headline cues and can contain errors. Repeat links and matching titles are combined. Matching organizations are compared by event date, named group and type. Similar reports can merge within 14 to 90 days. Matches can be wrong. Unresolved locations remain unplaced. Mint rings highlight feed incidents first reported within 24 hours.</p>
<p>Bank symbols open illustrative models labeled with the institution name. They do not identify a particular branch. Where several reports share a symbol, the latest opens first. Drag to rotate, Shift + scroll or pinch to zoom. Press Enter on the globe to pick a country. World resets location.</p>
<p>Geography · Natural Earth via world-atlas, ${external('https://github.com/mledoze/countries','world-countries (ODbL)')}. Earth imagery via Three.js examples and WebGL Earth.</p></div>`
function options(k){
 if(k==='country')return ['??',...Object.keys(C).sort((a,b)=>geo(a).localeCompare(geo(b)))]
 if(k==='region')return unique(Object.values(C).map(v=>v[1]))
 if(k==='ai')return ['Explicit','No evidence coded']
 return unique((page==='Overview'?all.filter(isBank):all).map(r=>r[k]))
}
const fieldName=(k,v)=>k==='country'?geo(v):v
function quick(k){
 const opts=options(k)
 modal(fields[k],'<input type="search" id="find" placeholder="Find '+fields[k].toLowerCase()+'" aria-label="Find option"><div class="options">'+btn('set:'+k+'=','All '+(k==='country'?'locations':fields[k].toLowerCase()+'s'))+opts.map(v=>btn(k==='org'?'target:'+encodeURIComponent(v):'set:'+k+'='+v,esc(fieldName(k,v))+(k==='country'?' · '+(v==='??'?filtered.filter(r=>!r.c.length).length:counts[v]||0):''))).join('')+'</div>',true)
 $('#find').oninput=e=>document.querySelectorAll('.options button').forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(e.target.value.toLowerCase()))
}
function drawer(){
 const choices=Object.entries(fields).map(([k,label])=>'<label>'+label+'<select name="'+k+'"><option value="">All</option>'+options(k).map(v=>'<option value="'+esc(v)+'" '+(f[k]===v?'selected':'')+'>'+esc(fieldName(k,v))+'</option>').join('')+'</select></label>')
 modal('Filters','<form id="form"><div class="controls">'+[['era','AI era'],['all','All time'],['week','7 days'],['month','30 days']].map(([k,t])=>'<button type="button" data-a="preset:'+k+'">'+t+'</button>').join('')+'</div><p class="note">AI era starts with ChatGPT’s public launch on 30 Nov 2022. AI involvement is separate.</p><div class="row">'+['start','end'].map(k=>'<label>'+k.toUpperCase()+' · UTC<input type="date" name="'+k+'" min="1900-01-01" max="'+now()+'" value="'+esc(f[k])+'"></label>').join('')+'</div>'+choices.join('')+'<div class="actions"><button type="button" data-a="clear">Clear all</button><button class="pill solid" id="apply">Apply</button></div></form>',true)
 const form=$('#form'),values=()=>({...f,...Object.fromEntries(new FormData(form))})
 form.oninput=()=>{const b=values(),bad=b.start&&b.end&&b.start>b.end;$('#apply').disabled=!!bad;const list=filter(b);$('#apply').textContent=bad?'Check dates':'Show '+fmt(page==='News'?visible.length:list.length)+' '+(page==='News'?'stories':'incidents');filter(f)}
 form.onsubmit=e=>{e.preventDefault();$('#drawer').close();update(values())};form.oninput()
}
function download(){
 const rows=filtered.flatMap(r=>(metric==='Reports'?r.reports:[null]).map(p=>({id:r.id,title:p?.title||r.title,organization:r.org,countries:locations(r),sector:r.sector,category:r.cat,actor:r.actor,motive:r.motive,confidence:r.confidence,evidence:r.evidence,impact:r.impact,ai:r.ai,loss:r.loss,records:r.records,start:r.coverage==='Archive'&&!r.published?r.date:'',published:r.published||p?.date||r.reports.map(x=>x.date).join(' | '),retrieved:p?.seen||r.reports.map(x=>x.seen).join(' | '),references:p?.link||[...r.links,...r.reports.map(x=>x.link)].join(' | '),source:r.id.startsWith('H')?'Primary reference':r.coverage==='Archive'?'EuRepoC CC BY-NC 4.0 https://zenodo.org/records/14965395':'Press'})))
 if(!rows.length)return modal('Export',empty())
 const quote=x=>'"'+String(x??'').replace(/^([\s]*[=+@-])/,"'$1").replaceAll('"','""')+'"'
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+[Object.keys(rows[0]),...rows.map(Object.values)].map(r=>r.map(quote).join(',')).join('\r\n')],{type:'text/csv'}));a.download='Bankrupt.exe-'+metric+'-'+now()+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function globePick(k,pin=false){
 if(pin||(k!=='list'&&counts[k])){
 const rows=filtered.filter(r=>isBank(r)&&r.c.includes(k)).sort((a,b)=>b.date.localeCompare(a.date))
 if(rows.length)return visit(rows[0],rows)
 }
 return setCountry(k)
}
function setCountry(k){if(k==='list')return quick('country');spin=false;send('spin',false);update({country:k,region:''})}
function go(v){page=v;pg=0;render();window.scrollTo(0,0)}
document.onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.dataset.go)return go(b.dataset.go)
 if(!b.dataset.a)return
 const [a,v]=b.dataset.a.split(':'),[k,y]=(v||'').split('=')
 if(a==='target'){$('#search').value=decodeURIComponent(v);return update({q:decodeURIComponent(v)})}
 if(a==='history'){historyOpen=!historyOpen;updateCenter();center.scrollTop=0;return}
 if(a==='sound'){
 audio??=new AudioContext();audio.resume();sound=!sound;chime();updateCenter();return
 }
 if(a==='dismiss')return notice.replaceChildren()
 if(a==='arrival'){notice.replaceChildren();return visit(all.find(r=>r.id===v))}
 if(a==='event')return visit(steps[step])
 if(a==='replay'){
 if(playing)return stopReplay()
 spin=false;send('spin',false);controls()
 seek(step===steps.length-1?0:step)
 b.innerHTML=icon('Pause');b.dataset.hint='Pause timeline';b.setAttribute('aria-label',b.dataset.hint)
 playing=setInterval(()=>{if(step>=steps.length-1)return stopReplay();seek(step+1)},2300)
 return
 }
 if(a==='banks')return update({banks:f.banks?'':'1'})
 if(a==='allbanks'){f.banks='1';return go('Incidents')}
 if(a==='banklist')return bankList()
 if(a==='close')return b.closest('dialog').close()
 if(a==='go'){if(v==='News')posts=false;return go(v)}
 if(a==='set'||a==='drill'){
 $('#drawer').close();if(a==='drill'){if(page==='Overview')f.banks='1';page='Incidents'}
 if(k==='country')setCountry(y);else update({[k]:y})
 if(a==='drill')scrollTo(0,0);return
 }
 if(a==='range')return update({start:k,end:y})
 if(a==='remove')return update(v==='dates'?{start:'',end:''}:{[v]:''})
 if(a==='reset'||a==='clear'){document.querySelectorAll('dialog').forEach(d=>d.close());metric='Incidents';return update({start:a==='clear'?'':era},true)}
 if(center.contains(b))center.hidePopover()
 if(a==='detail')return (center.contains(b)||b.closest('#latest')?visit:detail)(all.find(r=>r.id===v))
 if(a==='news'){const p=news[v];return modal(p.title,'<p>'+esc(p.source)+' · '+time(p.date)+'</p><br>'+external(p.link,'Open original report')+'<p>News only · no distinct incident identified</p>')}
 if(a==='alltime')return update({start:f.start||f.end?'':era,end:''})
 if(a==='filters'||a==='dates')return drawer()
 if(a==='preset'){const form=$('#form');form.elements.start.value={era,all:'',week:ago(6),month:ago(29)}[v];form.elements.end.value='';return form.oninput()}
 if(fields[a])return quick(a)
 if(a==='method')return modal('Coverage & methodology',method)
 if(a==='share')return navigator.clipboard.writeText(location.href).then(()=>{html('#toast','View link copied');setTimeout(()=>html('#toast',''),2200)})
 if(a==='export')return download()
 if(a==='next'||a==='prev'){pg+=a==='next'?1:-1;showPage();scrollTo(0,0);return}
 if(a==='articles'||a==='posts'){posts=a==='posts';pg=0;showPage();return}
 if(a==='metric'){metric=v;return render()}
 if(a==='world'){setCountry('');send('focus','');return}
 if(a==='plus'||a==='minus')send('zoom',a==='plus'?1.3:1/1.3)
 if(a==='spin')send('spin',spin=!spin)
 if(a==='full'){if(!$('#hero').requestFullscreen)return $('#hero').classList.toggle('expanded');return document.fullscreenElement?document.exitFullscreen():$('#hero').requestFullscreen()}
 if(a==='mode')send('mode',mode=+v)
 if(['mode','spin'].includes(a)){controls();document.querySelector('[data-a="'+b.dataset.a+'"]')?.focus({preventScroll:true})}
}
document.oninput=e=>{if(e.target.id==='scrub'){stopReplay();spin=false;send('spin',false);controls();return seek(+e.target.value)};if(e.target.id==='search')update({q:e.target.value})}
document.onchange=e=>{if(e.target.id==='sort'){sort=e.target.value;pg=0;showPage()}}
let rainTimer
function stars(){
 clearInterval(rainTimer)
 const c=$('#stars'),g=c.getContext('2d');c.width=c.clientWidth;c.height=c.clientHeight
 if(!c.width)return
 const glyph='01メアスカハタミロユニツナテアイサヲキヨシワフラ0123456789'
 const cols=Array.from({length:Math.floor(c.width/21)},(_,i)=>({x:i*21,y:Math.random()*(c.height+500),v:.28+Math.random()*.68,a:.06+Math.random()*.16}))
 g.font='12px monospace'
 function frame(){
 if(document.hidden)return
 g.clearRect(0,0,c.width,c.height)
 for(const col of cols){
 col.y=(col.y+col.v)%(c.height+500)
 for(let j=0;j<28;j++){
 const y=col.y-j*16
 if(y<0||y>c.height)continue
 g.globalAlpha=(j===0?1.45:1-j/28)*col.a
 g.fillStyle=j?'#16fb76':'#94ffba'
 g.fillText(glyph[Math.abs((col.x*73+j*41+Math.floor(col.y/160)*53)%glyph.length)],col.x,y)
 }}
 }
 frame();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)rainTimer=setInterval(frame,42)
}
const hint=document.createElement('div');hint.id='hint';hint.hidden=true
function hideHint(){hint.hidden=true}
function showHint(e){
 const b=e.target.closest('[data-hint]')
 if(!b||e.pointerType==='touch')return hideHint()
 const parent=b.closest('dialog')||document.fullscreenElement||document.body
 if(hint.parentNode!==parent)parent.append(hint)
 hint.textContent=b.dataset.hint;hint.hidden=false
 const r=b.getBoundingClientRect()
 hint.style.left=Math.max(6,Math.min(innerWidth-hint.offsetWidth-6,r.left+(r.width-hint.offsetWidth)/2))+'px'
 hint.style.top=(r.bottom+46<innerHeight?r.bottom+7:r.top-39)+'px'
}
document.addEventListener('pointerover',showHint);document.addEventListener('focusin',showHint)
for(const ev of ['scroll','pointerout','focusout','pointerdown','keydown'])document.addEventListener(ev,hideHint,true)
async function start(){
 ;[C,archive,seed]=await Promise.all(['countries','archive','seed'].map(x=>get('/'+x+'.json')))
 try{data=JSON.parse(localStorage.desk||'{}')}catch{}
 setupCenter();ingest();render();refresh()
 new ResizeObserver(stars).observe($('#hero'))
 send=await globe($('#globe'),C,globePick,(k,e)=>{
 const t=$('#tip');t.hidden=!k;if(!k)return
 t.textContent=geo(k)+' · '+(counts[k]||0)+' '+(counts[k]===1?metric.slice(0,-1):metric).toLowerCase()+(counts[k]?' · 3D':'')
 t.style.left=Math.min(innerWidth-t.offsetWidth-6,e.clientX+12)+'px';t.style.top=(e.clientY+16)+'px'
 })
 mapData();send('mode',mode);if(f.country)send('focus',f.country)
}
start().catch(e=>{console.error(e);html('#toast','Some assets failed to load. Reconnect and refresh.')})
setInterval(()=>{if(!document.hidden){document.querySelectorAll('[data-time]').forEach(t=>t.textContent=age(t.dataset.time));refresh()}},30000)
window.addEventListener('online',refresh)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})

if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{})

document.addEventListener('fullscreenchange',()=>{const root=document.fullscreenElement||document.body;root.append(notice);if(!document.fullscreenElement)for(const d of document.querySelectorAll('#hero dialog'))document.body.append(d)})
let copyTimer
$('#copyAddress').onclick=async()=>{
 const el=$('#address'),button=$('#copyAddress'),text=el.textContent
 let copied=false
 try{await navigator.clipboard.writeText(text);copied=true}catch{
  button.classList.add('manual')
  const selection=window.getSelection(),range=document.createRange()
  range.selectNodeContents(el);selection.removeAllRanges();selection.addRange(range)
  try{copied=document.execCommand('copy')}catch{}
  if(copied)selection.removeAllRanges()
 }
 hideHint()
 button.classList.toggle('copied',copied)
 $('#toast').textContent=copied?'Contract address copied':'Address selected · Use Copy'
 clearTimeout(copyTimer)
 copyTimer=setTimeout(()=>{button.classList.remove('copied');$('#toast').textContent=''},2200)
}
