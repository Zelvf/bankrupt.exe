import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {Presence} from './community-presence.mjs'
import {communityRoute} from './community-edge.mjs'
import {communityDirectory} from './community-directory.mjs'
import {clean} from './community-safety.mjs'
import buildings from './buildings.json' with {type:'json'}

const live=new Presence()
const touch=(uid,tab,bank,now,leave=false)=>live.update({uid,tab,bank,room:'bank:'+bank,now,leave})
touch('a','tab00001','Barclays',100000)
touch('a','tab00002','Barclays',100005)
touch('b','tab00003','HSBC',100010)
assert.deepEqual(live.count('Barclays','bank:HSBC'),{watching:2,bankWatching:1,roomWatching:1})
touch('a','tab00002','Barclays',100050,true)
assert.equal(live.count('Barclays').bankWatching,1)
touch('c','tab00004','HSBC',150011)
assert.equal(live.count('Barclays').watching,1)
for(const b of buildings)assert.ok(communityDirectory([]).banks.has(b.name),b.name)
for(const bad of ['account no 7821','<svg>','john@example.org','My PIN is 1221','My account 123 456 789','https://x.com/status','\u202euser'])assert.equal(clean(bad,500),'')
assert.equal(clean(' Cards   failing today. ',100),'Cards failing today.')
const origin='https://preview.test'
const session='__Host-bankrupt-community='
const key='a'.repeat(64)
let calls=0
const env={COMMUNITY_ADMIN:key,COMMUNITY:{getByName:()=>({fetch:(_,options)=>{
 calls++
 const {uid,admin,input}=JSON.parse(options.body)
 return Response.json({uid,admin,action:input.action})
}})}}
const req=(input,extra={},admin=false)=>{
 const body=JSON.stringify({tab:'testtab01',...input})
 return new Request(origin+'/api/community'+(admin?'/moderate':''),{method:'POST',headers:{
  Origin:origin,'Content-Type':'application/json','Content-Length':String(Buffer.byteLength(body)),...extra},body})
}
const publicQuery=(body,extra)=>communityRoute(req(body,extra),env)
const adminQuery=(body,extra)=>communityRoute(req(body,extra,true),env)
for(const extra of [{Origin:'https://example.org'},{'Sec-Fetch-Site':'cross-site'},{'Content-Length':'7000'},{'Content-Type':'text/plain'}]){
 assert.ok((await publicQuery({action:'state'},extra)).status>=400)
}
for(const action of ['queue','review','unknown'])assert.equal((await publicQuery({action})).status,400)
assert.equal((await publicQuery({action:'message'})).status,401)
assert.equal((await adminQuery({action:'queue'})).status,403)
assert.equal(calls,0)
const first=await publicQuery({action:'pulse',uid:'spoof',admin:true})
const cookie=first.headers.get('set-cookie')
assert.match(cookie,/Secure; HttpOnly; SameSite=Strict/)
const start=await first.json()
assert.equal(start.admin,false)
assert.match(start.uid,/^[a-f0-9]{32}$/)
assert.ok(!cookie.includes(start.uid))
assert.equal((await (await publicQuery({action:'pulse'},{cookie})).json()).uid,start.uid)
assert.equal((await (await adminQuery({action:'queue'},{Authorization:'Bearer '+key})).json()).admin,true)
console.log('Presence, directory, privacy checks, cookie identity, origin enforcement and moderator isolation passed.')

