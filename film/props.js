// Solid, animated illustrations. Share materials, helpers and lighting with
// the original studio. Each function constructs one rig and returns its pose.
import * as T from 'three'
export function rigs({group,box,ring,disk,add,label,led,track,steel,rim,carbon,ink,green,light,white,job,ease}){
 const PI=Math.PI,tau=2*PI
 const gloss=new T.MeshStandardMaterial({color:0x0b4c33,roughness:.34,metalness:.56})
 const silver=new T.MeshStandardMaterial({color:0xc5e7d6,roughness:.29,metalness:.72})
 function stud(g,x,y,z){
  disk(g,.062,.055,steel,x,y,z)
  box(g,.073,.016,.009,.003,ink,x,y,z+.029).rotation.z=.62
 }
 function circle(g,n,fn){
  for(let i=0;i<n;i++){
   const part=group(g);part.rotation.z=tau*i/n
   fn(part,i)
  }
 }
 function vault(g){
  const body=group(g),dial=group(body),wheel=group(body),bolts=[]
  body.rotation.y=-.26
  box(body,4.34,3.39,.85,.22,carbon,0,0,-.42)
  box(body,4.31,3.35,.34,.2,silver,0,0,-.04)
  box(body,4.16,3.19,.21,.14,ink,0,0,.07)
  for(const x of [-1,1]){
   for(const y of [-1,1]){
    stud(body,x*1.83,y*1.36,.19)
    box(body,.29,.63,.36,.06,steel,x*2,y*.83,.18)
    for(const k of [-1,1])box(body,.29,.032,.37,.01,green,x*2,y*.83+.19*k,.185)
   }
   for(let i=-2;i<=2;i++)box(body,.15,.044,.032,.01,light,x*1.828,.14*i,.21)
  }
  for(const [r,m,z] of [[1.55,rim,.18],[1.47,steel,.235],[1.36,ink,.28],[1.17,gloss,.32],[.91,carbon,.4]])disk(body,r,.12,m,0,0,z)
  for(const [r,m,z] of [[1.405,light,.30],[1.16,rim,.389],[.91,light,.47],[.81,steel,.52]])ring(body,r,m,0,0,z,.024)
  circle(dial,60,(p,i)=>box(p,.024,i%5?.075:.14,.025,.005,i%5?rim:white,0,1.27,.35))
  circle(body,12,p=>{bolts.push(box(p,.175,.22,.095,.016,steel,0,1.02,.43))})
  circle(wheel,6,p=>{
   box(p,.091,.603,.143,.04,silver,0,.51,.647)
   disk(p,.086,.12,steel,0,.79,.65)
   disk(p,.039,.014,white,0,.79,.72)
  })
  ring(wheel,.775,steel,0,0,.666,.062)
  disk(body,.379,.31,steel,0,0,.66)
  disk(body,.33,.04,ink,0,0,.82)
  ring(body,.303,light,0,0,.85,.018)
  label(body,job.iso,.46,.31,0,0,.85)
  return (t,f,s)=>{
   body.rotation.y=-.24+.33*ease(t/2.6)+.12*Math.sin(t*1.4)
   dial.rotation.z=1.5*ease(t/1.9)-.94*ease((t-2.4)/1.25)
   wheel.rotation.z=-2.6*ease((t-.1)/2.15)+1.23*ease((t-2.55)/1.16)
   wheel.position.z=.04*s
   bolts.forEach((o,i)=>o.position.y=1+.083*Math.sin(t*2.5+i*.52))
  }
 }
 function cards(g){
  const fan=group(g),stack=[]
  for(let i=-1;i<=1;i++){
   const panel=group(fan);stack.push(panel)
   box(panel,4.24,2.56,.112,.052,silver,0,0,-.052)
   box(panel,4.196,2.508,.106,.046,[green,carbon,gloss][i+1],0,0,-.018)
   for(let k=0;k<9;k++){
    const a=add(panel,new T.TorusGeometry(.58+.107*k,.009,6,50,PI*1.15),k%4?rim:light,.63,.01,.055)
    a.rotation.z=-1.8
    a.scale.y=.81
   }
   label(panel,job.chip,1.57,.442,-1.07,.841,.07,'#e0fff0')
   box(panel,.675,.515,.036,.018,silver,-1.52,.02,.078)
   for(const y of [-.086,.086])box(panel,.648,.018,.01,.004,ink,-1.52,.02+y,.104)
   box(panel,.32,.382,.022,.011,carbon,-1.52,.02,.121)
   box(panel,.276,.33,.018,.009,steel,-1.52,.02,.142)
   for(let j=0;j<4;j++){
    const arc=add(panel,new T.TorusGeometry(.125+.071*j,.017,6,20,1.39),white,-1.08,.02,.086)
    arc.rotation.z=-.695
   }
   for(let j=0;j<12;j++)disk(panel,.048,.016,white,-1.77+.162*j+Math.floor(j/4)*.122,-.686,.073)
   label(panel,job.iso,.53,.27,-1.593,-.99,.081,'#afffbe',.88,'Plex')
   for(const j of [-1,1])ring(panel,.246,j<0?white:light,1.433+j*.15,-.801,.09,.033)
  }
  return (t,f,s)=>{
   const u=ease((t+.03)/1.4)*(.82+.18*s)
   fan.rotation.set(.095*Math.cos(t),-.18+.14*Math.sin(1.5*t),0)
   stack.forEach((p,i)=>{
    const x=i-1
    p.position.set(x*1.47*u,i===2?-.16:.26*u,.35*x)
    p.rotation.z=-.25*x*u+.077*Math.sin(t+i)
   })
  }
 }
 function servers(g){
  const trays=[],lights=[]
  for(const x of [-1,1]){
   box(g,.22,3.19,1.75,.071,steel,2.27*x,0,-.47)
   box(g,.084,2.85,.063,.022,light,2.27*x,0,.425)
  }
  for(let i=0;i<4;i++){
   const p=group(g);trays.push(p)
   p.position.y=1.18-.789*i
   box(p,4.25,.712,1.71,.086,carbon,0,0,-.61)
   box(p,4.24,.683,.17,.064,steel,0,0,.245)
   box(p,4.154,.625,.152,.051,ink,0,0,.271)
   for(let k=0;k<20;k++)box(p,.058,.366,.079,.018,k%3===0?gloss:rim,-1.37+k*.116,0,.345)
   for(let j=0;j<4;j++){
    const a=led(p,light,1.278+.157*j,.099,.37)
    lights.push(a)
    box(p,.119,.051,.048,.012,rim,1.278+.157*j,-.11,.37)
   }
   label(p,'0'+(i+1),.393,.36,-1.796,0,.36,'#baffe4',.78,'Plex')
   for(let j=0;j<8;j++)box(p,3.94,.027,.032,.009,j%3?rim:light,0,.363,-.02-j*.162)
  }
  return (t,f,s)=>{
   g.rotation.y+=.28*Math.sin(t*.79)
   g.rotation.x+=.126
   trays.forEach((p,i)=>p.position.z=.76*Math.exp(-((t-.55-i*.88)**2)/.32)+s*.12)
   lights.forEach((a,i)=>a.scale.setScalar(.7+.46*Math.sin(i*2.1+t*9)))
  }
 }
 function sheet(p,width,height){
  box(p,width,height,.056,.027,silver,0,0,0)
  box(p,width-.069,height-.075,.033,.015,ink,0,0,.023)
  for(let i=0;i<7;i++){
   const w=(width-.54)*[.46,1,.73,.54,.97,.63,.84][i]
   box(p,w,i===0?.132:.069,.015,.007,i===0||i===4?light:rim,(w-width+.54)/2,height*.39-i*.131*height,.056)
  }
 }
 function files(g){
  const folder=group(g),front=group(folder),records=[]
  box(folder,4.46,2.53,.12,.058,green,0,-.421,-.37)
  box(folder,1.69,.4,.121,.056,rim,-1.38,.915,-.37)
  for(let i=0;i<3;i++){
   const paper=group(folder);sheet(paper,2.15,2.44);records.push(paper)
  }
  front.position.set(0,-1.68,.48)
  box(front,4.48,2.01,.135,.066,silver,0,1,0)
  box(front,4.42,1.95,.136,.065,gloss,0,1,.021)
  box(front,4.04,.057,.017,.008,light,0,1.7,.103)
  label(front,job.fields[2],2.39,.628,-.84,1.035,.102)
  for(let i=0;i<21;i++)box(front,.017+.019*(i%3),.548,.014,.007,i%4?white:light,.75+.062*i,.979,.102)
  return (t,f,s)=>{
   const u=ease((t+.1)/1.18)
   front.rotation.x=.257+.208*u+.1*s
   folder.rotation.y=.14*Math.sin(t)
   records.forEach((a,i)=>{
    a.rotation.z=(1-i)*.172*u
    a.position.set((i-1)*1.28*u,-.27+(.592+(i===1?.168:0))*u+.064*Math.sin(t*2+i),.18*(i-1))
   })
  }
 }
 function routes(g){
  const pulses=[],ends=[]
  for(let sign of [-1,1]){
   const a=group(g);ends.push(a)
   a.position.set(sign*2.83,0,0)
   disk(a,1.04,.356,steel,0,0,0)
   disk(a,.959,.11,ink,0,0,.176)
   ring(a,.909,light,0,0,.242)
   circle(a,24,p=>box(p,.041,.074,.041,.016,rim,0,.798,.256))
   for(let i=-1;i<=1;i++)box(a,.115,.532,.092,.021,white,i*.35,-.061,.274)
   box(a,1.19,.088,.112,.019,light,0,-.456,.275)
   box(a,1.19,.071,.107,.016,light,0,.301,.275)
   for(let x of [-1,1])box(a,.651,.082,.081,.019,white,.277*x,.489,.28).rotation.z=-.415*x
  }
  for(let i=-2;i<=2;i++){
   const path=track(g,[[-2,.148*i,0],[-1.31,.385*i,-.15],[0,.74*i,.24],[1.31,.385*i,-.15],[2,.148*i,0]],.022,i===0?light:rim)
   for(let j=0;j<3;j++){
    const p=group(g)
    box(p,.272,.195,.195,.052,j===0?white:green,0,0,0)
    box(p,.064,.204,.203,.029,light,0,0,0)
    pulses.push([path,p,j,i])
   }
  }
  return (t,f,s)=>{
   ends.forEach((a,i)=>{a.rotation.y=(1-2*i)*(.18+.19*s);a.rotation.x=.12*Math.cos(t)})
   pulses.forEach(([path,p,j,i])=>{
    const u=(t*(.367+.044*i)+.333*j+.15*(i+2))%1
    const q=i%2?1-u:u
    p.position.copy(path.getPoint(q))
    p.quaternion.setFromUnitVectors(new T.Vector3(1,0,0),path.getTangent(q))
    p.scale.setScalar(ease(Math.min(u,1-u)*7))
   })
  }
 }
 function lock(g){
  const pad=group(g),shell=group(pad),shackle=group(pad),bands=[]
  const arc=[[-.831,.04,0],[-.831,.974,0]]
  for(let i=1;i<=12;i++)arc.push([-.831*Math.cos(i*PI/12),.974+.831*Math.sin(i*PI/12),0])
  arc.push([.831,.04,0])
  track(shackle,arc,.19,steel)
  track(shackle,arc.map(([x,y])=>[x,y,.189]),.014,light)
  box(shell,2.89,2.04,.791,.145,carbon,0,-.697,0)
  for(let i=-2;i<=2;i++){
   const band=group(shell);bands.push(band)
   band.position.y=-.69+i*.392
   box(band,3,.352,.86,.084,steel,0,0,0)
   box(band,2.873,.318,.844,.078,gloss,0,0,.041)
   for(const x of [-1,1])box(band,.305,.031,.026,.012,light,1.118*x,0,.482)
  }
  disk(shell,.785,.18,steel,0,-.698,.504);disk(shell,.723,.16,ink,0,-.698,.568)
  ring(shell,.678,light,0,-.698,.652)
  disk(shell,.204,.077,white,0,-.549,.655)
  box(shell,.189,.411,.066,.032,light,0,-.837,.656)
  return (t,f,s)=>{
   pad.rotation.y=-.43+.64*ease(t/2.34)+.12*Math.cos(1.5*t)
   shackle.position.y=-.068+.069*s
   bands.forEach((part,i)=>part.position.x=(i%2?1:-1)*1.52*(1-ease((t+.043-i*.084)/.9)))
  }
 }
 function lens(g){
  const page=group(g),glass=group(g)
  sheet(page,3.79,3.22)
  page.position.x=-.47;page.rotation.z=.107
  ring(glass,.923,steel,0,0,.18,.118)
  ring(glass,.82,light,0,0,.201,.026)
  const film=new T.MeshBasicMaterial({color:0x61ff9c,transparent:true,opacity:.175,depthWrite:false})
  disk(glass,.811,.017,film,0,0,.181)
  const handle=group(glass);handle.rotation.z=.857
  box(handle,.223,.592,.24,.078,silver,0,-1.193,.171)
  box(handle,.425,1.15,.42,.105,carbon,0,-1.9,.171)
  for(const y of [-1.465,-2.357])box(handle,.437,.121,.43,.051,steel,0,y,.171)
  box(handle,.254,.05,.033,.012,light,0,-1.666,.386)
  const beam=box(glass,1.42,.034,.035,.01,light,0,0,.212)
  for(let k=0;k<4;k++){
   const q=group(glass);q.rotation.z=k*PI/2
   box(q,.032,.135,.032,.011,white,0,.65,.211)
  }
  return (t,f,s)=>{
   glass.position.set(-.521-1.02*Math.cos(t*1.47),.483+.224*Math.sin(t*1.9)-.36*s,.38)
   glass.rotation.z=.095*Math.sin(1.21*t)
   beam.position.y=.51*Math.sin(t*4.27)
   beam.scale.x=Math.sqrt(1-(beam.position.y/.8)**2)
  }
 }
 return {vault,cards,servers,files,routes,lock,lens}
}
