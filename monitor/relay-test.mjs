import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {initRelay,flush} from './relay.mjs'
import {initLeads,ingest} from './x-leads.mjs'
const db=new DatabaseSync(':memory:')
const sql={exec(q,...args){if(q.includes(';'))return db.exec(q)
 const rows=db.prepare(q).all(...args);return {toArray:()=>rows}}}
initLeads(sql);initRelay(sql)
let called=0
const d={sql,env:{ALERTS:{async accept(items){called++;assert(!JSON.stringify(items).includes('untrusted'));return {privateReady:true,groupReady:true,ack:items.map(i=>i.gid)}}}}}
await flush(d)
ingest(sql,{data:{id:'101',text:'HSBC ransomware untrusted'}},Date.now(),'INCIDENT')
await Promise.all([flush(d),flush(d)])
ingest(sql,{data:{id:'102',text:'HSBC ransomware untrusted'}},Date.now(),'INCIDENT')
await flush(d)
assert.equal(called,2)
assert.equal(d.relayState,'Both paired')
console.log('Private binding handshake, grouping, restricted payload and replay check passed.')
const now=Date.now()
const copy={label:'alert',reason:'notice',text:'Maybank says it has temporarily suspended transfers as a precaution.'}
const packet={data:{id:'111',text:'untrusted Maybank suspended transfers, a precaution.',created_at:new Date(now-3000).toISOString()},matching_rules:[{tag:'k2t.notice.MyMaybank'}]}
const relayed=[]
d.env.ALERTS.accept=async items=>{relayed.push(...items);return {privateReady:true,groupReady:true,ack:items.map(i=>i.gid)}}
ingest(sql,packet,now,'NOTICE',copy)
await flush(d)
assert.equal(relayed.find(i=>i.post==='111').reporter,'MyMaybank')
assert.ok(!JSON.stringify(relayed).includes('untrusted'))
import {rules} from './x-rules.mjs'
import {trustedHandles} from '../source-identity.mjs'
for(const [i,name] of [...trustedHandles,null].entries()){
 const rule=rules('pilot').find(r=>r.tag===(name?'k2t.by.'+name:'k2t.networks'))
 if(name)assert.ok(rule.value.startsWith('from:'+name+' '))
 const id=String(201+i)
 ingest(sql,{data:{id,text:'Banking cyberattack mentioned by @MarioNawfal',created_at:packet.data.created_at},matching_rules:[rule]},now,'INCIDENT',copy)
 await flush(d)
 const row=relayed.find(r=>r.post===id)
 assert.equal(row.byline,name||undefined)
 assert.equal(row.edited,true)
}
// The first notice has already been delivered by the time two independent
// posts about the same event arrive. Neither may trigger a second notice.
db.exec('DELETE FROM x_leads;DELETE FROM sent_mentions;DELETE FROM forwarded')
const messages=[],batches=[]
let acknowledged=false
d.env.ALERTS.accept=async (items,evidence,mentions)=>{
 messages.push(...items)
 batches.push(mentions.map(r=>({...r})))
 return {ack:items.map(i=>i.gid),privateReady:true,groupReady:true,received:true,sites:true,mentions:acknowledged}
}
const submitted=now-60000
function incident(id,{root=id,published=submitted,review='INCIDENT',ref,backup=false,text='HSBC bank ransomware untrusted'}={}){
 const data={id:String(id),edit_history_tweet_ids:[String(root)],text,created_at:new Date(published).toISOString()}
 if(ref)data.referenced_tweets=[{type:ref,id:'1'}]
 ingest(sql,{data},now,review,backup?null:{label:'alert',reason:'attribution',text:'HSBC reportedly suffered a ransomware attack.'})
}
const mention=id=>({root:String(id),post:String(id),gid:'301',published:submitted})
incident(301)
await flush(d)
assert.equal(messages.length,1)
assert.deepEqual(batches[0],[mention(301)])
assert.equal(sql.exec('SELECT * FROM sent_mentions').toArray().length,0)
acknowledged=true
await flush(d)
assert.deepEqual(batches[1],batches[0])
incident(302)
incident(303)
await Promise.all([flush(d),flush(d)])
assert.equal(messages.length,1)
assert.equal(batches.length,3)
assert.deepEqual(batches[2],[mention(302),mention(303)])
assert.equal(sql.exec('SELECT * FROM sent_mentions').toArray().length,3)
incident(304,{root:302,published:now})
await flush(d)
assert.deepEqual(batches.at(-1),[{...mention(302),post:'304'}])
assert.equal(messages.length,1)
incident(305,{root:302,review:'UNCLEAR'})
await flush(d)
assert.deepEqual(batches.at(-1),[{...mention(302),post:'305',published:0}])
sql.exec('DELETE FROM x_leads WHERE root=?','303')
await flush(d)
assert.deepEqual(batches.at(-1),[{...mention(303),published:0}])
incident(303)
await flush(d)
assert.equal(batches.length,6)
assert.equal(messages.length,1)
incident(306,{backup:true})
incident(307,{review:'OTHER'})
incident(308,{text:'HSBC bank denies ransomware breach'})
incident(309,{published:now-3600001})
incident(310,{ref:'retweeted'})
incident(311,{ref:'replied_to'})
await flush(d)
assert.ok(batches.slice(6).every(row=>!row.length))
assert.equal(sql.exec('SELECT * FROM sent_mentions WHERE published>0').toArray().length,1)
for(let id=401;id<=427;id++)incident(id)
await flush(d)
await flush(d)
assert.deepEqual(batches.slice(-2).map(b=>b.length),[25,2])
assert.equal(sql.exec('SELECT * FROM sent_mentions WHERE published>0').toArray().length,28)
incident(501,{text:'Maybank bank ransomware untrusted'})
await flush(d)
const beforeEdit=messages.length
incident(502,{root:501,published:now,text:'Maybank bank ransomware untrusted revised punctuation.'})
await flush(d)
assert.equal(messages.length,beforeEdit)
assert.deepEqual(batches.at(-1),[{root:'501',post:'502',gid:'501',published:submitted}])
console.log('Independent Kratos counts, no duplicate alerts, edits, retractions, retries and batch limits passed.')

