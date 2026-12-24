import {geoOrthographic,geoPath,geoGraticule10} from 'd3-geo'
import {feature} from 'topojson-client'
import {PDFDocument,PDFName,PDFString,StandardFonts,rgb} from 'pdf-lib'
import {first,ref,actor,amounts} from './research.mjs'
import {stats} from './desk-data.mjs'

const clean=s=>String(s||'').replace(/\s+/g,' ').trim()
const split=(value,max,lines,width)=>{
 const output=[]
 let line=''
 for(const word of clean(value).split(' ')){
  if(line&&width(line+' '+word)>max){output.push(line);line=''}
  for(const ch of word){
   if(width(line+ch)>max){output.push(line);line=''}
   line+=ch
  }
  line+=' '
 }
 if(line)output.push(line.trimEnd())
 if(output.length>lines){
  let text=output[lines-1]
  while(text&&width(text+'…')>max)text=text.slice(0,-1)
  output[lines-1]=text+'…'
 }
 return output.slice(0,lines)
}
export function save(blob,name){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
export async function graphic(canvas,r,C){
 const world=await fetch('/world.json').then(r=>r.json())
 await document.fonts.ready
 const c=canvas.getContext('2d')
 canvas.width=1200;canvas.height=630
 const grad=c.createRadialGradient(947,315,20,947,315,890)
 grad.addColorStop(0,'#104636');grad.addColorStop(1,'#020c0b')
 c.fillStyle=grad;c.fillRect(0,0,1200,630)
 c.strokeStyle='#81ffc810';c.beginPath()
 for(let i=0;i<1200;i+=42){c.moveTo(i,0);c.lineTo(i,630);c.moveTo(0,i);c.lineTo(1200,i)}
 c.stroke()
 const place=C[r.c[0]],lat=place?.[3]||0,lon=place?.[4]||0
 const projection=geoOrthographic().scale(228).translate([949,301]).rotate([-lon+14,-lat+5])
 const path=geoPath(projection,c)
 const draw=(g,fill,stroke)=>{
 c.beginPath();path(g);if(fill){c.fillStyle=fill;c.fill()}
 if(stroke){c.strokeStyle=stroke;c.stroke()}
 }
 c.shadowBlur=40;c.shadowColor='#45ff9c70';draw({type:'Sphere'},'#021613','#47efad');c.shadowBlur=0
 draw(geoGraticule10(),null,'#53d4b029')
 for(const x of feature(world,world.objects.countries).features){
 const selected=place&&Number(x.id)===Number(place[2])
 draw(x,selected?'#68f5a4':'#114239','#539e8370')
 }
 if(place){
 const [x,y]=projection([lon,lat])
 for(const radius of [38,23,10]){
 c.beginPath();c.arc(x,y,radius,0,Math.PI*2);c.strokeStyle='#a6ffcb';c.lineWidth=2;c.stroke()
 if(radius===10){c.fillStyle='#dafff2';c.fill()}
 }}
 const text=(t,x,y,font,color='#e6fff3')=>{c.font=font;c.fillStyle=color;c.fillText(t,x,y)}
 text('Bankrupt.exe',58,82,'bold 43px Space')
 text('BANK INCIDENT   /   '+(first(r)?.slice(0,10)||'DATE UNKNOWN'),60,158,'20px Plex, monospace','#66f7a7')
 const wrap=(v,y,font,spacing,maxLines,color)=>{
 c.font=font
 for(const line of split(v,604,maxLines,t=>c.measureText(t).width)){
 text(line,58,y,font,color);y+=spacing
 }
 return y
 }
 const next=wrap(r.org==='Not available'?(place?'Banks in '+place[0]:'Banking incident'):r.org,234,'bold 51px Space',55,2)
 wrap(r.reports?.[0]?.title||r.title,next+5,'26px Space',34,3,'#c3ddd5')
 wrap((place?.[0]||'Location unknown')+'  /  '+r.cat+'  /  '+r.confidence,478,'20px Space',26,2,'#8ff9b5')
 c.fillStyle='#59977b';c.fillRect(58,545,1084,1)
 text('bankruptdotexe.xyz',58,593,'bold 23px Space')
 const src=new URL(ref(r)).hostname.replace(/^www\./,'')
 text('SOURCE  /  '+src.slice(0,36),495,592,'18px monospace','#a0cdbc')
 text('COUNTRY VIEW',1000,592,'18px monospace','#a0cdbc')
}
const green=rgb(.02,.37,.27),dark=rgb(.02,.12,.12),muted=rgb(.27,.37,.38),paper=rgb(.93,.97,.95),white=rgb(1,1,1)
export async function pdfReport({rows,scope,range,summary,locations,method}){
 const pdf=await PDFDocument.create(),date=new Date().toISOString().slice(0,10)
 pdf.setTitle('Bankrupt.exe • '+scope)
 pdf.setAuthor('Bankrupt.exe')
 const regular=await pdf.embedFont(StandardFonts.Helvetica)
 const bold=await pdf.embedFont(StandardFonts.HelveticaBold)
 const mono=await pdf.embedFont(StandardFonts.Courier)
 const a=stats(rows),selected=rows.slice(0,40)
 let page,links
 const box=(x,y,w,h,color)=>page.drawRectangle({x,y:842-y-h,width:w,height:h,color})
 const text=(str,x,y,size,font=regular,color=dark)=>page.drawText(String(str),{x,y:842-y,size,font,color})
 const paragraph=async(value,x,y,width,size,limit,font=regular,color=dark)=>{
 const str=clean(value)
 // Use the browser's Unicode font fallback for names outside WinAnsi.
 try{
 font.encodeText(str)
 const lines=split(str,width,limit,v=>font.widthOfTextAtSize(v,size))
 for(const line of lines){text(line,x,y,size,font,color);y+=size*1.34}
 }catch{
 const canvas=document.createElement('canvas')
 canvas.width=Math.ceil(width*3);canvas.height=Math.ceil(limit*size*1.5*3)
 const ctx=canvas.getContext('2d');ctx.scale(3,3);ctx.font=(font===bold?'bold ':'')+size+'px system-ui, sans-serif'
 ctx.fillStyle='rgb('+[color.red,color.green,color.blue].map(v=>Math.round(v*255)).join(',')+')'
 let dy=size
 for(const line of split(str,width,limit,v=>ctx.measureText(v).width)){ctx.fillText(line,0,dy);dy+=size*1.34}
 const img=await pdf.embedPng(canvas.toDataURL())
 page.drawImage(img,{x,y:842-y+size-canvas.height/3,width,height:canvas.height/3})
 }
 }
 function begin(section){
 page=pdf.addPage([595,842]);links=pdf.context.obj([]);page.node.set(PDFName.of('Annots'),links)
 box(0,0,595,64,dark);text('Bankrupt.exe',36,41,19,bold,white)
 text(section,380,38,10,mono,rgb(.56,.99,.75))
 box(36,788,523,1,green);text('BANKRUPTDOTEXE.XYZ   /   '+date+' UTC',36,810,9,mono,green)
 text('PAGE '+String(pdf.getPageCount()).padStart(2,'0'),512,810,9,mono,green)
 }
 function source(url,x,y){
 try{
 const u=new URL(url)
 if(u.protocol!=='https:')return
 const label='Open source  >'
 text(label,x,y,10,bold,green)
 links.push(pdf.context.register(pdf.context.obj({Type:'Annot',Subtype:'Link',Rect:[x,842-y-4,x+85,842-y+11],Border:[0,0,0],A:{Type:'Action',S:'URI',URI:PDFString.of(u.href.replace(/[()]/g,c=>encodeURIComponent(c)==='('? '%28':'%29'))}})))
 }catch{}
 }
 begin('BANKING   /   INTELLIGENCE')
 text('INCIDENT REPORT',36,105,11,mono,green)
 await paragraph(scope,36,145,523,25,2,bold)
 await paragraph(range,36,200,523,11,1,mono,muted)
 box(36,222,523,82,paper)
 for(const [i,[v,k]] of [[a.total,'Incidents'],[a.banks,'Bank labels'],[a.countries,'Countries'],[a.publications,'Linked articles']].entries()){
 text(v,52+130*i,262,22,bold,green);text(k,52+130*i,285,10,regular,muted)
 }
 text(summary?(method==='TextRank'?'TextRank  /  Selected headlines':'AI summary  /  Check numbered sources'):'Coverage summary',36,343,15,bold)
 const plain='The selection contains '+a.total+' distinct incidents across '+a.countries+' countries. The leading category is '+(a.types[0]?.[0]||'unclassified')+' ('+(a.types[0]?.[1]||0)+'). '+(a.groups.length?'The most frequently reported group is '+a.groups[0][0]+'. Attribution may be disputed.':'No group is named in the selected records.')
 await paragraph(summary||plain,36,368,523,11,10)
 text('Documented impact',36,534,15,bold)
 for(const [i,[label,v]] of [['Reported amounts',amounts(a.reported)],['Documented theft',amounts(a.stolen)],['Returned funds',amounts(a.returned)],['Affected records',a.records?a.records.toLocaleString('en-US'):'Unknown']].entries()){
 const y=559+i*30;text(label,36,y,10,regular,muted);await paragraph(v,179,y,379,10,2,bold,green)
 }
 box(36,674,523,95,paper)
 await paragraph('Figures reflect available public reporting. Estimates, thefts and returns may overlap. Do not add them. Dates use first publications or archive starts. Missing figures are unknown. Evidence pages list the latest '+selected.length+' of '+rows.length+' incidents.'+(summary&&method!=='TextRank'?' AI commentary uses up to the first eight.':'')+' Archive attribution: EuRepoC, CC BY-NC 4.0. Source claims may change.',48,695,494,10,5,regular,muted)
 for(let i=0;i<selected.length;i++){
 if(i%4===0)begin('EVIDENCE   /   SOURCES')
 const r=selected[i],y=102+(i%4)*172
 text('['+(i+1)+']   '+(first(r)?.slice(0,10)||'UNDATED'),36,y,10,mono,green)
 source(ref(r),478,y)
 await paragraph(r.org==='Not available'?'Unnamed banking institution':r.org,36,y+25,520,15,1,bold)
 await paragraph([locations(r),r.cat,r.confidence,actor(r)].filter(Boolean).join('   /   '),36,y+46,520,10,2,regular,green)
 await paragraph(r.reports?.[0]?.title||r.title||r.impact,36,y+81,521,11,3)
 await paragraph((r.reports?.[0]?.source||new URL(ref(r)).hostname)+'   /   '+r.id+'   /   '+(r.loss||'No loss amount listed'),36,y+135,520,9,1,regular,muted)
 box(36,y+146,523,.7,paper)
 }
 return new Blob([await pdf.save()],{type:'application/pdf'})
}
