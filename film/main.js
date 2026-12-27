import {makeLandscapeView} from './landscape.js'
import {makeDailyView} from './daily-view.js'
import {makeDailyWideView} from './daily-wide.js'
import {planet} from './earth.js'
import {classic} from './sequence.mjs'
const story=window.INPUT
const wide=story.landscape===true&&(!story.daily||(!story.weekly&&story.cover))
const can=document.querySelector('canvas'),W=wide?1920:1080,H=wide?1080:1350,PI=Math.PI
can.width=W;can.height=H
const c=can.getContext('2d',{alpha:false})
const hi='#59ff99',white='#f1fff9',dim='#a9c6c1',ink='#031511'
const clamp=x=>Math.min(1,Math.max(x,0)),ease=x=>clamp(x)**2*(3-2*clamp(x)),exp=x=>1-(1-clamp(x))**4
let earth,t,images={},dailyView,landscapeView
const s=(at,len)=>ease((t-at)/len),pop=(at,len)=>exp((t-at)/len)
const group=(f,fn)=>{if(f<=0)return;c.save();c.globalAlpha*=clamp(f);fn();c.restore()}
function rect(x,y,w,h,r,color,edge,bw=1){c.beginPath();c.roundRect(x,y,w,h,r);if(color){c.fillStyle=color;c.fill()}if(edge){c.lineWidth=bw;c.strokeStyle=edge;c.stroke()}}
function disc(x,y,r,color,edge,bw=1){c.beginPath();c.arc(x,y,r,0,2*PI);if(color){c.fillStyle=color;c.fill()}if(edge){c.lineWidth=bw;c.strokeStyle=edge;c.stroke()}}
function line(x,y,X,Y,col,w=1){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.lineWidth=w;c.strokeStyle=col;c.stroke()}
function setfont(sz,weight=600,spacing=-.045,face='Space'){c.font=weight+' '+sz+'px '+face+',system-ui,sans-serif';c.letterSpacing=(sz*spacing)+'px';c.textAlign='center';c.textBaseline='middle';c.fontKerning='normal'}
function txt(str,x,y,sz,col=white,wt=600,sp=-.045,face='Space',align='center'){setfont(sz,wt,sp,face);c.textAlign=align;c.fillStyle=col;c.fillText(str,x,y)}
function mono(str,x,y,sz,col=hi,sp=.09){txt(str,x,y,sz,col,500,sp,'Plex')}
function badge(x,y,sz){setfont(sz,700,-.065);let w=c.measureText('Bankrupt').width,w2=c.measureText('.exe').width,x0=x-(w+w2+1.3*sz)*.5;c.drawImage(images.mark,x0,y-.65*sz,sz*1.08,sz*1.08);txt('Bankrupt',x0+sz*1.3,y,sz,white,700,-.065,'Space','left');txt('.exe',x0+sz*1.3+w,y,sz,hi,700,-.065,'Space','left')}
function haze(x,y,r,col){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'#001c0b00');rect(x-r,y-r,r*2,r*2,0,g)}
function veil(a,b,col){let g=c.createLinearGradient(0,a,0,b);g.addColorStop(0,col);g.addColorStop(1,'#00070600');rect(0,0,W,H,0,g)}
let seed=439
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
let stars=Array.from({length:680},()=>[random()*W,random()*H,random()**4,random()*6.28])
function dust(opac=1){group(opac,()=>{for(let [x,y,k,p] of stars){c.globalAlpha=opac*(.24+.19*Math.sin(1.9*t+p)+.12*k);let dx=(x+W-(2+k*7)*t)%W,dy=(y+H-(k*6+.1)*t)%H;disc(dx,dy,.48+1.43*k,'#9cffe0');if(k>.96){line(dx-5,dy,dx+5,dy,'#8bffdc7a');line(dx,dy-5,dx,dy+5,'#8bffdc7a')}}})}
function pulse(x,y,phase,rad,col=hi){
 for(let i=0;i<2;i++){
 let u=((phase+.5*i)%1)
 group((1-u)**1.6,()=>{disc(x,y,18+rad*u,null,col,2.5);disc(x,y,18+rad*u,'#5fffaa13')})
 }
}
function globeBg(){
 let finish=true,start=s(2.12,.98),end=pop(14.5,1.3)
 let size=finish?480+548*(1-end)-15*(t-15):1040+58*t-start*674
 let Y=finish?1075+324*(1-end)-(t-15)*12:1585+38*t-828*start
 let lon=finish?coordsD[V][0]-39+(t-14.5)*17:51+8*pop(-.17,1.6)+t*7.4,lat=finish?Math.max(-35,Math.min(43,story.location[1])):-22+start*42
 let {img,point}=earth(Y,size,lon,lat,1)
 c.drawImage(img,0,0)
 dust(.83)
 let intro=1-start
 {
 const coords=[story.location,[-4,52],[-12,31],[90.4,23.8],[-75,46],[73,20],[77,31],[8,63],[45,55],[9,15],[44,22],[101,13],[-75,40],[-95,29],[18,-29],[8,8],[-46,-21],[51,29],[120,31],[103,1]]
 for(let [i,[x,b]] of coords.entries()){
 let [X,Z,depth]=point(x,b)
 if(depth<.1||Z<610)continue
 group(s(14.92+i*.03,.49)*clamp(depth*3),()=>{
 let r=i===0?37:11+depth*14
 line(X,Z,X,Z-r*1.6,hi,2);disc(X,Z,5,hi)
 pulse(X,Z-r*1.6,t*.72+i*.15,r*1.65)
 disc(X,Z-r*1.6,r,'#042419ee','#74ffb4',1.7)
 c.drawImage(images.mark,X-r*.61,Z-r*2.21,1.22*r,1.22*r)
 }) }
 veil(1360,1180,'#010709b0')
 }
}
function endTitle(){
 group(s(14.8,.45),()=>{
 let u=pop(14.79,.57)
 badge(540,215+94*(1-u),105)
 })
 group(s(15.11,.47),()=>txt('Track bank incidents worldwide.',540,346+50*(1-pop(15.11,.56)),49,white,520,-.045))
 group(s(15.43,.46),()=>{
 let y=476+43*(1-pop(15.43,.6));rect(247,y-53,586,106,58,hi)
 txt('bankruptdotexe.xyz',513,y+3,46,ink,660,-.04)
 c.lineCap='round';line(752,y+13,783,y-17,ink,5);line(752,y-17,783,y-17,ink,5);line(783,y-17,783,y+14,ink,5)
 })
}
const V=0,d=story,coordsD=[story.location]
const col='#50ff88',dark='#010905',danger='#ff715f',gray='#b6d3bf'
let scene3D,hero3D
const titles=[story.place],flag=[String.fromCodePoint(...Array.from(story.iso,c=>127397+c.charCodeAt(0)))], day=story.dateLabel
const cuts=story.cuts, end=cuts.at(-1), shots=story.shots||classic
const level=()=>d.wave[Math.floor(t*60)]||0
function textfit(str,x,y,sz,co=white,max=951,w=670,sp=-.055,align='center',font='Space'){
 setfont(sz,w,sp,font)
 sz*=Math.min(1,max/c.measureText(str).width)
 txt(str,x,y,sz,co,w,sp,font,align)
}
function reveal(str,x,y,sz,co,at,max=960,w=670,align='center'){
 const q=pop(at,.51)
 group(Math.min(1,q*1.9),()=>{
 rect(0,y-sz*.69,W,sz*1.36,0);c.clip()
 textfit(str,x,y+sz*.96*(1-q),sz,co,max,w,-.054,align)
 })
}
function by(str,x,y,size=26,co=gray,align='left'){textfit(str,x,y,size,co,960,500,.037,align,'Plex')}
function lineMeter(x,y){
 const v=Math.floor(t*60)
 for(let i=0;i<28;i++){
 const w=2+38*Math.pow(d.wave[Math.max(0,v-27+i)]||.025,.8)
 rect(x+i*5.8,y-w*.5,3.2,w,2,i>21?hi:col+'aa')
 }
}
function top(){
 badge(209,87,43)
 setfont(39,610,-.035)
 const str=titles[V],w=c.measureText(str).width
 textfit(str,1012,86,39,white,470,610,-.035,'right')
 c.drawImage(images.flag,954-Math.min(470,w),68,52,36)
 line(61,144,1019,144,'#ecffff30',1.25)
}
function base(source){
 let y=1204
 const stride=972/story.scenes.length
 for(let i=0;i<story.scenes.length;i++){
 let a=60+i*stride
 rect(a,y,stride-12,4,2,'#e5fffc30')
 let u=clamp((t-cuts[i])/(cuts[i+1]-cuts[i]));if(u)rect(a,y,(stride-12)*u,4,2,col)
 }
 textfit(source,64,1267,27,'#d6e2e4',680,500,.02,'left','Plex')
 by(day,1014,1267,27,gray,'right')
}
function matrix(){
 c.save()
 setfont(16,500,.01,'Plex')
 c.fillStyle='#60ff96'
 for(let i=0;i<36;i++){
  const x=17+i*30,run=142+(i*179+((i*73)%83+38)*t)%1420
  const side=.22+.78*Math.pow(Math.abs(x-540)/540,1.5)
  for(let j=0;j<16;j++){
   let y=run-j*20
   if(y<156 || y>1194)continue
   c.globalAlpha=side*(j===0?.42:.205*(1-j/16))*clamp((y-156)/130)*clamp((1194-y)/160)
   c.fillText('0101101010110010FCE5D4AB'[(i*53+j*103+Math.floor(t*2.5+i*.71))%24],x,y)
  }
 }
 c.restore()
}
function back(m=1){
 rect(0,0,W,H,0,dark)
 haze(510,714,896,'#05db5829')
 for(let i=0;i<55;i++){
  for(let j=0;j<46;j++){
   let x=(i*23+8*t)%1263-100,y=(j*27+t*12)%1242+100
   if(x<0||x>W||y<146||y>1198)continue
   rect(x,y,1.3,1.3,0,'#94ffae35')
  }
 }
 dust(.52)
 matrix()
 haze(280+Math.sin(t)*320,808,672,col+(m===1?'25':'11'))
 veil(1270,897,'#010704fc');veil(53,355,'#010704ea')
}
function wave(y){
 group(.53,()=>{
 for(let i=0;i<3;i++){
 c.beginPath()
 for(let j=-1;j<=W+2;j+=3){
 let dx=(j-540)/540, amp=(.6+level())*(70+58*Math.cos(dx*14+t))*(.11+Math.abs(dx)**1.3)
 let v=y+Math.sin(dx*12+1.2*i+2.2*t)*amp+Math.cos(dx*59+8*t)*amp*.19
 if(j<1)c.moveTo(j,v);else c.lineTo(j,v)
 }
 c.strokeStyle=col;c.lineWidth=1.26;c.stroke()
 }
 })
}
import {studio} from './objects.js'
window.frame=time=>{
 t=time;c.resetTransform();c.imageSmoothingQuality='high';c.globalAlpha=1
 if(dailyView){dailyView(t);return can.toDataURL('image/jpeg',.94)}
 if(landscapeView){landscapeView(t);return can.toDataURL('image/jpeg',.95)}
 const n=cuts.findIndex(a=>a>time)-1
 if(n>=0)draw(n);else{
 t=14.69+(time-end)*1.2
 globeBg();endTitle();t=time
 }
 for(const [i,a] of cuts.slice(1).entries()){
  let k=clamp((time-a+.21)/.42)
  if(k===0||k===1)continue
  const kind=shots[i]
  if(a!==end&&['lock','vault','lens'].includes(kind)){
   // A circular shutter closes over the model at the cut.
   const radius=1000*ease(Math.abs(k*2-1))
   c.save()
   c.beginPath();c.rect(0,0,W,H);c.moveTo(540+radius,730);c.arc(540,730,radius,0,2*PI);c.fillStyle='#04180f';c.fill('evenodd')
   for(let j=0;j<3;j++)disc(540,730,radius+j*18,null,j===0?col:'#319258',j===0?5:1.6)
   c.restore()
   continue
  }
  if(a!==end&&['files','servers','fields'].includes(kind)){
   for(let j=0;j<9;j++){
    const f=clamp((1-Math.abs(2*k-1))*(1.56-.055*j))
    const x=j%2?W*(1-f):0
    rect(x,j*150,W*f,151,0,'#061c10')
    rect(j%2?x:W*f-5,j*150,5,150,0,hi)
   }
   continue
  }
  group(Math.sin(Math.PI*k)**1.65,()=>{
  let x=-1560+3160*k
  c.transform(1,0,-.12,1,0,0)
  rect(x,0,1560,1350,0,'#061c0c')
  rect(x+1561,0,9,1350,0,a===end?hi:col)
  for(let i=0;i<12;i++)rect(x+1581+12*i,0,2,1350,0,col+'63')
  })
 }
 return can.toDataURL('image/jpeg',.971)
}
init()

