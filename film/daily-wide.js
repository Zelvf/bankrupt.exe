import {editionClock} from './timing.mjs'

// 16:9 daily edition. The first card and the cover describe the same lead.
// Keep the globe's projection in its native canvas and move its origin with the pin.
export async function makeDailyWideView({c,story,earth,badge,rect,line,disc,textfit,setfont,group,dust,pulse,haze,ease,clamp}){
 const {cards,cover,heading,dateLabel,places}=story
 const {intro,outro,span,duration}=editionClock(cards.length)
 const {amount,qualifier,institution,event,middle,codes}=cover
 const green='#64ffac',white='#f1fff9',dim='#accfc2',dark='#020e0c'
 const width=1920,height=1080,pad=80,right=width-pad
 const mono=(s,x,y,sz,w,col=dim,align='left')=>textfit(s,x,y,sz,col,w,500,.05,align,'Plex')
 const title=(s,x,y,sz,w,col=white,align='left')=>textfit(s,x,y,sz,col,w,700,-.035,align)
 const first=cards[0],code=codes?.[0]
 let flag
 // All assets are bundled. A missing flag must never suppress the report.
 if(first.location&&/^[A-Z]{2}$/.test(code)){
  const img=new Image()
  img.src='flags/'+code+'.svg'
  try{await img.decode();flag=img}catch{}
 }
 const ink=c.createLinearGradient(0,354,0,683)
 ink.addColorStop(0,'#a2ffda');ink.addColorStop(1,'#46f39a')
 const stats=cards.length+(cards.length===1?' REPORT':' REPORTS')+
   (places?'   ·   '+places+(places===1?' COUNTRY':' COUNTRIES'):'')
 // Fit the entire approved text before the first frame. Keep a short last
 // line with its preceding words and avoid changing scale during a shot.
 function block(copy,max,size,space,weight,spacing){
  let lines
  for(;size>=20;size-=2){
   setfont(size,weight,spacing)
   lines=[]
   for(const word of copy.trim().split(/\s+/)){
    const trial=lines.length?lines.at(-1)+' '+word:word
    if(!lines.length||c.measureText(trial).width>max)lines.push(word)
    else lines[lines.length-1]=trial
   }
   if(lines.length*size*1.11>space)continue
   if(lines.length===2){
    const words=copy.trim().split(/\s+/)
    let best=max
    for(let i=1;i<words.length;i++){
     const a=words.slice(0,i).join(' '),b=words.slice(i).join(' ')
     const w=Math.max(c.measureText(a).width,c.measureText(b).width)
     if(w<=best){best=w;lines=[a,b]}
    }
   }
   break
  }
  return (x,y,color,align='left')=>lines.forEach((s,i)=>
   textfit(s,x,y+(i-(lines.length-1)/2)*size*1.11,size,color,max,weight,spacing,align))
 }
 const summary=block(middle,1752,72,182,700,-.024)
 const eventTitle=block(event,1010,160,415,700,-.04)
 const body=cards.map(row=>block(row.text,932,64,495,560,-.028))
 const coords=cards.map((row,i)=>row.location||[i*41,18])
 function globe(t,id,u){
  const opening=t<intro,closing=t>=outro
  const k=opening?0:closing?cards.length-1:id
  const [lon,lat]=coords[k],[from,prev]=coords[Math.max(0,k-1)]
  const pan=ease(u/Math.min(1.45,span*.28))
  const spin=opening?lon-42*(1-ease(t/2.7))+t*1.35:closing?lon+(t-outro)*12:
    from+((lon-from+540)%360-180)*pan+4*Math.sin(u*.63)
  const tilt=opening||closing?lat:prev+(lat-prev)*pan
  const radius=opening?286+25*ease(t/intro):closing?395-12*(t-outro):345+36*pan+2*u
  const x=opening?1468:1440,y=opening?440:534
  const {img,point}=earth(675,radius,spin,tilt,0)
  c.drawImage(img,x-540,y-675)
  const fade=c.createLinearGradient(x-540,0,x-410,0)
  fade.addColorStop(0,dark);fade.addColorStop(1,'#020e0c00')
  rect(x-540,0,130,height,0,fade)
  dust(.62)
  const pins=closing?cards:[cards[k]]
  for(const pin of pins){
   if(!pin.location)continue
   const [a,b,z]=point(...pin.location)
   if(z<.13)continue
   const px=a+x-540,py=b+y-675
   group(clamp(z*2)*(opening||closing?1:pan),()=>{
    pulse(px,py,t*.6,closing?44:78)
    disc(px,py,closing?9:12,'#043826',white,2)
    disc(px,py,closing?4:6,green)
    if(opening){
     if(flag){
      line(px,py-12,px,py-40,green,3)
      disc(px,py-70,37,dark,white,3)
      group(1,()=>{
       disc(px,py-70,32);c.clip()
       c.drawImage(flag,px-48,py-102,96,64)
      })
     }
     setfont(35,650,-.025)
     const w=Math.min(c.measureText(first.place).width+55,406)
     rect(px-w/2,py+34,w,65,34,'#021812f5',green,1.6)
     textfit(first.place,px,py+67,35,white,w-33,650,-.025)
    }
   })
  }
 }
 function lead(t){
  const rise=1-ease(t/.53)
  group(1,()=>{
   c.translate(0,rise*17)
   if(flag)c.drawImage(flag,pad,208,66,44)
   title(institution||first.place||'Worldwide',pad+(flag?88:0),231,58,flag?936:1024)
   if(amount){
    const label=qualifier||''
    if(label)mono(label,pad,339,40,745,green)
    setfont(40,500,.05,'Plex')
    const x=label?pad+Math.min(745,c.measureText(label).width)+30:pad
    line(x,338,x+(1088-x)*(.48+.52*ease(t/.85)),338,'#478169',1.5)
    title(amount,pad-14,535,375,1030,ink)
   }else eventTitle(pad,506,ink)
  })
  line(pad,750,right,750,'#529177b0',1.6)
  const progress=ease((t-.12)/.45)
  group(.58+.42*progress,()=>summary(width/2,850+15*(1-progress),white,'center'))
 }
 function chapter(id,u){
  const row=cards[id],color=row.early?'#ffce78':green
  const d=Math.min(.35,span*.14),f=ease(u/d)*ease((span-u)/d)
  group(f,()=>{
   c.translate(0,34*(1-ease(u/Math.min(.65,span*.25))))
   mono(String(id+1).padStart(2,'0')+'   /   '+row.label.toUpperCase(),pad,222,34,944,color)
   title(row.place||'Worldwide',pad-3,335,108,952)
   line(pad,420,1020,420,'#88efba4a',2)
   rect(pad,417,142,6,3,color)
   body[id](pad,678,white)
  })
 }
 return t=>{
  const id=Math.min(cards.length-1,Math.max(0,Math.floor((t-intro)/span)))
  const u=t-intro-id*span
  rect(0,0,width,height,0,dark)
  haze(369,549,788,'#08de7620')
  globe(t,id,u)
  badge(263,79,52)
  mono(heading,width/2,79,34,660,green,'center')
  mono(dateLabel,right,79,31,441,white,'right')
  line(pad,135,right,135,'#82ffbf50',1.5)
  if(t<intro)lead(t)
  else if(t<outro)chapter(id,u)
  else group(ease((t-outro)/.55),()=>{
   mono('bankruptdotexe.xyz',pad,387,47,895,green)
   title('Follow the story',pad-4,535,119,930)
   title('Full details in the caption',pad,674,57,924,green)
  })
  const stride=(right-pad)/cards.length
  for(let j=0;j<cards.length;j++){
   const x=pad+stride*j,w=stride-Math.min(12,stride*.09)
   rect(x,953,w,5,2,'#365c51')
   const progress=clamp((t-intro-j*span)/span)
   if(progress)rect(x,953,w*progress,5,2,green)
  }
  mono('bankruptdotexe.xyz',pad,1013,31,642,green)
  mono(stats,right,1013,30,926,dim,'right')
  const cut=Math.min(Math.abs(t-intro),Math.abs(t-outro))
  group(Math.max(ease((t-duration+.7)/.7),ease(1-cut/.31)),()=>rect(0,0,width,height,0,'#000504'))
 }
}
