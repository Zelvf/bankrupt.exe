// The overview replaces its contents when filters change. Keep the figures
// and existing actions intact, and decorate only the newly rendered controls.
const q=(root,sel)=>root.querySelector(sel)
const slot=(cls,copy='')=>{
 const el=document.createElement('span')
 el.className=cls
 el.textContent=copy
 return el
}

function historyLine(forecast){
 const days=forecast?.days
 if(forecast?.reason||!Array.isArray(days)||days.length!==7||
  days.some(d=>d.active===false||!Number.isSafeInteger(d.count)||d.count<0||!/^\d{4}-\d\d-\d\d$/.test(d.date)))return
 const max=Math.max(...days.map(d=>d.count),1)
 const points=days.map(({count},i)=>[10+i*24,45-count/max*29])
 const label=d=>new Date(d.date+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'})
 const panel=slot('mmPeek mmHistory')
 const title=slot('mmHeading','First reports')
 title.append(slot('mmDates',label(days[0])+' – '+label(days[6])))
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 svg.setAttribute('viewBox','0 0 164 52')
 svg.setAttribute('aria-hidden','true')
 const shape=(tag,attrs,text)=>{
  const node=document.createElementNS(svg.namespaceURI,tag)
  for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v)
  if(text!==undefined)node.textContent=text
  svg.append(node)
 }
 shape('path',{class:'mmGuides',d:'M2 17H162 M2 31H162 M2 45H162'})
 shape('polyline',{class:'mmTrace',points:points.map(([x,y])=>x+','+y).join(' '),pathLength:1})
 points.forEach(([x,y],i)=>{
  shape('circle',{cx:x,cy:y,r:2.5})
  shape('text',{x,y:y-6,'text-anchor':'middle'},days[i].count)
 })
 panel.append(title,svg)
 return panel
}

function componentBars(index){
 const parts=index?.factors
 if(!Array.isArray(parts)||parts.length!==4||parts.some(x=>!Number.isFinite(x)||x<0)||
    parts.reduce((a,b)=>a+b,0)!==index.score)return
 const panel=slot('mmPeek mmParts')
 const labels=['Frequency','Reach','Severity','Impact']
 for(const [i,n] of parts.entries()){
  const row=slot('mmPart',labels[i])
  const track=slot('mmTrack')
  track.style.setProperty('--fill',n/40*100+'%')
  row.append(track,slot('mmPoints','+'+n))
  panel.append(row)
 }
 return panel
}

export function installMetricMotion(getMetrics=()=>({})){
 const root=document.querySelector('#summary')
 if(!root||root.classList.contains('mmReady'))return
 root.classList.add('mmReady')
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const prior=new Map()
 const entering=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   entering.unobserve(entry.target)
   entry.target.classList.add('mmPlay')
  }
 },{threshold:.3})
 function dismiss(event){
  if(event.key!=='Escape')return
  for(const card of root.querySelectorAll('.mmExpandable:is(:hover,:focus-visible)'))card.classList.add('mmClosed')
 }
 document.addEventListener('keydown',dismiss)

 function decorate(){
  const projection=q(root,'.homeForecast'),badge=q(root,'.indexBadge')
  if(!projection||!badge||projection.classList.contains('mmCard'))return
  entering?.disconnect()
  const {forecast,index}=getMetrics()
  function enrich(button,panel){
   button.classList.add('mmCard')
   if(!panel)return
   // Supplemental previews stay decorative. The underlying buttons still
   // open the full accessible Outlook or the score breakdown.
   panel.setAttribute('aria-hidden','true')
   button.classList.add('mmExpandable')
   button.append(panel)
   const open=()=>button.classList.remove('mmClosed')
   button.addEventListener('pointerenter',open)
   button.addEventListener('focus',open)
   const trace=q(panel,'.mmTrace')
   if(entering&&trace&&!motion.matches&&matchMedia('(max-width:690px)').matches)entering.observe(trace)
  }
  enrich(projection,historyLine(forecast))
  if(!badge.classList.contains('mmCard'))enrich(badge,componentBars(index))
  const dial=q(badge,'.dial')
  if(dial){
   const now=dial.style.getPropertyValue('--score'),from=prior.get('arc')||'0%'
   if(now!==from&&!motion.matches){
    dial.style.setProperty('--mm-start',from)
    dial.classList.add('mmDraw')
   }
   prior.set('arc',now)
  }
  // Never synthesize intermediate numbers or override the main total's counter.
  for(const sel of ['.stats b','.homeNumbers b','.dial b']){
   root.querySelectorAll(sel).forEach((el,i)=>{
    const key=sel+i,value=el.textContent
    if(prior.get(key)!==value&&!motion.matches&&el.animate){
     el.animate([{opacity:.2,transform:'translateY(6px)',color:'#66ffa8'},{opacity:1,transform:'translateY(0)'}],
      {duration:430,delay:i*55,easing:'cubic-bezier(.17,.78,.23,1)',fill:'backwards'})
    }
    prior.set(key,value)
   })
  }
 }
 decorate()
 const updates=new MutationObserver(changes=>{
  if(changes.some(({target})=>target===root||target.id==='homeProjection'))decorate()
 })
 updates.observe(root,{childList:true,subtree:true})
 return ()=>{
  updates.disconnect()
  entering?.disconnect()
  document.removeEventListener('keydown',dismiss)
 }
}
