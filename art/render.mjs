import {layoutFor} from './layout.mjs'
// All illustrations are local. Headline text can never create SVG links, fonts or markup.
import {initWasm,Resvg} from '@resvg/resvg-wasm'
import {geoNaturalEarth1,geoOrthographic,geoPath,geoGraticule10} from 'd3-geo'
import {feature} from 'topojson-client'
import atlas from 'world-atlas/countries-110m.json' with {type:'json'}
import countries from '../public/countries.json' with {type:'json'}
import type from './type.json' with {type:'json'}
import bank from './bank.json' with {type:'json'}

const mint='#77ffc2',paper='#ebfff5',dark='#06231c'
const safe=v=>String(v).replace(/[<>&"']/g,c=>'&#'+c.charCodeAt(0)+';')
const clean=v=>String(v).normalize('NFC').replace(/[–—]/g,'-').replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/\s+/g,' ').trim()
const length=(v,font)=>Array.from(v).reduce((n,c)=>n+(type[font].width[c]||.68),0)
const text=(v,x,y,size,color=paper,font='Space',width=1500,align='start')=>{
 const s=clean(v)
 return '<text x="'+x+'" y="'+y+'" text-anchor="'+align+'" font-family="Desk'+font+'" font-size="'+Math.min(size,width/Math.max(.01,length(s,font))).toFixed(2)+'" fill="'+color+'">'+safe(s)+'</text>'
}
const mono=(v,x,y,size=22,color=mint,w=900,align)=>text(v,x,y,size,color,'Plex',w,align)
function title(v,x,center,w,h,max,color){
 const words=clean(v).split(' ')
 for(let size=max;size>=20;size-=1){
  let lines=[],s=''
  for(const word of words){
   const t=s?s+' '+word:word
   if(s&&length(t,'Space')*size>w){lines.push(s);s=word}else s=t
  }
  if(s)lines.push(s)
  if(size>20&&(lines.length*size*1.11>h||lines.some(l=>length(l,'Space')*size>w)))continue
  return lines.map((l,i)=>text(l,x,center+size*(.34+(i-(lines.length-1)/2)*1.11),size,color,'Space',w)).join('')
 }
}
const line=(x,y,x2,y2,color='#2d6152',thick=1)=>'<path d="M'+x+' '+y+'L'+x2+' '+y2+'" stroke="'+color+'" stroke-width="'+thick+'"/>'
const rect=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
const circle=(x,y,r,c,stroke='none',width=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+stroke+'" stroke-width="'+width+'"/>'
function brand(x,y,c){
 return '<g transform="translate('+x+' '+y+')" stroke="'+c+'" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M1 13L23 1L45 13ZM4 39H42M0 45H46M7 20V33M18 20V33M28 20V33M39 20V33"/></g>'+text('Bankrupt.exe',x+62,y+37,42,c)
}
const defs='<defs><radialGradient id="halo"><stop stop-color="#228064"/><stop offset="1" stop-color="#02110f"/></radialGradient><radialGradient id="sea" cx="33%" cy="26%" r="76%"><stop stop-color="#104638"/><stop offset="1" stop-color="#010c10"/></radialGradient><radialGradient id="shade" cx="44%" cy="43%" r="57%"><stop offset=".32" stop-color="#011c16" stop-opacity="0"/><stop offset=".91" stop-color="#001211" stop-opacity=".84"/><stop offset="1" stop-color="#2ef8a9" stop-opacity=".25"/></radialGradient><pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.15" fill="#76dfad" opacity=".33"/></pattern></defs>'
let land
function globe(codes){
 const [,,,lat=23,lon=16]=countries[codes[0]]||[]
 const ids=codes.map(c=>countries[c]?.[2]).filter(Boolean)
 const x=1266,y=331,r=396
 const projection=geoOrthographic().rotate([-lon,-lat]).scale(r).translate([x,y])
 const path=geoPath(projection).digits(1)
 land??=feature(atlas,atlas.objects.countries).features
 let out=circle(x,y,r+28,'none','#235341')+circle(x,y,r+8,'none','#3a8669')+circle(x,y,r,'url(#sea)')
 for(const f of land){
  const d=path(f)
  if(!d)continue
  out+='<path d="'+d+'" fill="'+(ids.includes(f.id)?mint:'#198460')+'" stroke="#6adeac" stroke-width=".85"/>'
 }
 out+='<path d="'+path(geoGraticule10())+'" fill="none" stroke="#81ffc5" opacity=".28"/>'
 out+=circle(x,y,r,'url(#shade)','#81ffd0',2)
 for(const k of codes){
  const c=countries[k]
  if(!c)continue
  const [cx,cy]=projection([c[4],c[3]])
  if(path({type:'Point',coordinates:[c[4],c[3]]}))out+=circle(cx,cy,32,'none',paper,2)+circle(cx,cy,16,dark,paper,2)+circle(cx,cy,7,mint)
 }
 return out
}
function storyList(d){
 const rows=d.stories,step=rows.length===2?182:132
 return rows.map(({codes,bank,summary},i)=>{
  const top=(rows.length===2?270:242)+i*step
  const name=[codes.join(' / '),bank].filter(Boolean).join('   ·   ')
  return (i?line(55,top-20,530,top-20):'')+
   (name?mono(name,55,top+13,22,mint,472):'')+
   title(summary,54,top+step*.52,483,step-51,rows.length===2?43:34,paper)
 }).join('')+(d.more?mono('+'+d.more+' more in the post',55,650,19,'#a6ccbe',474):'')
}
// Full-world projection keeps every affected region visible, including in multi-country stories.
let atlasLayer
function worldCard(d){
 const projection=geoNaturalEarth1().fitExtent([[585,130],[1560,680]],{type:'Sphere'})
 const path=geoPath(projection).digits(1)
 if(!atlasLayer){
  land??=feature(atlas,atlas.objects.countries).features
  const outlines=land.filter(f=>f.id!=='010').map(f=>[f.id,path(f)])
  const grid='<path d="'+path(geoGraticule10())+'" fill="none" stroke="#215142" opacity=".55"/>'
  const base=outlines.map(([,shape])=>'<path d="'+shape+'" fill="#136044" stroke="#58bc8d" stroke-width="1"/>').join('')
  atlasLayer={grid,base,outlines}
 }
 const ids=new Set(d.codes.map(cc=>countries[cc][2]))
 const names=d.codes.map(cc=>countries[cc][0])
 let map=atlasLayer.grid+atlasLayer.base
 for(const [id,shape] of atlasLayer.outlines)if(ids.has(id))
  map+='<path d="'+shape+'" fill="#61ff89" stroke="#dcffde" stroke-width="2"/>'
 const dots=d.codes.map(cc=>projection([countries[cc][4],countries[cc][3]])),badges=[]
 for(const cc of d.codes){
  const [name,,,lat,lon]=countries[cc],[x,y]=projection([lon,lat])
  map+=circle(x,y,46,'#5dff9533')+circle(x,y,27,'none','#78ffac',2)+circle(x,y,13,'#011c14',paper,3)+circle(x,y,5,'#71ff8e')
  // Pick an unoccupied label position without hiding a nearby country's marker.
  if(d.codes.length<=7){
   const side=x>1270?-1:1,up=y<285?1:-1
   for(const [h,v] of [[1,1],[-1,-1],[1,-1],[-1,1],[0,1.55],[0,-1.55],[1.5,0],[-1.5,0]]){
    const bx=x+side*h*96,by=y+up*v*64
    if(bx<637||bx>1506||by<162||by>646||
      dots.some(([a,b])=>Math.abs(a-bx)<70&&Math.abs(b-by)<47)||
      badges.some(([a,b])=>Math.abs(a-bx)<95&&Math.abs(b-by)<55))continue
    badges.push([bx,by])
    const k=28/Math.hypot(bx-x,by-y)
    map+=line(x+k*(bx-x),y+k*(by-y),bx,by,paper,2)+rect(bx-40,by-21,80,42,'#78ffa7')+mono(cc,bx,by+9,26,'#001810',72,'middle')
    break
   }
  }
 }
 const legend=names.length>5?d.codes.join('  /  '):names.join('  /  ')
 return rect(0,0,1600,800,'#020e0c')+'<g opacity=".42">'+circle(1080,397,652,'url(#halo)')+rect(0,0,1600,800,'url(#dots)')+'</g>'+
  brand(54,43,mint)+mono(d.dateOnly?d.stamp.slice(0,10):d.stamp+' UTC',1544,78,23,paper,440,'end')+line(55,126,1545,126)+
  rect(55,191,11,20,'#6fff92')+mono(d.label.toUpperCase(),82,210,21,mint,500)+
  (d.stories?.length?storyList(d):title(d.headline,53,410,495,308,61,paper)+(d.meta?mono(d.meta,55,632,22,'#a6ccbe',484):''))+
  map+line(55,681,1545,681)+mono('bankruptdotexe.xyz',55,747,24,mint,482)+
  (legend?rect(613,726,18,18,'#70ff95')+text(legend,655,747,32,paper,'Space',884):'')
}
function body(d,i){
 const label=d.label.toUpperCase(),stamp=d.stamp+' UTC',meta=d.meta
 if(i===0){
  let grid=''
  for(let x=760;x<1850;x+=37)grid+=line(x,0,x-215,640,'#285b49')
  for(let y=0;y<700;y+=36)grid+=line(800,y,1600,y,'#285b49')
  return rect(0,0,1600,640,'#02110f')+circle(1280,295,615,'url(#halo)')+'<g opacity=".45">'+grid+'</g>'+
   '<image x="802" y="10" width="827" height="652" xlink:href="'+bank+'"/>'+
   brand(58,47,mint)+line(60,127,801,127)+rect(60,169,12,20,mint)+mono(label,89,187,22,mint,696)+
   title(d.headline,57,meta?338:373,744,meta?247:289,76,paper)+(meta?mono(meta,60,507,23,'#b2ebd4',735):'')+line(60,550,799,550)+
   mono(stamp,60,598,21,paper,350)+mono('bankruptdotexe.xyz',798,598,21,mint,330,'end')
 }
 if(i===1){
  return rect(0,0,1600,640,'#020f10')+circle(1260,309,670,'url(#halo)')+rect(0,0,1600,640,'url(#dots)')+globe(d.codes)+
   brand(55,47,paper)+mono(stamp,804,80,21,mint,390,'end')+line(58,128,804,128)+
   mono(label,59,194,23,mint,720)+title(d.headline,55,meta?340:373,737,meta?231:289,70,paper)+
   (meta?text(meta,58,509,28,mint,'Space',740):'')+line(58,550,804,550)+mono('bankruptdotexe.xyz',58,598,21,paper)
 }
 let rows=''
 d.facts.forEach(([a,b],j)=>{
  const y=111+j*153
  rows+=line(882,y,1522,y,'#376c58')+mono('0'+(j+1),882,y+49,23,mint,55)+mono(a.toUpperCase(),960,y+49,22,'#9addbe',552)+text(b,958,y+116,55,paper,'Space',565)
 })
 return rect(0,0,1600,640,'#b3ffcf')+rect(812,0,788,640,dark)+brand(56,48,dark)+line(56,127,753,127,'#458464')+
  mono(label,59,192,23,dark,677)+title(d.headline,52,333,691,242,69,dark)+mono(stamp,58,508,22,dark)+
  line(56,550,753,550,'#458464')+mono('bankruptdotexe.xyz',57,598,21,dark)+
  mono(d.factLabel.toUpperCase(),882,78,24,mint,605)+rows+line(882,570,1522,570,'#376c58')
}
let initialized,fonts
export async function renderImage(module,d){
 initialized??=initWasm(module)
 await initialized
 fonts??=Object.values(type).map(f=>Uint8Array.from(atob(f.bytes),c=>c.charCodeAt(0)))
 // Render only the layout that fits this draft.
 const layout=layoutFor(d)
 const height=d.world?800:640
 const svg='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1600" height="'+height+'" viewBox="0 0 1600 '+height+'">'+defs+(d.world?worldCard(d):body(d,layout))+'</svg>'
 const renderer=new Resvg(svg,{font:{fontBuffers:fonts,defaultFontFamily:'DeskSpace'}})
 let img
 try{img=renderer.render();return img.asPng()}finally{img?.free();renderer.free()}
}
