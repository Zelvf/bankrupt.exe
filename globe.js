import {earthSurface} from './earth-surface'
import capitals from './capitals.json'
import * as T from 'three'
import {feature} from 'topojson-client'
import {geoPath,geoEquirectangular,geoBounds,geoCentroid} from 'd3-geo'
export const HEATMAP=4
const band=n=>n>=25?4:n>=10?3:n>=4?2:n>0?1:0
export async function globe(el,C,choose,tip,blurSearch){
 const world=await fetch('/world.json').then(r=>r.json()),features=feature(world,world.objects.countries).features
 const preference=matchMedia('(prefers-reduced-motion: reduce)'),motion=preference.matches
 const W=innerWidth<650?2048:4096,colors=document.createElement('canvas')
 colors.width=W;colors.height=W/2
 const ctx=colors.getContext('2d',{willReadFrequently:true}),path=geoPath(geoEquirectangular().scale(W/(2*Math.PI)).translate([W/2,W/4]),ctx)
 const codes=Object.keys(C),byId=Object.fromEntries(codes.map(k=>[C[k][2],k])),shapes={}
 features.forEach(f=>{
 const k=byId[f.id]||({Kosovo:'XK',France:'FR',Norway:'NO'})[f.properties.name]
 if(!k)return
 shapes[k]=f
 ctx.fillStyle='rgb('+(codes.indexOf(k)+1)+',0,0)';ctx.beginPath();path(f);ctx.fill()
 })
 const tex=colors.cloneNode(),brush=tex.getContext('2d'),draw=geoPath(path.projection(),brush)
 const texture=new T.CanvasTexture(tex)
 // The red channel is land, green is the outline, and blue carries the
 // country band in heatmap mode. Keep the pointer hit-test canvas separate.
 let showHeat=true,showRisk=false,risk={},painted='',outline=new Set(),pulseAt=0
 const shade=(k,values)=>showRisk?risk[k]||0:band(values[k])
 function paint(sel,values={}){
 const stamp=[showHeat,showRisk,sel,showRisk?'':[...outline].join(','),showHeat?codes.map(k=>shade(k,values)).join(''):''].join(':')
 if(stamp===painted)return
 painted=stamp
 brush.fillStyle='#000';brush.fillRect(0,0,W,W/2)
 for(const [k,f] of Object.entries(shapes)){
 const blue=showHeat?Math.round(255*shade(k,values)/4):k===sel?128:0
 brush.beginPath();draw(f);brush.fillStyle='rgb(255,0,'+blue+')';brush.fill()
 brush.strokeStyle='rgb(255,153,'+(showHeat?blue:0)+')';brush.lineWidth=W/5700;brush.stroke()
 }
 if(!showRisk)for(const k of outline){
  if(!shapes[k]||k===sel)continue
  brush.beginPath();draw(shapes[k]);brush.lineWidth=W/1170
  brush.strokeStyle='rgb(255,255,'+(showHeat?Math.round(255*shade(k,values)/4):0)+')';brush.stroke()
 }
 if(shapes[sel]){brush.beginPath();draw(shapes[sel]);brush.lineWidth=3;brush.strokeStyle=showHeat?'rgb(255,255,'+Math.round(255*shade(sel,values)/4)+')':'#ffffff';brush.stroke()}
 texture.needsUpdate=true
 }
 paint('')
 let renderer
 try{renderer=new T.WebGLRenderer({alpha:true,antialias:true})}catch{
 el.innerHTML='<button id="fallback">Browse countries · 3D unavailable</button>';el.firstChild.onclick=()=>choose('list');return ()=>{}
 }
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.01,30)
 cam.position.z=10
 const loader=new T.TextureLoader()
 let burst=new Set(),sunTime=0,links=[],city=''
 const uniforms={pulse:{value:.52},reveal:{value:1},sunDir:{value:new T.Vector3(1,0,0)},night:{value:loader.load('/night.jpg',()=>dirty=true)},land:{value:texture},heightMap:{value:loader.load('/height.jpg',()=>dirty=true)},photo:{value:loader.load('/earth.jpg',()=>dirty=true)},mode:{value:HEATMAP}}
 const mat=new T.ShaderMaterial({uniforms,vertexShader:`
 varying vec2 v;varying vec3 n;
 void main(){v=uv;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
 varying vec2 v;varying vec3 n;
 uniform sampler2D land,heightMap,photo,night;uniform vec3 sunDir;uniform float mode,reveal,pulse;
 void main(){
 vec3 m=texture2D(land,v).rgb;
 float h=texture2D(heightMap,v).r;
 float relief=clamp((h-texture2D(heightMap,v+vec2(-.001,.001)).r)*3.,-.35,.35);
 vec3 sun=normalize(sunDir);
 vec3 N=normalize(n);
 vec3 dx=dFdx(N),dy=dFdy(N);
 vec3 terrain=normalize(N-clamp(dFdx(h)*8.,-.4,.4)*normalize(dx)-clamp(dFdy(h)*8.,-.4,.4)*normalize(dy));
 float light=dot(normalize(mix(N,terrain,m.r)),sun);
 float sheen=pow(max(dot(N,normalize(sun+vec3(0.,0.,1.))),0.),34.);
 
 float edge=clamp(1.-max(N.z,0.),0.,1.);
 float slope=dot(terrain,normalize(vec3(-.55,.76,.38)))-dot(N,normalize(vec3(-.55,.76,.38)));
 float hill=clamp(slope,-.48,.42);
 float scatter=pow(edge,3.8)*(.52+.48*smoothstep(-.6,.6,light));

 vec2 grid=v*vec2(540.,270.);
 float dots=1.-smoothstep(.14,.29,length(fract(grid)-.5));
 float fade=1.-smoothstep(.45,1.25,length(fwidth(grid)));
 vec3 earth=texture2D(photo,v).rgb;
 vec3 dark=texture2D(night,v).rgb;
 float dusk=smoothstep(-.17,.26,light);
 vec3 lamps=max(dark-vec3(.07,.10,.15),vec3(0.))*vec3(1.45,1.27,1.1);
 vec3 water=vec3(.002,.043,.05)+vec3(.018,.2,.21)*max(0.,light);
 float lum=dot(earth,vec3(.27,.6,.13));
 vec3 landTint=vec3(.025,.30,.19)+vec3(.33,.60,.47)*(lum*.85+relief*.8+h*.32);
 vec3 afterDark=mix(vec3(.006,.042,.056),vec3(.035,.146,.139)+lum*.084,m.r)+lamps;
 vec3 col=mix(afterDark,mix(water,landTint,m.r)*(.63+.52*max(light,0.)),dusk);
 if(mode==1.){
  vec3 base=mix(vec3(.045,.24,.155),vec3(.62,.67,.37),smoothstep(.03,.54,h));
  base=mix(base,vec3(.88,.99,.94),smoothstep(.49,.89,h));
  col=mix(water,base*(.74+.34*lum+.18*light+.9*hill)+relief*.46,m.r);
 }
 if(mode==2.) col=earth*(.82+.18*N.z+.08*light)+relief*.18;
 if(mode==5.) col=afterDark+lamps*.36;
 if(mode==4.||mode==6.){
  float level=clamp(4.*m.b/max(m.r,.001),0.,4.);
  vec3 tint=mix(vec3(.035,.145,.118),vec3(.045,.56,.35),min(level,1.));
  tint=mix(tint,vec3(.58,.85,.23),clamp(level-1.,0.,1.));
  tint=mix(tint,vec3(1.,.69,.15),clamp(level-2.,0.,1.));
  tint=mix(tint,vec3(1.,.23,.095),clamp(level-3.,0.,1.));
  if(mode==6.){
   tint=mix(vec3(.045,.13,.13),vec3(.14,.42,.35),min(level,1.));
   tint=mix(tint,vec3(.22,.93,.60),clamp(level-1.,0.,1.));
   tint=mix(tint,vec3(1.,.70,.25),clamp(level-2.,0.,1.));
   tint=mix(tint,vec3(1.,.29,.21),clamp(level-3.,0.,1.));
  }
  float shade=clamp(.72+.3*lum+.16*h+.44*relief+.13*N.z+.42*hill,.52,1.14);
  col=mix(vec3(.006,.041,.044),tint*shade,m.r);
  col=mix(col,vec3(.49,.99,.77),m.g*.5);
  col=mix(col,vec3(.93,1.,.85),smoothstep(.62,.96,m.g)*(.32+.68*pulse));
 }
 vec2 lines=v*vec2(24.,12.);
 vec2 q=abs(fract(lines+.5)-.5)/max(fwidth(lines),vec2(.00001));
 float wire=1.-smoothstep(.15,1.,min(q.x,q.y));
 if(mode==0.)col+=vec3(.01,.048,.045)*wire;
 if(mode==3.)col=vec3(.001,.024,.018)+vec3(.08,.74,.38)*(dots*fade*m.r*.7+wire*.36+m.r*.10);
 if(mode<3.)col+=vec3(.19,.43,.46)*sheen*(1.-m.r);
 if(mode!=4.&&mode!=6.)col+=m.g*vec3(.15,.56,.37)*(mode==2.?.22:1.)+m.b*vec3(.33,.6,.18);
 col+=vec3(.012,.27,.19)*pow(edge,2.3)+vec3(.43,.98,.69)*pow(edge,11.);
 if(mode!=6.)col+=smoothstep(.6,.97,m.g)*pulse*vec3(.24,.44,.31);
 col+=scatter*vec3(.06,.28,.29)+vec3(.35,.64,.62)*pow(edge,19.);
 // Raking light over the North Atlantic, then blend back into live daylight.
 if(reveal<1.){
  float ignite=smoothstep(.0,.28,reveal);
  float spread=smoothstep(.1,.5,reveal);
  float facing=dot(terrain,vec3(-.66,.75,0.));
  float dawn=smoothstep(.58,1.,facing);
  float rim=pow(edge,8.);
  float arc=pow(max(dot(N,vec3(-.66,.75,0.)),0.),10.);
  vec3 ice=vec3(.22,1.,.75);
  vec3 surface=vec3(.006,.022,.024)+vec3(.085,.22,.20)*m.r*(.25+lum+relief);
  float lights=dot(dark,vec3(.299,.587,.114));
  surface+=vec3(.39,1.,.88)*smoothstep(.105,.86,lights);
  surface+=dawn*(.24+.95*lum+.2*m.r)*ice;
  vec3 opening=surface*spread+ice*rim*(.12+.14*spread+arc*1.9)*(.34+.66*ignite);
  opening+=ice*pow(edge,2.4)*(.018+.86*arc)*ignite;
  col=mix(opening,col,smoothstep(.64,1.,reveal));
 }
 gl_FragColor=vec4(col,1.);
 }`})
 const sphere=new T.Mesh(new T.SphereGeometry(1,192,128).rotateY(-Math.PI/2),mat)
 scene.add(sphere)
 const overlay=document.createElement('canvas'),g=overlay.getContext('2d')
 el.append(renderer.domElement,overlay)
 let w,H,R,lat=23,lon=24,z=1,goal=[23,24,1],dirty=true,counts={},recent=new Set(),banks=false,sel='',spin=false,marks=[],last=0
 const surface=earthSurface(sphere,()=>dirty=true)
 const orbit=()=>uniforms.mode.value===2
 const hero=el.closest('#hero'),aura=el.previousElementSibling
 let entering=!motion&&!hero.inert&&!hero.classList.contains('war'),started=0,firstPaint=0
 const light=document.createElement('span')
 light.className='sunrise'
 light.setAttribute('aria-hidden','true')
 function finishEntry(){
  if(!entering)return
  entering=false;dirty=true;uniforms.reveal.value=1
  hero.classList.remove('revealing')
  hero.style.removeProperty('--arrival')
  light.remove()
  if(w&&H)resize()
  document.removeEventListener('pointerdown',finishEntry,true)
  document.removeEventListener('keydown',finishEntry,true)
  document.removeEventListener('wheel',finishEntry,true)
 }
 if(entering){
  hero.classList.add('revealing')
  el.append(light)
  document.addEventListener('pointerdown',finishEntry,true)
  document.addEventListener('keydown',finishEntry,true)
  document.addEventListener('wheel',finishEntry,{capture:true,passive:true})
 }
 let story=null
 function frameStory(){
  const [, , ,latitude,longitude]=C[story.key]
  // Offset the country marker below center to make room for the annotation.
  const zoom=1.68,offset=Math.min(.72,H*(H<470?.23:.145)/(R*zoom))
  goal=[Math.min(88,latitude+Math.asin(offset)/rad),longitude,zoom]
 }
 const pins=new Map()
 function updatePins({only,pins:labels,reports=new Map(),community=new Map()}){
 for(const [cc,label] of community)labels.set('~'+cc,label)
 for(const [cc,label] of reports)labels.set('@'+cc,label)
 banks=only
 for(const [key,node] of pins)if(!labels.has(key)){node.remove();pins.delete(key)}
 for(const [key,label] of labels){
 let node=pins.get(key)
 if(!node){
 node=document.createElement('button')
 node.className='bankPin';node.dataset.country=key;node.hidden=true
 node.innerHTML='<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2 1 8v1h22V8zM4 10h3v8H4zm6.5 0h3v8h-3zm6.5 0h3v8h-3zM3 19h18v1H3zm-2 2h22v2H1z"/></svg>'
 const early=key.startsWith('@'),social=key.startsWith('~')
 if(early){
  node.dataset.country=key.slice(1)
  node.classList.add('reportPin')
  node.innerHTML='<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="2" fill="currentColor"/><path d="M6 6a6 6 0 0 0 0 8m8-8a6 6 0 0 1 0 8M3.5 3.5a9 9 0 0 0 0 13m13-13a9 9 0 0 1 0 13"/></svg>'
 }
 if(social){
  node.dataset.country=key.slice(1)
  node.classList.add('communityPin')
  node.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a9 9 0 0 1-9 9 10 10 0 0 1-4-.9L3 21l1.3-5.1A9 9 0 1 1 21 11.5Z"/><path d="M8 10h8M8 14h5"/></svg>'
 }
 node.onclick=e=>{e.stopPropagation();tip();choose(early||social?key.slice(1):key,social?'community':early?'reports':true)}
 for(const evt of ['pointerdown','pointermove','pointerup','keydown'])node.addEventListener(evt,e=>{e.stopPropagation();tip()})
 el.append(node);pins.set(key,node)
 }
 const initials=label.split(' · ')[0].split(/ +/).filter(x=>/^[A-Z]/.test(x)).slice(0,2).map(x=>x[0]).join('')
 node.dataset.monogram=initials||key
 node.classList.toggle('fresh',recent.has(key))
 node.classList.toggle('burst',burst.has(key))
 node.setAttribute('aria-label',label);node.dataset.hint=label
 }
 }
 function positionPins(ready){
 const occupied=[],visible=new Set()
 const radius=w<450?12:14
 const locations=marks.filter(m=>pins.has(m[2])).reverse()
 if(story){
  const i=locations.findIndex(m=>m[2]===story.key)
  if(i>0)locations.unshift(...locations.splice(i,1))
 }
 for(const key of pins.keys())if(key.startsWith('@')||key.startsWith('~')){
  const p=point(key.slice(1)).applyQuaternion(sphere.quaternion)
  if(p.z>=.04)locations.push([w/2+p.x*R*z,H/2-p.y*R*z,key])
 }
 for(const [x,y,k] of locations){
 if(x<0||x>w||y<0||y>H)continue
 const node=pins.get(k)
 let best=Infinity,px,py
 for(const distance of (banks?[0,29,45,61]:[24,34,45,58,74])){
 for(let j=0;j<(distance?16:1);j++){
 const angle=(j-4)*Math.PI/8
 const X=x+distance*Math.cos(angle),Y=y+distance*Math.sin(angle)
 if(X<radius+2||X>w-radius-2||Y<H*.04+radius||Y>H*.96-radius)continue
 if(Y<64&&Math.abs(X-w/2)<Math.min(195,w*.38)&&w>460)continue
 if(X>w*.96-52&&Y>H*.89-235&&Y<H*.89+20)continue
 if(city&&z>2&&Math.abs(X-w/2)<90&&Math.abs(Y-H/2+46)<18)continue
 if(occupied.some(([a,b])=>(a-X)**2+(b-Y)**2<(radius*2+3)**2))continue
 let score=distance+j*.05
 if(!banks)for(const [a,b] of marks){
 const d=(X-a)**2+(Y-b)**2
 if(d<(radius+6)**2)score+=60
 else if(d<(radius+9)**2)score+=8
 }
 if(score<best){best=score;px=X;py=Y}
 }
 if(best<distance+6)break
 }
 if(px===undefined)continue
 occupied.push([px,py]);visible.add(k)
 if(k===story?.key)story.place(Math.round(px),Math.round(py),w,H,ready)
 node.hidden=false;node.style.transform='translate3d('+Math.round(px)+'px,'+Math.round(py)+'px,0) translate(-50%,-50%)'
 if(Math.hypot(px-x,py-y)>radius){
 g.beginPath();g.moveTo(x,y);g.lineTo(px,py);g.strokeStyle=k.startsWith('~')?'#78d8ffa8':k.startsWith('@')?'#ffc966a8':'#87ffb4b5';g.stroke()
 }
 }
 if(story&&!visible.has(story.key))story.place(null,null,w,H,false)
 for(const [key,node] of pins)if(!visible.has(key))node.hidden=true
 }
 const dpr=Math.min(devicePixelRatio,2)
 let viewWidth,viewHeight,topPad,wide
 function resize(){
  w=el.clientWidth;H=el.clientHeight;R=Math.min(w*.463,H*.46)
  if(story&&R)frameStory()
  wide=entering&&innerWidth>940
  // The opening shot uses the empty space to the right of the normal viewport.
  const bounds=hero.getBoundingClientRect(),box=el.getBoundingClientRect()
  topPad=entering&&!wide?Math.min(48,Math.round(box.top-bounds.top)):0
  viewWidth=entering?Math.ceil(bounds.right-box.left):w
  viewHeight=entering?Math.ceil(Math.min(bounds.bottom-box.top,H+80))+topPad:H
  renderer.domElement.style.top=-topPad+'px'
  renderer.setPixelRatio(dpr);renderer.setSize(viewWidth,viewHeight)
  overlay.width=w*dpr;overlay.height=H*dpr;g.setTransform(dpr,0,0,dpr,0,0);dirty=true
 }
 new ResizeObserver(resize).observe(el)
 const ease=t=>t*t*(3-2*t)
 const rad=Math.PI/180,clamp=(a,l,u)=>Math.min(u,Math.max(l,a))
 const point=k=>new T.Vector3().setFromSphericalCoords(1,(90-C[k][3])*rad,C[k][4]*rad)
 function frame(t){
 requestAnimationFrame(frame)
 if(!w||!H||document.hidden)return
 if(t-sunTime>30000||!sunTime){sunTime=t;dirty=true}
 if(entering&&(hero.inert||hero.classList.contains('war')||preference.matches))finishEntry()
 if(spin&&!hero.inert&&!pointers.size){goal[1]+=Math.min(60,t-last)*.002/Math.max(1,z);dirty=true}
 const dt=Math.min(96,t-last)
 last=t
 if(!hero.inert&&!showRisk&&outline.size&&!preference.matches&&t-pulseAt>=100){
  pulseAt=t;uniforms.pulse.value=.5+.5*Math.sin(t*.0024);dirty=true
 }
 if(!dirty)return
 const a=motion?1:story?1-Math.exp(-dt/145):.097,delta=((goal[1]-lon)%360+540)%360-180
 if(orbit()){
  const k=motion?1:1-Math.exp(-dt/72)
  lat+=(goal[0]-lat)*k;lon+=delta*k
  z*=Math.pow(goal[2]/z,k)
 }else{lat+=(goal[0]-lat)*a;lon+=delta*a;z+=(goal[2]-z)*a}
 dirty=(Math.abs(goal[0]-lat)+Math.abs(delta))*z+Math.abs(goal[2]-z)>.001
 const progress=started?clamp((t-started)/2650,0,1):0
 if(entering&&progress>=1)finishEntry()
 let cx=w/2,cy=H/2,r=R*(hero.inert?1:z),cameraLat=lat,cameraLon=lon
 if(entering){
  const pull=ease(clamp((progress-.04)/.96,0,1))
  const orbit=progress*(1.52-.52*progress)
  const initialRadius=wide?Math.min(.82*H,.49*hero.clientWidth):H*.73
  const closeRadius=Math.max(R*1.48,Math.min(initialRadius,w*.99))
  const left=wide?w*.34:w*.15
  // Pull back from a cropped Atlantic horizon while keeping north upright.
  r=closeRadius+(r-closeRadius)*pull
  cx=(left+closeRadius)*(1-pull)+cx*pull
  cy=(closeRadius+H*.008-topPad)*(1-pull)+cy*pull
  cameraLon=lon-91*(1-orbit)
  cameraLat=lat+6*(1-orbit)
  uniforms.reveal.value=progress
  const flare=ease(clamp(progress/.22,0,1))*(1-ease(clamp((progress-.52)/.43,0,1)))
  light.style.left=(cx-.66*r)+'px'
  light.style.top=(cy-.7513*r)+'px'
  light.style.opacity=String(1.12*flare+.18*(1-progress))
  hero.style.setProperty('--arrival',ease(clamp((progress-.77)/.23,0,1)))
  dirty=true
 }
 sphere.rotation.set(cameraLat*rad,-cameraLon*rad,0,'XYZ')
 const stamp=Date.now(),days=stamp/864e5
 const tilt=23.44*Math.sin(((stamp-Date.UTC(new Date(stamp).getUTCFullYear(),2,20))/864e5)/365.2422*2*Math.PI)
 uniforms.sunDir.value.setFromSphericalCoords(1,(90-tilt)*rad,(.5-days%1)*Math.PI*2).applyQuaternion(sphere.quaternion)
 aura.style.width=aura.style.height=(2*Math.min(r,R*2))+'px'
 aura.style.opacity=(entering?ease(clamp((progress-.78)/.22,0,1)):1)*Math.max(0,1-Math.abs(r/R-1)*12)
 Object.assign(cam,{left:-cx/r,right:(viewWidth-cx)/r,top:(cy+topPad)/r,bottom:(cy+topPad-viewHeight)/r})
 cam.updateProjectionMatrix();renderer.render(scene,cam)
 el.classList.add('painted')
 g.clearRect(0,0,w,H);marks=[]
 if(entering&&!started&&uniforms.photo.value.image&&uniforms.night.value.image)started=performance.now()
 if(entering&&!started&&!firstPaint)firstPaint=performance.now()
 if(entering&&!started&&t-firstPaint>400)started=t
 if(hero.inert||entering)return
 if(orbit())surface.draw(lat,lon,z,r,w,H)
 if(orbit()&&z>2.6&&!story){for(const node of pins.values())node.hidden=true;return}
 g.save()
 for(const [from,to] of links){
 const A=point(from),B=point(to)
 g.beginPath()
 let visible=false
 for(let j=0;j<=48;j++){
 const t=j/48,p=A.clone().lerp(B,t).normalize().multiplyScalar(1+.13*Math.sin(Math.PI*t)).applyQuaternion(sphere.quaternion)
 if(p.z<0){visible=false;continue}
 g[visible?'lineTo':'moveTo'](w/2+p.x*r,H/2-p.y*r);visible=true
 }
 g.setLineDash([4,4]);g.strokeStyle='#ffcf81';g.lineWidth=1.6;g.stroke()
 }
 g.restore()
 if(city&&capitals[city]){
 const [name,la,lo]=capitals[city],p=new T.Vector3().setFromSphericalCoords(1,(90-la)*rad,lo*rad).applyQuaternion(sphere.quaternion)
 const x=w/2+p.x*r,y=H/2-p.y*r
 if(p.z>0&&z>2){
 g.save();g.fillStyle='#ceffdc';g.fillRect(x-3,y-3,6,6)
 g.font='bold 12px monospace';g.textAlign='center';g.shadowColor='#000';g.shadowBlur=4;g.fillText(name+' · capital',x,y-42);g.restore()
 }}
 for(const [k,num] of Object.entries(counts).sort((a,b)=>a[1]-b[1])){
 if(!C[k])continue
 const p=point(k).applyQuaternion(sphere.quaternion)
 if(p.z<.04)continue
 const x=w/2+p.x*r,y=H/2-p.y*r
 if(x<-30||x>w+30||y<-30||y>H+30)continue
 marks.push([x,y,k])
 const size=(num>=25?5:num>=10?3.7:num>=4?2.7:1.8)*(w<450?.8:1)
 if(showHeat){
 // A bank icon remains a navigation control, not a point estimate of heat.
 if(recent.has(k)||sel===k){
 g.beginPath();g.arc(x,y,10,0,Math.PI*2);g.strokeStyle='#bcffdf';g.stroke()
 }
 continue
 }
 const color=num>=25?'#ff7543':num>=10?'#ffdc63':num>=4?'#adff70':'#5de5b4'
 function disc(r,c,stroke){g.beginPath();g.arc(x,y,r,0,Math.PI*2);if(stroke){g.strokeStyle=c;g.stroke()}else{g.fillStyle=c;g.fill()}}
 const grad=g.createRadialGradient(x,y,0,x,y,size*5)
 grad.addColorStop(0,color+'ec');grad.addColorStop(.25,color+'80');grad.addColorStop(1,color+'00')
 disc(size*5,grad);if(num>=10||sel===k)disc(size*2.6,sel===k?'white':color+'d0',true)
 if(recent.has(k))disc(Math.max(10,size*3.5),'#a7ffcf',true)
 disc(size,color);disc(size*.51,'#fff6db')
 }
 positionPins(Math.abs(delta)*(1-a)+Math.abs(goal[0]-lat)+Math.abs(goal[2]-z)<1.2)
 }
 const pointers=new Map()
 requestAnimationFrame(frame)
 function hit(e){
 const b=el.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top
 const marker=marks.map(([X,Y,k])=>[Math.hypot(X-x,Y-y),k]).sort((a,b)=>a[0]-b[0])[0]
 if(marker?.[0]<(banks?12:7))return marker[1]
 const u=(x-w/2)/(R*z),v=(H/2-y)/(R*z),q=1-u*u-v*v
 if(q<0)return
 const p=new T.Vector3(u,v,Math.sqrt(q)).applyQuaternion(sphere.quaternion.clone().invert())
 return codes[ctx.getImageData(W*(.5+Math.atan2(p.x,p.z)/(2*Math.PI)),W*(.25-Math.asin(p.y)/(2*Math.PI)),1,1).data[0]-1]
 }
 function zoomTo(value,e){
  const next=clamp(value,.7,orbit()?400000:20)
  if(orbit()&&e&&R&&next>goal[2]){
   const rect=el.getBoundingClientRect(),u=(e.clientX-rect.left-w/2)/R,v=(H/2-e.clientY+rect.top)/R
   if(u*u+v*v<goal[2]**2){
    const d=(1/goal[2]-1/next)/rad
    goal[0]=clamp(goal[0]+v*d,-85,85)
    goal[1]+=u*d/Math.max(.08,Math.cos(goal[0]*rad))
   }
  }
  goal[2]=next
  dirty=true
 }
 let moved=false,dist=0
 const gap=()=>{const [a,b]=[...pointers.values()];return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
 el.onpointerdown=e=>{blurSearch?.();story?.pause();el.setPointerCapture(e.pointerId);pointers.set(e.pointerId,e);moved=pointers.size>1;if(moved)dist=gap();tip()}
 el.onpointermove=e=>{
 const old=pointers.get(e.pointerId)
 if(!old){if(!orbit()||z<=2.6)tip(hit(e),e);return}
 pointers.set(e.pointerId,e)
 if(pointers.size===2){const d=gap();zoomTo(goal[2]*d/(dist||1));dist=d}
 else{const f=(orbit()?1/rad:65)/(R*z);goal[1]-=(e.clientX-old.clientX)*f/(orbit()?Math.max(.08,Math.cos(lat*rad)):1);goal[0]=clamp(goal[0]+(e.clientY-old.clientY)*f,orbit()?-85:-89,orbit()?85:89);if(Math.hypot(e.clientX-old.clientX,e.clientY-old.clientY)>1)moved=true}
 dirty=true}
 el.onpointerup=e=>{pointers.delete(e.pointerId);if(!moved&&(!orbit()||z<=2.6)&&hit(e))choose(hit(e))}
 el.onpointercancel=e=>pointers.delete(e.pointerId)
 el.onpointerleave=()=>tip()
 el.addEventListener('wheel',e=>{if(e.deltaY>0&&goal[2]<=.72&&!e.ctrlKey&&!document.fullscreenElement)return
 e.preventDefault();story?.pause();zoomTo(goal[2]*Math.exp(clamp(-e.deltaY*.003,-.5,.5)),e)},{passive:false})
 el.onkeydown=e=>{const k=e.key;if(k==='Enter'){e.preventDefault();return choose('list')}
 if(k.startsWith('Arrow')){e.preventDefault();story?.pause();const d=orbit()?10/Math.max(1,z):10,bound=orbit()?85:89;goal[1]+=(k==='ArrowRight'?d:k==='ArrowLeft'?-d:0)/(orbit()?Math.max(.08,Math.cos(lat*rad)):1);goal[0]=clamp(goal[0]+(k==='ArrowUp'?d:k==='ArrowDown'?-d:0),-bound,bound);dirty=true}}
 return (action,val)=>{
 if(action==='story'){
  pins.get(story?.key)?.classList.remove('replayTarget')
  story=val
  if(story){
   finishEntry();city='';tip()
   pins.get(story.key)?.classList.add('replayTarget')
   if(R)frameStory()
  }
 }
 if(action==='links')links=val
 if(action==='fly'&&C[val]){
 city=capitals[val]?val:''
 goal=city?[capitals[val][1],capitals[val][2],4.25]:[C[val][3],C[val][4],2.15]
 }
 if(action==='capital'&&capitals[val]){city=val;goal=[capitals[val][1],capitals[val][2],13]}
 if(action==='focus'||action==='spin'&&val)city=''
 if(action==='risk'){risk=val;if(showRisk)paint(sel,counts)}
 if(action==='mode'){showRisk=val===6;showHeat=val===HEATMAP||showRisk;paint(sel,counts)}
 if(action==='data'){counts=val;if(showHeat)paint(sel,counts)}
 if(action==='burst'){burst=val;for(const [k,node] of pins)node.classList.toggle('burst',burst.has(k))}
 if(action==='recent'){recent=val;outline=new Set([...recent].filter(k=>counts[k]));paint(sel,counts)}
 if(action==='banks')updatePins(val)
 if(action==='mode'){
  if(orbit()&&val!==2){goal[2]=z=Math.min(z,1.08);surface.set(null)}
  uniforms.mode.value=val
 }
 if(action==='surface')surface.set(val)
 if(action==='overview'){finishEntry();city='';goal=[lat,lon,1];z=1}
 if(action==='locate'){
  finishEntry();city=''
  // A shared location can open before the first ResizeObserver callback.
  if(!w||!H||w!==el.clientWidth||H!==el.clientHeight)resize()
  const [la,lo]=val.point
  const radius=256*2**val.level/(2*Math.PI*Math.max(.085,Math.cos(rad*la)))
  const [dx,dy]=val.offset||[0,0]
  lat=clamp(la-dy/radius/rad,-85,85);lon=lo+dx/radius/rad/Math.max(.085,Math.cos(rad*la))
  z=clamp(radius/(R||290),1,400000)
  goal=[lat,lon,z]
 }
 if(action==='center')return [lat,lon]

 if(action==='zoom')zoomTo(goal[2]*val)
 if(action==='spin')spin=val
 if(action==='focus'){
 sel=val;paint(sel,counts);goal=[23,24,1]
 if(C[sel]){
 let size=3
 if(!showRisk)for(const k of outline){
  if(!shapes[k]||k===sel)continue
  brush.beginPath();draw(shapes[k]);brush.lineWidth=W/1170
  brush.strokeStyle='rgb(255,255,'+(showHeat?Math.round(255*shade(k,counts)/4):0)+')';brush.stroke()
 }
 if(shapes[sel]){const [[x,y],[X,Y]]=geoBounds(shapes[sel]);size=Math.max(Y-y,((X-x+360)%360)*Math.cos(C[sel][3]*rad))}
 goal=[C[sel][3],C[sel][4],clamp(58/size,1.25,17)]
 }}
 dirty=true}
}
