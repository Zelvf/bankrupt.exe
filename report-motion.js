import {animate} from 'motion/mini'

const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const ease=[.22,1,.36,1]
const play=(el,frames,duration=.32,delay=0)=>{
 if(!reduced.matches&&el?.animate)animate(el,frames,{duration,delay,ease})
}

// Keep one report expanded. A live refresh keeps the reader's chosen story,
// even if newer reports arrive above it. A new filter opens the newest one.
export function reportCards({btn,esc,geo,flag,icon,reportBadge,time,external}){
 let chosen,manual=false
 function rows(entries,preserve){
  if(!preserve||chosen!==null&&!entries.some(r=>(r.id||r.link)===chosen))manual=false
  if(!manual)chosen=entries[0]?.id||entries[0]?.link
  return entries.map((r,i)=>{
   const k=r.cc||r.item?.c[0],key=r.id||r.link,open=key===chosen
   const head=r.headline||r.title
   const action=r.cardAction
   const extra=(r.also?.length||0)+(r.references?.length||0)
   const name=r.source||(r.social?'X':'Source')
   const detail=r.detail||r.item?.impact
   const more=detail&&detail!==head&&!/^not available\.?$/i.test(detail)?'<p>'+esc(detail)+'</p>':''
   const country=r.reportCountries?.length>1?r.reportCountries.map(cc=>flag(cc)+' '+esc(geo(cc))).join(' · '):
    k?flag(k)+' '+esc(geo(k)):'Unlocated'
   const toggle='<button type="button" class="wireToggle" aria-expanded="'+open+'" aria-controls="wireBody'+i+'" aria-label="Report summary · '+esc(head)+'">'+
     '<span>'+country+'</span>'+icon('ChevronDown',15)+'</button>'
   const stamp=Number.isFinite(Date.parse(r.date))?new Date(r.date).toISOString():''
   const when=stamp?'<span class="wireStamp">'+stamp.slice(8,10)+' '+new Date(stamp).toLocaleDateString('en-GB',{month:'short',timeZone:'UTC'})+' · '+stamp.slice(11,16)+' UTC</span>':''
   const info=r.collection?btn(action,(1+r.collection.length)+' reports','extraSources','View reports'):extra?btn(action,'+'+extra,'extraSources','More sources'):''
   const body='<div class="wireExpand" id="wireBody'+i+'"'+(open?'':' inert')+'><div><div class="wireContext">'+more+
    '<div class="wireAction">'+btn(action,(r.collection?'Compare reports':r.id?'View incident':r.social?'Read post':'Read report')+icon('ArrowRight',14),'wireGo')+when+'</div></div></div></div>'
   return '<article class="wireItem'+(open?' isOpen':'')+'" data-key="'+esc(key)+'">'+
     '<div class="wireHead">'+toggle+(r.date?time(r.date):'')+'</div>'+btn(action,esc(head),'wireTitle')+
     '<div class="wireMeta">'+reportBadge(r)+(r.link?external(r.link,name):'')+info+'</div>'+body+'</article>'
  }).join('')
 }
 function change(row,open){
  row.classList.toggle('isOpen',open)
  row.querySelector('.wireToggle').setAttribute('aria-expanded',open)
  row.querySelector('.wireExpand').inert=!open
  if(open)play(row.querySelector('.wireContext'),{opacity:[.15,1],transform:['translateY(-5px)','translateY(0)']},.28,.04)
 }
 function install(root){
  root.addEventListener('click',e=>{
   const control=e.target.closest('.wireToggle')
   if(!control)return
   const row=control.closest('.wireItem'),list=row.parentElement
   const current=list.querySelector('.wireItem.isOpen')
   manual=true
   if(current)change(current,false)
   if(row===current){chosen=null;return}
   chosen=row.dataset.key
   change(row,true)
   // Scroll just this list, never the map or the document.
   const reveal=()=>{
    if(!row.isConnected||!row.classList.contains('isOpen'))return
    const r=row.getBoundingClientRect(),l=list.getBoundingClientRect()
    const dy=Math.min(r.top-l.top-4,Math.max(0,r.bottom-l.bottom+4))
    if(dy)list.scrollBy({top:dy,behavior:reduced.matches?'instant':'smooth'})
   }
   if(reduced.matches)reveal()
   else row.querySelector('.wireExpand').addEventListener('transitionend',reveal,{once:true})
  })
 }
 return {rows,install}
}

