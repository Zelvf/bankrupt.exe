// A grouped card shares map locations, but figures belong to the featured story.
import {beaconBehind,beaconFront} from './corner-beacon.mjs'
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
const width=(s,font='Space')=>Array.from(s).reduce((n,c)=>n+(type[font].width[c]||.68),0)
function text(s,x,y,size,fill=white,w=1480,ls=-1,align='start',weight=0,font='Space'){
 if(!s)return ''
 const px=Math.min(size,(w-ls*s.length)/width(s,font))
 return '<text x="'+x+'" y="'+y+'" font-family="Desk'+font+'" font-size="'+px+'" letter-spacing="'+ls+'" text-anchor="'+align+'" fill="'+fill+'" stroke="'+(weight?fill:'none')+'" stroke-width="'+weight+'" stroke-linejoin="round">'+esc(s)+'</text>'
}
const mono=(s,x,y,size,c,w,ls,align)=>text(s,x,y,size,c,w,ls,align,0,'Plex')
const grad=(id,stops,x=1,y=0)=>`<linearGradient id="${id}" x2="${x}" y2="${y}">${stops.map(([k,c,o=1])=>`<stop offset="${k}" stop-color="${c}" stop-opacity="${o}"/>`).join("")}</linearGradient>`
const defs='<defs>'+
 '<radialGradient id="light"><stop stop-color="#0c533f" stop-opacity=".8"/><stop offset="1" stop-color="#083325" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="focus"><stop stop-color="#5affb0" stop-opacity=".39"/><stop offset=".48" stop-color="#32f79a" stop-opacity=".15"/><stop offset="1" stop-color="#38ffae" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="fade"><stop stop-color="white" stop-opacity="0"/><stop offset=".31" stop-color="white"/></linearGradient><mask id="edges" maskUnits="userSpaceOnUse" x="700" y="0" width="900" height="800"><rect x="700" width="900" height="800" fill="url(#fade)"/></mask>'+
 '<pattern id="grain" width="21" height="21" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.25" fill="#6dfab3" opacity=".16"/></pattern>'+
 `${grad('mint',[[0,'#b6ffda'],[.18,'#88ffc5'],[.72,'#52fca2'],[1,'#2cf598']],0,1)}
${grad('reflex',[[0,'#ff5442',0],[.08,'#fd4834',.05],[.36,'#ff392b',.62],[.74,'#ff4740',1],[1,'#ff1704',1]],1,.07)}
${grad('sides',[[0,'#ff4229',.3],[.4,'#d60d11',.75],[.83,'#ff0f09',1],[1,'#8a0a0c',1]])}
${grad('hotEdge',[[0,'#ff7960',0],[.27,'#ff6e49',.21],[.79,'#ffe3c5',.97],[1,'#ff6243',1]])}
${grad('bg',[[0,'#010e0d'],[.45,'#010d0c'],[1,'#012a21']],1,.25)}`+'</defs>'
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
let land
function world(codes){
 const lon=codes.map(cc=>countries[cc][4]).sort((a,b)=>a-b)
 let center=21
 // Put the map seam in the largest empty gap so edge markers stay on the card.
 if(lon.some(x=>x < -85 || x > 149)){
  let widest=0
  for(let i=0;i<lon.length;i++){
   const gap=(lon[i+1]??lon[0]+360)-lon[i]
   if(gap>widest){widest=gap;center=lon[i]+gap/2-180}
  }
 }
 const projection=geoNaturalEarth1().rotate([-center,0]).scale(154).translate([1172,366])
 const path=geoPath(projection).digits(1)
 const ids=new Set(codes.map(c=>countries[c][2]))
 land??=feature(atlas,atlas.objects.countries).features.filter(f=>f.id!=='010')
 let map='<path d="'+path(geoGraticule10())+'" fill="none" stroke="#79dfb2" stroke-width=".9" opacity=".19"/>'
 let highlights=''
 for(const f of land){
  const d=path(f)
  if(!d)continue
  map+='<path d="'+d+'" fill="#13543e" stroke="#56bb8f" stroke-width=".87" stroke-linejoin="round"/>'
  if(ids.has(f.id))highlights+='<path d="'+d+'" fill="'+mint+'" stroke="#e2fff0" stroke-width="1.8" stroke-linejoin="round"/>'
 }
 for(const cc of codes){
  const [,,,lat,lon]=countries[cc]
  const [x,y]=projection([lon,lat])
  map+=group(x,y,1,'<circle r="110" fill="url(#focus)"/>'+[16,36,56].map((r,i)=>'<circle r="'+r+'" fill="none" stroke="#9dffce" stroke-width="1.5" opacity="'+[.76,.51,.27][i]+'"/>').join(''))
  highlights+=group(x,y,1,'<circle r="6" fill="#003720" stroke="#b8ffef" stroke-width="2"/><circle r="2.4" fill="#fff"/>')
 }
 return '<g mask="url(#edges)">'+map+'</g>'+highlights+
  flagPins(codes,projection,{left:880,right:1554,top:106,bottom:610,single:1.13})
}
function badge(cc,x,y){
 if(!countries[cc])return ''
 return group(x,y,.9,'<g clip-path="url(#flag)">'+countryFlag(cc)+'</g><circle r="32" fill="none" stroke="#e0ffed" stroke-width="1.45"/>')
}
// The beveled letters sit between the lamp and its front reflection.
function headline(s,amount,qualifier){
 let rows=s.split(' ')
 if(amount)rows=[amount]
 else if(rows.length>3)rows=[rows.slice(0,-2).join(' '),...rows.slice(-2)]
 else if(rows.length===3&&width(rows[0]+' '+rows[1])<4.95)rows=[rows[0]+' '+rows[1],rows[2]]
 const sizes=amount?[330]:rows.length===3?[151,140,131]:rows.length===2?[202,190]:[278]
 const top=amount&&qualifier?283:rows.length===1?254:208
 const step=rows.length===3?115:169
 const body=rows.map((word,i)=>{
  const max=amount?846:772
  const ls=amount?-2.5:-sizes[i]*.03
  const sz=Math.min(sizes[i],(max-ls*word.length)/width(word))
  const w=width(word)*sz+ls*word.length
  const y=top+i*step+sz*.708
  const sw=Math.min(4,sz*.025),h=[1,.52,.25][i]
  const layer=(x,y,id,a,o)=>`<g opacity="${o}">${text(word,x,y,sz,'url(#'+id+')',max,ls,'start',sw+a)}</g>`
  const letters=text(word,1,5,sz,'#00100a',max,ls,'start',sw+3)+
   layer(6,-2.7,'sides',1.1,.88*h)+layer(4.4,-2.7,'reflex',.7,h)+layer(2.1,-1.55,'hotEdge',.3,h)+layer(0,0,'mint',0,1)
  return {w,svg:group(52,y,1,letters)}
 })
 const x=Math.max(405,52+body[0].w*.835)
 const scale=body[0].w<458?.68:.89
 const y=top-56*scale
 return beaconBehind(x,y,scale)+(amount&&qualifier?mono(qualifier,60,253,37,mint,x-162,3):'')+
  body.map(r=>r.svg).join('')+beaconFront(x,y,scale)
}
function terms(s){
 return String(s||'').toUpperCase().replace(/\b(?:SUSPEND(?:ED|S)?|SUSPENSIONS?|INTERRUPTIONS?|INTERRUPTED|DISRUPTIONS?|DISRUPTED|OUTAGES?|OFFLINE|UNAVAILABLE|PAUSED)\b/g,'DOWN')
  .replace(/\b(?:THE|A|AN|AT|OF|IN|IS|WAS|WERE|BEEN|HAS|HAVE|HAD|ARE|BY|SAID|SAYS|REPORTEDLY|REPORTS?|REPORTED|ACCORDING|TO|MULTIPLE|SOURCES?|SERVICES?)\b/g,' ')
  .match(/[\p{L}\d]+/gu)||[]
}
function addsDetail(heading,detail){
 const seen=new Set(terms(heading))
 return terms(detail).some(t=>!seen.has(t))
}
function footer(cover,service,subject){
 const rule='<path d="M56 650H1544" stroke="#396e57" stroke-width="2"/>'
 if(service){
  const facts=service.details.filter(f=>addsDetail(service.headline+' '+f.institution,f.detail)).slice(0,2)
  if(!facts.length)return ''
  return rule+facts.map(({cc,institution,detail},i)=>{
   const x=65+i*708
   return badge(cc,x+29,721)+text(institution||countries[cc]?.[0],x+81,708,24,'#9ad0b8',565,.1)+text(detail,x+81,751,39,white,590,-.94)
  }).join('')+(facts.length>1?'<path d="M741 681v67" stroke="#427c67" stroke-width="1.3"/>':'')
 }
 const {event,amount,qualifier,middle}=cover
 const shown=[subject,amount||event,qualifier].join(' ')
 if(!addsDetail(shown,middle)||(amount&&!addsDetail([subject,event].join(' '),middle)))return ''
 return rule+block(middle,800,719,1480,117,60,true)
}
export function leadCard(cover,stamp,art={}){
 const {institution,event,amount,qualifier,source}=cover
 const codes=mapCountries([...(cover.codes||[]),...(art.codes||[])])
 const lead=mapCountries(cover.codes)[0]
 const service=art.service
 const title=service?.headline||event.replace(/^SERVICE SUSPENSION REPORTED$/,'SERVICE ALERT')
 const name=institution||countries[lead]?.[0]||''
 const date=new Date(stamp.slice(0,10)+'T00:00Z').toUTCString().slice(5,16).toUpperCase()
 const logo=group(56,40,.94,'<path d="M1 13L23 1L45 13ZM4 39H42M0 45H46M7 20V33M18 20V33M28 20V33M39 20V33" stroke="'+mint+'" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'+text('Bankrupt.exe',62,37,43,mint,500,-1.45))
 const subtitle=service?text(service.scope,57,608,49,white,797,1.5):badge(lead,87,590)+text(name,lead?133:58,607,48,white,714,-1.1)
 const label=event==='CLAIM DISPUTED'?'UPDATE':art.label==='Update'?'UPDATE':'BREAKING'
 return defs+'<rect width="1600" height="800" fill="url(#bg)"/><circle cx="1293" cy="303" r="675" fill="url(#light)"/><rect width="1600" height="800" fill="url(#grain)"/>'+
  world(codes)+logo+mono('bankruptdotexe.xyz',59,111,18.2,'#8ab9a5',445,1.08)+mono(date,1542,71,23,white,420,2,'end')+
  (!service&&source?mono('Source · '+source,1542,104,20,'#bddcd0',604,.15,'end'):'')+
  headline(title,amount,qualifier)+'<circle cx="69" cy="158" r="35" fill="url(#redGlow)"/><circle cx="69" cy="158" r="10" fill="#ff2823" stroke="#ff7a70"/>'+
  text(label+':',94,173,43,'#ff6558',345,1.8)+subtitle+footer(cover,service,name)
}
