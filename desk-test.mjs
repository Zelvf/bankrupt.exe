import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {stats,extractive,timeline,seenSnapshot,changes,periodRows,dayBrief} from './desk-data.mjs'
import {publishEdition} from './editions.mjs'
const now=Date.UTC(2026,11,24,3)
const report=(id,d,title)=>({id,title,source:'Example',date:'2026-12-'+d+'T13:00:00Z',link:'https://example.org/'+id+'/'+d+'/'+encodeURIComponent(title)})
const bank=(id,reports)=>({id,org:'Example Bank',cat:'Disruption',c:['BZ'],coverage:'Feed',reports,confidence:'Reported'})
const a=bank('B_first',[report('B_first',23,'Example Bank confirms disruption'),report('B_first',23,'Claim of disruption')])
const b=bank('B_other',[report('B_other',23,'Services restored'),report('B_other',22,'Officials launch investigation')])
a.reports[1].source='Another publisher'
const list=[a,b]
const d=dayBrief([a,a,b],now)
assert.deepEqual([d.fresh,d.updates,d.publications,d.list.length],[1,1,3,2])
assert.equal(d.sources,2)
assert.equal(stats([a,a,b]).total,2)
assert.equal(periodRows(list,'2026-12-23','2026-12-23').length,1)
assert.equal(extractive([]),'')
assert.ok(d.summary.includes('[1]'))
assert.match(timeline(a)[0].label,/Claim/)
assert.match(timeline(a)[1].label,/Disclosure/)
assert.match(timeline(b)[0].label,/Investigation/)
assert.match(timeline(b)[1].label,/Service recovery/)
assert.doesNotMatch(timeline(bank('B_no',[report('B_no',23,'Services not restored yet')]))[0].label,/recovery/)
const prev=seenSnapshot([{...b,reports:b.reports.slice(1)}])
const diff=changes([a,b,a],prev)
assert.deepEqual(diff.fresh,[a])
assert.deepEqual(diff.updated,[b])
assert.equal(changes(list,seenSnapshot(list)).updated.length,0)
let charges=0
globalThis.fetch=async(url,opt)=>{
 assert.equal(url,'https://api.openai.com/v1/responses')
 assert.equal(opt.headers.Authorization,'Bearer mock')
 const body=JSON.parse(opt.body)
 assert.equal(body.model,'gpt-5.4-mini')
 assert.equal(body.reasoning.effort,'none')
 assert.equal(body.service_tier,'default')
 assert.ok(body.max_output_tokens>=1536&&body.max_output_tokens<=4096)
 assert.equal(body.store,false)
 assert.ok(!body.input.includes('Food Bank'))
 charges++
 return Response.json({status:'completed',output:[{content:[{type:'output_text',text:'Evidence [1].'}]}]})
}
const intel={created:new Date(now).toISOString(),events:[...list,{...a,id:'A1',org:'Food Bank'}],articles:list.flatMap(r=>r.reports)}
for(const enabled of [false,true]){
 const db=new DatabaseSync(':memory:')
 db.exec('CREATE TABLE morning(day TEXT PRIMARY KEY,body TEXT)')
 const sql={exec(query,...params){const results=db.prepare(query).all(...params);return {toArray:()=>results}}}
 const make=()=>({env:{VIDEO_ASTRA:'mock',BRIEFING_AI:enabled?'on':'off'},sql,snapshotData:()=>intel})
 const desk=make()
 await Promise.all([publishEdition(desk,now),publishEdition(desk,now)])
 const other=make()
 await publishEdition(other,now)
 assert.equal(charges,enabled?1:0)
 assert.equal(other.edition.summary,enabled?'Evidence [1].':d.summary)
 assert.equal(other.edition.list.length,2)
 db.close()
}
console.log('Daily edition, restart, source group, lifecycle, extractive summary and visit comparisons passed.')
