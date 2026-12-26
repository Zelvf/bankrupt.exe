import {geoOrthographic,geoPath,geoGraticule10} from 'd3-geo'
import {feature} from 'topojson-client'
import countries from './public/countries.json' with {type:'json'}
import {first,actor,byDate,ref} from './research.mjs'

const unique=rows=>[...new Set(rows)]
const named=r=>r.org&&!/^(not available|unknown|unnamed|unidentified|undisclosed)\b|\bbanks\b|^(?:a |an )?(?:commercial |central |national )?bank$/i.test(r.org.trim())
const label=r=>r.org&&r.org!=='Not available'?r.org:'Unnamed bank'
const day=r=>r.period||first(r)?.slice(0,10)||'Undated'
const category=r=>r.cat||'Unclassified'
const dateLabel=r=>r.basis||(r.coverage==='Archive'?'Archive date':'First report')
const assessment=r=>r.confidence||'Unclassified'
const displayDate=r=>[day(r),category(r)].join(' · ')
const normalized=x=>x.normalize('NFKC').toLowerCase().trim().replace(/\s+/g,' ')
const same=(r,s)=>r.id===s.id||(named(r)&&named(s)&&r.c.some(k=>s.c.includes(k))&&normalized(r.org)===normalized(s.org))
const links=r=>{
 const found=new Map()
 for(const p of [...(r.reports||[]),...(r.links||[]).map(link=>({link})),{link:ref(r)}]){
  try{
   const u=new URL(p.link)
   if(!['http:','https:'].includes(u.protocol)||u.username||u.password||found.has(u.href))continue
   const source=p.source||u.hostname.replace(/^www\./,'')
   found.set(u.href,{url:u.href,source,date:p.date?.slice(0,10)})
  }catch{}
 }
 return [...found.values()]
}

// Render the supplied country-level map into a local canvas. No publisher
// images, customer details or arbitrary remote assets enter the exported PNG.
let geography
function land(){
 if(!geography)geography=fetch('/world.json',{signal:AbortSignal.timeout(8000)}).then(r=>r.json()).then(w=>
  feature(w,w.objects.countries).features).catch(()=>{geography=null;return []})
 return geography
}
async function earth(ctx,r,x,y,radius){
 const fs=await land()
 const [, , ,lat=15,lon=12]=countries[r.c[0]]||[]
 const projection=geoOrthographic().rotate([-lon,-lat]).translate([0,0]).scale(radius)
 const path=geoPath(projection,ctx)
 ctx.save()
 ctx.translate(x,y)
 function circle(radius,color,width=0){
  ctx.beginPath();ctx.arc(0,0,radius,0,Math.PI*2)
  if(width){ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke()}
  else{ctx.fillStyle=color;ctx.fill()}
 }
 const halo=ctx.createRadialGradient(0,0,0,0,0,radius*1.26)
 halo.addColorStop(0,'#16d77a44');halo.addColorStop(.78,'#24d58f38');halo.addColorStop(1,'#16a56700')
 circle(radius*1.26,halo);circle(radius*1.13,'#38ffa92c',1.2)
 circle(radius,'#06201c')
 const ids=r.c.map(k=>countries[k]?.[2]).filter(Boolean)
 for(const f of fs){
  const here=(f.id&&ids.includes(f.id))||r.c.includes(({Kosovo:'XK',France:'FR',Norway:'NO'})[f.properties.name])
  ctx.beginPath();path(f);ctx.fillStyle=here?'#61ffb4':'#10503d';ctx.fill()
  ctx.strokeStyle=here?'#d4ffe9':'#439679';ctx.lineWidth=here?1.9:.95;ctx.stroke()
 }
 ctx.beginPath();path(geoGraticule10());ctx.strokeStyle='#91ffca33';ctx.lineWidth=.8;ctx.stroke()
 const shade=ctx.createRadialGradient(-radius*.32,-radius*.32,0,0,0,radius)
 shade.addColorStop(0,'#33f2ae16');shade.addColorStop(.54,'#0225190a');shade.addColorStop(.95,'#000908be');shade.addColorStop(1,'#0bc58223')
 circle(radius,shade);circle(radius,'#85ffcf95',1.8)
 if(fs.length&&countries[r.c[0]]){
  // A country reference only, including for small islands omitted by the basemap.
  circle(radius*.13,'#a0ffbe66',1.7);circle(radius*.072,'#c9ffe4',2.4)
  circle(radius*.035,'#002516');circle(radius*.019,'#cdffe4')
 }
 ctx.restore()
}

