// Full-HD incident cut. Geometry, approved copy, country outlines and the
// score's cut points are shared with the other studio formats.
export function makeLandscapeView({c,story,earth,products,shots,badge,rect,line,disc,textfit,setfont,group,dust,pulse,haze,lineMeter,ease,clamp}){
 const W=1920,H=1080,X=1404,Y=516,pad=90
 const green='#63ffac',white='#edfff8',muted='#b3d8cb',red='#ff666a',dark='#020b09'
 const {cuts,scenes,location:[lon,lat]}=story,end=cuts.at(-1),located=story.iso!=='XX'
 const mono=(s,x,y,w,color=muted,sz=30,align='left')=>textfit(s,x,y,sz,color,w,500,.055,align,'Plex')
 const base=c.createLinearGradient(0,0,W,H)
 base.addColorStop(0,'#03150f');base.addColorStop(.6,dark);base.addColorStop(1,'#041d14')
 const mask=c.createLinearGradient(0,0,0,H)
 mask.addColorStop(0,'#020d0a');mask.addColorStop(.15,'#020d0a00')
 mask.addColorStop(.85,'#020d0a00');mask.addColorStop(1,'#020d0a')
 const side=c.createLinearGradient(X-540,0,X-415,0)
 side.addColorStop(0,'#020f0b');side.addColorStop(1,'#020f0b00')
 function wrap(s,sz,w){
  setfont(sz,540,-.035)
  const lines=[]
  for(const word of s.trim().split(/\s+/)){
   if(!lines.length||c.measureText(lines.at(-1)+' '+word).width>w)lines.push(word)
   else lines[lines.length-1]+=' '+word
  }
  return lines
 }
 // Keep both headline lines on one scale, but reflow body text. The mobile
 // viewer gets the same complete summary as the original publishing brief.
 const copy=scenes.map(([label,a,b,d,e])=>{
  setfont(120,690,-.06)
  const size=Math.min(120,120*806/Math.max(c.measureText(a).width,c.measureText(b).width))
  const body=[d,e].filter(Boolean).join(' ')
  let font=55,lines=wrap(body,font,820)
  while((lines.length>3||lines.length===3&&lines.at(-1).length<=7&&font>48)&&font>39)lines=wrap(body,--font,820)
  // Keep a short last line from hanging alone under a full line.
  if(lines.length>1&&lines.at(-1).length<=7){
   const words=lines.at(-2).split(' ')
   if(words.length>2){lines[lines.length-1]=words.pop()+' '+lines.at(-1);lines[lines.length-2]=words.join(' ')}
  }
  return {label,a,b,size,lines,font}
 })
 function globe(t,outro){
  const u=outro?t-end:t,rotate=outro?u*13:-30*(1-ease(u/2.6))+u*1.3
  const radius=outro?405-u*12:371+u*11
  const {img,point}=earth(675,radius,lon+rotate,clamp((lat+54)/108)*108-54,located?1:0)
  c.drawImage(img,X-540,Y-675)
  rect(X-540,0,125,H,0,side)
  rect(0,0,W,H,0,mask)
  if(!located)return
  const [x,y]=point(lon,lat)
  const px=x+X-540,py=y+Y-675
  pulse(px,py,t*.7,72,red)
  disc(px,py,15,'#230d0b','#ffe7cc',2)
  disc(px,py,7,red)
 }
 function model(n,t){
  const u=t-cuts[n],f=u/(cuts[n+1]-cuts[n])
  haze(X,Y,580,'#01ff7230')
  c.save()
  c.translate(X,Y)
  // A mesh of receding range rings surrounds the animated 3D object.
  for(let j=0;j<4;j++){
   const r=250+j*52
   disc(0,0,r,null,'#89ffbc23',1.3)
   const a=u*.32+j*4.5+n
   disc(Math.cos(a)*r,Math.sin(a)*r,4,green)
  }
  for(let j=0;j<96;j++){
   const a=j*Math.PI/48,dx=Math.cos(a),dy=Math.sin(a),r=j%8?400:390
   line(dx*r,dy*r,412*dx,412*dy,j%8?'#73ffb55e':'#9effc7b0',j%8?1:2)
  }
  const z=(['lock','lens','vault','files'].includes(shots[n])?1.17:.875)+f*.045
  c.scale(z,z)
  c.drawImage(products(n,u,f),-540,-675)
  c.restore()
 }
 function footer(t){
  const y=951
  for(let i=0;i<scenes.length;i++){
   const span=(W-2*pad+14)/scenes.length,x=pad+span*i
   rect(x,y,span-14,5,2,'#83e1af48')
   const f=clamp((t-cuts[i])/(cuts[i+1]-cuts[i]))
   if(f)rect(x,y,(span-14)*f,5,2,green)
  }
  mono('bankruptdotexe.xyz',pad,1006,720,green,31)
  mono(story.source||story.place.toUpperCase(),W-pad,1006,840,muted,29,'right')
 }
 function chapter(n,t){
  const {label,a,b,size,lines,font}=copy[n],u=t-cuts[n]
  const show=(delay,fn)=>{
   const f=n===0?1:ease((u+.06-delay)/.42)
   group(f,()=>{c.translate(0,(1-f)*36);fn()})
  }
  const title=story.urgent?'BREAKING':'BANK NEWS'
  rect(pad,204,262,72,12,'#361616','#a84944',2)
  disc(pad+37,240,12+5*Math.sin(t*6),'#f959533d')
  disc(pad+37,240,9,red)
  mono(title,pad+66,242,176,'#fff1df',32)
  mono(label.toUpperCase(),pad+298,242,574,muted)
  const yy=485
  show(.02,()=>textfit(a,pad-4,yy-size*.52,size,white,806,690,-.06,'left'))
  show(.08,()=>textfit(b,pad-4,yy+size*.52,size,green,806,690,-.06,'left'))
  show(.14,()=>lineMeter(pad,670))
  show(.2,()=>lines.forEach((s,i)=>textfit(s,pad,751+font*i*1.17,font,white,820,540,-.035,'left')))
 }
 return t=>{
  const n=cuts.findIndex(at=>at>t)-1
  rect(0,0,W,H,0,base)
  haze(290,180,1050,'#04ac5c12')
  dust(.36)
  if(n<0||n===0&&t<3.2)globe(t,n<0)
  else model(n,t)
  if(n<0){
   const f=ease((t-end+.08)/.49)
   group(f,()=>{
    c.translate(0,(1-f)*32)
    badge(492,411,105)
    textfit('Track financial incidents worldwide.',pad,557,55,white,850,550,-.04,'left')
    mono('bankruptdotexe.xyz',pad,670,844,green,46)
   })
  }else{
   badge(264,90,51)
   mono(story.dateLabel,W-pad,90,522,muted,30,'right')
   chapter(n,t)
   footer(t)
  }
  // A brief light sweep masks the hard cuts without blanking the copy.
  for(const cut of [3.2,...cuts.slice(1)]){
   const u=(t-cut)/.21
   if(Math.abs(u)>=1)continue
   group(1-ease(Math.abs(u)),()=>{
    const x=X+u*646
    const g=c.createLinearGradient(x-610,0,x+610,0)
    g.addColorStop(0,'#0bee7400');g.addColorStop(.5,'#88ffc5');g.addColorStop(1,'#0bee7400')
    rect(x-610,0,1220,H,0,g)
   })
  }
 }
}