let products
async function init(){
 images.mark=new Image()
 images.mark.src='mark.svg'
 if(!story.daily&&!wide){images.flag=new Image();images.flag.src='flags/'+story.iso+'.svg';await images.flag.decode()}
 await Promise.all([images.mark.decode(),document.fonts.load('700 80px Space'),document.fonts.load('500 26px Plex')])
 earth=await planet()
 if(story.daily&&wide)dailyView=await makeDailyWideView({c,story,earth,badge,rect,line,disc,textfit,setfont,group,dust,pulse,haze,ease,clamp})
 else if(story.daily)dailyView=makeDailyView({c,story,earth,badge,images,rect,line,disc,textfit,group,dust,pulse,veil,ease,clamp})
 else if(wide)landscapeView=makeLandscapeView({c,story,earth,products:studio(),shots,badge,rect,line,disc,textfit,setfont,group,dust,pulse,haze,lineMeter,ease,clamp})
 else products=studio()
 window.ready=true
}
function orbit(y,u,amount){
 group(amount,()=>{
  for(let j=0;j<3;j++){
   c.save();c.translate(540,y);c.rotate(-.16)
   c.beginPath();c.ellipse(0,0,366+54*j,107+j*30,0,0,PI*2);c.strokeStyle=j===1?'#44ff904d':'#7cfea02a';c.lineWidth=1.5;c.stroke()
   let theta=u*.62+j*2.21
   disc((366+54*j)*Math.cos(theta),(107+30*j)*Math.sin(theta),4.5,col)
   c.restore()
  }
 })
}
function draw(n){
 const at=cuts[n],u=t-at,f=u/(cuts[n+1]-at),[label,l1,l2,l3,l4]=story.scenes[n]
 const kind=shots[n]
 const foot='BANKING  /  '+String(n+1).padStart(2,'0')+' OF 03'
 back(n)
 const y=n===0?731:727
 haze(522,y,434,'#50ff8b2a')
 if(['routes','switch','servers'].includes(kind)){
    group(.62,()=>wave(y))
    for(let j=0;j<2;j++){
       const k=(u*.41+j*.5)%1
       group(.36*(1-k),()=>disc(540,y,115+118*k,null,hi,2))
    }
 }else if(['files','lens','fields','cards'].includes(kind)){
   group(.46,()=>{
    c.save();c.translate(540,y)
    for(let k=-5;k<=5;k++){
     const a=k*39
     line(-426,a,426,a,'#4fe89b4c',1)
     for(let j=-10;j<=10;j++)disc(41*j,a,1.84,'#80ffbd99')
    }
    for(let x of [-1,1])for(let z of [-1,1]){
     const w=403+12*Math.sin(u*2.8)
     line(x*w,z*194,x*w,z*153,col,3);line(x*w,z*194,x*(w-39),z*194,col,3)
    }
    c.restore()
   })
 }
 else{
    orbit(y,u,.72)
    for(let sign of [-1,1]){
      group(.72,()=>{
        for(let j=0;j<3;j++){
          let x=540+sign*(295+42*j),p=.5+.5*Math.cos(.73*t*PI*2-j*.98)
          group(.33+p*.67,()=>{c.lineCap='round';line(x,y-23,x+sign*20,y,hi,6);line(x+sign*20,y,x,y+23,hi,6)})
        }
      })
    }
 }
 let step=s(cuts[n+1]-.3,.49)
 group(1,()=>{
   c.translate(540,y)
   const z=1+.085*step
   c.scale(z,z)
   c.drawImage(products(n,u,f),-540,-675,W,H)
 })
 top()
 textfit(label.toUpperCase(),64,223,29,col,766,500,.037,'left','Plex')
 lineMeter(860,220)
 const first=n===0
 reveal(l1,60,328,103,white,first?-.52:at-.1,950,654,'left')
 reveal(l2,60,431,107,col,first?-.52:at+.02,951,680,'left')
 reveal(l3,540,1024,58,white,first?-.52:at+.39,942,562)
 reveal(l4,540,1095,61,hi,first?-.52:at+.53,944,595)
 base(story.source?foot+'   /   '+story.source.slice(0,20):foot)
}