// Prefer complete words and fall back to Unicode code points for long names.
function lines(ctx,value,width,count){
 const rows=[]
 let line=''
 for(const part of value.trim().split(/\s+/)){
  const next=line?line+' '+part:part
  if(ctx.measureText(next).width<=width){line=next;continue}
  if(line)rows.push(line)
  line=''
  for(const ch of part){
   if(ctx.measureText(line+ch).width>width){rows.push(line);line=''}
   line+=ch
  }
 }
 if(line)rows.push(line)
 if(rows.length>count){
  let last=Array.from(rows[count-1])
  while(last.length&&ctx.measureText(last.join('')+'…').width>width)last.pop()
  rows[count-1]=last.join('')+'…'
 }
 return rows.slice(0,count)
}
async function illustration(canvas,r,locations){
 canvas.width=1600;canvas.height=900
 const g=canvas.getContext('2d')
 const colors=g.createLinearGradient(0,0,1570,890)
 colors.addColorStop(0,'#0a2b23');colors.addColorStop(.5,'#041411');colors.addColorStop(1,'#071d17')
 g.fillStyle=colors;g.fillRect(0,0,1600,900)
 g.fillStyle='#8dffc620'
 for(let i=25;i<1600;i+=24)for(let j=22;j<900;j+=24)g.fillRect(i,j,2,2)
 await Promise.all([document.fonts.ready,earth(g,r,1250,438,266)])
 const mint='#73ffb4',light='#edfff7',muted='#add2c3'
 function text(line,x,y,size,color=light,mono=false,width=1460,weight=600){
  g.fillStyle=color;g.font=mono?'500 '+size+'px Plex,monospace':weight+' '+size+'px Space,sans-serif'
  g.fillText(lines(g,line,width,1)[0]||'',x,y)
 }
 g.fillStyle=mint;g.fillRect(74,64,9,42)
 text('Bankrupt.exe',105,101,46)
 text('BANK INCIDENT    /    '+r.id,969,94,25,mint,true,552)
 g.fillStyle='#5ccb9959';g.fillRect(74,145,1450,2);g.fillRect(74,751,1450,2)
 text(locations(r).toUpperCase(),74,237,30,mint,true,802)
 const name=label(r)
 let size=92,list
 do{
  g.font='700 '+size+'px Space,sans-serif'
  list=lines(g,name,811,9)
  if(list.length<=2||size<=48)break
  size-=4
 }while(true)
 lines(g,name,811,2).forEach((v,i)=>text(v,70,277+size+i*size*1.06,size,light,false,818,700))
 text(category(r),74,529,50,light,false,820,500)
 text(dateLabel(r).toUpperCase(),74,636,24,muted,true)
 text(day(r),74,693,38)
 text('ASSESSMENT',504,636,24,muted,true)
 text(assessment(r),504,693,38,light,false,405)
 text('COUNTRY REFERENCE',1115,737,22,muted,true)
 text('Source  /  '+(links(r)[0]?.source||'Archive'),74,831,26,muted,true,695)
 g.textAlign='right'
 const citation=location.host+'/#incident='+encodeURIComponent(r.id)
 text(citation,1524,831,Math.min(25,Math.floor(1200/citation.length)),mint,true,748)
}

