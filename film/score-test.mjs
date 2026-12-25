import assert from 'node:assert/strict'
import {compose,sampleRate,cuts} from './score.mjs'

const job={dateLabel:'25 DEC 2026',iso:'KE',shots:['vault','files','payment'],scenes:[['Test story']]}
function check(edit,duration){
 const {pcm,wave,duration:seconds}=compose(edit)
 assert.equal(seconds,duration)
 assert.equal(pcm.length,seconds*sampleRate*4)
 assert.equal(wave.length,seconds*60)
 assert.equal(pcm.readInt32LE(0),0)
 assert.equal(pcm.readInt32LE(pcm.length-4),0)
 let peak=0,stereo=0
 for(let i=0;i<pcm.length;i+=4){
  const l=pcm.readInt16LE(i),r=pcm.readInt16LE(i+2)
  peak=Math.max(peak,Math.abs(l),Math.abs(r))
  stereo+=Math.abs(l-r)
 }
 assert(peak>10000&&peak<28000)
 assert(stereo/(sampleRate*seconds)>100)
 assert(wave.every(v=>v>=0&&v<=1))
 for(let i=0;i<seconds;i++)assert(Math.max(...wave.slice(i*60,(i+1)*60))>.02)
 for(const t of edit.daily?[0,5,15,25,35,45,55,65]:cuts){
  assert(Math.max(...wave.slice(t*60,t*60+6))>.4)
 }
 return pcm
}
const a=check(job,19)
assert(a.equals(compose(job).pcm),'retry must preserve the arrangement')
const b=check({...job,scenes:[['A different story']]},19)
for(const cut of cuts){
 const from=cut*sampleRate*4
 assert(!a.subarray(from,from+sampleRate*4).equals(b.subarray(from,from+sampleRate*4)))
}
const daily=check({daily:true,dateLabel:job.dateLabel,cards:[{text:'Test story'}]},72)
const size=sampleRate*4*5
assert(!daily.subarray(size,2*size).equals(daily.subarray(3*size,4*size)))
console.log('Film scores passed duration, stereo, level, cue, variation and retry checks')
