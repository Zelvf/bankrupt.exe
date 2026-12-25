import assert from 'node:assert/strict'
import {liveReports,diasReport,sourceId} from './reports.mjs'
const now=Date.parse('2026-12-25T00:00:00Z')
const C={GR:['Greece','Europe'],IN:['India','Asia']}
const one={date:new Date(now-20000).toISOString(),social:true,source:'X',link:'https://x.com/i/status/1234567',cc:'IN',title:'Sample bank · Update'}
const other={...one,link:'https://x.com/source/status/5432100000',date:new Date(now-10000).toISOString()}
const report={title:'Early coverage',date:new Date(now-15000).toISOString(),source:'Example',link:'https://example.org/story?utm_source=rss',unconfirmed:true}
const rows=[one,other,{...one,link:'https://x.com/source/status/1234567?s=20'},report,
 {...one,link:'javascript:alert(1)'},{...one,date:new Date(now+1).toISOString(),link:'https://x.com/i/status/458'},
 {...one,link:diasReport.references[2].link},{...one,date:new Date(now-86400000).toISOString(),link:'https://x.com/i/status/825'}]
const read=(filters={},published=[],date=now)=>liveReports(rows,published,filters,C,{country:'Country',region:'Region',actor:'Actor'},false,date)
assert.deepEqual(read().map(p=>p.link),[other.link,report.link,diasReport.link])
assert.equal(read()[0].also.length,1)
assert.equal(read()[0].unconfirmed,true)
assert.equal(read({q:'Greece'})[0].cc,'GR')
assert.equal(read({q:'MarioNawfal'}).length,1)
assert.equal(read({region:'Asia'}).length,1)
assert.equal(read({actor:'Other'}).length,0)
assert.equal(read({country:'IN'},[one]).at(0).also.length,0)
assert.equal(read({},[{link:'https://example.org/story'}]).length,2)
assert.equal(read({},[],now+86400001).length,0)
assert.equal(sourceId('https://bad@example.com/a'),undefined)
assert.equal(sourceId('http://x.com/i/status/12'),undefined)
console.log('Time bounds, country and term filters, confirmed-link suppression, X post identity and grouped reporting passed.')
