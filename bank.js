import * as T from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
export function bank(el,name){
 let renderer
 try{renderer=new T.WebGLRenderer({alpha:true,antialias:true})}catch{el.textContent='3D requires WebGL 2.';return ()=>{}}
 const seed=Array.from(name).reduce((n,ch)=>(Math.imul(31,n)+ch.codePointAt(0))>>>0,0)
 const style=seed%3
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(34,1,.1,100)
 renderer.setPixelRatio(Math.min(devicePixelRatio,2))
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFShadowMap
 el.append(renderer.domElement)
 const ctrl=new OrbitControls(cam,renderer.domElement)
 ctrl.enablePan=false;ctrl.minDistance=10;ctrl.maxDistance=31;ctrl.maxPolarAngle=1.55;ctrl.minPolarAngle=.12
 ctrl.target.set(0,2.2,0);cam.position.set(8.4,7.6,15.8);ctrl.update();ctrl.saveState()
 const stone=new T.MeshStandardMaterial({color:0x9fceb8,roughness:.63}),trim=new T.MeshStandardMaterial({color:0xc8ffe0,roughness:.51}),dark=new T.MeshStandardMaterial({color:0x132c27,metalness:.4}),glass=new T.MeshStandardMaterial({color:0x082920,metalness:.6,roughness:.15}),green=new T.MeshBasicMaterial({color:0x4aff99}),brass=new T.MeshStandardMaterial({color:0x98b486,metalness:.45}),windowLight=new T.MeshBasicMaterial({color:0x3b9074})
 const warm=new T.MeshBasicMaterial({color:0xffdfa3})
 const batches=new Map()
 function piece(geo,m,x,y,z){
 if(!batches.has(m))batches.set(m,[])
 const g=geo.index?geo.toNonIndexed():geo
 batches.get(m).push(g.translate(x,y,z))
 }
 const box=(m,w,h,d,x,y,z)=>piece(new T.BoxGeometry(w,h,d),m,x,y,z)
 const cyl=(m,t,b,h,x,y,z,n=32)=>piece(new T.CylinderGeometry(t,b,h,n),m,x,y,z)
 // Stepped granite podium with inlaid perimeter lighting
 box(dark,10.7,.24,8.1,0,-.18,0)
 box(green,10.64,.026,8.04,0,-.05,0)
 box(dark,10.5,.1,7.96,0,.01,0)
 for(let i=0;i<6;i++)box(i%2?stone:trim,8.6-i*.14,.105,6.8-i*.32,0,.11+i*.105,-.05-i*.08)
 box(stone,7.56,3.27,4.04,0,2.32,-.53)
 for(let i=0;i<12;i++)box(brass,7.58,.018,4.055,0,.82+i*.27,-.53)
 for(const side of [-1,1]){
 for(let k=0;k<4;k++){
 const z=-2.03+k*1.01
 box(trim,.17,2.51,.76,side*3.77,2.28,z)
 box(glass,.21,2.32,.61,side*3.77,2.28,z)
 for(let j=0;j<5;j++)box(j%3?brass:windowLight,.23,.038,.6,side*3.77,1.5+j*.39,z)
 box(trim,.26,2.92,.14,side*3.78,2.27,z-.48)
 }
 for(let k=1;k<=3;k++){
 const x=side*k*1.045
 for(const z of [1.51,-2.57]){
 box(trim,.93,2.44,.1,x,2.27,z)
 box(glass,.78,2.29,.13,x,2.27,z)
 box(brass,.035,2.3,.15,x,2.27,z)
 for(let j=0;j<4;j++)box(j===3?windowLight:brass,.78,.043,.16,x,1.44+j*.49,z)
 }}
 box(glass,.53,2.16,.18,side*.28,1.8,1.59)
 box(brass,.034,.7,.1,side*.09,1.7,1.71)
 box(trim,.13,2.5,.34,side*.62,1.92,1.64)
 }
 box(dark,1.49,.33,.5,0,3.06,1.65)
 box(green,1.46,.04,.5,0,2.9,1.66)
 // Ground floor and entry canopy
 if(style===2){
 for(let k=-6;k<=6;k++){
 const x=k*.57
 box(glass,.54,3.05,.07,x,2.24,2.13)
 box(brass,.026,3.08,.08,x+.275,2.24,2.16)
 for(let n=0;n<3;n++)box(n===2&&k%2?warm:windowLight,.49,.77,.035,x,1.28+n*.94,2.18)
 }
 for(const s of [-1,1]){
 box(trim,.2,3.26,.4,s*3.78,2.31,2.08)
 box(dark,.67,1.27,.15,s*.35,1.32,2.3)
 box(brass,.024,.56,.03,s*.09,1.26,2.405)
 box(brass,.09,1.65,.12,s*1,1.51,2.86)
 }
 box(dark,3.65,.12,1.1,0,2.28,2.77)
 box(green,3.65,.028,1.1,0,2.2,2.77)
 }else{
 // Fluted column shafts and layered capitals
 for(let i=0;i<6;i++){
 const x=(i-2.5)*1.36,z=2.04
 box(trim,.6,.17,.62,x,.79,z)
 cyl(stone,.26,.31,.15,x,.94,z)
 cyl(trim,.18,.225,2.44,x,2.21,z)
 for(let j=0;j<15;j++){const a=j*2*Math.PI/15;cyl(stone,.014,.016,2.4,x+.195*Math.cos(a),2.23,z+.195*Math.sin(a),8)}
 for(const [h,r] of [[1.05,.25],[3.39,.23],[3.48,.27],[3.58,.31]])cyl(trim,r,r,.085,x,h,z)
 box(stone,.64,.17,.64,x,3.7,z)
 }
 }
 for(const [y,w,h,m] of [[3.86,7.95,.2,trim],[4.02,8.15,.12,brass],[4.27,7.95,.43,dark],[4.54,8.24,.14,trim],[4.66,8.45,.12,stone]])box(m,w,h,5.35,0,y,-.15)
 for(let j=-16;j<=16;j++)box(trim,.14,.13,.15,j*.24,4.52,2.55)
 box(green,7.96,.031,.04,0,4.1,2.54)
 if(style){
 const levels=5+(seed%5)
 ctrl.target.y=3.9+(levels-5)*.23;cam.position.set(10,9.7,19+(levels-5)*.8);ctrl.update();ctrl.saveState()
 for(let i=0;i<levels;i++){
 const setback=style===1?Math.floor(i/3)*.68:i*.09
 const w=7.4-setback*2,d=4.55-setback*.84,y=5+i*.56
 box(glass,w,.55,d,0,y,-.15)
 box(style===1?trim:dark,w+.11,.08,d+.12,0,y+.265,-.15)
 for(const side of [-1,1]){
 for(let j=0;j<12;j++){
 const x=(j-5.5)*w/12
 box((seed+13*i+j*j+side*j)%7<2?warm:(j+i)%3?windowLight:glass,w/12-.085,.32,.02,x,y,side*(d/2)-.15)
 box(style===1?stone:dark,.047,.55,.09,x-w/24,y,side*d/2-.15)
 }
 for(let j=0;j<8;j++)box((seed+7*j+i)%5?windowLight:warm,.02,.34,d/8-.064,side*w/2,y,(j-3.5)*d/8-.15)
 }
 if(i===levels-1||style===1&&i%3===2)box(green,w+.12,.035,d+.13,0,y+.32,-.15)
 }
 box(dark,2.7,.52,1.8,0,5+levels*.56,-.15)
 cyl(brass,.02,.06,1.08,.96,5.74+levels*.56,-.3)
 cyl(green,.05,.05,.1,.96,6.28+levels*.56,-.3)
 }else{
 const tri=(w,h,d,y,z,m)=>{
 const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);s.closePath()
 piece(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),m,0,y,z)}
 tri(8.35,1.34,5.43,4.71,-2.86,stone);tri(7.37,1.12,.05,4.76,2.57,dark)
 tri(6.75,.97,.04,4.78,2.62,brass);tri(6.34,.86,.03,4.79,2.66,dark)
 for(const side of [-1,1]){
 piece(new T.BoxGeometry(4.55,.14,5.66).rotateZ(-side*.316),trim,side*2.11,5.39,-.15)
 piece(new T.BoxGeometry(4.48,.035,.05).rotateZ(-side*.316),green,side*2.11,5.39,2.69)
 for(let i=0;i<3;i++){
 const x=side*4.65,z=i*2.45-2.4
 cyl(dark,.33,.27,.22,x,.17,z)
 cyl(brass,.05,.055,.6,x,.55,z)
 for(let j=0;j<3;j++)cyl(dark,0,.43-j*.09,.82,x,.92+j*.32,z,9)
 }
 for(let i=0;i<4;i++){let x=side*(1.9+i*.87);cyl(dark,.073,.085,.42,x,.28,3.62);cyl(green,.07,.07,.09,x,.5,3.62)}
 }
 piece(new T.TorusGeometry(.27,.026,10,48),green,0,5.14,2.72)
 for(let j=-1;j<=1;j++)box(green,.044,j===0?.34:.21,.035,j*.106,5.14,2.73)
 }
 for(const side of [-1,1])for(const z of [-2.8,-1,.85,2.6]){
 const x=side*4.78
 box(stone,.54,.19,.56,x,.16,z)
 cyl(brass,.045,.064,.48,x,.45,z,8)
 piece(new T.IcosahedronGeometry(.375,1).scale(1,1.6,1),dark,x,.98,z)
 }
 // Road surface, broken lane lines, crosswalks and lamps
 for(const side of [-1,1]){
 box(dark,15,.09,2,0,-.25,side*5.11)
 box(dark,2,.09,8.2,side*6.45,-.25,0)
 for(let j=-5;j<=5;j++)box(stone,.56,.012,.036,j*1.35,-.198,side*5.11)
 for(let j=0;j<6;j++)box(trim,.65,.01,.13,side*4.82,-.195,4.4+j*.28)
 for(let j=-1;j<=1;j++){
 const x=side*5.05,z=j*3.65
 cyl(brass,.023,.042,1.6,x,.8,z,8)
 box(warm,.21,.11,.21,x,1.62,z)
 box(dark,.25,.05,.25,x,1.71,z)
 }
 box(stone,.95,.22,.41,side*2.9,-.07,side*5.54)
 box(glass,.57,.17,.37,side*2.9,.12,side*5.54)
 for(const z of [-.12,.12])box(warm,.03,.062,.09,side*3.38,-.02,side*5.54+z)
 }
 for(const [m,gs] of batches){const mesh=new T.Mesh(mergeGeometries(gs),m);mesh.receiveShadow=true;mesh.castShadow=!m.isMeshBasicMaterial;scene.add(mesh);gs.forEach(g=>g.dispose())}
 const c=document.createElement('canvas');c.width=1536;c.height=96
 const g=c.getContext('2d');g.fillStyle='#daffdf';g.textAlign='center';g.font='bold 69px Georgia';g.fillText(name.toUpperCase(),768,73,1470)
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
 const sign=new T.Mesh(new T.PlaneGeometry(6.8,.4),new T.MeshBasicMaterial({map:tex,transparent:true}))
 sign.position.set(0,4.29,2.56);scene.add(sign)
 const grid=new T.GridHelper(42,70,0x249d63,0x154232);grid.position.y=-.33;scene.add(grid)
 scene.fog=new T.FogExp2(0x031009,.026)
 scene.add(new T.HemisphereLight(0xcaffde,0x153525,1.4))
 for(const [x,y,z,col,i] of [[-6,10,6,0xd7ffea,2.2],[5,3,-3,0x31ff97,2.3]]){
 const l=new T.DirectionalLight(col,i);l.position.set(x,y,z)
 if(x<0){l.castShadow=true;l.shadow.mapSize.set(1024,1024);Object.assign(l.shadow.camera,{left:-10,right:10,bottom:-10,top:10,near:.1,far:40});l.shadow.normalBias=.025}
 scene.add(l)}
