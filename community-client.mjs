import {createCommunity} from './community-panel.mjs'
import {canonicalBank,communityDirectory} from './community-directory.mjs'

export function communityClient({esc,icon,geo,flag,locate,redraw,country}){
 const tab=crypto.randomUUID?.()
 let directory,choices=[],pins=[],active=false,seen=0,pending=false,last=0,serial=0,painted=0
 const $=s=>document.querySelector(s)
 const current=()=>$('#detail[open] .commContext')||$('#orbit .mapCard:not([hidden]) .commContext')
 const cardBank=()=>current()?.dataset.bank||''
 const context=()=>panel.isOpen()?panel.context():{bank:cardBank(),room:''}
 const banks=()=>choices
 function index(rows){
  directory=communityDirectory(rows)
  choices=Array.from(directory.banks,([name,countries])=>({name,countries})).sort((a,b)=>a.name.localeCompare(b.name))
 }
 function apply(state,bank){
  if(!Number.isSafeInteger(state.watching))return
  active=true
  document.body.classList.add('commReady')
  $('#communityBar').hidden=false
  $('#watchingNow').textContent=state.watching.toLocaleString('en-US')+' watching'
  $('#watchingNow').classList.remove('isOffline')
  $('#commUnread').textContent=state.unread||''
  $('#commUnread').hidden=!state.unread
  $('#commInbox').hidden=!state.unread
  $('#commInbox span').textContent=state.unread+' unread community '+(state.unread===1?'alert':'alerts')
  const c=current()
  if(bank&&c?.dataset.bank===bank){
   const n=c.querySelector('.commBankCount')
   if(n)n.textContent=state.bankWatching+' watching'
  }
  if(state.pins&&JSON.stringify(pins)!==JSON.stringify(state.pins)){
   pins=state.pins;redraw()
  }
  const reports=pins.filter(p=>p.bank===c?.dataset.bank)
  if(c?.querySelector('[data-comm="reports"]')){
   const b=c.querySelector('[data-comm="reports"]')
   b.hidden=!reports.length
   b.textContent=reports.length+' community '+(reports.length===1?'report':'reports')
  }
 }
 async function request(input){
  const order=++serial
  const bank=input.bank||((input.room||'').startsWith('bank:')?input.room.slice(5):'')
  const response=await fetch('/api/community',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',
   cache:'no-store',body:JSON.stringify({...input,tab}),signal:AbortSignal.timeout(14000)})
  const data=await response.json().catch(()=>null)
  if(!response.ok||!data)throw Error(data?.error||'Community is offline. Try again shortly.')
  if(order>painted){
   painted=order;apply(data,bank)
  }
  return data
 }
 const panel=createCommunity({request,esc,icon,geo,flag,banks,locate:r=>{panel.close();locate(r)},onChange:()=>queueMicrotask(()=>pulse(true))})
 async function pulse(force=false){
  if(document.hidden||pending||(!force&&Date.now()-last<17500))return
  pending=true
  try{
   const beat=()=>request({action:'pulse',...context()})
   // Two tabs opened at once must see the same initial session cookie.
   if(!active&&navigator.locks)await navigator.locks.request('bankrupt-community-start',beat)
   else await beat()
   seen=Date.now()
  }catch{
   if(active&&Date.now()-seen>50000){
    $('#watchingNow').textContent='Reconnecting'
    $('#watchingNow').classList.add('isOffline')
    document.querySelectorAll('.commBankCount').forEach(el=>el.textContent='')
    if(pins.length){pins=[];redraw()}
   }
  }finally{pending=false;last=Date.now()}
 }
 function leave(){
  if(!active)return
  fetch('/api/community',{method:'POST',headers:{'Content-Type':'application/json'},keepalive:true,body:JSON.stringify({action:'leave',tab})}).catch(()=>{})
 }
 function tools(r,bankName,compact=false){
  const name=canonicalBank(bankName||r?.org,bankName?'':r?.id)
  const bank=directory?.banks.has(name)?name:''
  if(!bank&&!r?.id)return ''
  const cc=directory?.banks.get(bank)?.includes(r?.c?.[0])?r.c[0]:directory?.banks.get(bank)?.[0]||''
  const button=(kind,i,t,room='')=>'<button type="button" data-comm="'+kind+'" data-room="'+esc(room)+'">'+icon(i,15)+esc(t)+'</button>'
  return '<div class="commContext" data-bank="'+esc(bank)+'" data-cc="'+esc(cc)+'">'+
   (bank?'<span class="commBankCount"></span>'+button('chat','MessagesSquare','Bank chat','bank:'+bank)+button('submit','Plus','Report issue')+'<button data-comm="reports" hidden></button>':'')+
   (!compact&&r?.id?button('chat','MessageCircle','Discuss incident','incident:'+r.id):'')+'</div>'
 }
 function markers(filter){
  const groups=new Map()
  if(!active||filter.start||filter.end||filter.cat||filter.actor||filter.motive||filter.ai||filter.coverage)return groups
  for(const r of pins){
   if(filter.country&&r.country!==filter.country)continue
   if(filter.q&&!(r.bank+' '+geo(r.country)).toLowerCase().includes(filter.q.toLowerCase()))continue
   groups.set(r.country,'Community reports · '+geo(r.country))
  }
  return groups
 }
 function install(){
  if(!tab||!['bankruptdotexe.xyz','www.bankruptdotexe.xyz','bankocalypse.opensa.workers.dev','bankrupt-nari-map-preview.opensa.workers.dev','localhost','127.0.0.1','[::1]'].includes(location.hostname))return
  const bar=document.createElement('div')
  bar.id='communityBar';bar.hidden=true
  bar.innerHTML='<button id="watchingNow" data-comm="chat" data-hint="Active browsers on this site in the last 50 seconds. Open global chat."></button>'+
   '<button id="openCommunity" data-comm="reports" data-hint="Browse community reports, join chats and see your alerts">'+icon('Users',16)+'Community<b id="commUnread" hidden></b></button>'+
   '<button id="submitCommunity" data-comm="submit" data-hint="Report a banking problem for review">'+icon('Plus',15)+'Report an incident</button>'
  $('#contract').append(bar)
  $('#alerts').insertAdjacentHTML('beforebegin','<button id="commInbox" data-comm="alerts" hidden>'+icon('MessagesSquare')+'<span></span>'+icon('ArrowRight')+'</button>')
  document.addEventListener('click',e=>{
   const btn=e.target.closest('[data-comm]')
   if(!btn)return
   const row=btn.closest('.commContext')?.dataset
   const room=btn.dataset.room||'global',tab=btn.dataset.comm
   const bank=row?.bank||''
   const cc=row?.cc||(tab==='submit'?country():'')||''
   panel.open({tab,room,bank,country:cc})
  })
  const observer=new MutationObserver(()=>{if(active)pulse(true)})
  observer.observe($('#detail'),{attributes:true,attributeFilter:['open'],childList:true})
  let lastBank=''
  setInterval(()=>{
   if(document.hidden)return
   const next=cardBank()
   if(lastBank!==next){lastBank=next;pulse(true)}
  },900)
  setInterval(()=>{
   if(document.hidden)return
   if(panel.isOpen())panel.refresh()
   else pulse()
  },5000)
  document.addEventListener('visibilitychange',()=>document.hidden?leave():pulse(true))
  window.addEventListener('pageshow',()=>pulse(true))
  window.addEventListener('online',()=>pulse(true))
  pulse(true)
 }
 return {install,index,tools,markers,showCountry:cc=>panel.open({tab:'reports',country:cc})}
}
