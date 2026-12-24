import assert from 'node:assert/strict'
import {build} from 'esbuild'
import {reviewed,reviewVersion} from './reviewed.mjs'
import {feedRows} from './services.mjs'
import {canonical} from './incident.mjs'
import {compareFeed} from './x-outbox.mjs'
import countries from './public/countries.json' with {type:'json'}
const bundle=await build({entryPoints:['pipeline.js'],bundle:true,format:'esm',write:false})
const {snapshot}=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64'))
const ids=new Set(reviewed.map(r=>r.id)),links=new Set()
assert.equal(ids.size,reviewed.length)
for(const r of reviewed){
 assert.ok(countries[r.c[0]])
 assert.ok(r.confidence==='Disclosed'||r.publishers>=2)
 assert.equal(r.date,r.reports.at(-1).date.slice(0,10))
 for(const p of r.reports){
  const url=canonical(p.link)
  assert.ok(url.startsWith('https://')&&!links.has(url),url)
  links.add(url)
 }
}
const first=snapshot([])
const previous={created:'2026-12-24T00:00:00Z',events:first.events.filter(r=>!ids.has(r.id)),articles:first.articles.filter(r=>!ids.has(r.id))}
const next=snapshot([],[],[],previous)
assert.equal(next.reviewVersion,reviewVersion)
assert.equal(feedRows(next).length,feedRows(previous).length+ids.size)
assert.deepEqual(compareFeed(previous,next,Date.parse('2026-12-24T09:00Z')),[])
assert.equal(feedRows(next).filter(r=>r.org==='Jeju Bank').length,2)
let repeat=next
for(let n=0;n<4;n++)repeat=snapshot([],[],[],repeat)
assert.deepEqual(feedRows(repeat),feedRows(next))
for(const row of reviewed){
 const [entry]=feedRows(repeat).filter(r=>r.id===row.id)
 assert.equal(entry.reports.length,row.reports.length)
}
const sample=reviewed[0]
for(const [org,link] of [['Another Bank',sample.reports[0].link+'?utm_source=test'],[sample.org,'https://example.org/another-source']]){
 const other={...sample,id:'Vtest',verified:true,org,reports:[{...sample.reports[0],link}]}
 const collision=feedRows(snapshot([],[],[other],previous))
 assert.ok(collision.some(r=>r.id===other.id)&&!collision.some(r=>r.id===sample.id))
}
const removed=new Set(sample.reports.map(p=>p.link))
assert.ok(!feedRows(snapshot([],[...removed],[],repeat)).some(r=>r.id===sample.id))
console.log('Reviewed bank cases:',ids.size,'incidents,',links.size,'unique links, repeat imports and collisions passed.')
