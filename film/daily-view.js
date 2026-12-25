// Daily editions share the hourly film's globe, typography and colour palette.
export function makeDailyView({c,story,earth,badge,images,rect,line,disc,textfit,group,dust,pulse,veil,ease,clamp}){
 const green='#50ff99',paper='#effff8',dim='#a3c7b7',amber='#ffcd71'
 const {cards,dateLabel,stories,places}=story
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
  const index=Math.floor((t-5)/10),active=index>=0&&index<cards.length
  const intro=t<5,outro=t>=65
  const current=cards[index],u=t-5-index*10
  const [x,y]=pos(index),[a,b]=pos(index-1)
  const pan=ease(u/1.45),delta=((x-a+540)%360)-180
  const lon=intro?-121+16*t:outro?pos(cards.length-1)[0]+(t-65)*12:a+delta*pan+4*Math.sin(u*.63)
  const lat=intro?21:outro?20:b+(y-b)*pan
  const scale=active?405+96*pan+5*u:intro?820-350*ease(t/4.9):468-12*(t-65)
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
  badge(209,84,43)
  at(dateLabel,1016,84,31,dim,500,'right',true)
  line(60,140,1020,140,'#96ffbc60',1)
  if(!active){
   rect(37,170,1006,390,32,'#010908b8')
   const f=intro?ease(t/.7):ease((t-65)/.65)
   group(f,()=>{
    at(intro?'DAILY RECAP':'BANKRUPT.EXE    /    DAILY RECAP',540,230+28*(1-f),31,green,960,'center',true)
    at(intro?'Banking in 24 hours':'Follow the story',540,353,104,paper,965,'center')
    at(intro?stories+' '+(stories===1?'report':'reports')+(places?'  ·  '+places+' '+(places===1?'country':'countries'):''):'bankruptdotexe.xyz',540,482,64,green,940,'center')
   })
  }else{
   const color=current.early?amber:green
   veil(1350,554,'#010b08ff')
   const fade=ease(u/.45)*ease((10-u)/.43)
   group(fade,()=>{
    at('0'+(index+1)+'   /   '+current.label.toUpperCase(),62,208,31,color,780,'left',true)
    at(current.time||'WAT',1018,208,28,dim,224,'right',true)
    at(current.place||'Worldwide',62,314,88,paper,948)
    let dy=42*(1-ease(u/.7))
    rect(53,747+dy,974,426,25,'#041612f7','#539b786b',2)
    rect(95,746+dy,135,6,3,color)
    body(current.text,958+dy)
   })
  }
  for(let j=0;j<6;j++){
   rect(60+162*j,1224,148,5,2,'#426557')
   const ratio=clamp((t-5-j*10)/10)
   if(ratio)rect(60+162*j,1224,148*ratio,5,2,green)
  }
  at('FINANCIAL SECURITY',60,1281,25,dim,565,'left',true)
  at('00:00 – 23:59  WAT',1020,1281,25,dim,450,'right',true)
  const cut=Math.min(Math.abs(t-5),Math.abs(t-65))
  rect(0,0,1080,1350,0,'rgba(0,5,4,'+Math.max(ease((t-71.3)/.7),ease(1-cut/.31))+')')
 }
}
