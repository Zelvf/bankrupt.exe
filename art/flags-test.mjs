import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gzipSync} from 'node:zlib'
import {Resvg,initWasm} from '@resvg/resvg-wasm'
import countries from '../public/countries.json' with {type:'json'}
import {countryFlag} from './flags.mjs'

const atlas=readFileSync(new URL('./flags.json',import.meta.url))
const codes=Object.keys(countries).sort()
assert.deepEqual(Object.keys(JSON.parse(atlas)),codes)
assert.ok(gzipSync(atlas).length<100_000)
for(const input of ['__proto__','constructor','ZZ','<script>',null,['JP']])assert.equal(countryFlag(input),'')
await initWasm(await WebAssembly.compile(readFileSync(new URL('../node_modules/@resvg/resvg-wasm/index_bg.wasm',import.meta.url))))
// Render the whole atlas in the same document to catch mask conflicts and
// unsupported primitives. Sample the face independently of the pin border.
const tiles=codes.map((cc,i)=>{
 const art=countryFlag(cc)
 assert.ok(art&&!/\bid=|url\(|href=|<image/.test(art),cc)
 return '<g transform="translate('+(i%16*64+32)+' '+(Math.floor(i/16)*64+32)+')" clip-path="url(#face)">'+art+'</g>'
})
const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024"><defs><clipPath id="face"><circle cx="0" cy="0" r="32"/></clipPath></defs>'+tiles.join('')+'</svg>'
const renderer=new Resvg(svg)
let image
try{
 image=renderer.render()
 const pixels=image.pixels
 function pixel(i,x,y){
  const p=4*((Math.floor(i/16)*64+y)*1024+i%16*64+x)
  return pixels.subarray(p,p+4)
 }
 for(const [i,cc] of codes.entries()){
  const colors=new Set()
  let covered=0
  for(let y=0;y<64;y++)for(let x=0;x<64;x++){
   const [r,g,b,a]=pixel(i,x,y)
   if(a>220){covered++;colors.add((r>>5)*64+(g>>5)*8+(b>>5))}
  }
  assert.equal(pixel(i,0,0)[3],0,cc)
  assert.ok(covered>2700&&covered<3300,cc+' face coverage '+covered)
  assert.ok(colors.size>=2,cc+' missing flag detail')
 }
 const rgb=(cc,x,y)=>Buffer.from(pixel(codes.indexOf(cc),x,y)).toString('hex').slice(0,6)
 assert.equal(rgb('JP',32,32),'d80027')
 assert.equal(rgb('JP',32,10),'eeeeee')
 assert.equal(rgb('CO',32,12),'ffda44')
 assert.equal(rgb('CO',32,40),'0052b4')
 assert.equal(rgb('CO',32,53),'d80027')
 assert.equal(rgb('GR',16,18),'eeeeee')
 assert.equal(rgb('GR',43,17),'0052b4')
 assert.equal(rgb('CN',17,32),'ffda44')
 assert.equal(rgb('CN',32,32),'d80027')
 console.log('Flag rendering passed for '+codes.length+' countries, including XK. Compressed atlas size '+gzipSync(atlas).length+' bytes.')
}finally{image?.free();renderer.free()}