export function profiles({banksNow,esc,icon,locations,geo,launchRow,mark,address=()=>''}){
 const modal=document.createElement('dialog')
 modal.id='prPanel'
 modal.setAttribute('aria-labelledby','prName')
 document.body.append(modal)
 let current='',view='',selected='',page=0,observer,returnHash='',downloadUrl
 function clearDownload(){
  if(downloadUrl){const old=downloadUrl;setTimeout(()=>URL.revokeObjectURL(old),30000)}
  downloadUrl=null
 }
 const modes=[['bank','Landmark','Profile'],['graph','Network','Connections'],['card','Share2','Share graphic']]
 const action=(op,id,inner,cls='',extra='')=>'<button type="button" class="'+cls+'" data-pr="'+op+'" data-rid="'+esc(id)+'" '+extra+'>'+inner+'</button>'
 const control=(op,id,symbol,title,cls='')=>action(op,id,icon(symbol,16)+'<span>'+esc(title)+'</span>',cls)
 const tabs=(r,v)=>'<div class="prTabs" role="group" aria-label="Bank research">'+modes.map(([op,i,name])=>
  action(op,r.id,icon(i,17)+'<span>'+name+'</span>','','aria-pressed="'+(op===v)+'"')).join('')+'</div>'
 const actions=r=>tabs(r,'')
 const find=id=>banksNow().find(r=>r.id===id)
 const sources=r=>'<div class="prSources">'+links(r).map(p=>'<a rel="noopener noreferrer" target="_blank" href="'+esc(p.url)+'">'+esc(p.source)+icon('ArrowUpRight',14)+'</a>').join('')+'</div>'
 const incident=r=>control('case',r.id,'ArrowUpRight','View incident','prLink')
 function biography(r,rows){
  const history=rows.filter(x=>same(r,x)).sort(byDate)
  const sourcesCount=unique(history.flatMap(x=>links(x).map(p=>p.url))).length
  const facts=[[history.length,'Incidents'],[sourcesCount,'Sources'],[unique(history.map(category)).length,'Attack types']]
  return address(r)+'<div class="prBanner"><div><div class="prMicro">All recorded periods</div><div class="prFacts">'+facts.map(([n,label])=>'<div><strong>'+n+'</strong><span>'+label+'</span></div>').join('')+'</div><p>'+
   (named(r)?'History matches the institution name and country on file. Coverage varies by year.':'This record covers a group or unnamed institution. Its history is limited to this case.')+'</p></div><canvas width="460" height="400" aria-hidden="true"></canvas></div>'+
   '<div class="prStep">Incident history</div><div class="prTimeline">'+history.map(x=>
    '<article><div class="prMeta">'+esc(dateLabel(x)+' · '+day(x))+'<em>'+esc(assessment(x))+'</em></div><h3>'+esc(x.title||category(x))+'</h3>'+
    '<p>'+esc(x.impact||x.evidence)+'</p><div class="prMeta">'+esc([category(x),actor(x)&&'Reported group · '+actor(x),x.records||x.loss].filter(Boolean).join('  /  '))+'</div>'+sources(x)+
    '<div class="prLine">'+incident(x)+control('card',x.id,'Share2','Graphic','prLink')+'</div></article>').join('')+'</div>'
 }
 function network(r,rows){
  const nodes=[{title:label(r),type:'Institution',symbol:'Landmark',test:x=>same(r,x)},
   ...r.c.map(k=>({title:geo(k),type:'Country',symbol:'Earth',test:x=>x.c.includes(k)}))]
  if(actor(r))nodes.unshift({title:actor(r),type:'Reported group',symbol:'Fingerprint',test:x=>actor(x)===actor(r)})
  const edges=rows.filter(x=>x.id!==r.id).map(x=>({x,via:nodes.flatMap((n,i)=>n.test(x)?[i]:[])})).filter(e=>e.via.length)
  edges.sort((a,b)=>b.via.length-a.via.length||a.via[0]-b.via[0]||byDate(a.x,b.x))
  const matches=edges.filter(e=>selected===''||e.via.includes(+selected))
  const size=matchMedia('(max-width: 680px)').matches?2:5,last=Math.max(0,Math.ceil(matches.length/size)-1)
  page=Math.min(last,page)
  const peers=matches.slice(page*size,page*size+size)
  return '<div class="prIntro">Select a connection to filter. Select a case to explore its links.</div>'+
   '<div class="prNet"><svg aria-hidden="true" class="prEdges"></svg>'+
   '<div class="prRoots"><div class="prNode prRoot">'+icon('FileText',18)+'<small>Selected case</small><b>'+esc(label(r))+'</b><small>'+esc(displayDate(r))+'</small></div></div>'+
   '<div class="prTags">'+nodes.map((n,i)=>action('filter',i,icon(n.symbol,17)+'<small>'+n.type+'</small><b>'+esc(n.title)+'</b><small>'+edges.filter(e=>e.via.includes(i)).length+' other cases</small>','prNode','aria-pressed="'+(String(i)===selected)+'"')).join('')+'</div>'+
   '<div class="prPeers">'+(peers.map(({x,via})=>action('graph',x.id,'<b>'+esc(label(x))+'</b><small>'+esc(displayDate(x))+'</small>','prNode','data-via="'+via.filter(i=>selected===''||i===+selected).join(',')+'"')).join('')||'<p>No other cases share this connection.</p>')+'</div></div>'+
   '<div class="prLine">'+control('filter','','Network',selected===''?'All connections':'Clear filter','prLink')+
    (last?'<div class="prPages">'+action('prev','',icon('ChevronDown',20),'','aria-label="Previous cases" '+(!page?'disabled':''))+'<span>'+(page+1)+' / '+(last+1)+'</span>'+action('next','',icon('ChevronDown',20),'','aria-label="More cases" '+(page>=last?'disabled':''))+'</div>':'')+'</div>'+
   '<p class="prIntro">Lines show shared fields in public records. They do not establish coordination or confirm attribution. Countries refer to affected institutions.</p>'+
   '<h3>'+esc(r.title)+'</h3>'+sources(r)+incident(r)
 }
 function connect(){
  const net=modal.querySelector('.prNet')
  const svg=net.querySelector('.prEdges')
  const tags=Array.from(net.querySelectorAll('.prTags button'))
  const root=net.querySelector('.prRoot')
  observer=new ResizeObserver(()=>{
   if(!net.isConnected)return
   const bounds=net.getBoundingClientRect()
   const stacked=getComputedStyle(net).display==='flex'
   const edge=(a,b,bright)=>{
    const u=a.getBoundingClientRect(),v=b.getBoundingClientRect()
    const [x,y,p,q]=stacked?[u.left+u.width/2,u.bottom,v.left+v.width/2,v.top]:[u.right,u.top+u.height/2,v.left,v.top+v.height/2]
    const xx=(x+p)/2,yy=(y+q)/2
    const curve=stacked?[x,yy,p,yy]:[xx,y,xx,q]
    return '<path d="M'+x+' '+y+' C'+curve.join(' ')+' '+p+' '+q+'" stroke="'+(bright?'#66efac':'#397859')+'"/>'
   }
   let markup=tags.map(t=>edge(root,t,t.getAttribute('aria-pressed')==='true')).join('')
   for(const b of net.querySelectorAll('[data-via]')){
    for(const n of b.dataset.via.split(','))markup+=edge(tags[n],b,selected!=='')
   }
   svg.innerHTML='<g transform="translate('+(-bounds.left)+' '+(-bounds.top)+')">'+markup+'</g>'
  })
  observer.observe(net)
  for(const n of net.querySelectorAll('.prNode'))observer.observe(n)
 }
 const card=r=>'<canvas class="prArt" role="img" aria-label="'+esc([label(r),locations(r),displayDate(r),assessment(r)].join(', '))+'"></canvas><div class="prLine">'+
  '<span class="prMicro">PNG · 1600 × 900</span>'+action('save',r.id,icon('Download',18)+' Download PNG','prSave','disabled')+'</div>'+sources(r)+incident(r)
 const hashFor=(mode,id)=>'#'+mode+'='+encodeURIComponent(id)
 function show(mode,id,reset=true){
  const rows=banksNow(),r=rows.find(x=>x.id===id)
  if(!r)return false
  if(reset){selected='';page=0}
  if(!modal.open)returnHash=/^#(bank|graph|card)=/.test(location.hash)?'':location.hash
  observer?.disconnect();clearDownload()
  current=id;view=mode
  const hash=hashFor(mode,id)
  if(location.hash!==hash)history.replaceState(history.state,'',hash)
  const parent=document.fullscreenElement||document.body
  if(modal.parentNode!==parent)parent.append(modal)
  const content=mode==='bank'?biography(r,rows):mode==='graph'?network(r,rows):card(r)
  modal.innerHTML='<div class="prTop"><div class="prMicro">Bankrupt.exe &nbsp; / &nbsp; '+esc(r.id)+'</div>'+control('copy',id,'Share2','Copy link','prLink')+
   action('close','',icon('X',20),'prClose','aria-label="Close research"')+'</div><div class="prBody"><div class="prName">'+mark(r)+'<div><h2 id="prName">'+esc(label(r))+'</h2><small>'+esc(locations(r))+'</small></div></div>'+tabs(r,mode)+'<div class="prStatus" role="status"></div>'+content+'</div>'
  if(!modal.open)modal.showModal()
  if(reset)modal.scrollTop=0
  if(mode==='graph')connect()
  if(mode==='bank')earth(modal.querySelector('canvas').getContext('2d'),r,230,200,164)
  if(mode==='card'){
   const canvas=modal.querySelector('.prArt')
   illustration(canvas,r,locations).then(()=>new Promise(resolve=>canvas.toBlob(resolve,'image/png'))).then(blob=>{
    if(!blob)throw Error('Image unavailable')
    if(canvas.isConnected){
     downloadUrl=URL.createObjectURL(blob)
     modal.querySelector('.prSave').disabled=false
    }
   }).catch(()=>{if(canvas.isConnected)modal.querySelector('.prStatus').textContent='Could not render the graphic. Please reopen it.'})
  }
  if(reset)modal.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true})
  return true
 }
 function route(){
  const found=location.hash.match(/^#(bank|graph|card)=(.+)$/)
  if(found){
   try{if(show(found[1],decodeURIComponent(found[2])))return true}catch{}
  }
  if(modal.open)modal.close()
  return false
 }
 modal.addEventListener('close',()=>{
  if(modal.open)return
  observer?.disconnect();clearDownload()
  if(location.hash===hashFor(view,current))history.replaceState(history.state,'',location.pathname+location.search+returnHash)
  modal.replaceChildren()
 })
 document.addEventListener('click',async e=>{
  const b=e.target.closest('button[data-pr]')
  if(!b)return
  const {pr:op,rid:id}=b.dataset
  if(op==='close')return modal.close()
  if(op==='case'){
   modal.close()
   return launchRow(find(id))
  }
  if(op==='copy'){
   const link=location.origin+'/'+hashFor(view,current)
   const status=modal.querySelector('.prStatus')
   try{
    await navigator.clipboard.writeText(link)
    status.textContent='Link copied'
   }catch{
    const input=document.createElement('input')
    input.readOnly=true;input.value=link;input.setAttribute('aria-label','Copy this link')
    status.replaceChildren(input);input.select()
   }
   return
  }
  if(op==='save'&&downloadUrl){
   const file=document.createElement('a')
   file.href=downloadUrl;file.download='Bankrupt.exe-'+id+'.png'
   modal.append(file);file.click();file.remove()
   return
  }
  if(op==='filter'||op==='next'||op==='prev'){
   if(op==='filter'){selected=selected===id?'':id;page=0}
   else page+=op==='next'?1:-1
   show('graph',current,false)
   Array.from(modal.querySelectorAll('[data-pr]')).find(x=>x.dataset.pr===op&&x.dataset.rid===id&&!x.disabled)?.focus({preventScroll:true})
   return
  }
  if(modes.some(([key])=>op===key))show(op,id)
 })
 return {actions,open:id=>show('bank',id),graph:id=>show('graph',id),share:id=>show('card',id),route}
}
