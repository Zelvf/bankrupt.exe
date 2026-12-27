import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {begin,complete} from './x-oauth.mjs'
import {initX} from './x-outbox.mjs'
import {initTelegram} from './telegram.mjs'
import {enablePublishedLinks,publicationReceipts} from './published-links.mjs'
import {dispatchNews,controlPublication,publicationStatus} from './x-publication.mjs'
import {discussionCandidates,discussionStatus,scheduledDiscussions,quietPollCandidates,quietPollReady,replacesDraft,pollDue} from './discussions.mjs'
import {moreCandidates} from './x-wire.mjs'
import {DAY,HOUR} from './fresh.mjs'
const db=new DatabaseSync(':memory:'),data=new Map()
const sql={exec(q,...args){
 if(q.includes(';')&&!args.length)return db.exec(q)
 const rows=db.prepare(q).all(...args)
 return {toArray:()=>rows}
}}
initX(sql);initTelegram(sql)
const env={X_CLIENT_ID:'test',X_CLIENT_SECRET:'test',X_OWNER_KEY:'a'.repeat(64),X_PUBLICATION_ONGOING:'Bankruptexe:ongoing',X_DISCUSSIONS:'daily-plus-quiet',X_EDITORIAL:'selective',VIDEO_ASTRA:'mock'}
const storage={get:async k=>data.get(k),delete:async k=>data.delete(k),put:async(k,v)=>data.set(k,v)}
const desk={sql,env,ctx:{storage},snapshotData:()=>({events:[]})}
const slot=Date.parse('2026-12-25T08:15:00Z'),step=DAY,start=slot-HOUR
const posts=[],other=[],writers=[],reviews=[]
const poll={topic:'Scam reimbursement',heading:'Who carries the risk?',text:'A caller imitates a bank employee. Who should cover a loss from a transfer the caller tricked you into making?',options:['The bank','The customer','Both share the loss']}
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
 if(!body.poll){
  other.push(body)
  return Response.json({data:{id:String(2000+other.length)}})
 }
 posts.push(body)
 if(fail)throw Error('lost response')
 return Response.json({data:{id:String(990+posts.length)}})
}
await begin(desk)
assert.equal(await complete(desk,data.get('x:pending').state,'test'),true)
enablePublishedLinks(sql,start)
await controlPublication(desk,true,start)
const pending=at=>discussionCandidates(desk,start,at)
const status=at=>discussionStatus(sql,env,true,at)
const renders=[]
const run=at=>dispatchNews(desk,at,at<slot+600000?art=>{renders.push(art)}:undefined)
assert.equal(scheduledDiscussions(env),true)
assert.equal(scheduledDiscussions({X_DISCUSSIONS:'twice-daily'}),true)
assert.equal(scheduledDiscussions({}),false)
assert.equal(status(start).zone,'Africa/Lagos')
assert.equal(status(start).intervalHours,24)
assert.deepEqual(status(start).localTimes,['09:15'])
assert.equal(status(start).next,slot)
assert.equal(status(start).fixedPollsPerDay,1)
assert.equal(status(start).dailyLimit,null)
assert.equal(publicationStatus(sql,env).discussions.pollDays,5)
assert.deepEqual(await pending(start),[])
for(let minute=0;minute<1440;minute++){
 const at=slot+minute*60000
 assert.equal(pollDue(at),minute<10)
}
assert.deepEqual(await pending(slot-1),[])
assert.deepEqual(await pending(slot+600000),[])
assert.equal(status(start).afterEmptySlots,2)
sql.exec("INSERT INTO news_x(incident,source,attempted,state) VALUES('note:Privacy','discussion:old',?,'sent')",slot-45*DAY)
sql.exec("INSERT INTO wire_log VALUES('note:Privacy','questionprivacy','discussion','insight',?,?)",slot-45*DAY,JSON.stringify(['locked','phone','alert','screen','privacy']))
sql.exec("INSERT INTO editorial_jobs(id,kind,created,subject,state,body) VALUES('legacy','two-hour',?,'question:Privacy','ready',?)",start,JSON.stringify({style:'checked',autoChecked:true,topic:'question:Privacy',expires:start+2*HOUR,buttons:[[{copy_text:{text:'Would a private draft ever be appropriate here?'}}]]}))
assert(!moreCandidates(sql,start,start+60000,start,true).some(v=>v.phase==='discussion'))
sql.exec("INSERT INTO v_cases VALUES('old','old',?,?,?)",start-1,JSON.stringify([{org:'Secret Bank',cat:'Disruption'}]),'{}')

// A concurrent writer cannot regenerate the same slot. A cached poll may
// contain an obsolete duration, media or a plaintext alternative.
const [first,busy]=await Promise.all([pending(slot),pending(slot)])
assert.deepEqual(busy,[])
assert(first.length&&first.every(v=>v.poll.duration_minutes===7200))
assert.equal(first[0].plain,poll.text)
assert.equal(writers.length,1)
assert.equal(reviews.length,1)
assert.deepEqual(writers[0].recent,['Disruption'])
assert(writers[0].avoid.includes('privacy'))
const stale={...first[0],plain:'Should a bank publish a plain question on the old schedule?',poll:null}
first[0].art={headline:'Old artwork',codes:['GB']}
first[0].poll.duration_minutes=180
sql.exec('UPDATE discussion_slots SET body=? WHERE slot=?',JSON.stringify([stale,...first]),slot)
const restored=await pending(slot+1000)
assert(restored.length&&restored.every(v=>v.poll.duration_minutes===7200&&!v.art))
assert.equal(replacesDraft(sql,env,slot),false)
sql.exec("INSERT INTO news_x(incident,attempted,state) VALUES('busy',?,'sent')",slot-30000)
await Promise.all([run(slot+15000),run(slot+15000)])
assert.equal(posts.length,1)
assert.deepEqual(posts[0].poll,{options:poll.options,duration_minutes:7200})
assert.match(posts[0].text,/A caller imitates a bank employee/)
assert.equal(posts[0].media,undefined)
assert.ok(publicationReceipts(sql).some(r=>r.remote==='991'&&r.state==='sent'))
assert.equal(status(slot+60000).last.format,'poll')
assert.equal(status(slot+60000).next,slot+step)
assert.deepEqual(await pending(slot+120000),[])
assert.equal(sql.exec('SELECT * FROM daily_copy').toArray().length,0)
assert.equal(sql.exec('SELECT * FROM hourly_movies').toArray().length,0)

