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
import {advanceFilm} from './film/jobs.mjs'

import {writeFileSync} from 'node:fs'
import {expectedFrames} from './film/timing.mjs'
import {remember,queueDaily} from './film/daily.mjs'

// Monday in Lagos. Real reservation, ranking, grouping and publication logic,
// synthetic inputs, deterministic timer, isolated SQLite and mock transports.
const start=Date.parse('2026-12-28T00:00:00+01:00'),minute=60000,hour=60*minute,enabled=start-8*24*hour
const time=t=>new Date(t+hour).toISOString().slice(11,19)
const mp4=new Uint8Array(520000)
mp4.set(new TextEncoder().encode('ftyp'),4)
const realFetch=globalThis.fetch,realNow=Date.now

async function simulateDay({quiet=false}={}){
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
  X_EDITORIAL:'selective',VIDEO_ASTRA:'mock',X_DISCUSSIONS:'daily-plus-quiet',EDITORIAL_AI:'off',X_PUBLICATION_ONGOING:'Bankruptexe:ongoing',
  AI:{run:async(_,req)=>({response:JSON.stringify(JSON.parse(req.messages[1].content).map(([, ,text])=>text.includes('Duskvale')?32:70))})},
  STUDIO:{async run(id,action,body){
   if(action==='start'){
    starts.push({id,body})
    return Response.json({state:'rendering'})
   }
   if(action==='status')return Response.json({state:'complete',progress:expectedFrames(starts.find(s=>s.id===id).body)})
   if(action==='movie')return new Response(mp4,{headers:{'Content-Type':'video/mp4'}})
   if(action==='stop')return new Response('stopped')
   unexpected.push(action)
   throw Error('Unexpected studio operation')
  }}}
 const freshDesk=()=>({sql,env,ctx:{storage},snapshotData:()=>({events:[],articles:[]})})
 let desk=freshDesk()
 let clock=enabled
 Date.now=()=>clock
 globalThis.fetch=async(url,options)=>{
  if(url.startsWith('https://publish.x.com/oembed?'))return new Response(null,{status:404})
  switch(url){
   case 'https://api.x.com/2/oauth2/token':
    return Response.json({access_token:'test',refresh_token:'test',expires_in:86400,scope:'tweet.read tweet.write users.read media offline.access'})
   case 'https://api.x.com/2/users/me':return Response.json({data:{id:'1234',username:'Bankruptexe'}})
   case 'https://api.x.com/2/media/upload/initialize':
    uploads.push(JSON.parse(options.body))
    return Response.json({data:{id:'784'}})
   case 'https://api.x.com/2/media/upload/784/append':
    uploads.push(options.body.get('media').size)
    return new Response(null,{status:204})
   case 'https://api.x.com/2/media/upload/784/finalize':
    uploads.push('finalized')
    return Response.json({data:{id:'784',processing_info:{state:'succeeded'}}})
   case 'https://api.x.com/2/media/upload':return Response.json({data:{id:'785'}})
   case 'https://api.x.com/2/tweets':
    sent.push({clock,body:JSON.parse(options.body)})
    return Response.json({data:{id:String(900+sent.length)}})
   default:unexpected.push(url);throw Error('Unexpected transport')
  }
 }
 try{
  initX(sql);initTelegram(sql);activate(sql,enabled);enablePublishedLinks(sql,enabled)
  await begin(desk)
  assert(await complete(desk,data.get('x:pending').state,'mock'))
  assert((await controlPublication(desk,true,enabled)).enabled)
  sql.exec('INSERT INTO daily_start VALUES(1,?)',enabled)
  sql.exec('INSERT INTO quiet_start VALUES(1,?)',enabled)
  sql.exec('UPDATE wire_health SET started=?',enabled)
  // Two earlier fictional stories make both recap editions eligible.
  const prior=quiet?[]:[['Firlight',3,'CA'],['Hillfern',62,'GB']]
  for(const [name,h,cc] of prior){
   const stamp=start-h*hour,incident='seed:'+name
   sql.exec("INSERT INTO news_x(incident,source,state,attempted,remote) VALUES(?,?,'sent',?,?)",incident,'https://wire.example/'+name,stamp,String(h))
   sql.exec("INSERT INTO wire_log VALUES(?,?,'incident','verified',?,'[]')",incident,name,stamp)
   remember(sql,{incident,kind:'verified',phase:'incident',subject:name,cc,score:85,plain:name+' Bank disclosed a data breach.'},stamp)
  }
  const examples=['Duskvale','Bluepike','Maplebyte','Redmoss','Stonewing','Junebrook','Cinderpeak','Skybranch','Cloudpine','Coralvale','Goldenfir','Havenleaf','Springcape','Suncrag','Alpinefern','Ironpetal','Northpebble','Hillcove','Starwater','Ivoryspruce','Sagewing','Tidelamp','Snowelm','Winterfern','Lemonhaven','Fogtree','Pearlbay','Elmforge','Daystarling','Ashlily','Cobaltglade','Ternfield','Limecove','Amberbirch','Brookfell','Thornrose','Cloudbadger','Mossridge','Silverwild','Tealbird','Steelorchard','Lakeglow']
  let count=0
  function report(stamp=clock,i=count++){
   const org=examples[i]+' Bank',country=['CA','NG','JP','DE','AU','GB','BR','IN','KE','ES','IT'][i%11]
   assert(examples[i])
   const cat=['Disruption','Data breach','Ransomware','Intrusion','Data theft'][i%5]
   const link='https://wire.example/'+examples[i].toLowerCase()
   const recovery=i%4===0
   const tweet=recovery?org+' says it has restored mobile banking after a service outage.':''
   const signal={org,country,screened:true,official:true,document:true,publisher:org,newDisclosure:true,cat,stage:recovery?'recovery':'incident',tweet,
    article:{link,date:new Date(stamp).toISOString(),title:tweet,source:org}}
   sql.exec('INSERT INTO v_signals VALUES(?,?,?,?,NULL)',link,org,stamp,JSON.stringify(signal))
  }
  const alerts=new Map(quiet?[]:[
   [9*60+15,'Payment firms in Canada reportedly paused transfers after a cyberattack.'],
   [14*60+30,'Police in India reportedly made five more arrests in the ₹13.96 crore cyber heist at Pinecrest Vale Bank.'],
   [19*60+28,'A payment processor in Japan reportedly restored card services after a network outage.']
  ])
  const render=async()=>new Uint8Array([137,80,78,71])
  const plan=async()=>({motion:[],usage:[0,0]})
  if(quiet){
   // A stale story and the previous publisher's monitor receipt must never
   // trigger a catch-up post or stand in for an observed empty half-hour.
   report(start-hour,examples.length-1)
   const end=start-30*minute,id='monitor:'+end
   sql.exec("INSERT INTO news_x(incident,source,state,attempted,remote) VALUES(?,?,'sent',?,'789')",id,id,end)
   sql.exec("INSERT INTO wire_log VALUES(?,?,'monitor','monitor',?,'[]')",id,id,end-1)
  }
  for(let t=0;t<1440;t++){
   clock=start+t*minute
   if(quiet){
    // Lower-tier news resets the first miss at midnight. A report at
    // 08:30 leaves one miss on each side of the 09:15 scheduled poll.
    if([10,490,730].includes(t))report()
    if(t===155){
     // Two articles arrive at 02:35 after the 02:30 poll. At 03:00 the
     // 02:20 article is still fresh, but the 01:59 article has expired.
     report(start+140*minute)
     report(start+119*minute,examples.length-2)
    }
    if([31,89,91,149,151,156,555,1275].includes(t)){
     initX(sql);initTelegram(sql)
     desk=freshDesk()
    }
   }else{
    // Most intervals have one report, some have two, others have none.
    if(t%30===10&&t<1410&&Math.floor(t/30)%4!==1)report()
    if([190,490,850,1210].includes(t))report()
   }
   if(alerts.has(t)){
    const post=String(t+10000)
    const item={gid:post,post,byline:t===870?'BSCNews':'WatcherGuru',original:true,edited:true,seen:clock,published:clock-3000,
     lane:'Financial services',kind:'Cyber incident',sector:'Financial services',copy:{label:'alert',reason:'attribution',text:alerts.get(t)}}
    queueAlerts(sql,[item],clock)
    receiveMentions(sql,[{post,gid:post,root:post,published:item.published}],clock)
    assert.equal(await dispatchImmediate(desk,clock),1,'Instant reservation at '+time(clock))
    assert.equal(await dispatchImmediate(desk,clock),0)
   }
   await queueDaily(desk,clock)
   await advanceFilm(desk,clock,plan)
   await dispatchNews(desk,clock,render)
   if(quiet&&t%30===0){
    const before=sent.length
    await dispatchNews(freshDesk(),clock,render)
    assert.equal(sent.length,before,'Same window after restart at '+time(clock))
   }
   if(alerts.has(t)){
    clock+=3000
    await advanceFilm(desk,clock,plan)
   }
  }
  assert.deepEqual(unexpected,[])
  const rows=sent.map(({clock,body},i)=>{
   const row=one(`SELECT n.incident,w.phase,m.created,a.post,json_extract(c.body,'$.score') score,
     (SELECT count(*) FROM x_members WHERE lead=n.incident) members FROM news_x n
      JOIN wire_log w USING(incident) LEFT JOIN hourly_movies m USING(incident)
      LEFT JOIN movie_alerts a USING(incident) LEFT JOIN daily_copy c USING(incident)
      WHERE n.remote=? AND n.incident NOT IN (SELECT incident FROM x_members)`,String(901+i))
   const type=body.poll?'poll':row.post?'alert':row.incident.startsWith('recap:week:')?'weekly':row.phase==='recap'?'daily':row.phase==='monitor'?'monitor':row.members?'roundup':'news'
   const media=body.poll?'Native poll':body.media?.media_ids[0]==='784'?'Video':body.media?'Image':'Text'
   if(body.poll){assert.equal(body.poll.duration_minutes,7200);assert(!body.media)}
   else assert.doesNotMatch(body.text,/\?|\b(\w+ Bank) \1\b/)
   if(type==='alert')assert.equal(media,'Video')
   const slot=type==='daily'?start:row.created??clock
   return {slot:time(slot),sent:time(clock),type,media,text:body.text,options:body.poll?.options,score:row.score??undefined}
  })
  const of=type=>rows.filter(r=>r.type===type)
  const totals=Object.fromEntries([...new Set(rows.map(r=>r.type))].map(t=>[t,of(t).length]))
  console.log('Lagos 24h simulation',quiet?'consecutive gaps':'isolated gaps',totals)
  assert.equal(of('monitor').length,0)
  assert.ok(!rows.some(r=>/BANKING UPDATE ·|No new story cleared review|Lakeglow|Steelorchard/.test(r.text)))
  assert.ok(of('news').some(r=>r.score===32))
  assert.equal(new Set(rows.map(r=>r.text)).size,rows.length)
  assert.equal(one("SELECT count(*) n FROM wire_log WHERE phase='discussion'").n,of('poll').length)
  assert.equal(one("SELECT count(*) n FROM hourly_movies WHERE incident NOT LIKE 'recap:%' AND incident NOT IN (SELECT incident FROM movie_alerts)").n,0)
  assert.equal(one("SELECT count(*) n FROM news_x WHERE state!='sent'").n,0)
  if(quiet){
   // Each new pair of half-hours can trigger another poll. Neither the
   // 09:00 miss before the fixed poll nor a previous pair carries over.
   assert.deepEqual(of('poll').map(r=>r.sent),[
    '01:30:00','02:30:00',
    '04:00:00','05:00:00','06:00:00','07:00:00','08:00:00',
    '09:15:00','10:00:00','11:00:00','12:00:00',
    ...Array.from({length:11},(_,k)=>(13+k)+':30:00')
   ])
   assert.deepEqual(of('news').map(r=>r.sent),['00:30:00','03:00:00','08:30:00','12:30:00'])
   assert.match(of('news')[1].text,/Bluepike Bank/)
   assert.equal(rows.length,26)
   return
  }
  assert.deepEqual(of('poll').map(r=>r.sent),['09:15:00'])
  assert.deepEqual(of('alert').map(r=>r.slot),['09:15:00','14:30:00','19:28:00'])
  assert.equal(of('weekly').length,1)
  assert.equal(of('daily').length,1)
  assert.equal(of('roundup').length,4)
  // No filler at 01:00, 03:00 and the other isolated misses.
  const regular=Array.from({length:48},(_,k)=>k).filter(k=>k%4!==2)
  assert.deepEqual(rows.filter(r=>!['poll','alert','weekly'].includes(r.type)).map(r=>r.slot),
   regular.map(k=>time(start+30*minute*k)))
  assert.equal(rows.length,41)
  if(process.env.DAY_REPORT)writeFileSync(process.env.DAY_REPORT,JSON.stringify(rows,null,2))
 }finally{
  globalThis.fetch=realFetch
  Date.now=realNow
  db.close()
 }
}
await simulateDay()
await simulateDay({quiet:true})
