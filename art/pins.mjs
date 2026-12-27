import {countryFlag} from './flags.mjs'
import countries from '../public/countries.json' with {type:'json'}
import type from './type.json' with {type:'json'}
const paper='#ebfff5'
const path=(d,fill='none',stroke='none',w=1,extra='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`
const group=(x,y,s)=>`<g transform="translate(${x} ${y})">${s}</g>`
const rect=(x,y,w,h,c,r=0,edge='none',sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${edge}" stroke-width="${sw}"/>`
const dot=(x,y,r,fill,stroke='none',sw=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
const ellipse=(x,y,a,b,c,stroke='none',sw=1)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${stroke}" stroke-width="${sw}"/>`
const width=(s,size,font='Space')=>Math.ceil([...s].reduce((v,c)=>v+(type[font].width[c]||.66),0)*size)
const txt=(s,x,y,size,fill=paper,font='Space',stroke='none',sw=0)=>`<text x="${x}" y="${y}" font-family="Desk${font}" font-size="${size}" text-anchor="middle" fill="${fill}" stroke="${stroke}" stroke-linejoin="round" stroke-width="${sw}">${s}</text>`
const defs=`<defs>
 <filter id="edge" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="2.5"/></filter>
 <linearGradient id="teardrop" x1="0.15" y1="0" x2="0.75" y2="1"><stop stop-color="#ffffff"/><stop offset=".43" stop-color="#e4fff6"/><stop offset=".6" stop-color="#a0f8da"/><stop offset="1" stop-color="#34d194"/></linearGradient>
 <linearGradient id="glass" x1=".5" y1="0" x2=".5" y2="1"><stop stop-color="white" stop-opacity=".38"/><stop offset=".48" stop-color="#c2fff7" stop-opacity=".02"/><stop offset=".95" stop-color="#012220" stop-opacity=".17"/></linearGradient>
 <linearGradient id="panel" x2=".25" y2="1"><stop stop-color="#093a2b"/><stop offset="1" stop-color="#00100e"/></linearGradient>
 <radialGradient id="foot"><stop stop-color="#85fff0" stop-opacity="1"/><stop offset=".5" stop-color="#33ffcc" stop-opacity=".28"/><stop offset="1" stop-color="#17ffc8" stop-opacity="0"/></radialGradient>
 <clipPath id="flag">${dot(0,0,32,'white')}</clipPath>
</defs>`
function flag(cc){
 const fill=countryFlag(cc)
 return `<g clip-path="url(#flag)">${fill}${dot(0,0,32,'url(#glass)')}</g>`+dot(0,0,32,'none','#002d288a',1.75)
}
function pill(name,x,y,outline='#63c69b',size=23){
 const w=width(name,size)+32
 return group(x,y,rect(-w/2-2,-19,w+4,44,'#000f0d88',22)+rect(-w/2,-21,w,42,'url(#panel)',21,outline,1.6)+txt(name,0,8,size))
}
function pin(cc){
 const d='M0 1C-4 -3 -41 -36 -41 -59A41 41 0 1 1 41 -59C41 -36 4 -3 0 1Z'
 const presence=ellipse(0,1,49,23,'url(#foot)')+ellipse(0,1,23,8,'#04382e99','#ccfff3',2)+ellipse(0,1,11,4,'#c9fff1')
 const icon=group(0,4,path(d,'#000f0d99','#00160e',6,'filter="url(#edge)"'))+path(d,'url(#teardrop)','#ebfff7',2.6)+group(0,-59,flag(cc))
 return presence+icon
}

// The pin and caption move together. Displaced pins get a leader to their
// real location. Reserve the whole stack, even when the caption is wider.
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v))
const defaults={left:582,right:1554,top:137,bottom:671}
export function mapCountries(codes){
 return [...new Set(Array.isArray(codes)?codes:[])].filter(cc=>typeof cc==='string'&&Object.hasOwn(countries,cc))
}
function box(p,cx,cy,scale,label,half,name){
 return {...p,cx,cy,scale,label,name,l:cx-half,r:cx+half,t:cy-110*scale,b:cy+(label+28)*scale,
  distance:Math.hypot(cx-p.x,cy-p.ay)}
}
function crosses(p,cx,cy,q){
 const side=(a,b,c,d,e,f)=>(c-a)*(f-b)-(d-b)*(e-a)
 return side(p.x,p.y,cx,cy,q.x,q.y)*side(p.x,p.y,cx,cy,q.cx,q.cy)<0&&
  side(q.x,q.y,q.cx,q.cy,p.x,p.y)*side(q.x,q.y,q.cx,q.cy,cx,cy)<0
}
// For exceptionally long lists, reduce the whole set uniformly rather
// than dropping any market if a crowded region has no free position.
function compact(points,{left,right,top,bottom}){
 let scale=0,columns,rows
 for(let n=1;n<=points.length;n++){
  const s=Math.min((right-left)/(104*n),(bottom-top)/(183*Math.ceil(points.length/n)),.47)
  if(s>scale){scale=s;columns=n;rows=Math.ceil(points.length/n)}
 }
 const slots=Array.from({length:columns*rows},(_,i)=>({
  cx:left+(i%columns+.5)*(right-left)/columns,
  cy:top+(Math.floor(i/columns)+.5)*(bottom-top)/rows+19.5*scale
 }))
 return points.map(p=>{
  const cost=q=>(q.cx-p.x)**2+(q.cy-p.y)**2
  const nearest=slots.reduce((a,b)=>cost(a)<cost(b)?a:b)
  slots.splice(slots.indexOf(nearest),1)
  return box(p,nearest.cx,nearest.cy,scale,43,51*scale,p.cc)
 })
}
export function pinLayout(codes,projection,bounds=defaults){
 const {left,right,top,bottom}=bounds
 const valid=mapCountries(codes)
 const scale=valid.length>14?.47:valid.length>8?.62:valid.length>4?.76:valid.length>3?.9:valid.length===1&&bounds.single?bounds.single:1
 const points=valid.map(cc=>{
  const [name,,,lat,lon]=countries[cc], [x,y]=projection([lon,lat])
  const large=['CN','AU','US','BR','IN','CA','RU','AR'].includes(cc)
  const lift=valid.length>4?13:large?28:cc==='JP'?24:cc==='GR'?14:17
  return {cc,name,x,y,ay:y-lift*scale,lift,large}
 })
 if(points.length>40)return compact(points,bounds)
 const placed=[]
 for(const p of points){
  const {cc,x,y,ay}=p
  const name=points.length>8||width(p.name,24)>191||/[^\x20-\x7e\u00a0-\u024f]/.test(p.name)?cc:p.name
  const label=points.length>4?43:(p.large?81:54)+p.lift
  const half=Math.max(51,width(name,24)/2+21)*scale
  const step=36*scale
  let best
  for(let ring=0;ring<=15;ring++){
   for(let i=-ring;i<=ring;i++)for(let j=-ring;j<=ring;j++){
    if(Math.max(Math.abs(i),Math.abs(j))!==ring)continue
    const cx=clamp(x+i*step,left+half,right-half)
    const cy=clamp(ay+j*step,top+111*scale,bottom-(label+28)*scale)
    const candidate=box(p,cx,cy,scale,label,half,name)
    if(best&&candidate.distance>=best.score)continue
    const {l,r,t,b}=candidate
    if(placed.some(q=>q.r>l&&q.l<r&&q.t<b&&q.b>t))continue
    // Keep a location visible even when a polar or coastal pin is clamped.
    if(Math.abs(x-cx)<half&&(cy>y-8*scale||Math.abs(cy+label*scale-y)<29*scale))continue
    if(points.some(q=>q!==p&&q.x>l-5&&q.x<r+5&&q.y>t-5&&q.y<b+5))continue
    const crossed=placed.some(q=>crosses(p,cx,cy,q))
    const score=candidate.distance+(crossed?80:0)
    if(!best||score<best.score)best={...candidate,score}
   }
   if(best&&best.score<=(ring+1)*step)break
  }
  if(!best)return compact(points,bounds)
  placed.push(best)
 }
 return placed
}
export function flagPins(codes,projection,bounds){
 const pins=pinLayout(codes,projection,bounds)
 if(!pins.length)return ''
 let under='',over=''
 for(const {cc,name,x,y,cx,cy,scale,label,distance} of pins){
  if(distance>9*scale){
   const d=`M${x} ${y}L${cx} ${cy}`
   under+=path(d,'none','#00231ccc',5)+path(d,'none','#b4ffdb',2.1)+dot(x,y,5,'#063029','#e6fff6',2)
  }
  const labelSVG=pill(name,0,label,'#8ce8c4',24)
  over+=group(cx,cy,`<g transform="scale(${scale})">${pin(cc)}${labelSVG}</g>`)
 }
 return defs+under+over
}
