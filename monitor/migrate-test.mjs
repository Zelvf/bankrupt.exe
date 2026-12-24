import {provision} from './x-monitor.mjs'
import {rules} from './x-rules.mjs'
import assert from 'node:assert/strict'
const oldRules=rules('pilot').slice(0,18).map((x,i)=>({tag:x.tag.replace('k2t.','kmt.'),value:x.value.replace(' -is:reply',''),id:String(i+1)}))
let live=structuredClone(oldRules),adds=0,deletes=0
globalThis.fetch=async(url,opts)=>{
 if(opts.method==='POST'){
  const b=JSON.parse(opts.body)
  if(b.add){adds++;live.push(...b.add.map((a,i)=>({...a,id:String(100+i)})))}
  else{
   assert.deepEqual(b.delete.ids,oldRules.map(r=>r.id))
   assert.equal(live.length,18+rules('pilot').length)
   live=live.filter(x=>!b.delete.ids.includes(x.id))
   deletes++
  }
 }
 return Response.json({data:live,meta:{result_count:live.length}})
}
const desk={env:{X_STREAM_BEARER:'simulated'}}
await provision(desk,'pilot')
await provision(desk,'pilot')
assert.equal(desk.verifiedFilters,rules('pilot').length)
assert.equal(adds,1);assert.equal(deletes,1)
assert(live.every(r=>r.value.endsWith('-is:retweet -is:reply')&&!r.value.includes('is:quote')))
live.push({id:'999',value:'foreign'})
await assert.rejects(()=>provision(desk,'pilot'))
assert.equal(deletes,1)
console.log('18 verified replacements, no repeat update, unrelated rules protected.')
