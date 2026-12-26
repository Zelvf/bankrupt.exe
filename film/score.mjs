import {editionClock} from './timing.mjs'
// Offline instrumental scoring. The same edit can be retried without changing
// its arrangement. No samples or model requests are needed in the container.
import {createHash} from 'node:crypto'

export const sampleRate=48000
export const cuts=[0,5.5,11,16.6]
const tau=2*Math.PI
const hz=n=>440*2**((n-69)/12)
const styles=[
 // Beats per scene, kick, backbeat, bass and plucked rhythms in eighth notes.
 {beats:8,k:[0,5,8,11],s:[4,12],b:[0,3,6,8,12,15],p:[0,3,4,7,10,14],tone:1.01},
 {beats:10,k:[0,6,10,16],s:[4,14],b:[0,6,9,10,13,16],p:[0,2,5,6,9,12,15,18],tone:1.5},
 {beats:12,k:[0,2,4,6,8,10,12,14,16,18,20,22],s:[2,6,10,14,18,22],b:[1,3,5,7,9,11,13,15,17,19,21,23],p:[0,3,6,8,11,14,16,19,20,22],tone:2},
 {beats:14,k:[0,3,6,10,14,17,22,26],s:[4,12,18,24],b:[0,3,6,9,14,17,20,23,26],p:[0,4,7,12,14,17,21,24],tone:3}
]
// Minor, suspended and major seventh colours relative to the tonic.
const voicings=[[0,3,7,14],[-4,0,3,7],[-2,2,5,12],[3,7,10,14],[-5,0,2,7],[5,8,12,15]]
const progressions=[[0,1,2,4],[0,4,1,3],[1,0,3,2],[0,3,5,1],[5,1,0,2],[0,2,1,4]]