const {Community}=await import('./community-server.mjs')
const db=new DatabaseSync(':memory:')
const sql={exec(q,...args){
 if(!args.length&&q.trim().replace(/;$/,'').includes(';')){db.exec(q);return}
 const rows=db.prepare(q).all(...args)
 return {toArray:()=>rows,one:()=>{assert.equal(rows.length,1);return rows[0]},[Symbol.iterator]:()=>rows.values()}
}}
const storage={sql,transactionSync(fn){
 db.exec('BEGIN')
 try{const v=fn();db.exec('COMMIT');return v}catch(e){db.exec('ROLLBACK');throw e}
}}
const sources=[]
const object=new Community({storage},{PUBLIC_FEED:{fetch:async r=>{
 sources.push(r)
 return Response.json({intel:{created:'test',history:[],events:[{id:'B_test',org:'Barclays',c:['GB'],title:'Login issue',coverage:'Feed'}],articles:[]},updates:[]})
}}})
env.COMMUNITY.getByName=()=>({fetch:(url,options)=>object.fetch(new Request(url,options))})
const who=token=>({Cookie:session+token.repeat(64)})
async function send(token,input={},status=200){
 const r=await publicQuery({action:'state',tab:'testtab0'+token,room:'global',...input},who(token))
 const data=await r.json()
 assert.equal(r.status,status,JSON.stringify({action:input.action,error:data.error,code:r.status}))
 return data
}
const user=await send('1')
assert.equal(user.watching,1)
assert.deepEqual(user.reports,[])
const other=await send('2')
assert.notEqual(user.me.id,other.me.id)
assert.equal(other.watching,2)
const room='bank:Barclays'
await send('1',{action:'profile',name:'River Blue'})
await send('1',{room,action:'follow',on:true})
await send('2',{room,action:'message',text:'Anyone else seeing delays?'})
const seen=await send('1',{room})
assert.equal(seen.bankWatching,2)
assert.equal(seen.messages[0].text,'Anyone else seeing delays?')
assert.equal(seen.me.name,'River Blue')
assert.ok(seen.unread)
assert.equal((await send('1',{action:'read'})).unread,0)
assert.equal((await send('1')).messages.length,0)
assert.equal((await send('1',{room:'incident:B_test'})).title,'Login issue')
await send('1',{room:'bank:NotReal'},404)
const report=await send('1',{action:'report',bank:'Barclays',country:'GB',kind:'Login failure',text:'The app keeps returning to the login screen.',link:'https://example.org/advisory'})
const id=report.id
assert.ok(id)
assert.equal(report.pins[0].country,'GB')
const received=await send('2')
assert.equal(received.reports[0].status,'pending')
assert.ok(!JSON.stringify(received).includes('example.org/advisory'))
assert.ok(!JSON.stringify(received).includes('keeps returning'))
const count=(await send('2',{action:'affected',id,on:true})).reports[0].count
assert.ok(count>=2)
assert.equal((await send('2',{action:'affected',id,on:false})).reports[0].count,count-1)
assert.equal((await send('1',{room:'report:'+id})).room,'report:'+id)
const queue=await adminQuery({action:'queue'},{Authorization:'Bearer '+key})
assert.ok(JSON.stringify(await queue.json()).includes('keeps returning'))
assert.equal((await adminQuery({action:'review',id,status:'rejected'},{Authorization:'Bearer '+key})).status,200)
assert.equal((await send('2')).reports.length,0)
assert.equal((await send('2')).pins.length,0)
assert.equal((await send('1')).reports[0].status,'rejected')
for(const r of sources){
 assert.equal(r.method,'GET')
 assert.equal(r.url,'https://bankruptdotexe.xyz/api')
 assert.deepEqual([...r.headers.keys()],['x-intel'])
}
assert.equal(sources.length,1)
const stamps=[]
const prod=new Community({storage},{readFeed:async previous=>{
 stamps.push(previous)
 const updates=[{headline:'Latest '+stamps.length}]
 return previous==='initial'?{intel:object.intel,updates}:{updates}
}})
await prod.loadFeed()
await prod.loadFeed()
assert.deepEqual(stamps,['initial','test'])
assert.equal(prod.intel.created,'test')
assert.equal(prod.updates[0].headline,'Latest 2')
console.log('Two sessions, reports, private evidence, confirmations, chat isolation, alerts, moderation and read-only feed passed.')
