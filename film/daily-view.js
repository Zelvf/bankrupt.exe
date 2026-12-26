import {editionClock} from './timing.mjs'
// Daily editions share the hourly film's globe, typography and colour palette.
export function makeDailyView({c,story,earth,badge,images,rect,line,disc,textfit,group,dust,pulse,veil,ease,clamp}){
 const green='#50ff99',paper='#effff8',dim='#a3c7b7',amber='#ffcd71'
 const {cards,dateLabel,stories,places}=story
 const heading=story.heading||'DAILY RECAP'
 const {intro:start,outro:finish,span,duration}=story.adaptive?editionClock(cards.length):{intro:5,outro:65,span:10,duration:72}
 const at=(text,x,y,size,color=paper,width=950,align='left',mono=false)=>
  textfit(text,x,y,size,color,width,mono?500:650,mono ? .045 : -.043,align,mono?'Plex':'Space')
 function body(text,y){
  let size=64,lines
  do{
   c.font='590 '+size+'px Space';c.letterSpacing='-1.5px'
   lines=['']
   for(const word of text.split(/\s+/)){
    const line=(lines.at(-1)+' '+word).trim()
    if(c.measureText(line).width>882&&lines.at(-1))lines.push(word)
    else lines[lines.length-1]=line
   }
   if(lines.length*size*1.13<=375)break
   size-=2
  }while(size>32)
  const height=size*1.13
  for(const [i,l] of lines.entries())at(l,94,y+(i-(lines.length-1)/2)*height,size,paper,884)
 }
 const pos=i=>cards[i]?.location||[i*41,18]
 return t=>{
  const index=Math.floor((t-start)/span),active=t>=start&&t<finish&&index>=0&&index<cards.length
  const intro=t<start,outro=t>=finish
  const current=cards[index],u=t-start-index*span
  const [x,y]=pos(index),[a,b]=pos(index-1)
  const pan=ease(u/Math.min(1.45,span*.25)),delta=((x-a+540)%360)-180
  const lon=intro?-121+16*t:outro?pos(cards.length-1)[0]+(t-finish)*12:a+delta*pan+4*Math.sin(u*.63)
  const lat=intro?21:outro?20:b+(y-b)*pan
  const scale=active?405+96*pan+5*u:intro?820-350*ease(t/4.9):468-12*(t-finish)
  const mid=active?573:1110
  const globe=earth(mid,scale,lon,lat,0)
  c.drawImage(globe.img,0,0)
  dust(.76)
  if(!active)veil(0,765,'#010908fc')
  veil(0,355,'#010908f8')
  for(const place of cards){
   if(!place.location||active&&place!==current)continue
   const [xx,yy,z]=globe.point(...place.location)
   if(z<.13)continue
   group(clamp(z*2)*(active?pan:1),()=>{
    pulse(xx,yy,t*.6,active?86:46)
    disc(xx,yy,active?26:15,'#06251a',green,2)
    if(active)c.drawImage(images.mark,xx-15,yy-15,30,30)
    else disc(xx,yy,6,green)
   })
  }
  c.drawImage(images.mark,59,57,52,52)
  at('bankruptdotexe.xyz',127,85,43,paper,446)
  at(dateLabel,1016,84,28,dim,430,'right',true)
  line(60,140,1020,140,'#96ffbc60',1)
  if(!active){
   rect(37,170,1006,390,32,'#010908b8')
   const f=intro?ease(t/.7):ease((t-finish)/.65)
   group(f,()=>{
    at(intro?heading:'bankruptdotexe.xyz',540,230+28*(1-f),31,green,960,'center',true)
    at(intro?(story.archive?'From the archive':story.weekly?'Banking this week':'Banking in 24 hours'):'Follow the story',540,353,104,paper,965,'center')
    at(intro?stories+' '+(stories===1?'report':'reports')+(places?'  ·  '+places+' '+(places===1?'country':'countries'):''):'Full details in the caption',540,482,64,green,940,'center')
   })
  }else{
   const color=current.early?amber:green
   veil(1350,554,'#010b08ff')
   const fade=ease(u/Math.min(.4,span*.14))*ease((span-u)/Math.min(.4,span*.14))
   group(fade,()=>{
    at(String(index+1).padStart(2,'0')+'   /   '+current.label.toUpperCase(),62,208,31,color,948,'left',true)
    at(current.place||'Worldwide',62,314,88,paper,948)
    let dy=42*(1-ease(u/Math.min(.7,span*.25)))
    rect(53,747+dy,974,426,25,'#041612f7','#539b786b',2)
    rect(95,746+dy,135,6,3,color)
    body(current.text,958+dy)
   })
  }
  const stride=960/cards.length,width=stride*.93
  for(let j=0;j<cards.length;j++){
   rect(60+stride*j,1224,width,5,2,'#426557')
   const ratio=clamp((t-start-j*span)/span)
   if(ratio)rect(60+stride*j,1224,width*ratio,5,2,green)
  }
  at('FINANCIAL SECURITY',60,1281,25,dim,565,'left',true)
  at(heading,1020,1281,25,dim,484,'right',true)
  const cut=Math.min(Math.abs(t-start),Math.abs(t-finish))
  rect(0,0,1080,1350,0,'rgba(0,5,4,'+Math.max(ease((t-duration+.7)/.7),ease(1-cut/.31))+')')
 }
}
