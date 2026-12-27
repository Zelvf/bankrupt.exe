// Exercise the live publisher's SQL and media flow without a network or a real clock.
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {begin,complete} from './x-oauth.mjs'
import {initX} from './x-outbox.mjs'
import {initTelegram} from './telegram.mjs'
import {activate} from './verification.mjs'
import {enablePublishedLinks} from './published-links.mjs'
import {queueAlerts} from './research-alerts.mjs'
import {receiveMentions} from './kratos-rank.mjs'
import {controlPublication,dispatchImmediate,dispatchNews} from './x-publication.mjs'
import {available,filmRoom} from './x-priority.mjs'
import {updatesForNews} from './live-news.mjs'
import {frontPage} from './film/plan.mjs'
import {advanceFilm} from './film/jobs.mjs'

const now=Date.parse('2026-12-26T15:52:11Z'),hour=3600000,enabled=now-4*hour
const post='2136852555804348517',incident='social:'+post
const china='Reportedly, Chinese payment firms were hit by an AI cyberattack and hackers stole millions of yuan.'
const original={gid:post,post,seen:now-2000,published:now-7000,byline:'WatcherGuru',
 original:true,edited:true,lane:'Financial services',kind:'Cyber incident',sector:'Financial services',
 copy:{label:'alert',reason:'attribution',text:china}}
const mp4=new Uint8Array(520000)
mp4.set(new TextEncoder().encode('ftyp'),4)
const realFetch=globalThis.fetch,realNow=Date.now