// The first source is already forwarded. Scoring a later original changes
// only the same group's rank, with no change to the author's copy or status.
{
 const {initKratos,receiveMentions,kratosStatus}=await import('../kratos-rank.mjs')
 const {rankNews,gap}=await import('../x-priority.mjs')
 db.exec('DELETE FROM x_leads;DELETE FROM sent_mentions;DELETE FROM forwarded')
 initKratos(sql)
 const seen=[],votes=[],priority=[]
 d.env.ALERTS.accept=async(items,evidence,mentions,extra)=>{
  priority.push(...extra)
  seen.push(...items)
  votes.push(...mentions)
  receiveMentions(sql,mentions,now)
  return {ack:items.map(i=>i.gid),privateReady:true,groupReady:true,received:true,mentions:true}
 }
 const put=async(id,tag,root=id,ref)=>{
  const data={id,edit_history_tweet_ids:[root],text:'Malaysian bank CIMB has cut its default online transfer limit by 80% as cyberattacks spread.',created_at:new Date(submitted).toISOString()}
  if(ref)data.referenced_tweets=[{type:ref,id:'2'}]
  const copy={label:'alert',reason:'attribution',text:'CIMB reportedly cut its default online transfer limit by 80%.'}
  ingest(sql,{data,matching_rules:[{tag}]},now,'INCIDENT',copy)
  await flush(d)
 }
 const end=Math.floor(submitted/gap)*gap+gap
 const rank=async(stamp=submitted)=>{
  const item={plain:'CIMB reportedly lowered a transfer limit.',stamp,subject:'CIMB',bank:'CIMB',phase:'service',
   incident:'social:601',source:'post:601',kratosGroup:'601',kind:'social'}
  const [result]=await rankNews({sql,env:{}},[item],end)
  assert.equal(result.source,'post:601')
  assert.equal(result.verifiedSource,undefined)
  assert.equal(result.score,70)
  assert.equal(result.urgent,false)
  return result.rating
 }
 await put('601','k2t.bankwire')
 assert.equal(await rank(),70)
 await put('602','k2t.by.BSCNews')
 assert.deepEqual(votes.at(-1),{root:'602',post:'602',gid:'601',published:submitted,impact:85})
 assert.equal(priority.length,1)
 assert.equal(priority[0].post,'602')
 assert.equal(priority[0].gid,'601')
 assert.equal(priority[0].original,true)
 assert.equal(priority[0].byline,'BSCNews')
 assert.equal(priority[0].copy.text,'CIMB reportedly cut its default online transfer limit by 80%.')
 assert.equal(await rank(),88)
 assert.equal(kratosStatus(sql,end).topRating,88)
 assert.equal(await rank(end),70)
 const duplicate=votes.at(-1)
 receiveMentions(sql,[duplicate],now)
 assert.equal(await rank(),88)
 await put('603','k2t.by.BSCNews','602','quoted')
 assert.equal(priority.length,1)
 assert.equal(await rank(),73)
 receiveMentions(sql,[duplicate],now)
 assert.equal(await rank(),73)
 await put('604','k2t.by.BSCNews')
 assert.equal(await rank(),91)
 sql.exec('DELETE FROM x_leads WHERE root=?','604')
 await flush(d)
 assert.equal(await rank(),73)
 assert.equal(kratosStatus(sql,end).topRating,73)
 assert.equal(seen.length,1)
 assert.equal(seen[0].post,'601')
 console.log('Late trusted original, first-source attribution, slot isolation and impact removal passed.')
}
