import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {screen,initScreen,stats,worthy,model} from './screen.mjs'
import {flush,initRelay} from './relay.mjs'
import {ingest,initLeads} from './x-leads.mjs'
const db=new DatabaseSync(':memory:')
const sql={exec(q,...args){if(q.includes(';'))return db.exec(q)
 const rows=db.prepare(q).all(...args);return {toArray:()=>rows}}}
initLeads(sql);initScreen(sql);initRelay(sql)
let calls=0,submitted=[],verdict='OTHER'
const note='HSBC cyberattack '+'x'.repeat(12500)+' SENSITIVE-END'
const desk={sql,env:{AI:{run:async(name,opts)=>{
 calls++
 assert.equal(name,model)
 assert.equal(JSON.parse(opts.messages[1].content).post,note)
 if(verdict==='fallback')throw Error('outage')
 return {choices:[{message:{content:verdict}}],usage:{prompt_tokens:15,completion_tokens:5}}
}},ALERTS:{async accept(items){
 submitted.push(...items)
 return {privateReady:true,groupReady:true,ack:items.map(i=>i.gid)}
}}}}
async function test(id,result,ref){
 verdict=result
 const item={data:{id:String(id),text:'truncated',note_tweet:{text:note},referenced_tweets:ref?[{type:ref}]:[]}}
 const code=await screen(desk,item,Date.now())
 if(code)ingest(sql,item,Date.now(),code)
 await flush(desk)
 return code
}
for(const [i,c] of ['OPINION','OTHER','UNCLEAR','INCIDENT and a URL','fallback'].entries())assert.ok(!worthy(await test(i+1,c)))
await test(6,'INCIDENT','replied_to')
await test(7,'INCIDENT','retweeted')
assert.equal(submitted.length,0)
assert.equal(calls,5)
await test(8,'INCIDENT','quoted')
await test(8,'INCIDENT','quoted')
assert.equal(calls,6)
assert.equal(submitted.length,1)
assert.equal(submitted[0].post,'8')
assert.equal(JSON.stringify(submitted).includes('SENSITIVE-END'),false)
for(const t of ['x_leads','screening'])assert(!JSON.stringify(sql.exec('SELECT * FROM '+t).toArray()).includes('SENSITIVE-END'))
assert.deepEqual({...stats(sql)},{reviewed:6,selected:1,held:3,failures:2,pending:0,inputs:75,outputs:25})
console.log('Full note, duplicate, reply, quote, failure, malformed result, privacy and alert gate tests passed.')
