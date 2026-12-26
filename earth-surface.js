import * as T from 'three'
import {tileCoverage,tileUrl,parentTile} from './tile-coverage.mjs'
const pi=Math.PI,rad=pi/180
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
const point=(x,y)=>new T.Vector3().setFromSphericalCoords(1,pi/2-Math.atan(Math.sinh(pi*(1-2*y))),(x-.5)*2*pi)
const position=([lat,lon])=>new T.Vector3().setFromSphericalCoords(1,(90-lat)*rad,lon*rad)
// A Web Mercator tile becomes a curved patch of the existing rotating Earth.
// Keep vertices local to their tile for precision at building scale.
function patch({level,x,y,layer},map){
 const n=2**level,steps=clamp(256/n,2,32),origin=point((x+.5)/n,(y+.5)/n)
 const xyz=[],uv=[],idx=[]
 for(let j=0;j<=steps;j++)for(let i=0;i<=steps;i++){
  const a=j*(steps+1)+i,b=a+steps+1
  xyz.push(...point((x+i/steps)/n,(y+j/steps)/n).sub(origin).toArray())
  uv.push(i/steps,1-j/steps)
  if(i<steps&&j<steps)idx.push(a,b,a+1,a+1,b,b+1)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx)
 map.colorSpace=T.SRGBColorSpace
 const material=new T.MeshBasicMaterial({map,transparent:true,depthTest:false,depthWrite:false})
 const mesh=new T.Mesh(geo,material)
 mesh.position.copy(origin);mesh.renderOrder=(layer.startsWith('Reference')?50:1)+level
 return mesh
}
export function earthSurface(sphere,redraw){
 const covered=tileCoverage()
 const tiles=new T.Group(),cache=new Map(),loader=new T.TextureLoader()
 sphere.add(tiles)
 let ui,view,timer,queue=[],running=0,lastKey=null,requested=new Set(),ready=0,target=0,detail=0
 const dispose=mesh=>{mesh.removeFromParent();mesh.geometry.dispose();mesh.material.map.dispose();mesh.material.dispose()}
 function display(mesh,job){
  mesh.visible=true
  if(job.layer.startsWith('Reference'))return
  ready++;detail=Math.max(detail,job.level)
  ui.loaded(ready,target,detail)
 }
 function fallback(job){
  if(job.layer.startsWith('Reference'))return
  const parent=parentTile(job,target)
  if(!parent){ui.error();return}
  // One correctly positioned parent patch covers up to four missing
  // siblings. The finer patches still render above it where available.
  if(requested.has(parent.key))return
  requested.add(parent.key)
  const cached=cache.get(parent.key)
  if(cached?.isMesh)display(cached,parent)
  else if(!cached)queue.unshift(parent)
 }
 async function load(job){
  const {key}=job
  const current=()=>ui&&cache.get(key)===job&&requested.has(key)
  let map
  try{
   if(await covered(job)&&current())map=await loader.loadAsync(tileUrl(job))
  }catch{
   // Missing imagery and network errors both fall back at this location.
  }
  if(!current()||!map){
   if(current())fallback(job)
   if(cache.get(key)===job)cache.delete(key)
   map?.dispose()
   return
  }
  const mesh=patch(job,map)
  cache.set(key,mesh);tiles.add(mesh);display(mesh,job)
 }
 function pump(){
  while(running<6&&queue.length){
   const job=queue.shift()
   if(cache.has(job.key))continue
   running++;cache.set(job.key,job)
   load(job).finally(()=>{running--;pump();redraw()})
  }
 }
 function update(){
  const {lat,lon,r,w,h}=view,cos=Math.max(.085,Math.cos(lat*rad))
  // Size the tile footprint to the whole canvas. On large displays choose a
  // coarser level before requesting hundreds of tiles per layer.
  const pixelSpan=Math.max(128,Math.sqrt(w*h/64))
  const level=clamp(Math.floor(Math.log2(2*pi*r*cos/pixelSpan)-.0001),2,19)
  const n=2**level
  const cx=n*(.5+lon/360),cy=n*(1-Math.asinh(Math.tan(clamp(lat,-85,85)*rad))/pi)/2
  const scale=2*pi*r*cos/n
  const dx=Math.min(n/2,w*.59/scale+.2),dy=h*.59/scale+.2
  const layers=ui.road?['World_Street_Map']:['World_Imagery']
  if(!ui.road&&ui.labels&&level>=5)layers.push(level>=16?'Reference/World_Transportation':'Reference/World_Boundaries_and_Places')
  const jobs=[]
  if(view.z>=1.65||ui.road)for(const [order,layer] of layers.entries()){
   for(let j=Math.max(0,Math.floor(cy-dy));j<=Math.min(n-1,Math.floor(cy+dy));j++){
    const first=Math.floor(cx-dx),last=Math.min(first+n-1,Math.floor(cx+dx))
    for(let i=first;i<=last;i++){
     const x=((i%n)+n)%n,key=[layer,level,x,j].join('/')
     jobs.push({x,y:j,key,layer,level,distance:Math.hypot(cx-i-.5,cy-j-.5)+order*3})
    }
   }
  }
  const key=jobs.map(j=>j.key).join('|')
  if(key===lastKey)return
  lastKey=key;requested=new Set(jobs.map(j=>j.key))
  ready=0;detail=0;target=level
  // Retain only the coarser patches under the current viewport. Otherwise
  // panning across a gap in coverage keeps every fallback mesh alive.
  const underneath=new Set()
  for(const job of jobs){
   let parent=parentTile(job,level)
   while(parent&&!underneath.has(parent.key)){
    underneath.add(parent.key)
    parent=parentTile(parent,level)
   }
  }
  for(const [id,m] of cache){
   if(!m.isMesh)continue
   m.visible=requested.has(id)||underneath.has(id)
   if(requested.has(id)&&!id.startsWith('Reference')){ready++;detail=level}
   if(!m.visible&&cache.size>84){dispose(m);cache.delete(id)}
  }
  ui.loaded(ready,level,detail)
  queue=jobs.sort((a,b)=>a.distance-b.distance)
  pump();redraw()
 }
 function reset(){
  clearTimeout(timer);timer=null;queue=[];lastKey=null;requested.clear()
  for(const mesh of cache.values())if(mesh.isMesh)dispose(mesh)
  cache.clear()
 }
 function set(v){
  if(!v)reset()
  ui=v;tiles.visible=!!v
  if(v){lastKey=null;if(view)update()}
 }
 function draw(lat,lon,z,r,w,h){
  if(!ui)return
  const changed=!view||Math.abs(lat-view.lat)+Math.abs(lon-view.lon)>.00000001||Math.abs(view.z-z)>.000001||view.w!==w||view.h!==h
  view={lat,lon,z,r,w,h}
  if((changed||lastKey===null)&&timer==null){
   timer=setTimeout(()=>{timer=null;if(ui)update()},80)
  }
  ui.place({w,h,z,r,project:p=>{
   const v=position(p).applyQuaternion(sphere.quaternion)
   return v.z>.04?[w/2+v.x*r,h/2-v.y*r]:null
  }})
 }
 return {draw,set}
}
