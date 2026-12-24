import assert from 'node:assert/strict'
import {historical} from './history.mjs'
import archive from './archive-facts.json' with {type:'json'}
import countries from './public/countries.json' with {type:'json'}
import {researchResponse} from './library.mjs'
import {ledger} from './research.mjs'
import {social} from './context.mjs'
const row={id:'B_postale',date:'2025-12-22',org:'La Banque Postale',c:['FR'],coverage:'Feed',relatedX:['https://x.com/i/status/1234','https://twitter.com/i/status/1234','https://x.com.bad/i/status/1234']}
const fixture={created:'2025-12-25',events:[row,{...row,id:'B_csv',org:'=4+1'},{...row,id:'other',org:'Food bank'}],articles:[]}
const run=(q='')=>researchResponse(fixture,new URL('https://preview.invalid/api/v2/incidents?'+q))
const data=await run('limit=500').json()
assert.equal(data.total,archive.length+2)
assert.equal(data.total,new Set(data.incidents.map(r=>r.id)).size)
assert.equal(historical.length,18)
for(const r of historical){
 const record=data.incidents.find(x=>x.id===r.id)
 assert.ok(countries[r.c[0]])
 assert.equal(record.date,r.period)
 assert.equal(record.date_basis,r.basis)
 assert.match(record.source_urls[0],/^https:\/\//)
}
assert.equal((await run('coverage=feed&country=fr&bank=postale').json()).total,1)
assert.equal((await run('coverage=archive&bank=Montreal').json()).total,2)
assert.equal((await run('limit=1&offset=1').json()).next_offset,2)
assert.deepEqual(ledger([{id:'E842'},{id:'E842'},{id:'E1144'}]).stolen,{USD:94500000})
assert.equal(social(row).length,2)
assert.equal((await run('id=B_postale').json()).incidents[0].related_x.length,2)
assert.match(await run('format=csv').text(),/"'=4\+1"/)
for(const q of ['country=ZZZ','x=s','limit=-1','limit=501','country=FR&country=CA','since=2025-02-29','offset=1.5','since=2024-02-02&until=2023-01-01'])assert.equal(run(q).status,400)
console.log('Archive links, historical dates, unique IDs, currency totals, X context, v2 filters, pagination and CSV passed.')