export function compose(job){
 const clock=job.adaptive?editionClock(job.cards.length):null
 const daily=job.daily===true,duration=clock?.duration??(daily?72:19)
 const identity=daily?[job.dateLabel,job.cards]:[job.iso,job.dateLabel,job.scenes,job.shots]
 const digest=createHash('sha256').update(JSON.stringify(identity)).digest()
 let seed=digest.readUInt32LE(0)||1
 function random(){
  seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5
  return (seed>>>0)/4294967296
 }
 const pick=a=>a[Math.floor(random()*a.length)]
 const style=pick(styles),key=34+Math.floor(10*random()),progression=pick(progressions)
 const motif=[0,pick([1,2,3]),pick([0,1,2]),pick([2,3,4]),pick([0,2,3]),1]
 const space=pick([.375,.5,.75]),swing=pick([0,.045,.09]),oct=pick([0,0,12])
 const size=sampleRate*duration,L=new Float32Array(size),R=new Float32Array(size)
 // Render individual voices with equal-power panning and a short release.
 function add(time,seconds,gain,pan,synth){
  const start=Math.round(time*sampleRate),length=Math.round(seconds*sampleRate)
  const left=gain*Math.sqrt(1-pan),right=gain*Math.sqrt(1+pan)
  for(let i=0,n=Math.min(length,size-start);i<n;i++){
   const v=synth(i/sampleRate,i/length)*Math.min(1,i/80,(length-i)/600)
   L[start+i]+=left*v;R[start+i]+=right*v
  }
 }
 function kick(t,level){
  add(t,.48,level,0,s=>Math.sin(tau*(48*s+2.1*(1-Math.exp(-48*s))))*Math.exp(-10*s))
 }
 function air(t,len,gain,pan,rise=false){
  let low=0,prev=0
  add(t,len,gain,pan,(s,u)=>{
   const noise=2*random()-1
   low+=(noise-low)*(rise?.05+u*.32:.78)
   const high=low-prev;prev=low
   return high*(rise?u*u:Math.exp(-6*u))
  })
 }
 function snare(t,gain){
  air(t,.24,gain,.1)
  air(t+.017,.16,gain*.62,-.22)
  add(t,.18,.52*gain,0,s=>Math.sin(tau*(176*s+.6*(1-Math.exp(-75*s))))*Math.exp(-24*s))
 }
 function bass(t,n,len){
  const w=tau*hz(n)
  add(t,len,.41,0,(s,u)=>Math.min(1,s*40)*(1-u**3)*(.72+.28*Math.exp(-9*s))*
    (Math.sin(w*s)+.31*Math.sin(2*w*s)+.13*Math.sin(3*w*s)))
 }
 function bell(t,n,gain,pan,decay){
  const w=tau*hz(n)
  add(t,Math.min(2.9,decay*6),gain,pan,s=>
   Math.sin(w*s+1.7*Math.exp(-13*s)*Math.sin(style.tone*w*s))*Math.exp(-s/decay))
 }
 function pad(t,n,len,gain,pan){
  const w=tau*hz(n),detune=1.002+random()*.003
  add(t,len,gain,pan,(s,u)=>Math.min(1,s*3,(1-u)*4)*
    (Math.sin(w*s)+.58*Math.sin(w*detune*s)+.19*Math.sin(w*2*s)))
 }
 const markers=clock?.markers??(daily?[0,5,15,25,35,45,55,65,72]:[...cuts,19])
 for(let section=0;section<markers.length-1;section++){
  const start=markers[section],span=markers[section+1]-start
  const ending=section===markers.length-2
  const sparse=daily&&(section===0||section===4||span<2)
  const phrases=daily&&span===10?2:1
  const eighth=span/phrases/(style.beats*2)
  if(section)air(start-.76,.76,.32,0,true)
  kick(start,.82)
  air(start,.8,.13,-.25)
  for(let part=0;part<phrases;part++){
   const bar=start+part*span/phrases,len=span/phrases
   const index=daily?Math.max(0,section*2+part-1):section
   const chord=voicings[ending?0:progression[index%4]]
   const root=key+chord[0]
   chord.forEach((v,i)=>pad(bar,key+12+v,len+.76,.065,[.52,-.68,.75,-.38][i]))
   const notes=[...chord,12,19]
   const note=i=>key+24+notes[motif[(i+(part?2:0))%motif.length]]
   if(ending){
    bass(bar,key,1.32)
    ;[0,7,14].forEach((n,i)=>bell(bar+i*.15,key+24+n,.18,i*.4-.4,.68))
    if(daily)bell(bar+2.45,key+36,.14,0,.94)
    continue
   }
   const at=i=>bar+(i+(i%2?swing:0))*eighth
   const full=!sparse&&(section>0||style.beats===8)
   for(const i of style.k)if((part||i)&&!sparse&&(full||i%4===0))kick(at(i),.62+random()*.1)
   for(const i of style.s)if(full)snare(at(i),.29)
   for(let i=0;i<style.beats*2;i++){
    if(!sparse&&(i%2||full&&random()>.58))air(at(i),i%4===3?.14:.062,i%2?.118:.066,random()-.5)
    if(full&&i>=style.beats*2-3&&random()>.5)air(at(i)+eighth/2,.048,.08,.4)
   }
   for(const [j,i] of style.b.entries()){
    if(sparse&&j%3!==0)continue
    const run=(style.b[j+1]??style.beats*2)-i
    bass(at(i)+.034,root+(j&&random()<.19?12:0),Math.max(.1,eighth*run*.85))
   }
   for(const [j,i] of style.p.entries()){
    if((sparse&&j%2)||(j>1&&random()<.14))continue
    const pitch=note(j)+(j%3===1?oct:0),pan=(j%2?1:-1)*.34
    const gain=(j%3===0?.17:.13)*(sparse?.71:1)
    bell(at(i),pitch,gain,pan,eighth*1.06)
    bell(at(i)+2*eighth*space,pitch,gain*.39,-pan*2,eighth*1.32)
   }
   if(section>=2&&!sparse){
    for(const i of [1,3])bell(bar+i*len/4,note(i+part)+12,.097,i===1?.5:-.5,.48)
   }
  }
 }
 // A short, diffuse stereo tail. Level the whole arrangement, then soft-limit
 // transients. Drive the visualizer from the finished mix at 60 Hz.
 let power=0
 const delay=sampleRate*.143|0
 for(let i=0;i<size;i++){
  if(i>=delay){L[i]+=.144*R[i-delay];R[i]+=.137*L[i-delay]}
  power+=L[i]**2+R[i]**2
 }
 const gain=.151/Math.max(.001,Math.sqrt(power/(size*2)))
 const pcm=Buffer.allocUnsafe(size*4),wave=[]
 let energy=0
 for(let i=0;i<size;i++){
  const level=gain*Math.min(1,i/600,(size-1-i)/(sampleRate*(daily?2.5:.68)))
  const l=.83*Math.tanh(level*L[i]),r=.83*Math.tanh(level*R[i])
  pcm.writeInt16LE(Math.round(32767*l),4*i)
  pcm.writeInt16LE(Math.round(32767*r),4*i+2)
  energy+=l*l+r*r
  if((i+1)%(sampleRate/60)===0){
   wave.push(Math.min(1,Math.sqrt(energy/(sampleRate/30))*5))
   energy=0
  }
 }
 return {pcm,wave,duration}
}