async function exercise(overrides,check,{failures=0,uncertain=false,earlierLead=false,rollback=false,figures=false,priorTopic}={}){
 const db=new DatabaseSync(':memory:'),data=new Map()
 const one=(q,...args)=>db.prepare(q).get(...args)
 const sql={exec(q,...args){
  if(q.includes(';')&&!args.length)return db.exec(q)
  const rows=db.prepare(q).all(...args)
  return {toArray:()=>rows,one:()=>{assert.equal(rows.length,1);return rows[0]}}
 }}
 const storage={
  get:async k=>data.get(k),put:async(k,v)=>data.set(k,v),delete:async k=>data.delete(k),
  transactionSync(run){
   db.exec('SAVEPOINT publish')
   try{const result=run();db.exec('RELEASE publish');return result}
   catch(error){db.exec('ROLLBACK TO publish; RELEASE publish');throw error}
  }
 }
 const starts=[],sent=[],uploads=[],unexpected=[]
 const env={X_OWNER_KEY:'a'.repeat(64),X_CLIENT_ID:'mock',X_CLIENT_SECRET:'mock',
  X_EDITORIAL:'selective',VIDEO_ASTRA:'mock',
  STUDIO:{async run(id,action,body){
   if(action==='start'){
    starts.push({id,body})
    return Response.json({state:starts.length<=failures?'failed':'rendering'})
   }
   if(action==='status')return Response.json({state:'complete',progress:570})
   if(action==='movie')return new Response(mp4,{headers:{'Content-Type':'video/mp4'}})
   if(action==='stop')return new Response('stopped')
   unexpected.push(action)
   throw Error('Unexpected studio operation')
  }}}
 const desk={sql,env,ctx:{storage},snapshotData:()=>({events:[],articles:[]})}
 let clock=enabled
 Date.now=()=>clock
 globalThis.fetch=async(url,options)=>{
  if(url.startsWith('https://publish.x.com/oembed?'))return new Response(null,{status:404})
  switch(url){
   case 'https://api.x.com/2/oauth2/token':
    return Response.json({access_token:'test',refresh_token:'test',expires_in:86400,scope:'tweet.read tweet.write users.read media offline.access'})
   case 'https://api.x.com/2/users/me':return Response.json({data:{id:'1234',username:'Bankruptexe'}})
   case 'https://api.x.com/2/media/upload':
    assert.ok(figures)
    return Response.json({data:{id:'785'}})
   case 'https://api.x.com/2/media/upload/initialize':
    uploads.push(JSON.parse(options.body))
    return Response.json({data:{id:'784'}})
   case 'https://api.x.com/2/media/upload/784/append':
    uploads.push(options.body.get('media').size)
    return new Response(null,{status:204})
   case 'https://api.x.com/2/media/upload/784/finalize':
    uploads.push('finalized')
    return Response.json({data:{id:'784',processing_info:{state:'succeeded'}}})
   case 'https://api.x.com/2/tweets':
    sent.push({method:options.method,body:JSON.parse(options.body)})
    if(uncertain)throw Error('Lost response after submission')
    return Response.json({data:{id:String(900+sent.length)}})
   default:unexpected.push(url);throw Error('Unexpected transport')
  }
 }
 try{
  initX(sql);initTelegram(sql);activate(sql,enabled);enablePublishedLinks(sql,enabled)
  await begin(desk)
  assert(await complete(desk,data.get('x:pending').state,'mock'))
  assert((await controlPublication(desk,true,enabled)).enabled)
  clock=now
  if(figures)sql.exec('UPDATE wire_health SET started=?',enabled)
  // The normal calendar, one-hour film limit and even the one-minute spacing are closed.
  for(const [id,age] of [['film1',2*hour],['film2',hour/2],['standard',5000]]){
   sql.exec("INSERT INTO news_x(incident,source,digest,attempted,state,remote) VALUES(?,?,?,?,'sent',?)",id,id,id,now-age,id)
   if(id!=='standard')sql.exec("INSERT INTO hourly_movies(incident,created,gate,state) VALUES(?,?,?,'sent')",id,now-age,enabled)
  }
  assert(!available(sql,now)&&!available(sql,now,true)&&!filmRoom(sql,now))
  const lead={...original,...overrides}
  if(priorTopic)sql.exec("INSERT INTO posted_topics VALUES('event:prior',?,?)",priorTopic,now-hour)
  if(earlierLead){
   const prior={...lead,post:'707',original:false,edited:false,published:now-30000,seen:now-29000}
   queueAlerts(sql,[prior],now)
  }
  const deliver=(item=lead)=>storage.transactionSync(()=>{
   assert.deepEqual(queueAlerts(sql,[item],clock,earlierLead),[item.gid])
   receiveMentions(sql,[{root:item.post,post:item.post,gid:item.gid,published:item.published}],clock)
  })
  const withdraw=()=>receiveMentions(sql,[{root:post,post,gid:post,published:0}],clock)
  deliver()
  // Newer, unedited reports occupy every front-page place.
  queueAlerts(sql,Array.from({length:5},(_,i)=>{
   const id=String(810+i)
   return {...original,gid:id,post:id,edited:false,seen:now,published:now-i}
  }),now)
  const top=frontPage(desk.snapshotData(),updatesForNews(sql,now),now)
  assert.equal(top.length,5)
  assert(!top.some(row=>[row,...row.also||[]].some(source=>source.link.endsWith('/'+post))))
  const graphics=[]
  const render=async d=>{graphics.push(d);return new Uint8Array([137,80,78,71])}
  const dispatch=()=>dispatchNews(desk,clock,figures?render:undefined,figures)
  const mockPlan=async()=>({motion:[],usage:[1,1]})
  const tick=async()=>{
   clock+=60000
   await Promise.all([advanceFilm(desk,clock,mockPlan),advanceFilm(desk,clock,mockPlan)])
  }
  const movie=()=>one('SELECT * FROM hourly_movies WHERE incident=?',incident)
  const receipt=()=>one('SELECT * FROM news_x WHERE incident=?',incident)
  const wire=()=>one('SELECT * FROM wire_log WHERE incident=?',incident)
  if(rollback){
   db.exec("CREATE TEMP TRIGGER reject_film BEFORE INSERT ON hourly_movies BEGIN SELECT RAISE(ABORT,'simulated storage error'); END")
   await assert.rejects(dispatchImmediate(desk,clock),/simulated storage error/)
   assert.equal(receipt(),undefined)
   assert.equal(wire(),undefined)
   assert.equal(one('SELECT count(*) n FROM daily_copy').n,0)
   db.exec('DROP TRIGGER reject_film')
   // During a partial outage a second, unrelated alert must still reserve a
   // film. Roll back this subcase before testing the original retry below.
   db.exec("SAVEPOINT partial; CREATE TEMP TRIGGER reject_one BEFORE INSERT ON hourly_movies WHEN NEW.incident='social:"+post+"' BEGIN SELECT RAISE(ABORT,'one failed claim'); END")
   deliver({...lead,gid:'710',post:'710',published:now-2000,
    copy:{label:'alert',reason:'attribution',text:'A payment firm in Canada reportedly restored card services after an outage.'}})
   await assert.rejects(dispatchImmediate(desk,clock),/one failed claim/)
   assert.equal(receipt(),undefined)
   assert.equal(one("SELECT state FROM hourly_movies WHERE incident='social:710'").state,'queued')
   db.exec('ROLLBACK TO partial; RELEASE partial')
  }
  await Promise.all([dispatch(),dispatch()])
  if(!figures)assert.deepEqual(sent,[],'No text or image post may precede the video')
  assert.equal(one("SELECT count(*) n FROM news_x WHERE incident LIKE 'social:%'").n,movie()||figures?1:0)
  await check({one,graphics,starts,sent,uploads,dispatch,deliver,withdraw,tick,movie,receipt,wire})
  assert.deepEqual(unexpected,[])
 }finally{
  globalThis.fetch=realFetch
  Date.now=realNow
  db.close()
 }
}

