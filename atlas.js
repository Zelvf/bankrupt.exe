import {bank as drawBank} from './bank'
import buildings from './buildings.json'
import {streetLocation} from './street-location.mjs'
import capitals from './capitals.json'
// Keep photographed buildings and office pins separate from incident geography.
const streetZoom=19
const locations=new Map(buildings.map(b=>[b,streetLocation(b)]))
const norm=s=>String(s).normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
const index=new Map(buildings.flatMap(b=>[b.name,...b.aliases].map(n=>[norm(n),b])))
export function atlas({community=()=>'',countries,rows,detail,esc,icon,send,mark,enter,leave}){
 const casePhotos={E906:'Oesterreichische Nationalbank',E923:'Alfa-Bank',E770:'Bank of Russia',E769:'Central Bank of Azerbaijan',E3700:'Central Bank of Iran',H_est:'Hansapank'}
 const lookup=r=>index.get(norm(casePhotos[r.id]||r.org))
 const center=r=>countries()[r.c?.[0]]?.slice(3,5)||[22,10]
 const anchor=b=>locations.get(b).point||b.cityCenter
 const credits=b=>'<a href="'+esc(b.source)+'" target="_blank" rel="noopener noreferrer">Photo · '+esc(b.credit||'Wikimedia Commons')+' ↗</a> <a target="_blank" rel="noopener noreferrer" href="'+esc(b.terms||b.source)+'">'+esc(b.license)+'</a>'
 const photo=b=>'<img class="realBank" alt="'+esc(b.name+' · '+b.city)+'" src="/buildings/'+b.id+'.jpg">'
 const place=b=>esc(b.city+' · '+b.type)
 function office(b,r,onMap=false){
  const {office:record,maps:url,panorama}=streetLocation(b,r)
  if(!record)return ''
  const {kind,address,source}=record
  const link=(href,text,hint)=>'<a target="_blank" rel="noopener noreferrer" data-hint="'+hint+'" href="'+esc(href)+'">'+text+' '+icon('ArrowUpRight',13)+'</a>'
  return '<address class="bankOffice"><strong>'+icon('MapPin',14)+esc(kind)+'</strong><span>'+esc(address)+'</span><span class="officeLinks" role="group" aria-label="Office address links">'+
    link(url,'Map','Look up this address in Google Maps')+link(source,'Source','Check the published office address')+
    (!onMap&&panorama?link(panorama,'Street View','Look for nearby street-level photos in Google Maps'):'')+'</span></address>'
 }
 const findReports=b=>rows().filter(r=>lookup(r)===b||r.id==='H_est'&&b.name==='SEB Pank')
 let active
 const label=r=>r.org&&r.org!=='Not available'?r.org:'Banking institution'
 function model(r){
  const tools=[['left','ArrowLeft','Rotate left','Left'],['right','ArrowRight','Rotate right','Right'],['in','Plus','Zoom in'],['out','Minus','Zoom out'],['reset','RotateCcw','Reset view','Reset']]
  return '<div class="bankModel" tabindex="0" aria-label="'+esc(label(r))+' · 3D illustration. Use the arrow keys to rotate."></div>'+
   '<div class="modelInfo"><span>3D illustration</span><strong>'+esc(label(r))+'</strong></div>'+
   '<div class="bankTools">'+tools.map(([a,i,t,short=t])=>'<button type="button" data-bank="'+a+'" aria-label="'+t+'" data-hint="'+t+'">'+icon(i,16)+'<span>'+short+'</span></button>').join('')+'</div>'
 }
 function building(r){
  const b=lookup(r)
  const visual=b?photo(b)+'<div class="photoInfo"><strong>'+esc(b.name)+' · '+place(b)+'</strong><small>'+credits(b)+'</small></div>':model(r)
  const {point,maps}=streetLocation(b,r)
  // An address-only record can be opened directly by the maps provider.
  // A city or country centroid is never precise enough for a street pin.
  const action=!point&&maps
   ?'<a class="mapOpen" target="_blank" rel="noopener noreferrer" href="'+esc(maps)+'" data-hint="Find the published office address in Google Maps">Explore map '+icon('ArrowUpRight',16)+'</a>'
   :'<button type="button" class="mapOpen" data-hint="'+(point?'Zoom to street level and see nearby Street View imagery':'Only the general area is known')+'">'+icon('Satellite',17)+(point?' Explore map':' Explore area')+'</button>'
  return '<section class="bankPhoto">'+visual+action+'</section>'
 }
 function mount(el,r){
  const b=lookup(r)
  const frame=el.querySelector('.bankPhoto'),button=frame?.querySelector('button.mapOpen'),img=frame?.querySelector('.realBank')
  if(!frame)return ()=>{}
  let dispose
  function illustrate(){
   if(img){
    img.onerror=null;img.remove()
    frame.querySelector('.photoInfo')?.remove()
    frame.insertAdjacentHTML('afterbegin',model(r))
   }
   const canvas=frame.querySelector('.bankModel')
   dispose=drawBank(canvas,label(r))
   if(!canvas.querySelector('canvas')){
    frame.querySelector('.bankTools')?.remove()
    frame.querySelector('.modelInfo')?.remove()
    canvas.innerHTML='<div class="bankIdentity">'+mark(r)+'<b>'+esc(label(r))+'</b></div>'
   }
  }
  if(img&&!img.complete)img.onerror=illustrate
  else if(!img?.naturalWidth)illustrate()
  if(button)button.onclick=()=>{
   const dialog=el.closest('dialog')
   if(dialog)dialog.close()
   enter(streetLocation(b,r).point?{bank:b,record:r}:{point:center(r),zoom:5})
  }
  return ()=>{if(button)button.onclick=null;if(img)img.onerror=null;dispose?.()}
 }
 function open({bank,point,zoom,record}={}){
  if(active){
   if(bank||record)active.pick(bank,true,record)
   else if(point){active.reset();active.pan(point,zoom||5)}
   return
  }
  const box=document.createElement('section')
  box.id='orbit'
  box.setAttribute('aria-label','Satellite map and bank photographs')
  box.innerHTML='<div class="atlasHead"><button class="returnEarth" aria-label="Back to globe" data-hint="Leave satellite view and return to the globe">'+icon('Earth',19)+'<span>Back</span></button><div class="finder"><form>'+icon('Search',19)+'<input aria-label="Search map" autocomplete="off" placeholder="Search banks, cities or addresses"><button type="submit" aria-label="Find place" data-hint="Find a bank, city or address on the map">Find '+icon('ArrowRight',16)+'</button></form><div class="matches" hidden></div></div></div>'+
  '<div class="mapLayers"><button class="sat active" data-hint="Show satellite imagery">Satellite</button><button class="road" data-hint="Show roads and street names">Streets</button><button class="labels active" data-hint="Show or hide place names on satellite imagery">Labels</button></div>'+
  '<div class="mapCard" hidden></div><div class="tileNotice" role="status" hidden></div><div class="earthCredit"><span class="scale"></span><a href="https://www.esri.com/en-us/arcgis/products/arcgis-living-atlas" target="_blank" rel="noopener noreferrer">Esri · Maxar · Earthstar Geographics</a><a class="osm" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" aria-label="Bank location data © OpenStreetMap contributors">© OpenStreetMap</a></div>'
  const middle=document.querySelector('#middle')
  middle.append(box);active=box
  middle.scrollIntoView({block:innerWidth<=940?'center':'nearest',behavior:'instant'})
  box.pick=select;box.pan=move
  const $=s=>box.querySelector(s)
  const input=$('input'),matches=$('.matches'),card=$('.mapCard'),notice=$('.tileNotice')
  let selected,searchId=0,searchPin
  const pins=buildings.filter(b=>locations.get(b).point).map(b=>{
   const el=document.createElement('button')
   el.className='earthPin';el.hidden=true;el.dataset.hint=b.name+' · '+b.city;el.setAttribute('aria-label',b.name+' · '+b.city)
   el.innerHTML=icon('Landmark',17);el.onclick=()=>select(b,true)
   box.append(el)
   return {el,b}
  })
  const dot=document.createElement('span');dot.className='earthPin placeDot';dot.hidden=true;box.append(dot)
  const ui={
   road:false,labels:true,
   error(){if(!Number(box.dataset.tiles)){notice.textContent='Detailed imagery unavailable here. Try zooming out.';notice.hidden=false}},
   loaded(n,level,detail){
    box.dataset.tiles=n;box.dataset.level=level;box.dataset.imageryLevel=detail
    if(n||level<5)notice.hidden=true
   },
   place({w,h,z,r,project}){
    const taken=[]
    const place=(el,p)=>{
     const [x,y]=p||[-100,-100]
     el.hidden=x<17||x>w-17||y<18||y>h-24||taken.some(([a,b])=>Math.hypot(a-x,b-y)<37)
     if(!el.hidden){el.style.transform='translate3d('+Math.round(x)+'px,'+Math.round(y)+'px,0) translate(-50%,-50%)';taken.push([x,y])}
    }
    place(dot,searchPin&&project(searchPin))
    for(const {el,b} of pins)place(el,(z>2.6||b===selected)&&project(anchor(b)))
    const metres=6371000*70/r
    $('.scale').textContent=metres>=1000?Math.round(metres/1000)+' km':Math.round(metres)+' m'
    box.dataset.zoom=z.toFixed(2)
   }
  }
  function layers(){
   for(const [key,val] of [['sat',!ui.road],['road',ui.road],['labels',ui.labels]]){
    $('.'+key).classList.toggle('active',val);$('.'+key).setAttribute('aria-pressed',val)
   }
   $('.labels').hidden=ui.road
   $('.earthCredit a').textContent=ui.road?'Esri · HERE · Garmin · OpenStreetMap contributors':'Esri · Maxar · Earthstar Geographics'
   send('surface',ui)
  }
  $('.sat').onclick=()=>{ui.road=false;layers()}
  $('.road').onclick=()=>{ui.road=true;layers()}
  $('.labels').onclick=()=>{ui.labels=!ui.labels;layers()}
  $('.returnEarth').onclick=leave
  box.dispose=()=>{send('surface',null);box.remove();active=null;if(location.hash.startsWith('#satellite'))history.replaceState(null,'',location.pathname+location.search)}
  function clear(){card.hidden=true;matches.hidden=true;selected=null;searchPin=null;dot.classList.remove('officePin');dot.textContent='';refreshPins()}
  box.reset=clear
  function refreshPins(){
   pins.sort((a,b)=>Number(b.b===selected)-Number(a.b===selected))
   for(const {el,b} of pins)el.classList.toggle('picked',b===selected)
   send('redraw')
  }
  function move(point,level){
   // Center the pin in the unobstructed map, including with both HUD rails open.
   const bounds=box.getBoundingClientRect()
   const top=$('.mapLayers').getBoundingClientRect().bottom
   const info=card.getBoundingClientRect(),tools=middle.querySelector('#tools').getBoundingClientRect()
   const left=$('.atlasHead').getBoundingClientRect().left
   const right=tools.left>left+150?tools.left:$('.atlasHead').getBoundingClientRect().right
   const beside=!card.hidden&&right-info.right>130&&info.top<bounds.top+bounds.height*.52
   const x=((beside?info.right:left)+right)/2
   const y=(top+(!card.hidden&&!beside?info.top:bounds.bottom-96))/2
   send('locate',{point,level,offset:card.hidden?null:[bounds.left+bounds.width/2-x,bounds.top+bounds.height/2-y]})
  }
  function select(b,jump,record){
   selected=b;matches.hidden=true;searchPin=null
   const {point,site,office:address,local,approximate,panorama}=streetLocation(b,record)
   const reports=local?[record]:findReports(b)
   const name=local?label(record):b.name
   const precision=site?'Pin · <a href="'+esc(site.source)+'" target="_blank" rel="noopener noreferrer">'+esc(site.label)+' ↗</a>'
    :point?approximate?'Approximate photo location':'Building location':b.basis==='country'?'Country view':'City view'
   const view=panorama?'<a class="streetView" href="'+esc(panorama)+'" target="_blank" rel="noopener noreferrer" data-hint="Open nearby Google Street View imagery where available">'+icon('MapPin',14)+' Street View '+icon('ArrowUpRight',13)+'</a>':''
   const institution=b?'<a target="_blank" rel="noopener noreferrer" href="'+esc(b.wiki)+'">Institution ↗</a>':''
   card.classList.toggle('officeOnly',local)
   card.innerHTML='<button class="dismissSite" aria-label="Close bank photo" data-hint="Close this bank’s photo and details">'+icon('X',15)+' Close</button>'+
    (local?'':photo(b))+'<section><div class="siteType">'+(local?esc(address.kind):place(b))+'</div><h2>'+esc(name)+'</h2>'+view+
    '<p>'+precision+' · No incident location implied</p>'+office(b,record,true)+(local?'':'<small>'+credits(b)+'</small>')+community(record,name,true)+
    '<div class="siteActions">'+institution+(reports.length?'<button class="openReports" data-hint="Read the incident reports for this bank">'+reports.length+' report'+(reports.length>1?'s':'')+' →</button>':'')+'</div></section>'
   card.hidden=false;card.scrollTop=0
   $('.dismissSite').onclick=clear
   if(reports.length)$('.openReports').onclick=()=>detail(reports[0],reports)
   if(local){selected=null;searchPin=point}
   dot.classList.toggle('officePin',local)
   dot.innerHTML=local?icon('Landmark',17):''
   if(jump)move(point||anchor(b),point?streetZoom:b.basis==='country'?5:12)
   refreshPins()
  }
  const places=Object.entries(countries()).map(([code,c])=>({name:c[0],point:c.slice(3,5),type:'Country',zoom:5})).concat(Object.entries(capitals).map(([cc,c])=>({name:c[0],type:countries()[cc]?.[0]||'City',point:c.slice(1,3),zoom:13})))
  function choice(title,sub,fn,b){
   const a=document.createElement('button');a.type='button'
   a.innerHTML=(b?photo(b):icon('Globe',18))+'<span>'+esc(title)+'<small>'+esc(sub)+'</small></span>'
   if(a.querySelector('img'))a.querySelector('img').loading='lazy'
   a.onclick=()=>{input.value='';input.blur();matches.hidden=true;searchId++;fn()}
   matches.append(a)
  }
  function list(){
   searchId++
   const q=norm(input.value)
   matches.replaceChildren();matches.hidden=false
   const banks=buildings.filter(b=>!q||[b.name,b.city,...b.aliases].some(n=>norm(n).includes(q))).sort((a,b)=>Number(norm(b.name)===q)-Number(norm(a.name)===q))
   for(const b of banks.slice(0,q?18:buildings.length))choice(b.name,b.city+' · '+b.type,()=>select(b,true),b)
   if(q)for(const p of places.filter(p=>norm(p.name).includes(q)).slice(0,6))choice(p.name,p.type,()=>{clear();move(p.point,p.zoom)})
   if(input.value.trim())choice('Search places for “'+input.value.trim()+'”','OpenStreetMap · Photon',()=>remote(input.dataset.query))
   input.dataset.query=input.value.trim()
  }
  async function remote(q){
   if(!q)return
   const id=++searchId
   matches.hidden=false;matches.textContent='Searching places…'
   try{
    const res=await fetch('https://photon.komoot.io/api/?limit=5&q='+encodeURIComponent(q),{signal:AbortSignal.timeout(8000)})
    const data=await res.json()
    if(id!==searchId||active!==box)return
    matches.replaceChildren()
    for(const item of data.features){
     const p=item.properties,[lng,lat]=item.geometry.coordinates
     if(!Number.isFinite(lat)||!Number.isFinite(lng))continue
     choice(p.name||p.street||q,[p.city,p.state,p.country].filter(Boolean).join(' · '),()=>{
      clear();move([lat,lng],p.type==='city'?13:17)
      searchPin=[lat,lng]
     })
    }
    if(!matches.children.length)matches.textContent='No places found.'
    else matches.insertAdjacentHTML('beforeend','<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors · Photon</a>')
   }catch{if(id===searchId)matches.textContent='Place search unavailable. Try a bank or capital city.'}
  }
  input.onfocus=input.oninput=list
  $('form').onsubmit=e=>{e.preventDefault();if(matches.hidden)list();matches.querySelector('button')?.click()}
  box.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'&&matches.hidden){leave();return}if(e.key==='Escape'&&!matches.hidden){e.preventDefault();matches.hidden=true;input.blur()}})
  box.blurSearch=()=>{matches.hidden=true;input.blur()}
  layers()
  if(bank||record)select(bank,true,record)
  else if(point)move(point,zoom||5)
  else send('overview')
  box.tabIndex=-1
  box.focus({preventScroll:true})
 }
 return {get active(){return !!active},close:()=>active?.dispose(),reset:()=>active?.reset(),blur:()=>active?.blurSearch(),open,building,mount,lookup,address:r=>office(lookup(r),r),byId:id=>buildings.find(b=>b.id===id)}
}
