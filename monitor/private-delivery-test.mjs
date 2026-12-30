import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {initRelay,flush} from './relay.mjs'

const db=new DatabaseSync(':memory:')
const sql={exec(query,...args){
 const rows=db.prepare(query).all(...args)
 return {toArray:()=>rows}
}}
initRelay(sql)
db.exec('CREATE TABLE x_leads(root TEXT PRIMARY KEY,post TEXT,group_id TEXT,seen INTEGER,body TEXT)')
const insert=id=>sql.exec('INSERT INTO x_leads VALUES (?,?,?,?,?)',id,id,id,Date.now(),JSON.stringify({review:'INCIDENT'}))
const forwarded=()=>db.prepare('SELECT gid FROM forwarded ORDER BY gid').all().map(r=>r.gid)
let pairing,requests=0
const desk={sql,env:{ALERTS:{async accept(items){
 requests++
 return {ack:items.map(i=>i.gid),...pairing}
}}}}

insert('1')
for(pairing of [
 {privateReady:true,groupReady:false},
 {privateReady:true,groupReady:false,privateOnly:'true'},
 {privateReady:false,groupReady:false,privateOnly:true},
 {privateReady:false,groupReady:true}
]){
 await flush(desk)
 assert.equal(desk.relayState,'Retry pending')
 assert.deepEqual(forwarded(),[])
}
pairing={privateReady:true,groupReady:false,privateOnly:true}
await Promise.all([flush(desk),flush(desk)])
assert.equal(desk.relayState,'Private only')
assert.deepEqual(forwarded(),['1'])
assert.equal(requests,5)

insert('2')
pairing={privateReady:true,privateOnly:true,ack:[]}
await flush(desk)
assert.equal(desk.relayState,'Validation issue')
assert.deepEqual(forwarded(),['1'])
pairing={privateReady:true,privateOnly:true}
await flush(desk)
assert.deepEqual(forwarded(),['1','2'])

insert('3')
pairing={privateReady:true,groupReady:true}
await flush(desk)
assert.equal(desk.relayState,'Both paired')
assert.deepEqual(forwarded(),['1','2','3'])
db.close()
console.log('Private-only and legacy delivery handshakes, retries and acknowledgments passed.')