const pads=new T.Mesh(new T.PlaneGeometry(15,12.4),new T.MeshStandardMaterial({color:0x132f27,roughness:.85}))
 pads.rotation.x=-Math.PI/2;pads.position.y=-.31;pads.receiveShadow=true;scene.add(pads)
 for(const x of [-4.9,4.9]){const lamp=new T.PointLight(0xffdda0,4,4);lamp.position.set(x,1.52,3.5);scene.add(lamp)}
 const draw=()=>renderer.render(scene,cam)
 ctrl.addEventListener('change',draw)
 const resize=new ResizeObserver(()=>{if(el.clientWidth){cam.aspect=el.clientWidth/el.clientHeight;cam.updateProjectionMatrix();renderer.setSize(el.clientWidth,el.clientHeight);draw()}})
 resize.observe(el)
 const move=k=>{if(k==='reset')return ctrl.reset()
 const p=cam.position.clone().sub(ctrl.target)
 if(k==='left'||k==='right')p.applyAxisAngle(new T.Vector3(0,1,0),k==='left'?-.27:.27)
 else p.multiplyScalar(k==='in'?.84:1.18)
 cam.position.copy(p.add(ctrl.target));ctrl.update()}
 el.parentElement.querySelectorAll('[data-bank]').forEach(b=>b.onclick=()=>move(b.dataset.bank))
 el.onkeydown=e=>{const k=({ArrowLeft:'left',ArrowRight:'right','+':'in','-':'out',Home:'reset'})[e.key];if(k){e.preventDefault();move(k)}}
 return ()=>{resize.disconnect();ctrl.dispose();scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});tex.dispose();renderer.dispose();renderer.forceContextLoss()}
}
