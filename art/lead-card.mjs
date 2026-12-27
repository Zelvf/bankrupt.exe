// The selected story owns the entire visual, including the figure, source and pins.
import {geoNaturalEarth1,geoPath,geoGraticule10} from 'd3-geo'
import {feature} from 'topojson-client'
import atlas from 'world-atlas/countries-110m.json' with {type:'json'}
import countries from '../public/countries.json' with {type:'json'}
import type from './type.json' with {type:'json'}
import {flagPins,mapCountries} from './pins.mjs'
import {countryFlag} from './flags.mjs'

const mint='#60ffaf',white='#f1fff9'
const esc=s=>String(s).replace(/[<>&"']/g,c=>'&#'+c.charCodeAt(0)+';')
const group=(x,y,s,body)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+body+'</g>'
const line=(x,y,to,col='#315644',w=1)=>'<path d="M'+x+' '+y+'H'+to+'" stroke="'+col+'" stroke-width="'+w+'"/>'
const width=(s,font='Space')=>Array.from(s).reduce((n,c)=>n+(type[font].width[c]||.68),0)
function text(s,x,y,size,fill=white,w=1480,ls=-1,align='start',weight=0,font='Space'){
 if(!s)return ''
 const px=Math.min(size,(w-ls*s.length)/width(s,font))
 return '<text x="'+x+'" y="'+y+'" font-family="Desk'+font+'" font-size="'+px+'" letter-spacing="'+ls+'" text-anchor="'+align+'" fill="'+fill+'" stroke="'+(weight?fill:'none')+'" stroke-width="'+weight+'" stroke-linejoin="round">'+esc(s)+'</text>'
}
const mono=(s,x,y,size,c,w,ls,align)=>text(s,x,y,size,c,w,ls,align,0,'Plex')
const defs='<defs>'+
 '<radialGradient id="light"><stop stop-color="#0c533f" stop-opacity=".8"/><stop offset="1" stop-color="#083325" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="focus"><stop stop-color="#5affb0" stop-opacity=".39"/><stop offset=".48" stop-color="#32f79a" stop-opacity=".15"/><stop offset="1" stop-color="#38ffae" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="gloss" x2="0" y2="1"><stop stop-color="#9dffd3"/><stop offset="1" stop-color="#3af197"/></linearGradient>'+
 '<linearGradient id="fade"><stop stop-color="#020e0c"/><stop offset=".15" stop-color="#020e0c" stop-opacity=".95"/><stop offset=".29" stop-color="#020e0c" stop-opacity=".8"/><stop offset=".44" stop-color="#020e0c" stop-opacity="0"/></linearGradient>'+
 '<pattern id="grain" width="21" height="21" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.25" fill="#6dfab3" opacity=".16"/></pattern>'+
 '</defs>'
let land
function world(codes){
 const primary=countries[codes[0]]
 // Turn the world toward the featured market when a pin would sit behind
 // the number. Pin placement is constrained independently of the base map.
 const lon=primary?.[4]||0
 const turn=lon < -22 || lon > 119 ? -lon+12 : 0
 const projection=geoNaturalEarth1().rotate([turn,0]).fitExtent([[722,96],[1606,566]],{type:'Sphere'})
 const path=geoPath(projection).digits(1)
 const ids=new Set(codes.map(c=>countries[c][2]))
 land??=feature(atlas,atlas.objects.countries).features.filter(f=>f.id!=='010')
 let map='<path d="'+path(geoGraticule10())+'" fill="none" stroke="#79dfb2" stroke-width=".9" opacity=".19"/>'
 let highlights=''
 for(const f of land){
  const d=path(f)
  if(!d)continue
  map+='<path d="'+d+'" fill="#176044" stroke="#65ce98" stroke-width=".87" stroke-linejoin="round"/>'
  if(ids.has(f.id)){
   const shape=f.geometry.type==='MultiPolygon'?path({type:'Polygon',coordinates:f.geometry.coordinates.reduce((a,b)=>a[0].length>b[0].length?a:b)}):d
   highlights+='<path d="'+shape+'" fill="'+mint+'" stroke="#e2fff0" stroke-width="2.1" stroke-linejoin="round"/>'
  }
 }
 if(primary){
  const [x,y]=projection([primary[4],primary[3]])
  map+=group(x,y,1.13,'<circle r="128" fill="url(#focus)"/>'+[33,55,82].map((r,i)=>'<circle r="'+r+'" fill="none" stroke="#74ffb9" stroke-width="1.3" opacity="'+[.78,.44,.27][i]+'"/>').join(''))
 }
 const pins=flagPins(codes,projection,{left:1017,right:1566,top:74,bottom:568,single:1.13})
 return map+highlights+'<rect x="712" y="80" width="902" height="500" fill="url(#fade)"/>'+pins
}
function block(s,x,y,w,h,max,center=false,color=white){
 if(!s)return ''
 const words=s.replaceAll("'",'’').split(/\s+/)
 let rows,sz
 for(sz=max;sz>18;sz--){
  rows=['']
  for(const word of words){
   const next=(rows.at(-1)+' '+word).trim()
   if(rows.at(-1)&&width(next)*sz-next.length>w)rows.push(word)
   else rows[rows.length-1]=next
  }
  if(rows.length*sz*1.05<=h&&rows.every(l=>width(l)*sz-l.length<=w))break
 }
 return rows.map((l,i)=>text(l,x,y+sz*(.34+(i-(rows.length-1)*.5)*1.05),sz,color,w,-Math.min(1.55,sz*.024),center?'middle':'start',.8)).join('')
}
function figure(amount,qualifier){
 const size=Math.min(330,1085/width(amount))
 const suffix=qualifier?60+width(qualifier,'Plex')*36+qualifier.length*4+30:60
 // Keep longer currency names and decimal values at a readable scale.
 return mono(qualifier,60,259,36,mint,860,4)+line(suffix,247,978,'#40785f',1.35)+
  group(42,409+size*.36,'.902 1',text(amount,0,0,size,'url(#gloss)',1080,-2.5,'start',size*.014))
}
export function leadCard({codes:input,institution,event,amount,qualifier,middle,source},stamp){
 const codes=mapCountries(input)
 const date=new Date(stamp.slice(0,10)+'T00:00Z').toUTCString().slice(5,16).toUpperCase()
 const logo=group(56,44,.92,'<path d="M1 13L23 1L45 13ZM4 39H42M0 45H46M7 20V33M18 20V33M28 20V33M39 20V33" stroke="'+mint+'" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'+text('Bankrupt.exe',62,37,43,mint,500,-1.55))
 const badge=codes[0]==='FR'?'<path fill="#376fff" d="M59 148h17v33H59z"/><path fill="white" d="M76 148h17v33H76z"/><path fill="#ff4558" d="M93 148h17v33H93z"/>':codes.length?group(83,164,.78,'<circle r="33" fill="white"/><g clip-path="url(#flag)">'+countryFlag(codes[0])+'</g>'):''
 const name=institution||countries[codes[0]]?.[0]||''
 return defs+'<rect width="1600" height="800" fill="#020e0c"/><circle cx="1293" cy="303" r="675" fill="url(#light)"/><rect width="1600" height="800" fill="url(#grain)"/>'+
  world(codes)+logo+mono(date,1544,76,23,white,420,1,'end')+badge+text(name,badge?130:59,181,47,white,846,-1.1)+
  (amount?figure(amount,qualifier):line(60,223,900)+block(event,53,390,900,300,134,false,'url(#gloss)'))+
  line(57,577,1543,'#345d4b')+block(middle,800,641,1483,118,63,true)+line(58,707,1542)+
  mono('bankruptdotexe.xyz',58,760,24,mint,458,.35)+
  mono(source?'Source · '+source:'',1542,760,23,'#bddcd0',970,.15,'end')
}
