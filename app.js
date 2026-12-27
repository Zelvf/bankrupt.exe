import {communityClient} from './community-client.mjs'
import {installChartMotion} from './chart-motion'
import {installMetricMotion} from './metric-motion'
import {reportCards,slideSelection,revealPanel,installGlassLight} from './report-motion'
import {actionLabel} from './action-labels.mjs'
import {replayGuide,replayName} from './replay.mjs'
import {background} from './report-history.mjs'
import {bindLossChart} from './money-view.mjs'
import {observatoryUI} from './observatory-ui.mjs'
import {countryOutlook} from './observatory.mjs'
import {reportMarkets,liveReports,linkArticles,postId,mergeCoverage,socialReports,foldHeadlines} from './reports.mjs'
import {profiles} from './profiles.mjs'
import {historical} from './history.mjs'
import {deskUI} from './desk-ui.mjs'
import {relatedMarkup,showCSB} from './context.mjs'
import {workspace} from './workspace.mjs'
import {forecastQuestion} from './forecast.mjs'
import {within,actor,aliases,ref,byDate,first,indexFor,ledger,amounts,research} from './research.mjs'
import capitals from './capitals.json'
import marks from './marks.json'
import {trends,warnings,banks as bankNames} from './signals.mjs'
import {atlas} from './atlas'
import {isTracked,isBank,bankTarget,bankAlerts} from './bank-targets.mjs'
import {globe,HEATMAP} from './globe'
import {assemble} from './stories'
import {Search,ChevronDown,CalendarDays,Earth,Globe,SlidersHorizontal,Download,Shield,Activity,Radio,ArrowRight,ArrowUpRight,Plus,Minus,Maximize,Rotate3d,Mountain,Satellite,RotateCcw,Info,Layers,Building2,X,ChevronRight,Sparkles,Share2,MapPin,ChartNoAxesCombined,Landmark,Newspaper,Telescope,BrainCircuit,Infinity as AllTime,ArrowLeft,Clock,CalendarRange,MapPinOff,ScanEye,Box,Bell,History,Volume2,VolumeX,Play,Pause,MessagesSquare,Users,MessageCircle,Bookmark,BookmarkCheck,Fingerprint,Coins,Terminal,Code,MonitorPlay,Command,Rewind,SkipBack,SkipForward,Grid3X3,Flame,Moon,LayoutDashboard,Network,FileText,Check} from 'lucide'
const icons={Search,ChevronDown,CalendarDays,Earth,Globe,SlidersHorizontal,Download,Shield,Activity,Radio,ArrowRight,ArrowUpRight,Plus,Minus,Maximize,Rotate3d,Mountain,Satellite,RotateCcw,Info,Layers,Building2,X,ChevronRight,Sparkles,Share2,MapPin,ChartNoAxesCombined,Landmark,Newspaper,Telescope,BrainCircuit,AllTime,ArrowLeft,Clock,CalendarRange,MapPinOff,ScanEye,Box,Bell,History,Volume2,VolumeX,Play,Pause,MessagesSquare,Users,MessageCircle,Bookmark,BookmarkCheck,Fingerprint,Coins,Terminal,Code,MonitorPlay,Command,Rewind,SkipBack,SkipForward,Grid3X3,Flame,Moon,LayoutDashboard,Network,FileText,Check}
const $=s=>document.querySelector(s),html=(s,v)=>$(s).innerHTML=v
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const icon=(k,size=17)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k].map(([tag,a])=>'<'+tag+' '+Object.entries(a).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')}</svg>`
const btn=(a,v,cls='',title='')=>`<button data-a="${esc(a)}" class="${cls}" ${title?'title="'+esc(title)+'" aria-label="'+esc(title)+'"':''}>${v}</button>`
function tool(a,i,label,cls='',extra=''){
 const map=extra.includes('mapWord')||/^(world|plus|minus|spin|full|rewind|prevEvent|replay|nextEvent|speed|mode:.*)$/.test(a)
 const [word,hint]=map?[null,label]:actionLabel(a,label)
 const visible=word?'<span class="actionText">'+esc(word)+'</span>':''
 return '<button data-a="'+esc(a)+'" class="tool '+cls+(word?' namedAction':'')+'" aria-label="'+esc(label)+'" data-hint="'+esc(hint||label)+'">'+icon(i,20)+visible+extra+'</button>'
}
const pages=['Overview','Workspace','Incidents','Analytics','Insights','News','Outlook'],era='2022-11-30',day=d=>new Date(d).toISOString().slice(0,10),now=()=>day(Date.now()),ago=n=>day(Date.now()-864e5*n)
let f=Object.fromEntries(new URLSearchParams(location.search)),page=pages.includes(f.view)?f.view:pages[0],pg=0,sort='Newest',mode=HEATMAP,spin=false,send=()=>{},data={},all=[],news=[],filtered=[],visible=[],counts={},metric='Incidents',posts=false
delete f.view
metric=f.metric==='Reports'?'Reports':'Incidents'
delete f.metric
if(f.start&&!/^\d{4}-\d{2}-\d{2}$/.test(f.start))f.start=''
if(f.end&&!/^\d{4}-\d{2}-\d{2}$/.test(f.end))f.end=''

const fmt=n=>n.toLocaleString('en-US'),time=d=>`<time tabindex="0" data-time="${esc(d)}" title="${esc(new Date(d).toString()+' · '+new Date(d).toUTCString())}">${age(d)}</time>`
function age(d){let m=Math.max(0,Math.floor((Date.now()-Date.parse(d))/60000));return m<1?'Just now':m<60?m+' min ago':m<1440?Math.floor(m/60)+' hr ago':m<2880?'1 day ago':Math.floor(m/1440)+' days ago'}
const fields={country:'Country',region:'Region',sector:'Sector',cat:'Attack type',actor:'Actor type',motive:'Motive',ai:'AI involvement',confidence:'Confidence',coverage:'Coverage'}
const unique=a=>[...new Set(a)].sort(),get=async url=>{const r=await fetch(url,{signal:AbortSignal.timeout(25000)});if(!r.ok)throw Error();return r.json()}
const geo=k=>C[k]?.[0]||'Unlocated',flag=k=>C[k]?String.fromCodePoint(...[...k].map(c=>127397+c.charCodeAt(0))):'◌'
let C,archive,seed
let previousMode=HEATMAP
const community=communityClient({esc,icon,geo,flag,country:()=>f.country,redraw:()=>{
 if(!inReplay&&!roomItems.length&&!playing)mapData()
},locate:r=>{
 if(!C[r.country])return
 for(const el of document.querySelectorAll('dialog[open]'))el.close()
 exitSatellite()
 if(inReplay)leaveReplay()
 if(roomItems.length)endRoom()
 page='Overview';spin=false;send('spin',false)
 update({country:r.country},true)
 send('focus',r.country)
 $('#middle').scrollIntoView({block:'center',behavior:reduced?'instant':'smooth'})
}})
const explorer=atlas({community:community.tools,countries:()=>C,rows:()=>profileRows(),esc,icon,detail,send:(...args)=>send(...args),mark:r=>mark(r),enter:satellite,leave:exitSatellite})
function exitSatellite(){
 if(!explorer.active)return
 explorer.close();mode=previousMode;send('mode',mode);controls()
}
function satellite(options={}){
 if(page!=='Overview')go('Overview')
 if(roomItems.length)endRoom()
 if(inReplay)leaveReplay()
 clearTimeout(flight)
 spin=false;send('spin',false)
 if(mode!==2)previousMode=mode
 mode=2;send('mode',mode);controls()
 explorer.open(options)
}
const locations=r=>r.c.map(geo).join(', ')||'Unlocated'
const hasTarget=r=>r.org&&r.org!=='Not available'&&!r.unnamed
const weight=r=>metric==='Reports'?r.reports.length:1,total=a=>a.reduce((s,r)=>s+weight(r),0)
function tally(k,a=filtered){
 const t={}
 for(const r of a)for(const v of k==='country'?r.c:[r[k]])if(weight(r)&&(k!=='org'||hasTarget(r)))t[v]=(t[v]||0)+weight(r)
 return t
}
const rank=t=>Object.entries(t).sort((a,b)=>b[1]-a[1])
function matches(r,b,skip=false){
 if(b.banks&&!isBank(r)||b.tracked&&!isTracked(r))return false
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
 if(page==='Overview')b={...b,tracked:true}
 const stories=new Set()
 const reports=new Map()
 visible=news.filter(p=>{
 if((b.start&&p.date.slice(0,10)<b.start)||(b.end&&p.date.slice(0,10)>b.end))return false
 if(b.q&&!(p.title+' '+p.source+' '+(p.item?.search||'')).toLowerCase().includes(b.q.toLowerCase()))return false
 if(p.item?!matches(p.item,b,true):b.tracked||b.banks||Object.keys(fields).some(k=>b[k]))return false
 if(p.item){stories.add(p.id);if(!reports.has(p.id))reports.set(p.id,[]);reports.get(p.id).push(p)}
 return true})
 return all.filter(r=>r.coverage==='Feed'||metric==='Reports'?stories.has(r.id):matches(r,b)).map(r=>({...r,reports:reports.get(r.id)||[]}))
}
function intelligence(){
 const banks=all.filter(r=>isTracked(r)&&r.date)
 const events=filtered.filter(isTracked)
 const t=trends(banks)
 const money={},groups=new Map()
 let records=0,n=0
 for(const r of events){
 if(r.money){const [code,value]=r.money;money[code]=(money[code]||0)+value}
 if(r.recordCount>0){records+=r.recordCount;n++}
 if(actor(r))groups.set(actor(r),(groups.get(actor(r))||0)+1)
 }
 const values=Object.entries(money).map(([code,value])=>esc(code)+' '+fmt(value)).join(' · ')
 const tile=(label,v,note)=>'<div><small>'+label+'</small><strong>'+v+'</strong><small>'+note+'</small></div>'
 const activity=t.periods.map(([days,v,prev])=>tile(days+' days',fmt(v),fmt(prev)+' in prior '+days+' days')).join('')
 const risk=t.warning?'Elevated reporting volume':'48-hour reporting volume'
 const actors=[...groups].sort((a,b)=>b[1]-a[1]).slice(0,4).map(([g,v])=>esc(g)+' × '+v).join(' · ')
 return '<section class="card pulse"><div class="line"><h2>Bank activity worldwide</h2><div class="row">'+btn('go:Outlook',icon('Telescope')+' Forecast','chip')+tool('method','Info','Calculation details')+'</div></div><div class="metrics">'+activity+'</div><div class="signal '+(t.warning?'high':'')+'">'+icon('Activity')+'<span><b>'+risk+'</b> · '+t.recent+' distinct incidents · '+t.baseline.toFixed(1)+' per 48 hours in the previous 28 days</span></div><small>First reports and historical incident dates. Coverage varies across periods.</small><h2>Bank impact in selection</h2><div class="metrics">'+tile('Reported amounts',values||'Unknown','Includes provisional amounts before recovery')+tile('Exposed records',n?fmt(records):'Unknown',n+' incidents with exact record counts')+tile('Explicit AI mentions',events.filter(r=>r.ai).length,'Linked bank incidents')+'</div><small>Named groups in reports · '+(actors||'None identified')+'</small></section>'
}
function restore(intel){
 const all=[...archive.map(r=>({...r,coverage:'Archive',reports:[]})),...intel.history.map(r=>({...r,reports:[]})),...intel.events.map(r=>({...r,reports:[]}))]
 const news=linkArticles(all,intel.articles)
 return {all,news}
}

function ingest(){
 ;({all,news}=data.intel?.version===2?restore(data.intel):assemble(archive,seed,data.rows||[],data.withdrawn,C))
 for(const r of all)if(isTracked(r))Object.assign(r,bankTarget(r))
 riskByCountry=new Map(countryOutlook(banksNow()).map(r=>[r.name,r]))
 community.index(all)
 updateCenter()
 for(const r of all)r.search=[r.title,r.org,...(r.aliases||[]),...(bankNames.find(b=>b[0]===r.org)?.slice(2)||[]),r.impact,r.cat,r.sector,r.actor,locations(r),r.id,...r.reports.map(p=>p.title+' '+p.source)].join(' ').toLowerCase()
}
let inReplay=false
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
 send('burst',new Set(fresh.filter(p=>!p.item.reportedOnly).flatMap(p=>p.item.c)))
 clearTimeout(burstTimer);burstTimer=setTimeout(()=>send('burst',new Set()),45000)
 const p=fresh.find(x=>matched(x.item))||fresh[0]
 notice.innerHTML=btn('arrival:'+p.id,icon('Bell')+'<span>'+(matched(p.item)?'Watchlist alert':p.item.reportedOnly?'New incident report':'New bank incident')+'<br><b>'+esc(p.item.unnamed?p.title:p.item.org)+' · '+esc(locations(p.item))+'</b></span>'+icon('ArrowRight'))+tool('dismiss','X','Dismiss')
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>notice.replaceChildren(),9000)
 chime()
 }
 knownAlerts=new Set([...(knownAlerts||[]),...list.map(p=>p.id)])
}
function visit(r,rows=[]){
 if(!r)return
 clearTimeout(flight);stopReplay()
 if(spin){spin=false;send('spin',false);controls()}
 detail(r,rows)
}
const guide=replayGuide($('#middle'),icon,()=>{
 if(step>=steps.length-1){stopReplay();replayFinished=true;return}
 seek(step+1)
},()=>speed)
let replayFinished=false
function pinStory(){
 send('story',{key:steps[step].c[0],place:guide.place,pause:stopReplay})
}
function clearReplay(){
 stopReplay()
 if(!inReplay)return
 inReplay=false
 guide.clear()
 send('story',null)
}
function leaveReplay(){
 clearReplay();mapData();send('focus',f.country)
 html('#replaySlot',timeline())
}
function mapWord(text){return '<span class="mapWord">'+esc(text)+'</span>'}
function mapTool(action,symbol,name,hint=name,on=false){
 return tool(action,symbol,hint,on?'on':'',mapWord(name))
}
function stopReplay(){
 guide.pause();playing=false
 const b=$('[data-a="replay"]')
 if(b){b.innerHTML=icon('Play')+mapWord('Play');b.dataset.hint='Play incidents in date order';b.setAttribute('aria-label',b.dataset.hint)}
}
let replayDays=0
function timeline(){
 const allowed=new Set(filtered.map(r=>r.id))
 steps=all.filter(r=>!r.reportedOnly&&allowed.has(r.id)&&r.date&&C[r.c[0]]&&(!replayDays||within(r,replayDays))).sort((a,b)=>byDate(b,a))
 const periods='<select id="replayDays" aria-label="Replay period">'+[0,1,7,30].map(d=>'<option value="'+d+'" '+(d===replayDays?'selected':'')+'>'+(!d?'All':d===1?'24h':d+'d')+'</option>').join('')+'</select>'
 step=0
 if(!steps.length)return '<div class="replay obNoReplay">'+periods+'<small>No cases in this period</small></div>'
 return '<div class="replay"><div class="transport">'+mapTool('rewind','Rewind','Start','Return to the first incident in the timeline')+mapTool('prevEvent','SkipBack','Prev','Show the previous incident on the globe')+mapTool('replay','Play','Play','Play incidents in date order')+mapTool('nextEvent','SkipForward','Next','Show the next incident on the globe')+btn('speed',speed+'×'+mapWord('Speed'),'pace','Playback speed')+'</div>'+periods+'<input id="scrub" aria-label="Incident timeline" type="range" min="0" max="'+(steps.length-1)+'" value="0"><button data-a="event" id="event">'+esc(evDate(steps[0])+' · '+replayName(steps[0]))+'</button><button id="returnLive" hidden data-a="leaveReplay">Exit replay ×</button></div>'
}
function seek(n){
 if(mode===6){mode=HEATMAP;send('mode',mode);controls()}
 if(explorer.active)explorer.reset()
 step=n
 inReplay=true;replayFinished=false
 const r=steps[n]
 const subset=steps.slice(0,n+1)
 const historical={}
 for(const row of subset)for(const k of row.c)historical[k]=(historical[k]||0)+1
 send('data',historical);send('recent',new Set(r.c))
 send('banks',{only:true,pins:new Map(Object.keys(historical).map(k=>[k,replayName(subset.filter(x=>x.c.includes(k)).at(-1))+' · '+geo(k)]))})
 $('#returnLive').hidden=false
 $('#scrub').value=n;$('#event').textContent=evDate(r)+' · '+replayName(r)
 guide.show(r,replayName(r),evDate(r),flag(r.c[0])+' '+geo(r.c[0]),n,steps.length,!playing)
 pinStory();send('links',routeFor(r))
 if(playing)guide.play()
}
function impact(){
 const rows=filtered.filter(r=>r.loss||r.records).sort((a,b)=>b.date.localeCompare(a.date))
 if(!rows.length)return ''
 return '<section class="card impact"><h2>Reported losses & exposure</h2><small>Figures by incident · estimates may change</small>'+rows.map(r=>btn('detail:'+r.id,'<b>'+esc(r.org)+'</b><span>'+esc([r.loss,r.records].filter(Boolean).join(' · '))+'</span>'+icon('ChevronRight'))).join('')+'</section>'
}
function animateMoney(){
 if(reduced)return
 const el=$('#hub .metrics strong')
 if(!el)return
 const final=el.textContent,t0=performance.now()
 function draw(t){
 if(!el.isConnected)return
 const x=Math.min(1,Math.max(0,(t-t0)/640))
 el.textContent=final.replace(/[0-9,]+/g,v=>fmt(Math.round(Number(v.replaceAll(',',''))*(1-(1-x)**4))))
 if(x<1)requestAnimationFrame(draw)
 }
 requestAnimationFrame(draw)
}
let lastTotal
function animateCount(){
 const before=lastTotal;lastTotal=total(filtered)
 const el=$('#summary .big'),n=total(filtered)
 if(reduced||!el||n===before||!n)return
 const t=performance.now()
 function tick(now){
 if(!el.isConnected)return
 const a=Math.min(1,Math.max(0,(now-t)/550))
 el.textContent=fmt(Math.round(n+(Math.min(before??0,n)-n)*(1-a)**3))
 if(a<1)requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
}

const banksNow=()=>all.filter(isTracked).sort(byDate)
const profileRows=()=>banksNow().filter(r=>!r.reportedOnly)
const panels=[
 ['watchdesk','Radio','Service watch'],
 ['analyst','MessagesSquare','Incident analyst'],['watch','Bookmark','Watchlist'],['groups','Fingerprint','Threat groups'],['finance','Coins','Financial impact'],['compare','CalendarRange','Compare periods'],['console','Terminal','Processing terminal'],['api','Code','Developer API'],['room','MonitorPlay','War room'],['palette','Command','Commands · ⌘ K']]
const menu=[
 ['Monitor',['watchdesk','watch','room']],
 ['Research',['groups','finance','compare']],
 ['Tools',['console','api','palette']]
].map(([title,keys])=>'<div class="dockGroup" role="group" aria-label="'+title+'"><span class="dockTitle" aria-hidden="true">'+title+'</span>'+
 keys.map(key=>{
  const [a,i,t]=panels.find(([name])=>name===key)
  return tool('hub:'+a,i,t)
 }).join('')+'</div>').join('')
const hub=document.createElement('dialog')
hub.id='hub';document.body.append(hub)
let activePanel='',watch=new Set(),conversation=[],chatContext=[],previous='',pending=false,speed=1,roomTimer,roomDraw,roomItems=[],roomIndex=0,roomPaused=false
try{watch=new Set(JSON.parse(localStorage.watchBanks||'[]'))}catch{}
const matched=r=>watch.has('bank|'+r.org)||r.c.some(k=>watch.has('country|'+geo(k)))||!!actor(r)&&watch.has('group|'+actor(r))
const watchBtn=key=>tool('follow:'+encodeURIComponent(key),watch.has(key)?'BookmarkCheck':'Bookmark',(watch.has(key)?'Unfollow ':'Follow ')+key.split('|')[1],watch.has(key)?'on':'')
const evDate=r=>r.period||first(r)?.slice(0,10)||'Undated'
const mark=r=>{
 const entry=marks[r.id]||marks[banksNow().find(x=>x.org===r.org&&marks[x.id])?.id]
 return entry?'<img width="30" height="30" class="insignia" src="/marks/'+esc(entry[0])+'" alt="'+esc(r.org)+' site icon">':icon('Landmark',21)
}
const caseRow=r=>btn('detail:'+r.id,mark(r)+'<span><b>'+esc(r.unnamed?r.title:r.org==='Not available'?'Unnamed banking institution':r.org)+'</b><small>'+esc(evDate(r)+' · '+r.cat+' · '+locations(r))+'</small></span>'+icon('ChevronRight'),'case')
const listRows=a=>a.map(caseRow).join('')||'<p class="muted">No incidents in this selection.</p>'
const refreshLossChart=bindLossChart(banksNow,{geo,esc,icon,btn})
const board=observatoryUI({esc,icon,geo,flag,btn,modal,banks:banksNow,data:()=>data})
let riskByCountry=new Map()
const bankView=profiles({banksNow:profileRows,esc,icon,geo,locations,launchRow,mark,address:explorer.address})
const lab=deskUI({banksNow,esc,btn,icon,geo,external:(...args)=>external(...args),chat:()=>data.chatEnabled,signals:()=>data.serviceSignals||[]})
hub.addEventListener('close',()=>{if(!hub.open&&lab.has(location.hash.slice(1)))history.replaceState(null,'',location.pathname+location.search)})
const hubTitles=Object.fromEntries([...panels,...lab.tabs].map(([a,,t])=>[a,t]))
function indexBadge(){
 const d=indexFor(banksNow())
 return btn('hub:index','<span class="dial" style="--score:'+d.score+'%"><b>'+d.score+'</b></span><span><small>THREAT INDEX</small><strong>'+d.label+'</strong><small>7 days · Worldwide</small></span>'+icon('ChevronRight'),'indexBadge','How the threat index works')
}
function facts(){
 const d=indexFor(banksNow())
 return indexBadge()+'<p>A 7-day measure of public reporting. It cannot predict the safety of any bank.</p>'+['Frequency · 4 per incident, up to 40','Reach · 5 per country, up to 25','Severity · 5 per disruption, theft or ransomware incident, up to 20','Impact · 5 per quantified monetary or record loss, up to 15'].map((label,i)=>'<div class="split"><span>'+label+'</span><strong>+'+d.factors[i]+'</strong></div>').join('')+'<p>0–20 Minimal · 21–40 Guarded · 41–60 Elevated · 61–80 Severe · 81–100 Critical</p><p>'+d.single+' of '+d.week.length+' incidents have only one linked report. Publication delays and missing figures can lower the score.</p>'+listRows(d.week)
}
const desk=workspace({state:()=>({data,C,rows:banksNow()}),esc,btn,tool,icon,geo,locations,external:(...args)=>external(...args),go,matched,listRows,launch:launchRow})
let burstTimer
function dossier(r){
 const history=banksNow().filter(x=>x.org===r.org&&r.org!=='Not available'&&x.c.some(k=>r.c.includes(k)))
 const group=actor(r)
 const connection=({E2773:'China ↔ United States · ICBC and its affected US operations',E752:'Vietnam ↔ Philippines · banks named in the same campaign'})[r.id]
 const timeline=history.length?history:[r]
 return '<section class="profile"><div class="line">'+mark(r)+'<b>'+esc(r.org==='Not available'?'Unnamed banking institution':r.org)+'</b>'+(r.org==='Not available'?'':watchBtn('bank|'+r.org))+tool('ask:'+r.id,'MessagesSquare','Ask about this incident')+'</div><div class="tags">'+r.c.map(k=>btn('follow:'+encodeURIComponent('country|'+geo(k)),icon(watch.has('country|'+geo(k))?'BookmarkCheck':'Bookmark',14)+' '+esc(geo(k)),'chip')).join('')+(group?btn('group:'+encodeURIComponent(group),icon('Fingerprint')+' '+esc(group),'chip'):'')+(capitals[r.c[0]]?btn('city:'+r.c[0],icon('MapPin')+' '+esc(capitals[r.c[0]][0])+' · capital','chip'):'')+'</div>'+(connection?'<small>'+esc(connection)+'</small>':'')+'<p>'+esc(r.impact)+'</p>'+desk.exposure(r,timeline)+'<details><summary>Incident history · '+timeline.length+' &nbsp; / &nbsp; Linked reports · '+timeline.reduce((n,x)=>n+x.reports.length,0)+'</summary>'+timeline.map(x=>caseRow(x)+x.reports.map(p=>'<div class="ref">'+esc(p.date.slice(0,10))+' · '+external(p.link,p.source)+'<br>'+esc(p.title)+'</div>').join('')).join('')+'</details></section>'
}
function groups(group){
 const rows=banksNow().filter(r=>actor(r))
 const names=unique(rows.map(actor))
 if(!group)return '<p>Publicly named groups, including disputed claims. Select a group to inspect the evidence.</p>'+names.map(n=>btn('group:'+encodeURIComponent(n),icon('Fingerprint')+'<span><b>'+esc(n)+'</b><small>'+rows.filter(r=>actor(r)===n).length+' linked incidents</small></span>'+icon('ChevronRight'),'case')).join('')
 const subset=rows.filter(r=>actor(r)===group)
 return '<div class="line">'+tool('hub:groups','ArrowLeft','All groups')+'<h3>'+esc(group)+'</h3>'+watchBtn('group|'+group)+'</div><p>'+esc(aliases[group]?'Also referenced as '+aliases[group]+' · ':'')+esc(unique(subset.flatMap(r=>r.c.map(geo))).join(', '))+'</p><small>Attribution is based on public reporting. An incident confidence label does not confirm the actor.</small>'+subset.map(r=>caseRow(r)+'<p>'+esc(r.title)+' · '+esc(r.confidence)+'</p>'+external(ref(r),'Evidence')).join('')
}
function watchList(){
 const rows=banksNow()
 const options=[...unique(rows.filter(hasTarget).map(r=>'bank|'+r.org)),...unique(rows.flatMap(r=>r.c.map(k=>'country|'+geo(k)))),...unique(rows.filter(actor).map(r=>'group|'+actor(r)))]
 return '<p>Follow banks, countries or groups on this device. Matching alerts appear first while the site is open.</p><div class="line"><select id="watchPick" aria-label="Follow a bank, country or group">'+options.filter(x=>!watch.has(x)).map(k=>'<option value="'+esc(k)+'">'+esc(k.replace('|',' · '))+'</option>').join('')+'</select>'+tool('addWatch','Plus','Follow selection')+'</div><div class="tags">'+[...watch].map(k=>btn('follow:'+encodeURIComponent(k),esc(k.split('|')[1])+' ×','chip')).join('')+'</div>'+listRows(rows.filter(matched))
}
function consoleBody(){
 const runs=data.runs||[]
 return '<div class="line"><div class="eyebrow">Cloudflare · UTC · Last 24 checks</div>'+tool('poll','RotateCcw','Refresh log')+'</div><p>Actual completed imports. Unchanged links are skipped. Counts cover all monitored sectors.</p><div id="runs">'+(runs.map(d=>'<section><div><time>'+esc(d.at.slice(11,19))+'</time> IMPORT &nbsp; '+Number(d.count)+' read · '+Number(d.added)+' new'+(d.revised!=null?' · '+d.revised+' revised':'')+'</div>'+(d.events||[]).map(ev=>btn('detail:'+ev.id,'↳ '+esc(ev.kind+' · '+ev.org+' · '+ev.count),'link')).join('')+(d.errors?.length?'<div class="warn">UNAVAILABLE &nbsp; '+esc(d.errors.join(' · '))+'</div>':'')+'</section>').join('')||'Waiting for an import log.')+'</div>'
}
function comparison(){
 return '<p>Compare worldwide bank incidents by first publication or archive date, inclusive UTC. Historical coverage varies.</p><div id="periods">'+[0,1].map(i=>'<fieldset><legend>Period '+(i?'B':'A')+'</legend><input aria-label="Start '+i+'" type="date" value="'+ago(29+30*i)+'"><input aria-label="End '+i+'" type="date" value="'+ago(30*i)+'"><div></div></fieldset>').join('')+'</div><p id="delta"></p>'
}
function compare(){
 const totals=[]
 for(const field of hub.querySelectorAll('fieldset')){
 const [a,b]=[...field.querySelectorAll('input')].map(x=>x.value)
 const valid=a&&b&&a<=b
 const rows=banksNow().filter(r=>first(r)&&evDate(r)>=a&&evDate(r)<=b)
 field.querySelector('div').innerHTML=valid?'<strong>'+rows.length+' incidents</strong><small>'+new Set(rows.flatMap(r=>r.c)).size+' countries · '+rows.filter(r=>r.ai).length+' AI mentions</small>'+listRows(rows):'Select a valid range.'
 totals.push(valid?rows.length:null)
 }
 $('#delta').textContent=totals.includes(null)?'':'A minus B · '+(totals[0]-totals[1])+' incidents'
}
function palette(){
 return '<input type="search" id="commands" placeholder="Find a command, bank or country…" aria-label="Find a command"><div id="results"></div>'
}
function commands(text=''){
 const hit=s=>s.toLowerCase().includes(text.toLowerCase())
 html('#results',[...panels.slice(0,-1),['index','Activity','Threat index']].filter(x=>hit(x[2])).map(([k,i,n])=>btn('hub:'+k,icon(i)+' '+n,'case')).join('')+(text.trim()&&hit('CSB Bank Catholic Syrian Bank India')&&showCSB(banksNow())?btn('hub:watchdesk',icon('Radio')+' CSB Bank · Service watch','case'):'')+banksNow().filter(r=>hit(r.org+' '+locations(r))).map(caseRow).join(''))
}
function openHub(key,detailKey=''){
 if(key==='room')return startRoom()
 stopReplay();clearTimeout(flight)
 if($('#detail').open)$('#detail').close()
 hideHint()
 activePanel=key
 hub.classList.toggle('rdWide',lab.has(key))
 if(lab.has(key))history.replaceState(null,'','#'+key)
 hub.classList.toggle('chatPanel',key==='analyst')
 hub.setAttribute('closedby',key==='analyst'?'any':'closerequest')
 hub.setAttribute('aria-label',hubTitles[key]||'Bankrupt Threat Index')
 const parent=document.fullscreenElement||document.body
 if(hub.parentElement!==parent)parent.append(hub)
 hub.innerHTML='<div class="line"><h2>'+icon([...panels,...lab.tabs].find(x=>x[0]===key)?.[1]||'Activity',20)+' '+esc(hubTitles[key]||'Bankrupt Threat Index')+'</h2>'+tool('close','X','Close panel')+'</div><section class="inside">'+(lab.has(key)?lab.render(key):({index:facts,console:consoleBody,groups:()=>groups(detailKey),watch:watchList,compare:comparison,palette,analyst:chatView}[key])())+'</section>'
 if(!hub.open)hub.showModal()
 hideHint()
 hub.scrollTop=0
 if(key==='palette'){commands();$('#commands').focus()}
 if(key==='compare')compare()
 if(key==='finance')animateMoney()
 if(key==='analyst')drawChat()
}
function toggleWatch(key,b){
 if(!key)return
 if(watch.has(key))watch.delete(key);else watch.add(key)
 try{localStorage.watchBanks=JSON.stringify([...watch])}catch{}
 if(hub.open&&activePanel==='watch')return openHub('watch')
 if(b.classList.contains('chip'))b.querySelector('svg').outerHTML=icon(watch.has(key)?'BookmarkCheck':'Bookmark',14)
 else b.outerHTML=watchBtn(key)
}
let useModel=false
function chatView(){
 useModel=!!data.chatEnabled
 return `<div id="discussion" aria-live="polite"></div>
 <div id="starters"><p>What would you like to know?</p><div class="tags">${['Daily forecast','Banks attacked this week','Reported losses','Which threat groups?'].map(s=>btn('prompt',s,'chip')).join('')}</div></div>
 <form id="ask"><input id="question" autocomplete="off" maxlength="500" required placeholder="Ask about a bank or incident…" aria-label="Incident question" ${useModel?'':'aria-describedby="chatOffline"'}>${tool('submitQuestion','ArrowRight','Send question')}</form>
 ${useModel?'':'<small id="chatOffline">Searching saved reports while AI is offline.</small>'}
 ${btn('clearChat','Clear conversation','link')}`

}
function scrollChat(){if($('#discussion'))$('#discussion').scrollTop=$('#discussion').scrollHeight}
function drawChat(){
 if(!hub.open||activePanel!=='analyst')return
 html('#discussion',conversation.join('')+(pending?'<small>Reading incident evidence…</small>':''))
 $('#starters').hidden=!!conversation.length
 $('[data-a="clearChat"]').hidden=!conversation.length||pending
 $('#ask button').disabled=pending
 $('#question').disabled=pending
 if(!pending)$('#question').focus({preventScroll:true})
 scrollChat()
}
async function ask(q,forced){
 if(pending||!q.trim())return
 const predicting=forecastQuestion(q)
 let projection=predicting?projected():null
 const {intro,found}=predicting?{found:[]}:forced?{intro:'Selected incident · '+evDate(forced),found:[forced]}:research(banksNow(),q,C,chatContext)
 const selected=found.slice(0,6)
 chatContext=selected.map(r=>r.id)
 conversation.push('<p class="question">'+esc(q)+'</p>')
 pending=true;$('#question').value='';drawChat()
 let answer='',notice=''
 if(useModel&&data.chatEnabled&&(selected.length||predicting&&!projection.reason)){
 try{
 const res=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({q,previous,ids:chatContext}),signal:AbortSignal.timeout(35000)})
 if(res.ok){
 const result=await res.json()
 answer=result.answer
 if(predicting&&result.forecast)projection=result.forecast
 }
 else notice=res.status===429?'Chat rate limit reached. Try again in a minute.':'AI unavailable. Showing linked evidence.'
 }catch{notice='AI unavailable. Showing linked evidence.'}
 }
 previous=answer&&!predicting?q:''
 const sources=predicting?btn('showForecast','View forecast and data ↗','link'):selected.map((r,i)=>'<div class="source">'+btn('detail:'+r.id,'['+(i+1)+'] '+esc(r.org)+' · '+esc(evDate(r)),'link')+external(ref(r),'Source')+'</div>'+(!answer?'<small>'+esc([r.cat,actor(r),r.impact,r.loss,r.records].filter(Boolean).join(' · '))+'</small>':'')).join('')
 conversation.push('<div class="answer"><b>'+esc(predicting?projectionText(projection):intro)+'</b><p>'+esc(answer||notice)+'</p>'+sources+'</div>')
 conversation=conversation.slice(-16);pending=false;drawChat()
}
hub.onkeydown=e=>{if(e.target.id==='commands'&&e.key==='Enter'){e.preventDefault();$('#results button')?.click()}}
hub.onsubmit=e=>{e.preventDefault();if(e.target.id==='ask')ask($('#question').value)}
function roomStep(){
 if(!roomItems.length)return endRoom()
 if(roomPaused)return
 const r=roomItems[roomIndex++%roomItems.length]
 roomDraw?.()
 const stats=indexFor(banksNow())
 send('spin',false);send('fly',r.c[0])
 html('#roomPanel','<div class="eyebrow">Monitoring · '+String((roomIndex-1)%roomItems.length+1).padStart(2,'0')+' / '+roomItems.length+'</div>'+'<h2>'+esc(r.org)+'</h2><div class="muted">'+esc(locations(r)+' · '+evDate(r))+'</div>'+explorer.building(r)+'<strong>'+esc(r.cat)+' · '+esc(r.confidence)+'</strong><p>'+esc(r.impact)+'</p>'+btn('roomCase:'+r.id,'Inspect report ↗','link'))
 html('#wallNumbers',wallNumbers())
 html('#roomStats','<strong>'+stats.score+' / 100</strong> '+stats.label+' · '+stats.week.length+' incidents in 7 days · '+stats.places+' countries')
 roomDraw=explorer.mount($('#roomPanel'),r)
 clearTimeout(roomTimer)
 roomTimer=setTimeout(()=>{send('focus','');send('spin',!reduced);roomTimer=setTimeout(roomStep,5500)},8500)
}
function startRoom(){
 exitSatellite()
 hub.close();stopReplay();clearTimeout(flight)
 if(mode===6){mode=HEATMAP;send('mode',mode);controls()}
 if(page!=='Overview')go('Overview')
 roomItems=filtered.filter(r=>!r.reportedOnly&&r.date&&C[r.c[0]]).sort(byDate).slice(0,12)
 if(!roomItems.length)return modal('War room','<p>No mapped incidents in this selection. Clear the filters to monitor all banks.</p>')
 roomIndex=0;roomPaused=false;spin=false;if(inReplay)leaveReplay();else mapData()
 $('#hero').classList.add('war');document.body.classList.add('presenting')
 html('#broadcast','<div class="roomHead"><b>Bankrupt.exe</b><div id="roomStats"></div>'+tool('wallFull','Maximize','Toggle fullscreen')+tool('pauseRoom','Pause','Pause tour')+tool('nextRoom','ArrowRight','Next incident')+tool('endRoom','X','Exit war room')+'</div><aside id="roomPanel"></aside><div id="wallNumbers"></div>')
 roomStep()
}
function wallNumbers(){
 const bankRows=banksNow(),week=bankRows.filter(r=>within(r,7)),m=data.monitoring
 return [['7D incidents',week.length],['7D countries',new Set(week.flatMap(r=>r.c)).size],['24H headlines',m?.headlines],['24H X leads',m?.social],['24H feeds',m?.feeds]].map(([t,n])=>'<div><small>'+t+'</small><b>'+(n==null?'—':fmt(n))+'</b></div>').join('')
}
function endRoom(){
 if(document.fullscreenElement===document.documentElement)document.exitFullscreen().catch(()=>{})
 clearTimeout(roomTimer);roomDraw?.();roomDraw=null;roomItems=[]
 $('#hero').classList.remove('war');document.body.classList.remove('presenting')
 html('#broadcast','');send('spin',false);send('focus',f.country);controls()
}
function pauseRoom(){
 roomPaused=!roomPaused;clearTimeout(roomTimer);send('spin',false)
 $('[data-a="pauseRoom"]').outerHTML=tool('pauseRoom',roomPaused?'Play':'Pause',roomPaused?'Resume tour':'Pause tour')
 if(!roomPaused){roomIndex--;roomStep()}
}
function launchRow(r){
 if(!r)return
 if(hub.open)hub.close()
 if(roomItems.length)endRoom()
 return detail(r)
}
function replayStep(n){
 if(!steps.length)return
 stopReplay()
 spin=false;send('spin',false);controls()
 seek(Math.max(0,Math.min(n,steps.length-1)))
}
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(roomItems.length)endRoom();if($('#drawer').open)$('#drawer').close();return openHub('palette')}
 if(e.key==='Escape'&&roomItems.length)return endRoom()
 if(e.target.id==='search'&&e.key==='Enter'&&!e.isComposing&&page==='Overview'&&f.q?.trim()){
  const matches=filtered.filter(isTracked).sort(byDate)
  const exact=matches.filter(r=>r.org.toLowerCase()===f.q.trim().toLowerCase())
  const rows=exact.length?exact:matches
  if(rows.length&&new Set(rows.map(r=>r.org)).size===1){e.preventDefault();return visit(rows[0],rows)}
 }
 if(e.target.matches('input,select,textarea,[contenteditable]')||document.querySelector('dialog[open]')||e.metaKey||e.ctrlKey||e.altKey)return
 if(roomItems.length){if(e.key===' '){e.preventDefault();pauseRoom()}return}
 if(e.key==='/'){e.preventDefault();$('#search').focus()}
 if(e.key==='d')desk.click('board')
 if(e.key==='w')startRoom()
 if(e.key==='t')openHub('console')
 if(e.key==='a')openHub('analyst')
})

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
 html('#dock',menu)
 html('#clock',(location.hostname.startsWith('bankrupt-research-preview.')?'PREVIEW · ':'')+icon('Radio',15)+'<time></time>')
 const tick=()=>$('#clock time').textContent=new Date().toISOString().slice(11,19)+' UTC'
 tick();setInterval(tick,1000)
 html('#right','<button class="tool namedAction" id="bell" popovertarget="notifications" data-hint="Open recent alerts and notification history" aria-label="Notifications">'+icon('Bell',21)+'<span class="actionText">Alerts</span><span id="alertCount" hidden></span></button>'+tool('export','Download','Export CSV','export')+tool('hub:analyst','MessagesSquare','Chat','headerChat'))
 html('footer',btn('method','Data & methodology · EuRepoC / CC BY-NC 4.0','link')+tool('share','Share2','Copy view link'))
 center.innerHTML='<div class="line"><div><h2>Notifications</h2><small>Latest 3 incidents worldwide</small></div><div id="noticeTools"></div><button class="tool namedAction" data-hint="Close notifications" popovertarget="notifications" popovertargetaction="hide" aria-label="Close notifications">'+icon('X',18)+'<span class="actionText">Close</span></button></div><div id="alerts"></div>'
 center.addEventListener('beforetoggle',e=>{if(e.newState==='open'){hideHint();historyOpen=false;updateCenter();markSeen()}})
}
function updateCenter(){
 // Use the earliest publication in each incident group, so follow-ups do not revive old events.
 const list=bankAlerts(all,Infinity)
 const signals=warnings(all.filter(isTracked),C)
 const warning=signals.map(s=>'<div class="signal high">'+icon('Activity')+'<span>'+esc(s.region)+' · '+s.recent+' incidents in 48 hours · prior average '+s.baseline.toFixed(1)+' · leading type '+esc(s.top)+'</span></div>').join('')
 if(!center.querySelector('#warnings'))$('#alerts').insertAdjacentHTML('beforebegin','<div id="warnings"></div>')
 html('#warnings','<div class="missedNotice">'+desk.missed()+'</div>'+warning+(watch.size?btn('hub:watch',icon('Bookmark',15)+' '+list.filter(p=>matched(p.item)&&within(p.item,7)).length+' watchlist incidents · 7 days','watchLink'):''))

 newest=list.slice(0,3)
 notify(list)
 html('#noticeTools',tool('sound',sound?'Volume2':'VolumeX',sound?'Mute alerts':'Enable alert sound',sound?'on':'')+tool('history',historyOpen?'Bell':'History',historyOpen?'Latest three':'Incident history'))
 center.querySelector('small').textContent=historyOpen?'Incident history':'Latest 3 incidents worldwide'
 const prev=document.activeElement?.dataset.a
 const focused=center.contains(document.activeElement)
 html('#alerts',(historyOpen?list:newest).map(p=>report(p,p.date?undefined:'Archive · '+p.item.date,true)).join('')||'<p>No reports available.</p>')
 if(focused&&prev)[...center.querySelectorAll('[data-a]')].find(n=>n.dataset.a===prev)?.focus({preventScroll:true})
 if(center.matches(':popover-open'))markSeen();else updateBadge()
}
let inProgress
function refresh(){
 if(!inProgress)inProgress=fetchUpdates().finally(()=>{inProgress=null})
 return inProgress
}
async function fetchUpdates(){
 try{const res=await fetch('/api',{headers:{'X-Intel':data.intel?.created||'initial'},signal:AbortSignal.timeout(15000)})
 if(!res.ok)return
 const d=await res.json()
 const rollover=d?.forecast?.from!==data.forecast?.from||d?.forecast?.reason!==data.forecast?.reason
 const deskChange=d?.edition?.date!==data.edition?.date||d?.edition?.summary!==data.edition?.summary||d?.reportAI!==data.reportAI
 if(d?.unchanged&&d.monitoring?.at!==data.monitoring?.at){
  riskByCountry=new Map(countryOutlook(banksNow()).map(r=>[r.name,r]))
  data.monitoring=d.monitoring
  if($('#observatory'))$('#observatory').outerHTML=board.draw()
  if($('#wallNumbers'))html('#wallNumbers',wallNumbers())
 }
 if(d?.unchanged){
  const socialChanged=['updates','posts'].some(k=>Array.isArray(d[k])&&JSON.stringify(data[k])!==JSON.stringify(d[k]))
  if(socialChanged){
   const opened=new Set([...document.querySelectorAll('.liveStory > details[open]')].map(v=>v.parentNode.querySelector('h2')?.textContent))
   for(const k of ['updates','posts'])if(Array.isArray(d[k]))data[k]=d[k]
   if(page==='Overview')latestPanel(true)
   if(page==='News'){
    showPage()
    for(const v of document.querySelectorAll('.liveStory > details'))if(opened.has(v.parentNode.querySelector('h2')?.textContent))v.open=true
   }
  }
 }
 if(d?.unchanged&&JSON.stringify(data.serviceSignals||[])!==JSON.stringify(d.serviceSignals||[])){
 data.serviceSignals=d.serviceSignals||[]
 if(page==='Overview'&&$('.rdRibbon'))$('.rdRibbon').outerHTML=lab.ribbon()
 if(hub.open&&activePanel==='watchdesk')html('#hub .inside',lab.render('watchdesk'))
 }
 if(d?.unchanged){data.edition=d.edition;data.reportAI=d.reportAI;data.runs=d.runs;data.chatEnabled=d.chatEnabled;data.forecast=d.forecast}
 if(d?.unchanged){desk.capture();if(deskChange&&page==='Workspace')showPage()}
 if(d?.unchanged&&rollover&&page==='Outlook')showPage()
 if(d?.unchanged&&rollover&&page==='Overview')html('#homeProjection',globeForecast())
 if(d?.runs&&hub.open&&activePanel==='console'){data.runs=d.runs;html('#hub .inside',consoleBody())}
 if(!d||d.unchanged){if(page==='Overview'&&!playing&&!roomItems.length&&!inReplay)mapData();return}
 const changed=deskChange||rollover||JSON.stringify(d.intel?.events)!==JSON.stringify(data.intel?.events)||d.monitoring?.at!==data.monitoring?.at||d.intel?.created!==data.intel?.created||['rows','posts','updates','withdrawn'].some(k=>JSON.stringify(d[k])!==JSON.stringify(data[k]))
 data=d;try{localStorage.desk=JSON.stringify(d)}catch{}
 if(changed){
 const previous=[...document.querySelectorAll('#observatory [data-value]')].map(el=>Number(el.dataset.value))
 ingest();desk.capture();render(false)
 if(hub.open&&activePanel==='finance'){
  const panel=$('#hub .inside'),old=panel.querySelector('.lossChart')
  html('#hub .inside',lab.render('finance'))
  if(old)panel.querySelector('.lossChart')?.replaceWith(old)
 }
 refreshLossChart()
 if(!reduced)document.querySelectorAll('#observatory [data-value]').forEach((el,i)=>{
  const to=Number(el.dataset.value),from=previous[i]
  if(from==null||to===from)return
  const start=performance.now()
  el.classList.add('obUpdated')
  function advance(t){
   if(!el.isConnected)return
   const progress=Math.min(1,Math.max(0,(t-start)/640))
   el.textContent=fmt(Math.round(from+(to-from)*(1-(1-progress)**3)))
   if(progress<1)requestAnimationFrame(advance)
  }
  requestAnimationFrame(advance)
 })
 if(roomItems.length)roomItems=filtered.filter(r=>!r.reportedOnly&&r.date&&C[r.c[0]]).sort(byDate).slice(0,12)}else{desk.capture();if(page==='Overview'&&!inReplay)mapData()}
 }catch{/* Retain the last successful snapshot. */}
}
function update(patch,reset=false){f=reset?{...patch}:{...f,...patch};pg=0;render()}
let focus
function render(sync=true){
 // Keep a stable timeline while polling refreshes the live panels.
 const preserveReplay=!sync&&inReplay&&page==='Overview'
 if(!preserveReplay){
  if(inReplay){send('focus',f.country);focus=f.country}
  clearReplay();clearTimeout(flight)
 }
 filtered=filter(f);counts=tally('country')
 if(sync){
  const u=new URLSearchParams(Object.entries(f).filter(([,v])=>v))
  if(page!=='Overview')u.set('view',page)
  if(metric!=='Incidents')u.set('metric',metric)
  history.replaceState(null,'',location.pathname+(u.size?'?'+u:''))
 }
 html('#nav',pages.map((p,i)=>tool('go:'+p,['Landmark','LayoutDashboard','Shield','ChartNoAxesCombined','BrainCircuit','Newspaper','Telescope'][i],p,page===p?'active':'')).join(''))
 const overview=page==='Overview'
 const preset=f.start===era&&!f.end?'AI era':!f.start&&!f.end?'All time':f.start===ago(6)&&!f.end?'Last 7 days':f.start===ago(29)&&!f.end?'Last 30 days':'Custom dates'
 const activeTab=$('#nav .active')
 if(activeTab&&$('#nav').scrollWidth>$('#nav').clientWidth)$('#nav').scrollLeft=activeTab.offsetLeft-($('#nav').clientWidth-activeTab.offsetWidth)/2
 const pick=(a,i,t)=>tool(a,i,t,'pill')
 const active=Object.keys(fields).filter(k=>f[k])
 const applied=active.length+Number(!!(f.start||f.end))+Number(!!f.banks&&!overview)+Number(!!f.q)
 if(document.activeElement!==$('#search')||!$('#search'))html('#toolbar',`<label class="field">${icon('Search',19)}<input type="search" aria-label="Search incidents" id="search" placeholder="${overview?'Search banks or countries…':'Search incidents or countries…'}" value="${esc(f.q)}"></label>`+pick('dates','CalendarDays',preset)+tool('alltime','AllTime',preset==='All time'?'AI era':'All time',preset==='All time'?'on':'')+pick('country','Earth',f.country?geo(f.country):'All locations')+pick('cat','Layers',f.cat||'Attack types')+(overview?tool('banklist','Landmark','Browse banks'):tool('banks','Landmark',f.banks?'Show all sectors':'Banks only',f.banks?'on':''))+tool('filters','SlidersHorizontal','Filters','solid',applied?'<b class="badge">'+applied+'</b>':''))
 html('#chips',(!overview&&f.banks?btn('banks','Banks ×')+btn('banklist',icon('Landmark')+' Browse banks'):'')+[...active,...(f.q?['q']:[]),...(preset!=='All time'?['dates']:[])].map(k=>btn('remove:'+k,esc(k==='country'?geo(f.country):k==='dates'?(preset==='Custom dates'?(f.start||'Any')+' – '+(f.end||now()):preset):f[k])+' ×')).join('')+(applied?btn('reset','Reset view'):''))
 $('#toolbar').hidden=$('#chips').hidden=page==='Workspace'
 $('#hero').classList.toggle('behind',!overview)
 $('#hero').inert=!overview
 $('#ticker').hidden=!overview
 document.body.classList.toggle('withTicker',overview)
 if(!overview)html('#below','')
 else html('#page','')
 $('#below').hidden=!overview;$('#page').hidden=overview
 if(overview){
 if(!preserveReplay)mapData()
 const located=f.q?.trim()&&Object.keys(counts).length===1?Object.keys(counts)[0]:''
 const target=located||f.country
 if(!preserveReplay&&focus!==target){focus=target;send('focus',focus)}
 const locationLabel=f.country?geo(f.country):f.region
 const heading=locationLabel?`<h1>${esc(locationLabel)}</h1>`:'<h1 class="sr">Financial incidents</h1>'
 html('#summary',heading+`<div class="big">${fmt(total(filtered))}</div><div class="dim">${metric==='Reports'?'Linked reports':'Reported incidents'}</div><div class="stats">${btn('country','<b>'+Object.keys(counts).length+'</b>'+icon('Earth',15)+'Countries')}${btn('banklist','<b>'+Object.keys(tally('org')).length+'</b>'+icon('Landmark',15)+'Targets')}</div>`+btn('method',icon('Info',14)+' '+(preset==='All time'?'All time · Since 2007':preset==='AI era'?'Since 30 Nov 2022 · AI era':'Selected coverage')+'<br>Public reports · Coverage varies','note')+`<div class="legend"><div class="eyebrow">${metric} per country</div><div class="scale"></div><div class="line"><span>1–3</span><span>4–9</span><span>10–24</span><span>25+</span></div></div>`)
 animateCount();html('.legend','<div id="heatScale" role="group"><span>1–3</span><span>4–9</span><span>10–24</span><span>25+</span></div><div id="homeProjection">'+globeForecast()+'</div>'+indexBadge())
 latestPanel(!sync)
 html('#below',board.draw()+lab.ribbon()+(filtered.length?intelligence()+impact()+charts():empty()))
 controls()
 if(!preserveReplay)$('#replaySlot').innerHTML=timeline()
 }else showPage()
}
let streamMode='all'
const cards=reportCards({btn,esc,geo,flag,icon,reportBadge:r=>reportBadge(r),time,external:(...args)=>external(...args)})
const currentReports=(archive=false)=>liveReports(data.updates||[],news,f,C,fields,archive,Date.now(),background)
const authorBadge=r=>r?.verifiedSource?'<span class="wireBadge byline" title="Author matched by Bankrupt.exe. The report is assessed separately.">Verified source · @'+esc(r.verifiedSource)+'</span>':''
const reportBadge=r=>r.item?.reportedOnly?'<span class="wireBadge" title="Included in reported incidents. Awaiting independent confirmation.">Reported</span>':r.unconfirmed?'<span class="wireBadge" title="Awaiting independent confirmation">Early report</span>':'<span class="wireBadge known">'+esc(r.label||r.item?.confidence||'Report')+'</span>'
const sourceLinks=r=>(r.references||[]).map(x=>external(x.link,x.source)).join(' ')
const embedButton=r=>postId(r.link)?btn('readx:'+postId(r.link),'Read post','link'):''
function moreSources(r){
 const rest=(r.also||[]).map(x=>'<div>'+time(x.date)+' '+external(x.link,x.source)+' '+embedButton(x)+'</div>').join('')
 return (rest?'<details class="moreSources"><summary>'+r.also.length+' more on this topic</summary>'+rest+'</details>':'')
}
function storyLinks(r){
 return '<div class="storyLinks">'+external(r.link,r.social?'Open on X':r.source||'Read source')+(r.item?.reportedOnly?btn('detail:'+r.id,'Incident details','link'):embedButton(r))+sourceLinks(r)+'</div>'+moreSources(r)
}
function collectionLinks(r,open=false){
 const group=[r,...r.collection]
 return '<details class="moreSources"'+(open?' open':'')+'><summary>'+group.length+' reports with this headline</summary><p>These reports may refer to different events.</p>'+
  group.map(x=>'<div>'+time(x.date)+' '+external(x.link,x.source)+' '+embedButton(x)+moreSources(x)+'</div>').join('')+'</details>'
}
function liveStory(r){
 const flags=reportMarkets(r).map(flag).join('')
 if(r.collection)return '<article class="story liveStory">'+reportBadge(r)+'<h2>'+(flags?flags+' ':'')+esc(r.title)+'</h2>'+collectionLinks(r)+'</article>'
 return '<article class="story liveStory"><div class="meta">'+esc(r.source)+' · '+time(r.date)+' '+reportBadge(r)+' '+authorBadge(r)+'</div><h2>'+(flags?flags+' ':'')+esc(r.title)+'</h2>'+(r.detail?'<p>'+esc(r.detail)+'</p>':'')+storyLinks(r)+'</article>'
}
function readPost(id){
 if(!/^\d{1,22}$/.test(id))return
 const incident=news.find(p=>p.item?.reportedOnly&&postId(p.link)===id)
 if(incident)return detail(incident.item)
 const r=currentReports(true).find(p=>[p,...p.also,...p.references||[]].some(x=>postId(x.link)===id))
 if(!r)return
 const src=[r,...r.also,...r.references||[]].find(x=>postId(x.link)===id)
 modal(r.title,reportBadge(r)+' '+authorBadge(src)+' '+external(src.link,'Open original on X')+
  '<iframe title="Original X post" class="wireEmbed" referrerpolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox" src="https://platform.twitter.com/embed/Tweet.html?theme=dark&amp;dnt=true&amp;id='+id+'"></iframe>'+
  (r.detail?'<p>'+esc(r.detail)+'</p>':'')+storyLinks(r))
}
let wireGroups=new Map()
function caseReports(){
 return filtered.filter(r=>r.coverage==='Feed'&&r.reports.length)
 .flatMap(r=>r.reportedOnly?r.reports.map(p=>({...p,item:r,id:r.id})):
  {...r.reports[0],label:r.confidence==='Verified'||(r.aggregate&&r.confidence==='Reported')?r.confidence:r.reports[0].date!==all.find(x=>x.id===r.id)?.reports.at(-1)?.date?'Update':r.confidence,item:r,id:r.id})
}
function markerReports(){
 return mergeCoverage(caseReports(),currentReports(true)).filter(r=>!r.item||r.item.reportedOnly)
}
// Keep the cue outside the globe's wheel and touch surface.
const wire=$('#ticker')
function syncScrollCue(){wire.classList.toggle('pastTop',window.scrollY>36)}
window.addEventListener('scroll',syncScrollCue,{passive:true})
syncScrollCue()
let tickerStopped=reduced,tickerKey=''
function ticker(records,early){
 const items=mergeCoverage(records,early).filter(r=>r.link&&r.bank!==false&&(r.item||r.bank)&&!r.pendingDetails&&!r.collection&&r.title&&!/^Banking ·/.test(r.title)&&Date.now()-Date.parse(r.date)<864e5)
  .sort((a,b)=>b.date.localeCompare(a.date)).slice(0,12)
 const key=JSON.stringify(items.map(r=>[r.link,r.title]))
 if(tickerKey===key)return
 tickerKey=key
 const strip=items.map(r=>{
  const action=r.item?'detail:'+r.id:postId(r.link)?'readx:'+postId(r.link):'wire:'+encodeURIComponent(r.link)
  return btn(action,'<small>'+r.date.slice(11,16)+' UTC</small>'+flag(r.cc||r.item?.c[0])+' '+(r.item?.reportedOnly?'<em>Reported</em> ':r.unconfirmed?'<em>Early report</em> ':'')+esc(r.title),'tickerItem')
 }).join('')||'<span>No bank reports in the last 24 hours for this view.</span>'
 html('#ticker',btn('go:News',icon('Radio',16)+'<span>Bank wire</span>','tickerName')+
  '<div class="tickerWindow"><div class="tickerTrack" style="--travel:'+Math.max(22,items.length*8)+'s"><div>'+strip+'</div><div aria-hidden="true">'+strip.replaceAll('<button ','<button tabindex="-1" ')+'</div></div></div>'+
  tool('tickerPause',tickerStopped?'Play':'Pause',tickerStopped?'Play headlines':'Pause headlines')+
  '<button type="button" id="scrollCue" data-a="scrollMore" data-hint="Scroll down to more dashboard data" aria-label="Scroll for more dashboard data">'+
  '<span>Scroll<span> for more</span></span><i>'+icon('ChevronDown',16)+icon('ChevronDown',16)+'</i></button>')
 $('#ticker').classList.toggle('stopped',tickerStopped)
 $('#ticker').classList.toggle('quiet',!items.length)
}
// Count the same additional coverage that the incident dialog can open.
function relatedSources(r,feed){
 return mergeCoverage((r.reports||[]).map(p=>({...p,item:r})),feed)
  .filter(p=>p.item===r).flatMap(p=>p.also||[]).filter(p=>p.item!==r)
}
function latestPanel(preserve=false){
 const before=$('#latest .streamList')
 const top=preserve?before?.scrollTop||0:0
 const anchor=top>0?[...before.children].find(n=>n.getBoundingClientRect().bottom>before.getBoundingClientRect().top):null
 const offset=anchor?anchor.getBoundingClientRect().top-before.getBoundingClientRect().top:0
 const active=document.activeElement
 const key=preserve&&before?.contains(active)?active.closest('.wireItem')?.dataset.key:null
 const records=caseReports()
 const early=currentReports().filter(r=>!r.pendingDetails)
 ticker(records,early)
 const entries=foldHeadlines((streamMode==='x'?socialReports(mergeCoverage(records.filter(r=>r.item.reportedOnly&&Date.now()-Date.parse(r.date)<864e5),early)):mergeCoverage(records,streamMode==='cases'?[]:early))
 .sort((a,b)=>Date.parse(b.date)-Date.parse(a.date)))
 wireGroups=new Map(entries.filter(r=>r.collection).map(r=>[r.link,r]))
 if(streamMode!=='x'&&entries.length<4){
  const seen=new Set(records.map(r=>r.id))
  for(const r of [...filtered].filter(r=>!seen.has(r.id)).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,4-entries.length))
   entries.push({id:r.id,title:r.title,date:r.date,item:r})
 }
 const rows=cards.rows(entries.map(r=>{
  const id=postId(r.link)
  const cardAction=r.collection?'collection:'+encodeURIComponent(r.link):r.id?'detail:'+r.id:id?'readx:'+id:'wire:'+encodeURIComponent(r.link)
  return {...r,cardAction,...(r.item&&!r.item.reportedOnly?{also:relatedSources(r.item,early)}:{})}
 }),preserve)
 const tabs=[['all','All'],['x','X posts'],['cases','Incidents']].map(([k,v])=>'<button data-a="stream:'+k+'" aria-pressed="'+(streamMode===k)+'">'+v+'</button>').join('')
 const markup='<div class="line"><h2>Latest reports</h2><div class="row">'+tool('banklist','Search','Find a bank')+tool('desk:brief','Newspaper','Daily briefing')+'</div></div>'+
  '<div class="streamTabs" role="group" aria-label="Report sources">'+tabs+'</div>'+
  (records.some(r=>r.item.reportedOnly&&r.item.c.length)||streamMode!=='cases'&&early.some(r=>r.cc)?'<div class="pinLegend">'+icon('Radio',14)+' Amber markers open reports</div>':'')+
  '<div class="streamList" tabindex="0" role="region" aria-label="Latest reports, newest first">'+(rows||(streamMode==='x'?'<p>No matching X reports in the last 24 hours.</p>':empty()))+'</div>'+
  btn(streamMode==='cases'?'go:Incidents':'fullfeed', (streamMode==='cases'?'All incidents':streamMode==='x'?'More social posts':'All news and sources')+' '+icon('ArrowRight',16),'more')
 html('#latest',markup)
 const list=$('#latest .streamList')
 list.scrollTop=top
 if(anchor?.dataset.key){
  const row=[...list.children].find(x=>x.dataset.key===anchor.dataset.key)
  if(row)list.scrollTop+=row.getBoundingClientRect().top-list.getBoundingClientRect().top-offset
 }
 if(key&&!active.isConnected){
  const row=[...list.children].find(x=>x.dataset.key===key)
  row?.querySelector(active.tagName==='A'?'a':active.matches('.extraSources')?'.extraSources':active.matches('.wireToggle')?'.wireToggle':active.matches('.wireGo')?'.wireGo':'.wireTitle')?.focus({preventScroll:true})
 }
}
function report(p,d,global=false){
 const k=!global&&f.country&&p.item?.c.includes(f.country)?f.country:p.item?.c[0]
 return btn(p.id?'detail:'+p.id:'news:'+news.indexOf(p),'<strong>'+(p.item&&isTracked(p.item)?icon('Landmark',15)+' ':'')+esc(p.title)+'</strong><div class="meta">'+(k?flag(k)+' '+esc(geo(k)):p.item?'Unlocated':esc(p.source?.includes('Bluesky')?'Bluesky post':p.source||'Unlocated'))+' '+(p.update?'<span class="tag">Update</span>':tag(p.item))+' '+(p.date?time(p.date):'<small>'+esc(d||'Undated')+'</small>')+'</div>','report')
}
const tag=r=>r?.reportedOnly?reportBadge({item:r}):'<span class="tag '+(r?.confidence||'')+'">'+(r?.confidence||'News')+'</span>'
const empty=()=>'<div class="empty"><h3>No matching records</h3><p>Try a wider date range or clear the filters.</p>'+btn('clear','Show all time','pill')+'</div>'
function controls(){
 html('#tools',mapTool('world','Earth','Reset','Reset the globe and clear the selected location')+
  mapTool('plus','Plus','Zoom in','Move closer to the selected area')+mapTool('minus','Minus','Zoom out','View a wider area of the globe')+
  mapTool('spin','Rotate3d',spin?'Stop':'Rotate',spin?'Stop the globe from rotating':'Rotate the globe automatically',spin)+mapTool('full','Maximize','Fullscreen','Enter or exit the fullscreen map'))
 const scale=$('#heatScale')
 if(scale){
  scale.hidden=mode!==HEATMAP&&mode!==6
  scale.classList.toggle('riskScale',mode===6)
  scale.innerHTML=(mode===6?['Quiet','Observed','Elevated','High']:['1–3','4–9','10–24','25+']).map(t=>'<span>'+t+'</span>').join('')
  scale.setAttribute('aria-label',mode===6?'Country reporting outlook':metric+' per country')
 }
 $('#hero').classList.toggle('riskOn',mode===6)
 if($('#riskCaption'))$('#riskCaption').hidden=mode!==6
 const layers=[
  ['Activity','Signals','Show incident signals with day and night lighting'],['Mountain','Terrain','Show mountains and land features'],
  ['Satellite','Satellite','Explore satellite imagery down to street level'],['Grid3X3','Wire','View the globe as a wireframe'],
  ['Flame','Heat','See where incidents are concentrated'],['Moon','Night','View the globe with city lights at night'],['Telescope','Outlook','Show the reporting outlook by country for the next 7 days']
 ]
 slideSelection($('#modes'),'.on',()=>html('#modes',layers.map(([symbol,name,hint],i)=>mapTool('mode:'+i,symbol,name,hint,mode===i)).join('')))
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
 return a.map(([v,n])=>{const label=k==='country'?geo(v):v;return btn(k==='org'?'target:'+encodeURIComponent(v):'set:'+k+'='+v,'<span>'+esc(label)+'</span><div><i style="width:'+n/a[0][1]*100+'%"></i></div><small>'+fmt(n)+'</small>','bar',label+' · '+n+' / '+s)}).join('')||(k==='org'?'<p>No institution named.</p>':'<p>No country identified.</p>')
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
const shortDay=iso=>new Date(iso+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'})
const projectionPeriod=p=>shortDay(p.from)+' – '+shortDay(p.through)+' '+p.through.slice(0,4)+' UTC'
const projected=()=>data.forecast?.from===now()?data.forecast:{reason:'Waiting for the latest worldwide data.'}
function globeForecast(){
 const p=projected()
 const values=p.reason?'<span class="fcWait">'+esc(p.reason)+'</span>':
 '<span class="homeNumbers"><span>Today <b>'+p.daily.toFixed(1)+'</b></span><span>7 days <b>≈ '+p.estimate+'</b></span></span>'
 return btn('go:Outlook','<span class="homeForecastTitle">'+icon('Telescope',16)+' Daily forecast '+icon('ChevronRight',15)+'</span>'+values+'<small>Worldwide · Provisional</small>','homeForecast')
}
const methods={average:'seven-day average',recent:'exponentially weighted average of the last 14 days',fortnight:'14-day average',weekday:'blend of the last week and four matching weekdays'}
function forecastMethod(p){
 const day=p.dayModel?.method||'average',week=p.weekModel?.method||'average'
 if(day===week)return 'Both estimates use the '+methods[day]+'.'
 return 'Daily method · '+methods[day]+'. Weekly method · '+methods[week]+'.'
}
function projectionText(p){
 if(p.reason)return p.reason
 return 'Worldwide · '+shortDay(p.from)+' UTC · Today’s projected pace is '+p.daily.toFixed(1)+' newly reported banking incidents per day. About '+p.estimate+' would be reported over seven days ('+projectionPeriod(p)+'). Reporting volume only · provisional.'
}
function dailyHistory(p){
 const history=p.history||[]
 return '<details class="fcHistory"><summary>Daily forecasts vs. first reports</summary>'+(history.length?
 '<table><thead><tr><th>Day · UTC</th><th>Forecast</th><th>Reported</th></tr></thead><tbody>'+history.map(h=>'<tr><td>'+shortDay(h.date)+'</td><td>'+h.estimate.toFixed(1)+'</td><td>'+(h.observed??'No coverage')+'</td></tr>').join('')+'</tbody></table><p>Past seven days with saved estimates. Reported counts can change as new sources arrive.</p>':
 '<p>The first comparison will appear after a full UTC day closes. Earlier estimates are never reconstructed.</p>')+'</details>'
}
function forecastView(){
 const p=projected()
 if(p.reason)return '<section class="card forecast"><div class="eyebrow">Worldwide · Daily forecast</div><p>'+esc(p.reason)+'</p>'+dailyHistory(p)+'</section>'
 const included=new Set(p.incidentIds)
 const evidence=banksNow().filter(r=>r.coverage==='Feed'&&included.has(r.id))
 const peak=Math.max(...p.days.map(d=>d.count))
 const bars=p.days.map(d=>`<div title="${esc(d.date)} · ${d.count} first reports"><b>${d.count}</b><i style="height:${Math.max(2,86*d.count/peak)}px"></i><small>${shortDay(d.date)}${d.active?'':'*'}</small></div>`).join('')
 const audit=p.meanAbsoluteError===null?'There are too few comparable weeks to measure typical error.':'Across '+p.comparisons+' historical comparisons, the average absolute error was '+p.meanAbsoluteError+' incidents per week. This uses today’s snapshot and may include late reports.'
 return `<section class="card forecast">
 <div class="fcHead"><div class="eyebrow">${icon('Telescope')} Worldwide · Daily forecast</div><span>Provisional</span></div>
 <div class="fcBody"><div>
 <h2>Newly reported banking incidents</h2>
 <div class="fcTotals"><div><small>Today · ${shortDay(p.from)}</small><div class="fcNumber">${p.daily.toFixed(1)}</div></div>
 <div><small>Next 7 days</small><div class="fcNumber">≈ ${p.estimate}</div></div></div>
 <small>${projectionPeriod(p)} · Includes today</small>
 <p>${forecastMethod(p)} Reports can arrive late or in batches.</p>
 <div class="fcAction">${btn('explainForecast',icon('MessagesSquare')+' Explain forecast','fcAsk')}<small>Updates daily at 00:00 UTC</small></div></div>
 <div class="fcChart"><strong>First reports by day</strong><div class="fcBars">${bars}</div>
 <small>${p.coverage} of 7 days with feed articles · UTC${p.coverage<7?' · * No new feed articles':''}</small></div></div>
 <div class="fcFoot"><div><strong>How sensitive is the seven-day average?</strong>
 <p>Using the six remaining days to estimate a full week gives <b>${p.omitBusiest}</b> without the busiest day and <b>${p.omitQuietest}</b> without the quietest. The actual count can fall outside these scenarios.</p></div>
 <div><strong>Coverage and limits</strong><p>${audit} Counts use one first publication per incident across all banks, regardless of page filters. The forecast cannot identify future victims.</p></div></div>
 <details><summary>How the forecast model is chosen</summary><p>We test earlier dates using the data now available for preceding days. We compare a seven-day average with estimates that give more weight to recent days, combine matching weekdays or use a longer window. A switch requires at least 10% lower average absolute error over 14 daily or four weekly comparisons. Late publications can change these comparisons.</p><p>${p.dayModel?.error!=null?'Daily test · '+p.dayModel.comparisons+' days · '+p.dayModel.error+' reports average absolute error.':'Too few comparable days to assess daily accuracy.'}</p></details>
 ${dailyHistory(p)}
 <details><summary>Review supporting incidents (${evidence.length})</summary>${listRows(evidence)}</details>
 </section>`
}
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
 if(page==='Analytics'){actions=['Incidents','Reports'].map(x=>tool('metric:'+x,x==='Incidents'?'Shield':'Newspaper',x,metric===x?'on':'')).join('');body=board.draw()+intelligence()+'<p>Reports counts linked feed publications only. Country totals can overlap. Dates use archive starts or feed publications.</p>'+(items.length?charts():empty())}
 if(page==='Insights')body=lab.render('patterns')+(items.length?['country','sector','cat','actor'].map(k=>insight(k)+'<br>').join('')+'<p>Base period '+esc(f.start||'All time')+' through '+esc(f.end||now())+'. See Analytics for worldwide bank activity over comparable time windows.</p>':empty())
 if(page==='Outlook')body=forecastView()+outlook
 if(page==='Workspace'){body=desk.render();actions=tool('hub:watch','Bookmark','Manage watchlist')}
 if(page==='Incidents'||page==='News'){
 const isNews=page==='News'
 if(isNews){
 actions=tool('articles','Newspaper','Latest news',!posts?'on':'')+tool('posts','Radio','Social posts',posts?'on':'')
 const live=currentReports(true)
 const social=socialReports(mergeCoverage(visible.filter(r=>r.item?.reportedOnly),live))
 const bluesky=(data.posts||[]).map(p=>({...p,article:visible.find(n=>n.link===p.link)})).filter(p=>p.article)
 items=foldHeadlines((posts?[...social,...bluesky]:mergeCoverage(visible,live)).sort((a,b)=>b.date.localeCompare(a.date)))
 body=btn('hub:watchdesk',icon('Radio')+' Service watch · Bank notices and service updates','chip')+'<p>'+(posts?'Selected X reports and publisher posts on Bluesky.':'Latest reporting and selected X updates.')+' Cases labeled Reported count once. Early reports and context alone do not change incident totals.</p>'
 }else{
 actions='<select id="sort" aria-label="Sort incidents">'+['Newest','Oldest','Organization'].map(v=>'<option '+(sort===v?'selected':'')+'>'+v+'</option>').join('')+'</select>'
 items=[...filtered].sort((a,b)=>sort==='Organization'?a.org.localeCompare(b.org):sort==='Newest'?b.date.localeCompare(a.date):a.date.localeCompare(b.date))
 body='<p>Archive start dates · feed publication dates · '+fmt(items.length)+' incidents</p>'
 }
 pg=Math.min(pg,Math.max(0,Math.ceil(items.length/12)-1))
 body+='<div class="card" style="margin-top:18px">'+items.slice(pg*12,pg*12+12).map(r=>{
 if(!isNews)return btn('detail:'+r.id,'<small>'+esc(r.period||r.date||'Undated')+'</small><span>'+esc(r.title)+'</span><span class="dim">'+esc(r.c.length>1?r.c.length+' countries':locations(r))+'</span><span>'+tag(r)+'</span>'+icon('ChevronRight'),'listrow')
 if(r.social||r.supplement)return liveStory(r)
 const p=r.article||r
 return '<article class="story"><div class="meta">'+esc(posts?'@bleepingcomputer.com':p.source)+' · '+time(r.date)+' '+tag(p.item)+'</div><h2>'+esc(p.title)+'</h2><p>'+esc(brief(p))+'</p>'+external(r.url||r.link,posts?'View post':'Read source')+(posts?external(p.link,'Related article'):'')+(p.id?btn('detail:'+p.id,'Incident details','link'):'')+(p.item&&isTracked(p.item)?relatedMarkup(p.item,esc):'')+moreSources(p)+'</article>'
 }).join('')+(items.length?'<div class="line" style="margin-top:20px">'+(pg?tool('prev','ArrowLeft','Previous'):'<span></span>')+'<small>Page '+(pg+1)+' / '+Math.ceil(items.length/12)+'</small>'+(items.length>12*(pg+1)?tool('next','ArrowRight','Next'):'<span></span>')+'</div>':empty())+'</div>'
 }
 html('#page','<div class="line sectionTitle"><h1>'+page+'</h1><div class="controls">'+actions+tool('go:Overview','X','Return to globe')+'</div></div>'+body)
 if(page==='Workspace')desk.animate()
}
function modal(title,body,drawer=false){
 if(playing)stopReplay()
 const d=$(drawer?'#drawer':'#detail');if(document.fullscreenElement&&!document.fullscreenElement.contains(d))document.fullscreenElement.append(d)
 d.innerHTML='<div class="line"><h2>'+esc(title)+'</h2>'+tool('close','X','Close')+'</div>'+body
 if(!d.open){d.showModal();revealPanel(d)}
 d.scrollTop=0
}
// Only documented relationships. These arcs do not identify attack origins.
function routeFor(r){
 return ({E2773:[['CN','US']],E752:[['VN','PH']]})[r.id]||[]
}
function mapData(){
 if(page!=='Overview')return
 send('risk',Object.fromEntries([...riskByCountry].map(([code,r])=>[code,r.level])))
 send('data',counts);send('links',filtered.flatMap(routeFor))
 send('recent',new Set(filtered.filter(r=>!r.reportedOnly&&r.coverage==='Feed'&&r.reports.length&&Date.now()-Date.parse(all.find(x=>x.id===r.id)?.reports.at(-1)?.date)<864e5).flatMap(r=>r.c)))
 const pins=new Map()
 for(const r of filtered.filter(isTracked).sort((a,b)=>b.date.localeCompare(a.date))){
 if(r.reportedOnly)continue
 for(const k of r.c){
 if(!counts[k])continue
 if(!pins.has(k))pins.set(k,[])
 pins.get(k).push(r)
 }}
 const reports=new Map()
 for(const r of markerReports())for(const cc of reportMarkets(r))if(C[cc])reports.set(cc,'Latest reports · '+geo(cc))
 send('banks',{only:true,reports,community:community.markers(f),pins:new Map([...pins].map(([k,rows])=>[k,bankName(rows[0])+' · '+geo(k)]))})
}
function bankList(k){
 const list=filtered.filter(r=>isTracked(r)&&(!k||r.c.includes(k))).sort((a,b)=>b.date.localeCompare(a.date))
 if(list.length===1)return detail(list[0])
 modal(k?'Institutions · '+geo(k):'Tracked incidents',list.length?'<input id="bankFind" type="search" aria-label="Find a bank or country" placeholder="Find a bank or country…" enterkeyhint="search"><div class="options" id="bankMatches">'+list.map(r=>btn('detail:'+r.id,icon('Landmark')+' '+esc(bankName(r))+'<br><small>'+esc(r.date)+' · '+esc(locations(r))+'</small>')).join('')+'</div>':empty())
 const find=$('#bankFind')
 if(!find)return
 const buttons=[...document.querySelectorAll('#bankMatches button')]
 find.oninput=()=>{
  const q=find.value.trim().toLowerCase()
  buttons.forEach((b,i)=>{b.hidden=!list[i].search.includes(q)})
  const count=buttons.filter(b=>!b.hidden).length
  find.setCustomValidity(count?'':'No bank in these filters matches your search.')
 }
 find.onkeydown=e=>{
  if(e.key==='Enter'&&!e.isComposing){
   const match=buttons.find(b=>!b.hidden)
   if(match)match.click()
   else find.reportValidity()
  }
 }
 find.focus({preventScroll:true})
}
function bankName(r){return r.unnamed?r.title:r.org&&r.org!=='Not available'?r.org.replace(/ and other institutions$/i,''):r.title.match(/(?:[A-Z][a-z]+ ){0,3}Bank(?: of [A-Z][a-z]+)?/)?.[0]||'Bank'}
let disposeBank
function cleanBank(){disposeBank?.();disposeBank=null;$('#detail').classList.remove('bankDialog')}
$('#detail').addEventListener('close',()=>{if($('#detail').open)return;if(inReplay)pinStory();cleanBank()})
function detail(r,related=[]){
 if(!r)return
 clearTimeout(flight);cleanBank()
 const archive=r.coverage==='Archive'
 const building=isBank(r)?explorer.building(r):''

 const picker=related.length>1?'<label class="bankPicker">Bank reports<select id="chooseBank">'+related.map(row=>'<option value="'+esc(row.id)+'" '+(row.id===r.id?'selected':'')+'>'+esc(bankName(row))+' · '+esc(row.date)+'</option>').join('')+'</select></label>':''
 const hud=building?'<aside class="hud"><div class="eyebrow">'+icon('Landmark')+' '+esc(r.c[0]||'—')+'</div><h3>'+esc(r.org==='Not available'?'Unnamed banking institution':r.org)+'</h3>'+explorer.address(r)+[r.cat,r.period||r.date,r.confidence,r.loss,r.records].filter(Boolean).map(v=>'<div>'+esc(v)+'</div>').join('')+'</aside>':''
 const linked=moreSources({also:relatedSources(r,currentReports().filter(p=>!p.pendingDetails))})
 modal(r.title,(building?'<div class="scene">'+building+hud+'</div>':'')+picker+community.tools(r)+linked+(building?bankView.actions(r)+dossier(r)+relatedMarkup(r,esc):'')+'<div class="bodycopy">'+tag(r)+' <small>'+r.id+'</small>'+(building?'':'<p>'+esc(r.impact)+'</p>')+'<dl>'+Object.entries({'Organization':r.org,'Country':locations(r),'Precision':r.c.length?'Country only':'Unknown','Sector':r.sector,'Category':r.cat,'Actor':r.actor,'Motive':r.motive,[r.basis||'Start date']:archive&&!r.published?(r.period||r.date):'','Reported':r.reports[0]?.date||r.published||'','Named group':actor(r),'Publishers':r.publishers,'Assessment':r.evidence,'AI evidence':r.ai||'No explicit evidence coded','Loss / recovery':r.loss,'Affected customers':r.customers?.toLocaleString('en-US'),'Affected records':r.records,'Retrieved':r.reports[0]?.seen}).map(([k,v])=>'<dt>'+k+'</dt><dd>'+esc(v||'Not established')+'</dd>').join('')+'</dl><h3>Sources</h3>'+r.reports.map(p=>'<p>'+external(p.link,p.source)+' · '+time(p.date)+'<br><small>'+esc(p.normalized?p.normalized+' · '+p.title:p.title)+'</small>'+'</p>').join('')+(r.links||[]).map(l=>'<p>'+external(l)+'</p>').join('')+(r.id.startsWith('E')?external('https://zenodo.org/records/14965395','EuRepoC · '+r.id):'')+'</div>')
 if(picker)$('#chooseBank').onchange=e=>detail(related.find(row=>row.id===e.target.value),related)
 if(building){$('#detail').classList.add('bankDialog');disposeBank=explorer.mount($('#detail'),r)}
}
const method=`<div class="bodycopy"><h3>Incident count</h3><p>The total includes bank incidents and reviewed reports involving payment providers, exchanges and other financial institutions. A campaign affecting multiple unnamed firms counts once. Each case counts once across its sources. A reviewed report can count without a named institution or location. It stays labeled Reported until independently verified. Amber markers identify known countries, and unlocated cases have no marker. Select a case to see the sector and evidence.</p><h3>Globe layers</h3><p>Night lights use NASA Black Marble 2016, by Joshua Stevens using Suomi NPP VIIRS data. Populated places are from Natural Earth. Sunlight is an approximate UTC simulation. Capital markers are geographic references. Dashed amber arcs indicate a documented relationship between two affected countries or an institution and its affected operation. They do not show traffic or an attacker’s location.</p><p>Building photos show the credited location. A headquarters or city marker does not establish where an incident happened. Icons come from institution websites where available, with generic symbols elsewhere. Press W for War Room, T for the import log, A for the analyst, / for search or ⌘/Ctrl K for commands.</p><p>30 November 2022 marks the public launch of ${external('https://openai.com/index/chatgpt/','ChatGPT')}. The AI era is a date preset. Only explicit claims appear in the AI subset.</p>
<h3>Reporting trends</h3><p>Worldwide counts use distinct first reports and historical start dates across all filters. A worldwide or regional signal appears at four or more cases in 48 hours, at least twice the prior 28-day rate, with a baseline of at least one event per 48 hours. Sparse archives, new sources and delayed reports can distort comparisons. Signals describe reporting activity and do not predict attacks.</p><p>Amounts include selected reported thefts and initial estimates grouped by currency. Recoveries, demands and approximate economic impact bands are excluded. Records exclude estimates and counts of people. Group names reflect mentions in headlines or linked reporting. Multiple publishers can repeat a single source.</p><p>Selected international headlines are matched against bank names and local incident terms. The English summary is a classification. SEC Item 1.05 filings for selected US issuers appear in News. Filing alone does not establish a direct bank attack.</p><h3>What is counted?</h3><p>The globe and notifications cover tracked financial incidents. The bell uses the first linked report per incident and fills remaining slots with dated archive records. Archive dates may reflect the incident, discovery or disclosure as indicated in the case. Other views retain wider coverage.</p><p>One incident per archive ID or grouped event. Some archive dates are approximate. All time includes undated entries. Feed incidents use publication dates. Boundaries include both UTC calendar dates. News also includes unclassified coverage and follow-ups.</p>
<p>The ${external('https://zenodo.org/records/14965395','EuRepoC Global Dataset v1.3.2')} by Zettl-Schabath et al. covers politically relevant incidents in 2000–2024. Adapted, shortened and regrouped under ${external('https://creativecommons.org/licenses/by-nc/4.0/','CC BY-NC 4.0')}. Selected FBI histories extend the timeline to 1988. A Marks & Spencer update uses the company’s publication date. Selected 2025 and 2026 reports supplement the archive. Additional sources include Banking Dive, Finextra, FinTech Futures, Cyber Security News, Infosecurity Magazine and The Hacker News. Google News search is supplementary and subject to availability. The report panel uses the latest publication per incident. Playback visits dated targets in sequence, skipping gaps. No continuous historical monitoring is implied.</p>
<p>Country centers indicate named targets or organizational bases, never attack origins or street addresses. One event may affect several countries. Heat covers country polygons using the selected metric. Dark land has no matching reports. Bank symbols are country-level controls. Sector, actor and type summarize primary classifications. Missing data is not a measured zero.</p>
<p>Reviewed means archive research. Disclosed indicates reported acknowledgment, Reported indicates public reporting, Claim indicates an allegation. Verified indicates corroborated reporting. Bank disclosure indicates a direct statement from the bank. Reports can still share sources. The assessment and source links appear in each incident. Older automated entries used headline matching. Repeat links and matching titles are combined. Matching organizations are compared by event date, named group and type. Similar reports can merge within 14 to 90 days. Matches can be wrong. Unresolved locations remain unplaced. Mint rings highlight new reports on institution markers within 24 hours.</p>
<p>Bank symbols group reports by country. Photos show documented buildings, with a labeled 3D illustration when no photo is available. Office addresses link to institutional or public records. A published office can differ from the pictured branch. These addresses don’t establish where an incident occurred. Map pins identify buildings or approximate photo locations and do not establish where an incident happened. Scroll or pinch to zoom into satellite imagery. Select Globe to return.</p>
<p>Geography · Natural Earth via world-atlas, ${external('https://github.com/mledoze/countries','world-countries (ODbL)')}. Earth imagery via Three.js examples and WebGL Earth.</p></div>`
function options(k){
 if(k==='country')return ['??',...Object.keys(C).sort((a,b)=>geo(a).localeCompare(geo(b)))]
 if(k==='region')return unique(Object.values(C).map(v=>v[1]))
 if(k==='ai')return ['Explicit','No evidence coded']
 return unique((page==='Overview'?all.filter(isTracked):all).map(r=>r[k]))
}
const fieldName=(k,v)=>k==='country'?geo(v):v
function quick(k){
 const opts=options(k)
 modal(fields[k],'<input type="search" id="find" placeholder="Find '+fields[k].toLowerCase()+'" aria-label="Find option"><div class="options">'+btn('set:'+k+'=','All '+(k==='country'?'locations':fields[k].toLowerCase()+'s'))+opts.map(v=>btn(k==='org'?'target:'+encodeURIComponent(v):'set:'+k+'='+v,esc(fieldName(k,v))+(k==='country'?' · '+(v==='??'?filtered.filter(r=>!r.c.length).length:counts[v]||0):''))).join('')+'</div>',true)
 $('#find').oninput=e=>document.querySelectorAll('.options button').forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(e.target.value.toLowerCase()))
}
function drawer(){
 const choices=Object.entries(fields).map(([k,label])=>'<label>'+label+'<select name="'+k+'"><option value="">All</option>'+options(k).map(v=>'<option value="'+esc(v)+'" '+(f[k]===v?'selected':'')+'>'+esc(fieldName(k,v))+'</option>').join('')+'</select></label>')
 modal('Filters','<form id="form"><div class="controls">'+[['all','All time'],['era','AI era'],['week','7 days'],['month','30 days']].map(([k,t])=>'<button type="button" data-a="preset:'+k+'">'+t+'</button>').join('')+'</div><p class="note">AI era starts with ChatGPT’s public launch on 30 Nov 2022. AI involvement is separate.</p><div class="row">'+['start','end'].map(k=>'<label>'+k.toUpperCase()+' · UTC<input type="date" name="'+k+'" min="1900-01-01" max="'+now()+'" value="'+esc(f[k])+'"></label>').join('')+'</div>'+choices.join('')+'<div class="actions"><button type="button" data-a="clear">Clear all</button><button class="pill solid" id="apply">Apply</button></div></form>',true)
 const form=$('#form'),values=()=>({...f,...Object.fromEntries(new FormData(form))})
 form.oninput=()=>{const b=values(),bad=b.start&&b.end&&b.start>b.end;$('#apply').disabled=!!bad;const list=filter(b);$('#apply').textContent=bad?'Check dates':'Show '+fmt(page==='News'?visible.length:list.length)+' '+(page==='News'?'stories':'incidents');filter(f)}
 form.onsubmit=e=>{e.preventDefault();$('#drawer').close();update(values())};form.oninput()
}
function download(){
 const rows=filtered.flatMap(r=>(metric==='Reports'?r.reports:[null]).map(p=>({id:r.id,title:p?.title||r.title,organization:r.org,countries:locations(r),sector:r.sector,category:r.cat,actor:r.actor,motive:r.motive,confidence:r.confidence,evidence:r.evidence,impact:r.impact,ai:r.ai,loss:r.loss,records:r.records,start:r.coverage==='Archive'&&!r.published?(r.period||r.date):'',date_basis:r.basis||'',published:r.published||p?.date||r.reports.map(x=>x.date).join(' | '),retrieved:p?.seen||r.reports.map(x=>x.seen).join(' | '),references:p?.link||[...r.links,...r.reports.map(x=>x.link)].join(' | '),source:r.id.startsWith('H')?'Primary reference':r.coverage==='Archive'?'EuRepoC CC BY-NC 4.0 https://zenodo.org/records/14965395':'Press'})))
 if(!rows.length)return modal('Export',empty())
 const quote=x=>'"'+String(x??'').replace(/^([\s]*[=+@-])/,"'$1").replaceAll('"','""')+'"'
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+[Object.keys(rows[0]),...rows.map(Object.values)].map(r=>r.map(quote).join(',')).join('\r\n')],{type:'text/csv'}));a.download='Bankrupt.exe-'+metric+'-'+now()+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function globePick(k,pin=false){
 if(mode===6&&!pin&&k!=='list')return board.country(riskByCountry.get(k))
 if(inReplay){
 const items=steps.slice(0,step+1).reverse().filter(r=>r.c.includes(k))
 if(items.length)return visit(items[0],items)
 return
 }
 if(pin==='community')return community.showCountry(k)
 if(pin==='reports'){
  const rows=foldHeadlines(markerReports().filter(r=>reportMarkets(r).includes(k)))
  if(rows.length===1&&rows[0].item)return visit(all.find(r=>r.id===rows[0].id))
  if(rows.length)modal(geo(k)+' · Latest reports','<p>Reported cases count once. Early reports and context are listed separately.</p>'+rows.map(liveStory).join(''))
  return
 }
 if(pin||(k!=='list'&&counts[k])){
 const rows=filtered.filter(r=>isTracked(r)&&(!pin||!r.reportedOnly)&&r.c.includes(k)).sort((a,b)=>b.date.localeCompare(a.date))
 if(rows.length){
  const bank=mode===2&&pin&&explorer.active&&explorer.lookup(rows[0])
  if(bank)return explorer.open({bank})
  return visit(rows[0],rows)
 }
 }
 return setCountry(k)
}
function setCountry(k){if(k==='list')return quick('country');spin=false;send('spin',false);update({country:k,region:''})}
function go(v){if(v!=='Overview')exitSatellite();page=v;pg=0;slideSelection($('#nav'),'.active',()=>render());if(v==='News')refresh();window.scrollTo(0,0)}
document.onclick=e=>{
 const b=e.target.closest('button');if(!b)return
 if(b.dataset.go)return go(b.dataset.go)
 if(!b.dataset.a)return
 const [a,v]=b.dataset.a.split(':'),[k,y]=(v||'').split('=')
 if(a==='observe')return board.inspect(v)
 if(a==='observePeriod'){
  $('#observatory').outerHTML=board.period(+v)
  $('[data-a="observePeriod:'+v+'"]').focus({preventScroll:true});return
 }
 if(a==='outlookPlace')return board.country(riskByCountry.get(v))
 if(a==='wallFull'){
  if(document.fullscreenElement)return document.exitFullscreen()
  return document.documentElement.requestFullscreen?.().catch(()=>{})
 }
 if(a==='showRisk'||a==='mode'&&v==='6'){
  exitSatellite()
  if(page!=='Overview')go('Overview')
  if(inReplay)leaveReplay()
  mode=6;send('mode',mode);controls()
  if(a==='showRisk'){$('#middle').scrollIntoView({block:'center'});send('focus','')}
  return
 }
 if(a==='scrollMore'){
  // On narrow screens the summary and reports follow the map vertically.
  const next=[$('#summary'),$('#latest'),$('#below')].find(el=>el.getBoundingClientRect().top>=innerHeight*.65)||$('#below')
  next.tabIndex=-1
  next.focus({preventScroll:true})
  next.scrollIntoView({block:'start',behavior:reduced?'instant':'smooth'})
  return
 }
 if(a==='tickerPause'){
  tickerStopped=!tickerStopped
  $('#ticker').classList.toggle('stopped',tickerStopped)
  b.outerHTML=tool('tickerPause',tickerStopped?'Play':'Pause',tickerStopped?'Play headlines':'Pause headlines')
  return
 }
 if(a==='stream'){streamMode=v;slideSelection($('#latest'),'.streamTabs [aria-pressed=true]',()=>latestPanel());$('#latest [aria-pressed=true]').focus({preventScroll:true});return}
 if(a==='fullfeed'){posts=streamMode==='x';return go('News')}
 if(a==='readx')return readPost(v)
 if(a==='collection'){
  const r=wireGroups.get(decodeURIComponent(v))
  if(r)modal(r.title,'<section class="liveStory">'+collectionLinks(r,true)+'</section>')
  return
 }
 if(a==='wire'){
  const r=currentReports(true).find(x=>x.link===decodeURIComponent(v))
  if(r)modal('Source report',liveStory(r))
  return
 }
 if(a==='desk')return desk.click(v,b)
 if(a==='showForecast'){hub.close();if(roomItems.length)endRoom();return go('Outlook')}
 if(a==='explainForecast'){openHub('analyst');if(!pending)return ask('Explain today’s daily forecast');return}
 if(a==='hub'){if($('#detail').open)$('#detail').close();if(center.matches(':popover-open'))center.hidePopover();return openHub(v)}
 if(a==='follow')return toggleWatch(decodeURIComponent(v),b)
 if(a==='addWatch')return toggleWatch($('#watchPick').value,b)
 if(a==='group')return openHub('groups',decodeURIComponent(v))
 if(a==='poll')return refresh().then(()=>{if(hub.open&&activePanel==='console')openHub('console')})
 if(a==='detail'&&hub.contains(b))return launchRow(all.find(r=>r.id===v))
 if(a==='prompt'){e.preventDefault();if(!pending){previous='';chatContext=[];return ask(b.textContent)}return}
 if(a==='clearChat'){if(!pending){conversation=[];chatContext=[];previous='';drawChat()}return}
 if(a==='ask'){
 const r=all.find(x=>x.id===v);openHub('analyst')
 chatContext=[v];previous='';$('#question').placeholder='Ask about '+r.org
 conversation.push('<small>Selected · '+esc(r.org)+' · '+esc(evDate(r))+'</small>');drawChat();return
 }
 if(a==='city'){$('#detail').close();if(page!=='Overview')go('Overview');spin=false;send('spin',false);$('#middle').scrollIntoView({block:'center'});setTimeout(()=>send('capital',v),120);return}
 if(a==='leaveReplay')return leaveReplay()
 if(a==='prevEvent')return replayStep(step-1)
 if(a==='nextEvent')return replayStep(step+1)
 if(a==='rewind')return replayStep(0)
 if(a==='speed'){speed=speed===1?2:speed===2?4:speed===4?.5:1;b.innerHTML=speed+'×'+mapWord('Speed');return}
 if(a==='pauseRoom')return pauseRoom()
 if(a==='nextRoom'){if(roomPaused){roomPaused=false;$('[data-a="pauseRoom"]').outerHTML=tool('pauseRoom','Pause','Pause tour')}return roomStep()}
 if(a==='endRoom')return endRoom()
 if(a==='roomCase')return launchRow(all.find(r=>r.id===v))
 if(a==='target'){$('#search').value=decodeURIComponent(v);return update({q:decodeURIComponent(v)})}
 if(a==='history'){historyOpen=!historyOpen;updateCenter();center.scrollTop=0;return}
 if(a==='sound'){
 audio??=new AudioContext();audio.resume();sound=!sound;chime();updateCenter();return
 }
 if(a==='dismiss')return notice.replaceChildren()
 if(a==='arrival'){notice.replaceChildren();return visit(all.find(r=>r.id===v))}
 if(a==='event'||a==='replayDetail')return visit(steps[step])
 if(a==='replay'){
 if(playing)return stopReplay()
 spin=false;send('spin',false);controls()
 playing=true
 if(!inReplay||replayFinished)seek(0)
 else {pinStory();guide.play()}
 b.innerHTML=icon('Pause')+mapWord('Pause');b.dataset.hint='Pause the incident timeline';b.setAttribute('aria-label',b.dataset.hint)
 return
 }
 if(a==='banks')return update({banks:f.banks?'':'1'})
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
 if(a==='reset'||a==='clear'){document.querySelectorAll('dialog').forEach(d=>d.close());metric='Incidents';return update({},true)}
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
 if(explorer.active&&a==='world')explorer.reset()
 if(explorer.active&&a==='mode'&&v!=='2')exitSatellite()
 if(a==='world'){setCountry('');send('focus','');return}
 if(a==='plus'||a==='minus'){if(playing)stopReplay();send('zoom',a==='plus'?1.3:1/1.3)}
 if(a==='spin'){if(inReplay)leaveReplay();send('spin',spin=!spin)}
 if(a==='full'){if(!$('#hero').requestFullscreen)return $('#hero').classList.toggle('expanded');return document.fullscreenElement?document.exitFullscreen():$('#hero').requestFullscreen()}
 if(a==='satellite'||a==='mode'&&v==='2')return satellite()
 if(a==='mode')send('mode',mode=+v)
 if(['mode','spin'].includes(a)){controls();document.querySelector('[data-a="'+b.dataset.a+'"]')?.focus({preventScroll:true})}
}
document.oninput=e=>{if(e.target.id==='commands')return commands(e.target.value);if(e.target.closest('#periods'))return compare();if(e.target.id==='scrub'){stopReplay();spin=false;send('spin',false);controls();return seek(+e.target.value)};if(e.target.id==='search')update({q:e.target.value})}
document.onchange=e=>{
 if(e.target.id==='replayDays'){
  replayDays=+e.target.value
  clearReplay();mapData();send('focus',f.country)
  html('#replaySlot',timeline());$('#replayDays').focus({preventScroll:true});return
 }
 if(desk.change(e.target))return;if(e.target.id==='sort'){sort=e.target.value;pg=0;showPage()}}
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
// Backdrop dismissal for every native dialog, including dynamic profile sheets.
// Both ends of the gesture must land outside the same dialog.
let outside,pageOutside=false
function backdrop(e){
 const d=e.target
 if(!(d instanceof HTMLDialogElement)||!d.open)return
 const rect=d.getBoundingClientRect()
 if(e.clientX<rect.left||e.clientX>=rect.right||e.clientY<rect.top||e.clientY>=rect.bottom)return d
}
function gutter(e){
 if(page==='Overview'||e.target!==$('#page'))return false
 const rect=e.target.getBoundingClientRect(),pad=parseFloat(getComputedStyle(e.target).paddingLeft)
 return e.clientX<rect.left+pad||e.clientX>rect.right-pad
}
document.addEventListener('pointerdown',e=>{
 outside=e.isPrimary&&e.button===0?backdrop(e):null
 pageOutside=e.isPrimary&&e.button===0&&gutter(e)
},true)
document.addEventListener('pointercancel',()=>{outside=null;pageOutside=false},true)
document.addEventListener('click',e=>{
 const dialog=outside,back=pageOutside&&gutter(e)
 outside=null;pageOutside=false
 if(back){e.stopPropagation();return go('Overview')}
 if(dialog&&dialog===backdrop(e)){
  e.preventDefault();e.stopPropagation()
  if(dialog.requestClose)dialog.requestClose()
  else dialog.close()
 }
},true)
const hint=document.createElement('div');hint.id='hint';hint.hidden=true
if(hint.showPopover)hint.popover='manual'
function hideHint(){if(hint.showPopover&&hint.matches(':popover-open'))hint.hidePopover();hint.hidden=true}
function showHint(e){
 const b=e.target.closest('[data-hint]')
 if(!b||e.pointerType==='touch'||e.type==='focusin'&&b.dataset.hint===b.textContent.trim())return hideHint()
 if(e.type==='pointerover'&&e.relatedTarget instanceof Node&&b.contains(e.relatedTarget)&&!hint.hidden)return
 const parent=b.closest('dialog,[popover]')||document.fullscreenElement||document.body
 if(hint.parentNode!==parent)parent.append(hint)
 hint.textContent=b.dataset.hint;hint.hidden=false
 if(hint.showPopover&&!hint.matches(':popover-open'))hint.showPopover()
 const r=b.getBoundingClientRect()
 hint.style.left=Math.max(6,Math.min(innerWidth-hint.offsetWidth-6,r.left+(r.width-hint.offsetWidth)/2))+'px'
 hint.style.top=Math.max(4,r.bottom+hint.offsetHeight+9<innerHeight?r.bottom+6:r.top-hint.offsetHeight-6)+'px'
}
document.addEventListener('pointerover',showHint);document.addEventListener('focusin',showHint)
document.addEventListener('pointerout',e=>{if(!(e.relatedTarget instanceof Node)||!e.target.closest?.('[data-hint]')?.contains(e.relatedTarget))hideHint()},true)
for(const ev of ['scroll','focusout','pointerdown','keydown'])document.addEventListener(ev,hideHint,true)
async function start(){
 ;[C,archive,seed]=await Promise.all(['countries','archive','seed'].map(x=>get('/'+x+'.json')))
 try{data=JSON.parse(localStorage.desk||'{}')}catch{}
 archive=[...archive,...historical]
 setupCenter();ingest();render(!location.hash);community.install()
 cards.install($('#latest'))
 installChartMotion()
 installGlassLight()
 installMetricMotion(()=>({forecast:projected(),index:indexFor(banksNow())}))
 if(!data.intel?.created&&!data.rows?.length)knownAlerts=undefined
 const revealIncident=id=>{
 if(id){
 const list=banksNow()
 const r=list.find(x=>encodeURIComponent(x.id)===id)||list.find(x=>x.previousIds?.includes(id))
 if(r)detail(r)
 else{html('#toast','This incident is no longer in the current feed.');setTimeout(()=>html('#toast',''),4000)}
 }}
 const showShared=()=>{
  if(location.hash.startsWith('#satellite'))return satellite({bank:explorer.byId(location.hash.split('=')[1])})
  const report=location.hash.match(/^#(?:bank|graph|card)=(R_\d+)$/)
  if(report)return revealIncident(report[1])
  if(bankView.route())return
  if(location.hash.startsWith('#incident='))return revealIncident(location.hash.slice(10))
  const key=location.hash.slice(1)
  if(lab.has(key))openHub(key)
 }
 const initial=refresh()
 window.addEventListener('hashchange',showShared)
 new ResizeObserver(stars).observe($('#hero'))
 $('#exploreMap').innerHTML=icon('Satellite',17)+' Satellite globe'
 send=await globe($('#globe'),C,globePick,(k,e)=>{
 const t=$('#tip');t.hidden=!k;if(!k)return
 t.textContent=geo(k)+' · '+(counts[k]||0)+' '+(counts[k]===1?metric.slice(0,-1):metric).toLowerCase()+(counts[k]?' · View reports':'')
 if(mode===6){
  const risk=riskByCountry.get(k)
  t.textContent=geo(k)+' · '+(risk?risk.label+' · '+Number(risk.expected.toFixed(1))+' projected reports · '+risk.confidence+' confidence':'Insufficient coverage')
 }
 t.style.left=Math.min(innerWidth-t.offsetWidth-6,e.clientX+12)+'px';t.style.top=(e.clientY+16)+'px'
 },()=>explorer.blur())
 send('mode',mode)
 initial.finally(showShared)
 if(inReplay)seek(step)
 else {mapData();if(focus)send('focus',focus)}
}
start().catch(e=>{console.error(e);html('#toast','Some assets failed to load. Reconnect and refresh.')})
let pollCount=0
setInterval(()=>{if(!document.hidden){document.querySelectorAll('[data-time]').forEach(t=>t.textContent=age(t.dataset.time));if(++pollCount%3===0||page==='News'||page==='Overview')refresh()}},10000)
window.addEventListener('online',refresh)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})



document.addEventListener('fullscreenchange',()=>{const root=document.fullscreenElement||document.body;root.append(notice,$('#chatBubble'));if(!document.fullscreenElement)for(const d of document.querySelectorAll('#hero dialog'))document.body.append(d)})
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
 if(copied)button.classList.remove('manual')
 $('#toast').textContent=copied?'Contract address copied':'Address selected · Use Copy'
 clearTimeout(copyTimer)
 copyTimer=setTimeout(()=>{button.classList.remove('copied');$('#toast').textContent=''},2200)
}
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{})