function assertVideo({sent,uploads,receipt,movie,wire}){
 assert.equal(sent.length,1)
 assert.equal(sent[0].method,'POST')
 assert.doesNotMatch(sent[0].body.text,/\?/)
 assert.deepEqual(sent[0].body.media,{media_ids:['784']})
 assert.deepEqual(uploads,[{media_type:'video/mp4',media_category:'tweet_video',total_bytes:mp4.length},mp4.length,'finalized'])
 assert.equal(receipt().remote,'901')
 assert.equal(receipt().state,'sent')
 assert.equal(movie().state,'sent')
 assert.equal(wire().kind,'video')
}

await exercise({},async test=>{
 const {one,movie,starts,deliver,dispatch,tick,sent}=test
 assert.equal(movie()?.state,'queued','The fresh WatcherGuru original should immediately claim a film')
 assert.equal(one("SELECT json_extract(body,'$.score') score FROM daily_copy WHERE incident=?",incident).score,80)
 deliver()
 await dispatch()
 await tick()
 assert.equal(movie().state,'rendering')
 await tick()
 deliver()
 await dispatch()
 await tick()
 assertVideo(test)
 assert.equal(starts.length,1)
 assert.equal(starts[0].body.iso,'CN')
 assert.equal(starts[0].body.landscape,true)
 assert.equal(starts[0].body.urgent,true)
 assert.match(sent[0].body.text,/Chinese payment firms/i)
 assert.doesNotMatch(sent[0].body.text,/watcher\s*guru|x\.com/i)
},{rollback:true})

// Older queue entries can still have a question in the caption and
// second scene after a deployment. Keep their factual wording and footer.
await exercise({},async test=>{
 const {one,movie,tick,starts,sent}=test
 const brief=JSON.parse(movie().brief)
 const original=brief.caption
 const footer='Sources · Public statement'
 brief.caption+='\n\nWhat happens next?\n\n'+footer
 brief.art.scenes[1]=['Key question','What comes','next?','Which systems were affected?','']
 brief.art.scenes[2]=['Customer guidance','Click','here','','']
 one('UPDATE hourly_movies SET brief=? WHERE incident=? RETURNING incident',JSON.stringify(brief),incident)
 await tick();await tick()
 assertVideo(test)
 assert.equal(sent[0].body.text,original+'\n\n'+footer)
 assert.doesNotMatch(JSON.stringify(starts[0].body.scenes),/\?|click/i)
})

// The new development is the arrest, not the earlier heist. Use INR in
// the render while keeping the reported currency in the caption.
const arrests='Police in India reportedly made five more arrests in the ₹13.96 crore cyber heist at Central Bank of India.'
await exercise({byline:'BSCNews',bank:'Central Bank of India',sector:undefined,lane:'Bank lead',
 copy:{label:'update',reason:'change',text:arrests}},async test=>{
 const {starts,sent,tick}=test
 await tick();await tick()
 assertVideo(test)
 assert.equal(sent[0].body.text,'🚨 BREAKING: ARRESTS REPORTED IN INDIA 🚨\n\n🇮🇳 FIVE MORE ARRESTS REPORTED.\n\n'+arrests)
 const {landscape,scenes,iso}=starts[0].body
 assert.equal(iso,'IN')
 assert.equal(landscape,true)
 assert.equal(scenes.length,3)
 assert.match(scenes[0].join(' '),/Arrests reported .*INR 13\.96 crore.*Central Bank of India/)
 assert.doesNotMatch(JSON.stringify(scenes),/₹|\?|click|share|follow|customer guidance/i)
})

// A later trusted original can cover a group whose initial report lacked edited copy.
await exercise({byline:'PaymentDesk',authorType:'business'},async test=>{
 const {one,receipt,tick}=test
 assert.equal(one('SELECT post FROM research_alerts WHERE gid=?',post).post,'707')
 assert.equal(receipt()?.source,'post:'+post)
 await tick();await tick()
 assertVideo(test)
},{earlierLead:true})

