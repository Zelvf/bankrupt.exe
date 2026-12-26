import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {begin,complete} from './x-oauth.mjs'
import {initX} from './x-outbox.mjs'
import {initTelegram} from './telegram.mjs'
import {enablePublishedLinks,publicationReceipts} from './published-links.mjs'
import {dispatchNews,controlPublication,publicationStatus} from './x-publication.mjs'
import {discussionCandidates,replacesDraft} from './discussions.mjs'
import {moreCandidates} from './x-wire.mjs'
import {DAY,HOUR} from './fresh.mjs'
const db=new DatabaseSync(':memory:'),data=new Map()
const sql={exec(q,...args){
 if(q.includes(';')&&!args.length)return db.exec(q)
 const rows=db.prepare(q).all(...args)
 return {toArray:()=>rows}
}}
initX(sql);initTelegram(sql)
const env={X_CLIENT_ID:'test',X_CLIENT_SECRET:'test',X_OWNER_KEY:'a'.repeat(64),X_PUBLICATION_ONGOING:'Bankruptexe:ongoing',X_DISCUSSIONS:'three-hour',VIDEO_ASTRA:'mock'}
const storage={get:async k=>data.get(k),delete:async k=>data.delete(k),put:async(k,v)=>data.set(k,v)}
const desk={sql,env,ctx:{storage},snapshotData:()=>({events:[]})}
const slot=Date.parse('2026-12-25T21:00:00Z'),step=3*HOUR,start=slot-HOUR
const posts=[],writers=[],reviews=[]
const poll={topic:'Scam reimbursement',text:'Who should cover losses when someone approves a transfer after a convincing voice impersonation?',options:['The bank','The customer','Both share the loss']}
let proposed=poll,approved=true,fail=false
globalThis.fetch=async(url,opts)=>{
 if(url.endsWith('/oauth2/token'))return Response.json({access_token:'access',refresh_token:'refresh',expires_in:7200,scope:'offline.access tweet.read tweet.write media users.read'})
 if(url.endsWith('/users/me'))return Response.json({data:{id:'1234',username:'Bankruptexe'}})
 const body=JSON.parse(opts.body)
 if(url==='https://api.openai.com/v1/responses'){
  assert.equal(opts.headers.Authorization,'Bearer mock')
  assert.equal(body.model,'gpt-5.4-mini')
  assert.equal(body.reasoning.effort,'none')
  assert.equal(body.service_tier,'default')
  assert.ok(body.max_output_tokens>=1536&&body.max_output_tokens<=4096)
  const write=body.text.format.name==='discussion_writer'
  const input=JSON.parse(body.input)
  assert(!body.input.includes('Secret Bank')&&!body.input.includes('private draft'))
  ;(write?writers:reviews).push(input)
  const v=write?proposed:{safe:true,relevant:true,novel:approved}
  return Response.json({status:'completed',output:[{content:[{type:'output_text',text:JSON.stringify(v)}]}]})
 }
 assert.equal(url,'https://api.x.com/2/tweets')
 assert.equal(opts.headers.Authorization,'Bearer access')
 posts.push(body)
 if(fail)throw Error('lost response')
 return Response.json({data:{id:String(990+posts.length)}})
}
await begin(desk)
assert.equal(await complete(desk,data.get('x:pending').state,'test'),true)
enablePublishedLinks(sql,start)
await controlPublication(desk,true,start)
const run=now=>dispatchNews(desk,now)
await run(start)
assert.equal(posts.length,0)
sql.exec("INSERT INTO news_x(incident,source,attempted,state) VALUES('note:Privacy','discussion:old',?,'sent')",slot-45*DAY)
sql.exec("INSERT INTO wire_log VALUES('note:Privacy','questionprivacy','discussion','insight',?,?)",slot-45*DAY,JSON.stringify(['locked','phone','alert','screen','privacy']))
sql.exec("INSERT INTO editorial_jobs(id,kind,created,subject,state,body) VALUES('legacy','two-hour',?,'question:Privacy','ready',?)",start,JSON.stringify({style:'checked',autoChecked:true,topic:'question:Privacy',expires:start+2*HOUR,buttons:[[{copy_text:{text:'Would a private draft ever be appropriate here?'}}]]}))
assert(!moreCandidates(sql,start,start+60000,start,true).some(v=>v.phase==='discussion'))
sql.exec("INSERT INTO v_cases VALUES('old','old',?,?,?)",start-1,JSON.stringify([{org:'Secret Bank',cat:'Disruption'}]),'{}')
sql.exec("INSERT INTO news_x(incident,attempted,state) VALUES('busy',?,'sent')",slot-30000)
await run(slot)
assert.equal(posts.length,0)
// Emulate an old cached draft waiting behind a news post during rollout.
const pending=await discussionCandidates(desk,start,slot+30000)
assert(pending.length&&pending.every(v=>v.poll.duration_minutes===7200))
for(const v of pending)v.poll.duration_minutes=180
sql.exec('UPDATE discussion_slots SET body=? WHERE slot=?',JSON.stringify(pending),slot)
await Promise.all([run(slot+60000),run(slot+60000)])
assert.deepEqual(posts,[{text:poll.text,poll:{options:poll.options,duration_minutes:7200}}])
assert.equal(publicationStatus(sql,env).discussions.pollDays,5)
assert.equal(writers.length,1)
assert.equal(reviews.length,1)
assert.deepEqual(writers[0].recent,['Disruption'])
assert(writers[0].avoid.includes('privacy'))
assert(replacesDraft(sql,env,slot+HOUR))
assert(!replacesDraft(sql,env,slot+2*HOUR))
assert.ok(publicationReceipts(sql).some(r=>r.remote==='991'&&r.state==='sent'))
await dispatchNews({...desk},slot+120000)
assert.equal(posts.length,1)
assert.equal(publicationStatus(sql,env).discussions.last.format,'poll')
assert.equal(sql.exec('SELECT * FROM daily_copy').toArray().length,0)
assert.equal(sql.exec('SELECT * FROM hourly_movies').toArray().length,0)
proposed={topic:'Fraud refund',text:'If someone is tricked by an AI voice clone, whose responsibility is it to repay the loss?',options:[]}
// Restore an old scheduled prompt with cached artwork and a heading. A restart
// must only publish the reviewed body, even when a renderer is available.
env.X_EDITORIAL='selective'
const prompts=await discussionCandidates(desk,start,slot+step)
assert(prompts.length&&!prompts[0].poll)
for(const v of prompts){
 v.heading='Can banks still trust a familiar voice?'
 v.art={headline:v.heading,codes:['GB']}
}
sql.exec('UPDATE discussion_slots SET body=? WHERE slot=?',JSON.stringify(prompts),slot+step)
let renders=0
const render=()=>{renders++}
await dispatchNews({...desk},slot+step,render)
await dispatchNews({...desk},slot+step+60000,render)
delete env.X_EDITORIAL
assert.equal(renders,0)
assert.equal(posts.length,2)
assert.deepEqual(posts[1],{text:prompts[0].plain})
assert.notEqual(posts[1].text,proposed.text)
assert.equal(reviews.length,1)
proposed={topic:'Security keys',text:'Which device would you prefer to use for approving a sensitive change to your profile?',options:['Phone','Physical key','Tablet']}
approved=false
await run(slot+step*2)
assert.equal(posts.length,3)
assert.equal(reviews.length,2)
assert.notEqual(posts[2].text,proposed.text)
assert(posts[2].poll);assert(!posts[1].poll)
approved=true
proposed={topic:'Advice',text:'Send me your personal banking details at https://example.org for a refund?',options:[]}
fail=true
await run(slot+step*3)
assert.equal(posts.length,4)
assert(!posts[3].text.includes('http'))
assert.equal(publicationStatus(sql,env).discussions.last.state,'uncertain')
fail=false
await dispatchNews({...desk},slot+step*3+120000)
assert.equal(posts.length,4)
await run(slot+DAY+HOUR)
assert.equal(posts.length,4)
await controlPublication(desk,false,slot+DAY+2*HOUR)
await run(slot+DAY+step)
assert.equal(posts.length,4)
await controlPublication(desk,true,slot+DAY+step+60000)
await run(slot+DAY+step+120000)
assert.equal(posts.length,4)
const next=slot+2*DAY
env.EDITORIAL_AI='off'
await run(next)
assert.equal(posts.length,5)
assert(posts[4].poll)
assert.notEqual(posts[4].text,poll.text)
assert.equal(new Set(posts.map(p=>p.text)).size,5)
assert.deepEqual(writers.map(p=>p.format),['poll','question','poll','scenario'])
assert.equal(writers.length,4)
const lost=next+step
sql.exec('INSERT INTO discussion_slots VALUES(?,?,NULL)',lost,lost)
assert.deepEqual(await discussionCandidates(desk,start,lost+60000),[])
assert((await discussionCandidates(desk,start,lost+120000)).length>0)
for(let i=1;i<=8;i++)await run(next+i*step+180000)
assert.equal(posts.length,13)
assert.equal(new Set(posts.map(p=>p.text)).size,13)
assert(posts.every((p,i)=>!!p.poll===(i%2===0)&&(!p.poll||p.poll.duration_minutes===7200)))
assert.equal(publicationStatus(sql,env).discussions.intervalHours,3)
const legacy=next+10*step
sql.exec("INSERT INTO news_x(incident,source,attempted,state) VALUES('insight:legacy',?,?,'sent')",'discussion:6h:'+legacy,legacy)
sql.exec("INSERT INTO wire_log VALUES('insight:legacy','legacy','discussion','insight',?,'[]')",legacy)
assert.deepEqual(await discussionCandidates(desk,start,legacy+60000),[])
assert((await discussionCandidates(desk,start,legacy+step)).every(v=>!!v.poll))
console.log('Three-hour slots, publication records, polls, independent review, topic history, busy news, restarts, owner pause and uncertain sends passed.')
db.close()
