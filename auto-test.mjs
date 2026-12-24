import {cluster,canonical} from './incident.mjs'
import assert from 'node:assert/strict'
import C from './public/countries.json' with {type:'json'}
const titles=[
 'Zenith Bank discloses cyberattack affecting customers',
 'Hackers breach Zenith Bank customer records',
 'Zenith Bank discloses cyberattack affecting customers',
 'Zenith Bank faces lawsuit over data breach',
 'How to prevent ransomware at Zenith Bank',
 'Zenith Bank reports another data breach',
 'French Meridian Bank confirms ransomware attack',
 'Meridian Bank hit by ransomware',
 'Nebula Labs discloses data breach',
 'Unrelated company announces new product',
 'Meridian Bank could suffer a data breach',
 'US Justice Department confirms cyberattack',
 'DOJ reports cyber incident',
 'Bank of America confirms data breach'
]
const news=titles.map((title,i)=>({title,link:'https://example.org/'+i,date:new Date(1770000000000+i*60000).toISOString()}))
const m=new Map()
cluster(m,[...news].reverse(),C)
const event=i=>news[i].item
for(const i of [1,2,3])assert.equal(event(i),event(0))
assert.ok(event(5)&&event(5)!==event(0))
assert.equal(event(6),event(7))
assert.deepEqual(event(6).c,['FR'])
assert.deepEqual(event(0).c,['NG'])
assert.deepEqual(event(8).c,[])
assert.equal(event(11),event(12))
assert.deepEqual(event(13).c,['US'])
for(const i of [4,9,10])assert.equal(event(i),undefined)
assert.equal(m.size,6)
assert.equal(canonical('https://example.org/a/?utm_source=feed#new'),'https://example.org/a')
console.log('Automatic grouping, aliases, distinct repeat, follow-up, exclusions, unlocated and URL checks passed')