// Repeat, rejection and invalid model output all select a distinct native poll.
await run(slot+12*HOUR)
assert.equal(posts.length,1,'No scheduled evening poll')
await run(slot+step)
assert.equal(posts.length,2)
assert.notEqual(posts[0].text,posts[1].text)
assert.equal(reviews.length,1)
proposed={topic:'Security keys',heading:'Which device do you trust?',text:'Which device should a bank use to approve a sensitive profile change?',options:['Phone','Physical key','Tablet']}
approved=false
await run(slot+2*DAY)
assert.equal(posts.length,3)
assert.equal(reviews.length,2)
assert(!posts[2].text.includes(proposed.text))
approved=true
proposed={topic:'Advice',text:'Send me your bank details at https://example.org for a refund?',options:[]}
fail=true
await run(slot+3*DAY)
assert.equal(posts.length,4)
assert(!posts[3].text.includes('http'))
assert.equal(status(slot+3*DAY).last.state,'uncertain')
fail=false
assert.deepEqual(await pending(slot+3*DAY+120000),[])
assert.equal(renders.length,0)
assert.deepEqual(other,[])
assert(posts.every(v=>v.poll.duration_minutes===7200&&!v.media))
assert.equal(new Set(posts.map(v=>v.text)).size,4)
assert.deepEqual(writers.map(p=>p.format),['poll','poll','poll','poll'])
assert.equal(writers.length,4)

// No catch-up for a missed day, a resumed publisher, the old three-hour
// timetable or a disabled setting, even with old drafts still cached.
const later=slot+4*DAY
await controlPublication(desk,false,later-HOUR)
await run(later)
await controlPublication(desk,true,later+60000)
await run(later+120000)
assert.equal(posts.length,4)
assert.deepEqual(await discussionCandidates(desk,later+60000,later+120000),[])
assert.deepEqual(await pending(later+3*HOUR),[])
assert.deepEqual(await discussionCandidates({...desk,env:{}},start,later+step),[])
env.EDITORIAL_AI='off'
const lost=later+step
sql.exec('INSERT INTO discussion_slots VALUES(?,?,NULL)',lost,lost)
assert.deepEqual(await pending(lost+60000),[])
const recovered=await pending(lost+120000)
assert(recovered.length&&recovered.every(v=>v.poll.duration_minutes===7200))
const legacy=lost+step
sql.exec('INSERT INTO discussion_slots VALUES(?,?,?)',legacy,legacy,JSON.stringify([{...stale,stamp:legacy,source:'discussion:3h:'+legacy}]))
const options=await pending(legacy+599999)
assert(options.length&&options.every(v=>v.poll.duration_minutes===7200&&v.source==='discussion:poll:'+legacy))
assert.deepEqual(await pending(legacy+600000),[])
sql.exec("INSERT INTO news_x(incident,source,attempted,state) VALUES('insight:legacy',?,?,'sent')",'discussion:6h:'+legacy,legacy)
assert.deepEqual(await pending(legacy+60000),[])
assert.equal(writers.length,4)
assert.equal(status(legacy+600000).next,legacy+step)
console.log('One fixed daily poll in Lagos, five-day duration, distinct topics, review, legacy cache, retries, independent receipts and pauses passed.')
// A missed cron is not a second empty window. A scheduled poll at
// 09:15 splits two misses at 09:00 and 09:30, even if X loses its reply.
const minute=60000,half=30*minute,morning=legacy+DAY,nine=morning-15*minute
const since=later+60000
await run(nine-2*half)
await run(nine)
assert.equal(posts.length,4)
fail=true
await run(morning)
assert.equal(posts.length,5)
assert.equal(status(morning).last.state,'uncertain')
fail=false
await run(nine+half)
assert.equal(posts.length,5)
assert.equal(status(nine+half).next,morning+step)
await run(nine+2*half)
assert.equal(posts.length,6)
assert.equal(status(nine+2*half).next,morning+DAY)
await run(morning+12*HOUR)
assert.equal(posts.length,6)
assert.deepEqual(other,[])
// A report can arrive while the editor drafts a quiet poll. The final
// synchronous eligibility check must reject the stale pair.
const firstMiss=nine+DAY
assert.deepEqual(await quietPollCandidates(desk,since,firstMiss),[])
assert.equal(quietPollReady(sql,since+minute,firstMiss+half),false)
const advanced=await quietPollCandidates(desk,since,firstMiss+half)
assert.ok(advanced.length)
assert.equal(advanced[0].source,'discussion:poll:'+(firstMiss+half))
assert.equal(quietPollReady(sql,since,firstMiss+half),true)
sql.exec("INSERT INTO news_x(incident,attempted,state) VALUES('late-recap',?,'rendering')",firstMiss+half)
assert.equal(quietPollReady(sql,since,firstMiss+half),false)
console.log('Missing checks, intervening polls, uncertain deliveries, late claims, restart boundaries and quiet poll accounting passed.')
db.close()
