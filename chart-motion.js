// Use one observer for the dashboard, other tabs and independently scrolling
// dialogs. Don't mutate numeric labels, hit targets or the underlying series.
const columns='.obBars,.chart,.fcBars,.ptChart,.dxSequence'
const charts=columns+',.mixRing,.indexBadge .dial,.obRank,.card .bar,.dxBar,.lossTrack,.swBars,.mmHistory'
const scopes='#below,#page,#summary,dialog'
const clamp=x=>Math.min(1,Math.max(0,x))

export function installChartMotion(){
 if(!window.IntersectionObserver)return
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const seen=new Set(),pending=new Map(),active=new Set()
 let frame=0,lastScroll=-Infinity
 const request=()=>{if(!frame)frame=requestAnimationFrame(tick)}
 const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!pending.has(target))continue
   if(isIntersecting)active.add(target)
   else active.delete(target)
  }
  if(active.size)request()
 })
 function remove(el){
  observer.unobserve(el)
  pending.delete(el)
  active.delete(el)
  el.style.removeProperty('--draw')
 }
 function finish(el,job){
  if(job.key)seen.add(job.key)
  remove(el)
 }
 function tick(now){
  frame=0
  const updates=[]
  for(const el of active){
   const job=pending.get(el)
   if(!el.isConnected||!job){remove(el);continue}
   const rect=el.getBoundingClientRect()
   if(!rect.height||!rect.width)continue
   const dialog=el.closest('dialog')
   const bottom=dialog?dialog.getBoundingClientRect().bottom:innerHeight-(document.body.classList.contains('withTicker')?44:0)
   if(rect.top>=bottom||rect.bottom<0)continue
   const depth=clamp((bottom-rect.top)/Math.max(110,rect.height+55))
   const scrolling=now-lastScroll<125
   if(job.start==null){
    job.start=now
    job.scrolled=scrolling
    job.duration=el.matches('.mixRing,.dial')?1100:el.matches(columns)?880:650
   }
   // Follow scroll depth as a plot enters. On first paint, or when the
   // reader stops halfway, finish the sweep at the actual recorded value.
   const dt=clamp((now-(job.prev??now-16))/70)
   job.prev=now
   if(job.scrolled&&scrolling){
    job.value+=Math.max(0,depth-job.value)*dt
    job.start=now
    job.base=job.value
   }else{
    const elapsed=clamp((now-job.start)/job.duration)
    job.value=1-(1-(job.base||0))*(1-elapsed)**3
   }
   updates.push([el,job])
  }
  for(const [el,job] of updates){
   if(job.value>=.999||job.key&&seen.has(job.key))finish(el,job)
   else {el.style.setProperty('--draw',job.value.toFixed(4));request()}
  }
 }
 function scan(root){
  if(reduced.matches)return
  const counts=new Map()
  for(const el of root.querySelectorAll(charts)){
   if(el.matches('.mmHistory')&&!matchMedia('(max-width:690px)').matches)continue
   const group=el.parentElement?.classList[0]||''
   const kind=group+'/'+el.classList[0]
   const i=counts.get(kind)||0
   counts.set(kind,i+1)
   const period=el.closest('#observatory')?.querySelector('.obTabs [aria-pressed=true]')?.textContent||''
   // Stable slots survive polling and the initial cached-to-live replacement.
   const key=root.matches('dialog')?null:[root.id,kind,i,period].join('/')
   if(pending.has(el)||key&&seen.has(key))continue
   if(el.matches(columns)){
    const n=Math.max(1,el.childElementCount-1)
    Array.from(el.children).forEach((row,i)=>row.style.setProperty('--lag',(.24*i/n).toFixed(4)))
   }
   el.style.setProperty('--draw','0')
   pending.set(el,{key,value:0})
   observer.observe(el)
  }
 }
 function rescan(){
  for(const el of pending.keys())remove(el)
  if(!reduced.matches)document.querySelectorAll(scopes).forEach(scan)
 }
 const mutations=new MutationObserver(records=>{
  const changed=new Set()
  for(const r of records){
   if(!r.addedNodes.length&&!r.removedNodes.length)continue
   if(!r.target.closest?.(scopes))continue
   if([...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1&&(n.matches(charts)||n.querySelector(charts)))){
    changed.add(r.target.closest(scopes))
   }
  }
  if(!changed.size)return
  for(const el of pending.keys())if(!el.isConnected)remove(el)
  changed.forEach(scan)
 })
 const scroll=()=>{lastScroll=performance.now();if(active.size)request()}
 const focus=e=>{
  const el=e.target.closest(charts)
  if(pending.has(el))finish(el,pending.get(el))
 }
 mutations.observe(document.body,{childList:true,subtree:true})
 document.addEventListener('scroll',scroll,{passive:true,capture:true})
 document.addEventListener('focusin',focus)
 window.addEventListener('resize',request)
 reduced.addEventListener('change',rescan)
 rescan()
}