// A second report can claim a slot while the first renders, but must wait for the studio.
await exercise({},async({tick,deliver,dispatch,one,starts,sent})=>{
 await tick()
 const id='2136852655804348517'
 deliver({...original,post:id,gid:id,byline:'MarioNawfal',seen:Date.now(),published:Date.now()-1000,
  copy:{label:'alert',reason:'attribution',text:'A Brazilian payment processor reportedly disclosed a data breach.'}})
 await dispatch()
 assert.equal(one('SELECT state FROM hourly_movies WHERE incident=?','social:'+id)?.state,'queued')
 await tick()
 assert.equal(sent.length,1)
 assert.equal(starts.length,1)
 await tick();await tick()
 assert.deepEqual(starts.map(s=>s.id),[incident,'social:'+id])
 assert.equal(sent.length,2)
 assert(sent.every(s=>s.body.media?.media_ids.length===1))
 assert.match(sent[1].body.text,/Brazilian payment processor/)
})

// An edit that invalidates the original must stop an already rendering job.
await exercise({},async({tick,withdraw,dispatch,receipt,uploads,sent})=>{
 await tick()
 withdraw()
 await tick();await dispatch()
 assert.equal(receipt().state,'canceled')
 assert.deepEqual(uploads,[])
 assert.deepEqual(sent,[])
})

// Bank service notices also qualify. A failed start remains video-only through the third try.
await exercise({byline:'MyMaybank',bank:'Maybank',reporter:'MyMaybank',kind:'Service notice',lane:'Service notice',sector:undefined,
 copy:{label:'alert',reason:'notice',text:'Maybank says mobile payments are temporarily unavailable in Malaysia.'}},async test=>{
 const {starts,wire,tick,sent}=test
 assert.equal(wire()?.phase,'service')
 for(let i=0;i<3;i++){await tick();assert.equal(sent.length,0)}
 assert.equal(starts.length,3)
 await tick()
 assertVideo(test)
 assert.match(sent[0].body.text,/Maybank/)
},{failures:2})

await exercise({byline:'BSCNews'},async({starts,tick,sent,uploads,receipt,dispatch})=>{
 for(let i=0;i<6;i++){await tick();await dispatch()}
 assert.equal(starts.length,3)
 assert.equal(receipt().state,'preparation failed')
 assert.deepEqual(sent,[])
 assert.deepEqual(uploads,[])
},{failures:Infinity})

await exercise({byline:'NBCNews'},async({starts,tick,sent,receipt,dispatch})=>{
 for(let i=0;i<4;i++){await tick();await dispatch()}
 assert.equal(receipt().state,'uncertain')
 assert.equal(starts.length,1)
 assert.equal(sent.length,1)
 assert.deepEqual(sent[0].body.media,{media_ids:['784']})
},{uncertain:true})

for(const blocked of [{original:false},{edited:false},{published:now-hour},{byline:'Unlisted',authorType:undefined},
 {copy:{label:'alert',reason:'attribution',text:'An unverified claim says a Chinese payment firm was hacked.'}}]){
 await exercise(blocked,async({movie,receipt,tick,sent,one})=>{
  assert.equal(one('SELECT count(*) n FROM urgent_copy').n,0)
  await tick()
  assert.equal(movie(),undefined)
  assert.equal(receipt(),undefined)
  assert.deepEqual(sent,[])
 })
}
await exercise({copy:{label:'alert',reason:'attribution',text:'A Chinese payment firm reportedly denies a cyberattack on its systems.'}},
 async({wire,tick,sent,starts})=>{
  assert.equal(wire()?.phase,'correction')
  await tick();await tick()
  assert.equal(sent.length,1)
  assert.match(starts[0].body.scenes[0].join(' '),/claim disputed/i)
  assert.match(sent[0].body.text,/denies/i)
  assert.doesNotMatch(sent[0].body.text,/^🚨 BREAKING: (?:CYBERATTACK|DATA BREACH)/i)
 })
// A prior story must not absorb a subsequent legal or asset-recovery step.
// Its own repeats are still subject to the cross-channel topic ledger.
for(const [org,action,title,text] of [
 ['creditmutuelarkea','charges','CHARGES REPORTED','Reports say nine people face charges in France over the Crédit Mutuel Arkéa hack, with five held in custody.'],
 ['coinbase','freeze','FUNDS FROZEN','Bybit reportedly froze 604,000 USDC linked to the Coinbase exploit.']
]){
 const report={byline:'BSCNews',copy:{label:'update',reason:'change',text}}
 await exercise(report,async test=>{
  assert.equal(test.wire().subject,org+':'+action)
  await test.tick();await test.tick()
  assertVideo(test)
  assert.ok(test.sent[0].body.text.startsWith('🚨 BREAKING: '+title))
 },{priorTopic:org+':incident'})
 await exercise(report,async test=>{
  assert.equal(test.movie(),undefined)
  assert.equal(test.receipt(),undefined)
 },{priorTopic:org+':'+action})
}
const notice={byline:'SaraswatBank',bank:'Saraswat Bank',reporter:'SaraswatBank',kind:'Service notice',
 lane:'Service notice',sector:undefined,copy:{label:'alert',reason:'notice',
 text:'Saraswat Bank says it has put digital channels on hold after a cyber incident. Customer accounts are unaffected.'}}
