import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {geoNaturalEarth1} from 'd3-geo'
import {Resvg} from '@resvg/resvg-wasm'
import countries from '../public/countries.json' with {type:'json'}
import {flagPins,pinLayout} from './pins.mjs'
import {renderImage} from './render.mjs'

const projection=geoNaturalEarth1().fitExtent([[585,130],[1560,680]],{type:'Sphere'})
const codes=Object.keys(countries)
const group=['JP','GR','CO']
function check(input,expected=input){
 const pins=pinLayout(input,projection)
 assert.deepEqual(pins.map(p=>p.cc),expected)
 for(const [i,p] of pins.entries()){
  const {cc,x,y,l,r,t,b}=p
  assert.ok(l>=582&&r<=1554&&t>=137&&b<=671,cc+' outside map area')
  const [,,,lat,lon]=countries[cc]
  assert.deepEqual([x,y],projection([lon,lat]))
  for(const q of pins.slice(0,i)){
   assert.ok(q.r<=l||q.l>=r||q.b<=t||q.t>=b,cc+' overlaps '+q.cc)
  }
  if(pins.length===1){
   assert.ok(x<l||x>r||((p.cy<y-7)&&Math.abs(p.cy+p.label-y)>28),cc+' hides its location')
  }
 }
 return pins
}
for(const cc of codes)check([cc])
for(const set of [group,['GB','FR','BE','NL','LU','DE'],['IN','BD','KH','PT'],['FJ','TK','KI','TV'],
 ['IS','GB','RU','US','CA','NZ','AQ'],codes.slice(0,12),codes.slice(0,40),codes])check(set)
const bad=['__proto__','constructor','<script>','ZZ',null,['CN']]
check(['JP',...bad,'JP','GR'],['JP','GR'])
assert.equal(flagPins(bad,projection),'')
assert.equal(flagPins([],projection),'')
assert.deepEqual(check(group).map(p=>[p.name,p.scale,p.distance]),[['Japan',1,0],['Greece',1,0],['Colombia',1,0]])

// Exercise the actual world-card renderer, then inspect pixels in the same
// WASM engine to ensure each clipped face is visible at its intended position.
const wasm=await WebAssembly.compile(readFileSync(new URL('../node_modules/@resvg/resvg-wasm/index_bg.wasm',import.meta.url)))
const data={world:true,layout:0,label:'Sample',stamp:'2026-12-26',dateOnly:true,headline:'Sample report',meta:''}
for(const set of [['CN'],group]){
 const png=Buffer.from(await renderImage(wasm,{...data,codes:set}))
 assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a')
 assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[1600,800])
 const svg=flagPins(set,projection)
 assert.equal((svg.match(/id="flag"/g)||[]).length,1)
 assert.equal((svg.match(/clip-path="url\(#flag\)"/g)||[]).length,set.length)
 const renderer=new Resvg('<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="800">'+svg+'</svg>')
 let image
 try{
  image=renderer.render()
  const rgba=image.pixels
  for(const {cc,cx,cy} of pinLayout(set,projection)){
   const index=4*(Math.round(cy-59)*1600+Math.round(cx))
   const [r,g,b,a]=rgba.subarray(index,index+4)
   assert.ok(a>245,cc+' invisible pin')
   if(cc==='JP'||cc==='CN')assert.ok(r>170&&g<80&&b<100,cc+' missing flag')
  }
 }finally{image?.free();renderer.free()}
}
console.log('Checked pin bounds, collisions and rendering for single and grouped cards across '+codes.length+' country codes.')
