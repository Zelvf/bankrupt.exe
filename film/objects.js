import {rigs} from './props.js'
import {classic} from './sequence.mjs'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
const PI=Math.PI,clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>1-(1-clamp(x))**4
function group(p){let g=new T.Group();p.add(g);return g}
const metal=(col,m=.7,r=.28)=>new T.MeshStandardMaterial({color:col,metalness:m,roughness:r}),lit=col=>new T.MeshBasicMaterial({color:col})
function add(p,geo,mat,x=0,y=0,z=0){let m=new T.Mesh(geo,mat);p.add(m);m.position.set(x,y,z);return m}
function box(p,w,h,d,r,m,x,y,z){return add(p,new RoundedBoxGeometry(w,h,d,3,r),m,x,y,z)}
function surface(p,w,h,x,y,z,paint){
 const can=document.createElement('canvas')
 can.width=Math.ceil(w*254);can.height=Math.ceil(h*254)
 const c=can.getContext('2d')
 c.textAlign='center';c.textBaseline='middle'
 paint(c,can.width,can.height)
 const map=new T.CanvasTexture(can);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 return add(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true}),x,y,z)
}
const job=window.INPUT.landscape&&window.INPUT.iso==='XX'?{...window.INPUT,iso:'!',chip:'ALERT'}:window.INPUT
function bankSeal(root){
 const disc=group(root)
 disk(disc,1.57,.27,steel,0,0,0);disk(disc,1.47,.1,ink,0,0,.16)
 for(const r of [1.24,1.45])ring(disc,r,light,0,0,.22)
 for(let i=0;i<48;i++){const a=i*PI/24;box(disc,.051,.1,.26,.01,rim,Math.sin(a)*1.57,Math.cos(a)*1.57,0).rotation.z=-a}
 for(let j=-1;j<=1;j++)box(disc,.135,.72,.11,.036,white,j*.46,-.04,.26)
 for(const y of [-.54,-.72,.45])box(disc,1.55,.097,.10,.02,light,0,y,.26)
 const roof=new T.Shape();roof.moveTo(-.83,.59);roof.lineTo(.83,.59);roof.lineTo(0,.99);roof.closePath()
 add(disc,new T.ExtrudeGeometry(roof,{depth:.04,bevelSize:.016,bevelThickness:.012}),light,0,0,.24)
 return t=>disc.rotation.set(.1*Math.cos(t),1.5*Math.exp(-3*t)+.32*Math.sin(1.8*t),.02*Math.sin(3*t))
}
const steel=metal(0xbddec8,.89,.24),rim=metal(0x579771,.85,.29),green=metal(0x01713c,.53,.28),carbon=metal(0x0a1e17,.52,.35),ink=metal(0x011007,.12,.61),light=lit(0x60ff93),white=lit(0xcbffdd),amber=lit(0xffba5e)
const point=(...a)=>new T.Vector3(...a)
function track(g,pts,r,mat){
 const curve=new T.CatmullRomCurve3(pts.map(a=>point(...a)))
 add(g,new T.TubeGeometry(curve,64,r,9,false),mat)
 return curve
}
function ring(g,r,m,x,y,z,q=.026){return add(g,new T.TorusGeometry(r,q,8,80),m,x,y,z)}
function disk(g,r,h,m,x,y,z){
 const a=add(g,new T.CylinderGeometry(r,r,h,80),m,x,y,z)
 a.rotation.x=PI/2;return a
}
function label(g,s,w,h,x,y,z,css='#e4fff0',size=.78,font='Space'){
 return surface(g,w,h,x,y,z,(c,W,H)=>{c.fillStyle=css;c.font='bold '+H*size+'px '+font;c.fillText(s,W/2,H*.53,W*.99)})
}
function led(g,l,x,y,z){return add(g,new T.SphereGeometry(.045,16,10),l,x,y,z)}
function rack(g){
 ink.envMapIntensity=.29
 const chip=group(g),faces=[],pulses=[],breaks=[]
 for(let k=0;k<4;k++){
  const part=group(chip);faces.push(part)
  const a=2.72-k*.105
  box(part,a,a,.265,.18,k%2?carbon:steel,0,0,0)
  box(part,a-.032,a-.032,.17,.18,k===3?ink:green,0,0,.073)
  box(part,a-.065,a-.065,.108,.17,k===3?green:light,0,0,.13)
  box(part,a-.12,a-.12,.136,.13,k===3?ink:carbon,0,0,.16)
  for(let x of [-1,1])for(let y of [-1,1]){
   disk(part,.055,.058,steel,x*(a/2-.21),y*(a/2-.21),.223)
   box(part,.062,.012,.008,.002,ink,x*(a/2-.21),y*(a/2-.21),.254)
  }
 }
 const top=faces[3]
 label(top,job.chip,1.74,.82,0,.04,.244)
 for(let y of [-1,1])for(let j=0;j<10;j++)box(top,.095,.053,.025,.009,j%4?light:rim,(j-4.5)*.147,.685*y,.246)
 for(let n of [-1,1]){
  for(let k=0;k<13;k++)box(chip,.106,.22,.28,.027,k%3?steel:light,(k-6)*.188,1.406*n,0)
  const target=group(g);target.position.set(n*3.475,0,0);target.rotation.y=-n*.26
  if(n<0){
   for(let i=0;i<3;i++){
    const s=group(target);s.position.y=.60*(i-1)
    for(const [r,h,y,m] of [[.91,.49,0,carbon],[.92,.066,.21,steel],[.92,.067,-.21,rim],[.916,.036,.12,light]])add(s,new T.CylinderGeometry(r,r,h,80),m,0,y,0)
    for(let j=-1;j<=1;j++)led(s,j===0?white:light,j*.165,-.028,.908)
   }
   add(target,new T.CylinderGeometry(.77,.77,.023,60),green,0,.849,0)
   add(target,new T.CylinderGeometry(.78,.78,.03,60),rim,0,.856,0)
   ring(target,.694,light,0,.885,0).rotation.x=PI/2
   target.rotation.x=.23
  }else{
   const disc=group(target)
   disk(disc,1.023,.29,steel,0,0,0)
   disk(disc,.944,.067,carbon,0,0,.16)
   ring(disc,.9,light,0,0,.21)
   label(disc,job.iso,1.12,1.51,0,0,.22,'#adffca',.88)
   for(let j=0;j<48;j++){let a=j*PI/24;box(disc,.052,.068,.269,.01,rim,Math.sin(a)*1.024,Math.cos(a)*1.024,0).rotation.z=-a}
   target.rotation.y=-.42
  }
  for(let i=-2;i<=2;i++){
   let c=track(g,[[1.1*n,i*.24,0],[1.65*n,i*.24,0],[2.15*n,i*.377,0],[2.57*n,i*.377,0]],.039,rim)
   pulses.push([c,add(g,new T.SphereGeometry(.07,12,9),i%2?white:light),i,n])
  }
 }
 for(let j=0;j<26;j++){
  const o=box(g,.065,.065,.065,.009,j%4?light:white,0,0,0);breaks.push(o)
 }
 return (t,p,s)=>{
  faces.forEach((a,k)=>a.position.z=(k-1.5)*(.26+.18*s))
  chip.rotation.y=.12*Math.sin(t*1.7)
  pulses.forEach(([curve,obj,i,n])=>{const u=(t*1.14+(i+2)*.23)%1;obj.position.copy(curve.getPoint(n===1?u:1-u))})
  breaks.forEach((b,i)=>{let u=(.46*t+i*.382)%1;b.position.set(-3.15+.86*u+Math.sin(i*14)*u*.78,.62+u*1.07,.34+.67*Math.sin(i*52));b.scale.setScalar(Math.sin(PI*u)*1.2);b.rotation.set(t+i,t,t)})
 }
}
function gallery(g){
 const cards=[]
 const fields=job.fields
 for(let i=0;i<4;i++){
  const a=group(g);cards.push(a)
  const base=new T.MeshStandardMaterial({color:0x062716,metalness:.14,roughness:.61,envMapIntensity:.36})
  box(a,3.82,1.44,.26,.15,steel,0,0,-.09)
  box(a,3.78,1.39,.18,.11,green,0,0,.007)
  box(a,3.73,1.34,.15,.086,light,0,0,.042)
  box(a,3.68,1.29,.141,.079,base,0,0,.064)
  const panel=group(a);panel.position.set(-1.17,0,.15)
  disk(panel,.483,.06,ink,0,0,0);ring(panel,.476,rim,0,0,.04)
  if(i===0){
   disk(panel,.135,.067,white,0,.148,.07)
   const sh=new T.Shape();sh.moveTo(-.292,-.229);sh.bezierCurveTo(-.292,.051,.292,.051,.292,-.229);sh.lineTo(-.292,-.229)
   add(panel,new T.ExtrudeGeometry(sh,{depth:.033,bevelSize:.007,bevelThickness:.012}),light,0,0,.05)
  }else if(i===1){
   box(panel,.38,.64,.066,.05,light,0,0,.06);box(panel,.31,.533,.06,.025,ink,0,0,.085)
   box(panel,.096,.024,.026,.009,white,0,-.237,.115);box(panel,.12,.025,.023,.007,white,0,.23,.11)
  }else if(i===2)label(panel,'#',.57,.72,0,0,.07,'#6dffa4',.8)
  else{
   for(let k=-1;k<=1;k++)box(panel,.067,.32,.07,.016,white,k*.181,-.036,.072)
   box(panel,.598,.059,.06,.016,light,0,-.26,.072)
   const sh=new T.Shape();sh.moveTo(-.32,.185);sh.lineTo(.32,.185);sh.lineTo(0,.33);sh.closePath()
   add(panel,new T.ExtrudeGeometry(sh,{depth:.045,bevelSize:.014,bevelThickness:.009}),light,0,0,.05)
  }
  label(a,fields[i],2.18,.51,.547,.117,.153,'#e8fff4',i===1?.744:.84)
  for(let j=0;j<10;j++)box(a,.164,.051,.037,.01,j<5?light:rim,j*.215-.44,-.254,.15)
  a.baseMat=base
 }
 return (t,f,s)=>{
  cards.forEach((a,i)=>{
    const x=i%2===0?-1:1,y=i<2?1:-1
    const opening=ease((t+.12-.084*i)/1.1),highlight=Math.exp(-((t-1-i*.91)**2)/.28)
    a.position.set(x*(.45+1.54*opening+.1*s),y*(.04+.736*opening+.053*s),i*.014+.27*highlight-(1-opening)*i*.31)
    a.rotation.set(.06*y*Math.sin(t*1.4+i),-x*(.36-.3*opening+.06*highlight),y*.008+.32*x*(1-opening))
    a.baseMat.emissive.setRGB(.002,.103*highlight,.018*highlight)
  })
 }
}
function mobile(g){
 const phone=group(g),coin=group(g),showCoin=bankSeal(coin)
 for(let [w,h,z,m] of [[2.02,3.52,-.12,steel],[1.99,3.49,-.02,carbon],[1.88,3.39,.025,rim],[1.84,3.35,.054,ink]]){
  box(phone,w,h,.17,.17,m,0,0,z)
 }
 box(phone,.56,.092,.019,.035,carbon,0,1.47,.15)
 disk(phone,.027,.018,rim,.21,1.465,.16)
 box(phone,.6,.029,.016,.013,white,0,-1.475,.152)
 label(phone,job.iso,1.33,.54,0,1.03,.157,'#deffed',.86)
 const check=group(phone)
 check.position.set(0,.10,.169)
 disk(check,.595,.052,green,0,0,0);ring(check,.594,light,0,0,.045,.038)
 if(job.early)label(check,'!',.6,.87,0,0,.1);else for(const [x,y,w,a] of [[-.165,-.08,.34,-.78],[.125,.013,.62,.797]]){
  box(check,w,.105,.064,.028,white,x,y,.087).rotation.z=a
 }
 const arcs=[]
 for(let i=0;i<2;i++){
  const a=ring(check,.634,new T.MeshBasicMaterial({color:0x54fa99,transparent:true}),0,0,.035,.009);arcs.push(a)
 }
 label(phone,'Report',1.46,.36,0,-.82,.16,'#f1fff8',.84)
 label(phone,job.early?'EARLY':'UPDATE',1.4,.38,0,-1.145,.16,'#63ff9a',.71,'Plex')
 for(let k=0;k<2;k++)box(phone,.055,.288,.11,.018,steel,-1.02,.82-k*.46,-.055)
 const trackDots=[]
 for(let k=0;k<14;k++)trackDots.push(led(g,k%2?light:white,0,0,0))
 return (t,f,s)=>{
  const enter=ease((t+.05)/1.08)
  phone.rotation.set(.06*Math.cos(t),-.25+.16*enter,.1-.1*enter)
  phone.position.set(1.50+.41*s,.023+.043*Math.sin(t*1.54),0)
  coin.position.set(-1.422-.384*s,-.04,.01)
  coin.scale.setScalar(.82)
  showCoin(t,f)
  check.scale.setScalar(.045+.95*ease((t-.16)/.86))
  arcs.forEach((a,k)=>{let u=(t*.88+.5*k)%1;a.scale.setScalar(.94+u*.34);a.material.opacity=(1-u)*.9})
  for(let [k,b] of trackDots.entries()){
   const q=(t*.57+k/14)%1;b.position.set(-1.31+3.22*q,.65*Math.sin(q*PI),-.63)
   b.scale.setScalar(.84+.48*Math.sin(q*PI))
  }
 }
}
function motion(n,f){
 const path=window.INPUT.motion[n],k=clamp(f)*4.999999,i=Math.floor(k),v=k-i
 return path[0].map((_,j)=>{
  const [a,b,c,d]=[-1,0,1,2].map(x=>path[Math.min(5,Math.max(0,i+x))][j])
  return b+.5*v*((c-a)+v*((2*a-5*b+4*c-d)+v*(3*(b-c)+d-a)))
 })
}
export function studio(){
 const r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true}),scene=new T.Scene(),cam=new T.PerspectiveCamera(34,.8,.1,100)
 r.setSize(1080,1350);cam.position.z=21
 const pm=new T.PMREMGenerator(r);scene.environment=pm.fromScene(new RoomEnvironment(),.025).texture;scene.environmentIntensity=1.19;pm.dispose()
 const key=new T.DirectionalLight(0xe3ffef,1.87);key.position.set(-4,6,5);scene.add(key)
 const side=new T.PointLight(0x54ff9b,190),front=new T.PointLight(0x50dc8a,105);scene.add(side,front)
 const groups=[group(scene),group(scene),group(scene)]
 const models={switch:rack,fields:gallery,payment:mobile,...rigs({group,box,ring,disk,add,label,led,track,steel,rim,carbon,ink,green,light,white,job,ease})}
 const shots=job.shots||classic
 const draw=groups.map((g,i)=>models[shots[i]](g))
 return (n,t,f)=>{
  groups.forEach((g,i)=>g.visible=i===n)
  const [yaw,pitch,scale,s,b]=motion(n,f)
  const g=groups[n]
  g.rotation.set(pitch*PI/180,yaw*PI/180,.012*Math.sin(t*1.26))
  g.position.y=.036*Math.sin(t*1.98)
  g.scale.setScalar(scale)
  draw[n](t,f,s)
  side.position.set(-7+14*f,3,-4);front.position.set(5,2*Math.cos(t*1.25),3)
  front.intensity=26+b*27;side.intensity=123+76*b
  r.render(scene,cam)
  return r.domElement
 }
}
