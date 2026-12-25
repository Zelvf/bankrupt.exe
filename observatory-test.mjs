import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {overview,disruption} from './observatory.mjs'
import {monitoringStats} from './monitoring-stats.mjs'
const now=Date.UTC(2026,11,25,13),day=86400000
const record=(id,d,opts={})=>({id,org:'Example Bank',c:['IN'],reports:[],date:new Date(now-d*day).toISOString(),...opts})
const row=record('r',.5,{customers:32,ai:'Suspected',recordCount:10,amount:{stolen:['GBP',180],returned:['GBP',30],frozen:['GBP',15]}})
const rows=[row,row,record('x',1),record('y',3),record('z',6),record('w',8,{c:['IN','GB'],amount:{stolen:['USD',110]}}),record('v',41)]
const o=overview(rows,7,now)
assert.equal(o.rows.length,4)
assert.equal(o.bins.flat().length,4)
assert.equal(o.ai.length,1)
assert.equal(o.outlook[0].label,'High')
assert.equal(o.outlook[0].confidence,'Low')
assert.equal(o.outlook[0].expected,2.125)
assert.equal(o.outlook[1].week,0)
assert.equal(o.actors.length,0)
assert.equal(o.impacts.customers,32)
assert.equal(o.impacts.records,10)
assert.deepEqual(o.impacts.outstanding,{GBP:150})
assert.deepEqual(o.impacts.money.stolen,{GBP:180,USD:110})
assert.equal(overview(rows,1,now).recent.length,1)
assert.equal(overview(rows,0,now).all.length,6)
assert.equal(overview([],30,now).outlook.length,0)
assert.equal(disruption({cat:'Disruption',title:'Bank offline',impact:'The bank restored access'}),'Restoration reported')
assert.equal(disruption({cat:'Disruption',title:'Service not yet restored'}),'Disruption reported')
assert.equal(disruption({title:'Bank suspended mobile payments'}),'Disruption reported')
assert.equal(disruption({title:'The bank resumed trading'}),undefined)
const db=new DatabaseSync(':memory:')
db.exec('CREATE TABLE runs(at,info);CREATE TABLE news_feeds(source,success);CREATE TABLE news_queue(titlekey,published,added);CREATE TABLE v_cases(created);CREATE TABLE research_alerts(seen)')
const sql={exec:(q,...a)=>({toArray:()=>db.prepare(q).all(...a)})}
assert.equal(monitoringStats(sql,now).delay,null)
for(const t of [now-1000,now-2*day]){
 db.prepare('INSERT INTO runs VALUES(?,?)').run(new Date(t).toISOString(),JSON.stringify({count:17}))
 db.prepare('INSERT INTO news_feeds VALUES(?,?)').run('feed',t)
 db.prepare('INSERT INTO research_alerts VALUES(?)').run(t)
 db.prepare('INSERT INTO news_queue VALUES(?,?,?)').run('secret',t-39000,t)
}
db.prepare('INSERT INTO news_queue VALUES(?,?,?)').run('secret',now+60000,now)
const stats=monitoringStats(sql,now)
assert.equal(stats.delay,39)
assert.equal(stats.headlines,1)
assert.equal(stats.feeds,1)
assert.equal(stats.social,1)
assert.equal(stats.reads,17)
assert.equal(stats.verified,0)
assert(!JSON.stringify(stats).includes('secret'))
console.log('Periods, country projections, confidence, funds, exposure, service status and aggregate monitoring passed.')