// Animate only deliberate navigation. Network polls must not replay entrances.
export function slideSelection(root,selector,draw){
 const from=root.querySelector(selector)?.getBoundingClientRect()
 draw()
 const active=root.querySelector(selector)
 if(reduced.matches||!from||!active)return
 const to=active.getBoundingClientRect()
 if(!from.width||!to.width||Math.abs(from.x-to.x)<1||Math.abs(from.x-to.x)>root.clientWidth)return
 const pill=document.createElement('span')
 pill.className='selectionTrail'
 const box=root.getBoundingClientRect()
 Object.assign(pill.style,{top:to.y-box.y+root.scrollTop+'px',left:to.x-box.x+root.scrollLeft+'px',width:to.width+'px',height:to.height+'px'})
 root.append(pill)
 play(pill,{transform:['translateX('+(from.x-to.x)+'px) scaleX('+(from.width/to.width)+')','translateX(0) scaleX(1)'],opacity:[1,.1]},.36)
 setTimeout(()=>pill.remove(),420)
 if(root.id==='latest'){
  const items=root.querySelectorAll('.wireItem')
  for(const [i,item] of Array.from(items).slice(0,4).entries()){
   play(item,{opacity:[.35,1],transform:['translateY(10px) scale(.98)','none']},.29,i*.035)
  }
 }
}

export function revealPanel(el){
 play(el,{opacity:[.4,1],transform:['translateY(12px) scale(.98)','translateY(0) scale(1)']},.25)
}

// Only paint the hovered control. No animation loop on the map or on touch.
export function installGlassLight(){
 const enabled=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
 const solid=matchMedia('(prefers-reduced-transparency:reduce), (prefers-contrast:more), (forced-colors:active)')
 const controls='#toolbar .namedAction,#nav .namedAction,#dock .namedAction,#tools .tool,#modes .tool,#latest .wireItem,#latest .streamTabs button,#observatory .obTile,#observatory .obTabs button,#summary .stats button,#summary .mmCard'
 let target,frame,x,y
 function reset(){
  if(!target)return
  cancelAnimationFrame(frame)
  target.classList.remove('lensLight')
  target.style.removeProperty('--lens-x')
  target.style.removeProperty('--lens-y')
  target=null
  frame=0
 }
 function paint(){
  frame=0
  if(!target.isConnected||!target.matches(':hover'))return reset()
  const rect=target.getBoundingClientRect()
  if(!rect.width||!rect.height)return reset()
  const percent=n=>Math.round(Math.max(0,Math.min(1,n))*100)+'%'
  target.style.setProperty('--lens-x',percent((x-rect.left)/rect.width))
  target.style.setProperty('--lens-y',percent((y-rect.top)/rect.height))
  target.classList.add('lensLight')
 }
 document.addEventListener('pointermove',e=>{
  if(!enabled.matches||solid.matches||e.pointerType==='touch'||e.buttons)return reset()
  const next=e.target.closest(controls)
  if(target!==next)reset()
  if(!next)return
  target=next
  x=e.clientX
  y=e.clientY
  if(!frame)frame=requestAnimationFrame(paint)
 },{passive:true})
 enabled.addEventListener('change',reset)
 solid.addEventListener('change',reset)
 document.addEventListener('pointerleave',reset)
 document.addEventListener('scroll',reset,{capture:true,passive:true})
 window.addEventListener('blur',reset)
}