await exercise(notice,async test=>{
 await test.tick();await test.tick()
 assertVideo(test)
 assert.equal(test.starts[0].body.iso,'IN')
 assert.match(test.sent[0].body.text,/Saraswat Bank/)
})
for(const override of [{reporter:'MyMaybank'},{bank:'Maybank',authorType:'business'},{original:false}]){
 await exercise({...notice,...override},async test=>assert.equal(test.movie(),undefined))
}
console.log('Urgent video alerts passed with offline SQLite, Studio and X mocks.')

// A reviewed figure gets its own card even with a full slot and a post five
// seconds ago. The same-second arrival of a second story is independent.
const numeric={byline:'BSCNews',original:false,copy:{label:'alert',reason:'attribution',
 text:'A French payment firm reportedly lost nearly €100 million in a cyberattack.'}}
await exercise(numeric,async({sent,starts,graphics,one,deliver,dispatch})=>{
 assert.equal(starts.length,0)
 assert.equal(sent.length,1)
 assert.equal(graphics[0].cover.amount,'€100M')
 assert.equal(graphics[0].cover.qualifier,'NEARLY')
 assert.deepEqual(sent[0].body.media,{media_ids:['785']})
 assert.equal(one('SELECT count(*) n FROM x_extras').n,1)
 for(const [id,text] of [
  ['771','A Brazilian payment processor reportedly suffered a data breach affecting 12,456 customers.'],
  ['772','An Indian bank reportedly cut its daily transfer limit by 80%.']]){
  deliver({...original,...numeric,gid:id,post:id,copy:{...numeric.copy,text}})
 }
 await dispatch()
 await dispatch()
 assert.equal(sent.length,3)
 assert.equal(graphics.length,3)
 assert.equal(one('SELECT count(*) n FROM x_extras').n,3)
 for(const post of sent)assert.match(post.body.text,/^🚨 BREAKING: [^\n]+ 🚨\n\n[^\n]+\n\n/)
},{figures:true})
console.log('Immediate figure cards, full slots, concurrent checks and duplicate suppression passed.')

// Use the public receipt of the first estimate, even when the final number
// changes, and even when the confirmation goes through the video outbox.
const estimate={...numeric,copy:{...numeric.copy,text:'Crédit Mutuel Arkéa reportedly lost nearly €100 million in a cyberattack.'}}
for(const video of [false,true]){
 await exercise(estimate,async({sent,deliver,dispatch,tick,one,graphics})=>{
  assert.equal(sent.length,1)
  assert.doesNotMatch(sent[0].body.text,/https:\/\/x\.com/)
  const follow={...original,...numeric,gid:'779',post:'779',published:now-1000,seen:now,original:video,
   copy:{label:'update',reason:'change',text:'Crédit Mutuel Arkéa reportedly confirms losses of €98 million in the cyberattack.'}}
  deliver(follow)
  await dispatch()
  if(video){await tick();await tick()}
  assert.equal(sent.length,2)
  const {text,media}=sent[1].body
  assert.match(text,/Earlier estimate ↓\nhttps:\/\/x\.com\/Bankruptexe\/status\/901$/)
  assert.match(text,/€98 million/i)
  assert.doesNotMatch(text,/100 million|2136852555804348517/)
  assert.ok(Array.from(text.replace(/https?:\/\/\S+/g,'x'.repeat(23))).reduce((n,c)=>n+(c.codePointAt(0)<=4351?1:2),0)<=280)
  assert.equal(media.media_ids[0],video?'784':'785')
  if(!video)assert.equal(graphics[1].cover.amount,'€98M')
  assert.equal(one('SELECT confirmation FROM x_estimates WHERE incident=?',incident).confirmation,'social:779')
  deliver({...follow,gid:'780',post:'780',copy:{...follow.copy,text:'Crédit Mutuel Arkéa confirms it lost €98 million in the cyberattack, according to a report.'}})
  await dispatch()
  if(video){await tick();await tick()}
  assert.equal(sent.length,2)
 },{figures:true})
}
console.log('First estimate backlinks passed for both image and video confirmations.')
