import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {build} from 'esbuild'
import {initLeads,ingest} from './monitor/x-leads.mjs'
import {initRelay,flush} from './monitor/relay.mjs'
import {initVerification,receiveReports,reconcile,publicCases,recordArticle,earlyArticle} from './verification.mjs'
import {feedRows} from './services.mjs'
import {liveReports} from './reports.mjs'
import {bankAlerts} from './bank-targets.mjs'
const db=()=>{
 const conn=new DatabaseSync(':memory:')
 return {exec(q,...args){
  if(q.includes(';'))return conn.exec(q)
  const rows=conn.prepare(q).all(...args)
  return {toArray:()=>rows}
 }}
}
const reader=db(),site=db()
initLeads(reader);initRelay(reader);initVerification(site)
const now=Date.now(),org='Qatar National Bank'
const min=Number(process.env.TEST_MINIMUM||4)
const copy={label:'alert',reason:'notice',text:'Private editorial summary for a simulated event.'}
const messages=[
 'Qatar National Bank says a ransomware attack took its internal systems offline.',
 'Ransomware has struck Qatar National Bank, closing its counter service.',
 'Branches of Qatar National Bank shut after ransomware disabled computers.',
 'Disruption at Qatar National Bank traced to ransomware by investigators.',
 'Officials identify ransomware behind the Qatar National Bank interruption.',
 'Qatar National Bank begins emergency repairs in response to ransomware.',
 'New findings tie lender Qatar National Bank to regional ransomware outbreak.'
]
const delivered=[]
let seq=0,sent=0,received=0
const desk={sql:reader,env:{ALERTS:{async accept(items,batch){
 sent+=items.length
 delivered.push(...batch)
 received+=batch.length
 assert.doesNotMatch(JSON.stringify(batch),/Private editorial|Branches of|internal systems/)
 return {privateReady:true,groupReady:true,ack:items.map(i=>i.gid),received:receiveReports(site,batch,now)}
}}}}
async function report(text,author,extra={},stamp=now-10000){
 const id=String((BigInt(stamp-1288834974657)<<22n)+BigInt(++seq))
 ingest(reader,{data:{id,created_at:new Date(stamp).toISOString(),text,author_id:String(author),...extra}},now,'INCIDENT',copy)
 await flush(desk)
 return id
}
const {snapshot}=await import('data:text/javascript;base64,'+Buffer.from((await build({entryPoints:['pipeline.js'],bundle:true,format:'esm',write:false})).outputFiles[0].contents).toString('base64'))
const prior=snapshot([])
const refresh=(base=prior,limit=min)=>reconcile(site,base,now,limit)
for(let i=0;i<min-1;i++)await report(messages[i],i+1)
assert.equal(sent,1)
assert.equal(received,min-1)
assert.equal(refresh(),false)
await report(messages[0],77)
await report(messages.at(-1),1)
await report(messages.at(-2),78,{referenced_tweets:[{type:'quoted'}]})
await report(messages.at(-2),79,{},now-90000000)
await report('Qatar National Bank ransomware claim denied by its team.',80)
await report('Qatar National Bank attempted ransomware attack blocked.',81)
await report('Qatar National Bank cyberattack disabled a server.',82)
await report('Qatar National Bank and HSBC hit by ransomware.',83)
await report('Zenith Bank disrupted by ransomware on Friday.',84)
assert.equal(refresh(),false)
await report(messages[min-1],99)
assert.equal(refresh(prior,NaN),false)
assert.equal(refresh(),true)
const cases=publicCases(site),[item]=cases
assert.equal(cases.length,1)
assert.equal(item.reports.length,min)
assert.deepEqual(item.c,['QA'])
assert.equal(item.confidence,'Verified')
assert.ok(item.verified)
assert.equal(site.exec('SELECT notice FROM v_cases').toArray()[0].notice,null)
assert.doesNotMatch(JSON.stringify(cases),/Private editorial|internal systems|matchedReports|signature|quorum|author/i)
const intel=snapshot([],[],cases,prior)
assert.equal(feedRows(intel).length,feedRows(prior).length+1)
assert.equal(bankAlerts(feedRows(intel),1000).filter(r=>r.id===item.id).length,1)
const live=liveReports(item.reports.map(p=>({...p,link:p.link.replace('x.com/i/','x.com/example/')})),intel.articles,{},{},{},false,now)
assert.ok(!live.some(p=>p.title===item.title))
assert.equal(refresh(intel),false)
await report(messages[min],118)
assert.equal(refresh(intel),true)
assert.equal(publicCases(site)[0].reports.length,min+1)
assert.equal(publicCases(site)[0].id,item.id)
assert.equal(refresh(intel),false)
assert.equal(publicCases(site).length,1)
const before=received
await flush(desk)
assert.equal(received,before)
const other=db()
initVerification(other)
function article(i,domain,summary=''){
 const title=messages[i]
 const item={title,summary,source:domain,lang:'en',domain,investigate:true,date:new Date(now-9000).toISOString(),link:'https://'+domain+'/report/'+i}
 const brief=earlyArticle(item,{category:'Ransomware',bank:org,name:org,evidence:title,stage:'early',country:'QA'})
 assert.ok(brief)
 recordArticle(other,item,brief)
}
article(0,'one.example')
article(1,'mobile.one.example')
article(2,'two.example','Reuters')
article(3,'three.example','Reuters')
assert.equal(reconcile(other,prior,now,3),false)
article(4,'different.example')
assert.equal(reconcile(other,intel,now,3),false)
assert.equal(reconcile(other,prior,now,3),true)
assert.equal(publicCases(other).length,1)
const mixed=db()
initVerification(mixed)
const accepted=delivered.slice(0,min-1)
receiveReports(mixed,accepted,now)
receiveReports(mixed,accepted,now)
assert.equal(reconcile(mixed,prior,now,min),false)
const title=messages[min]
const story={title,summary:'',source:'Daily',lang:'en',domain:'daily.example',investigate:true,date:new Date(now-9000).toISOString(),link:'https://daily.example/story'}
recordArticle(mixed,story,earlyArticle(story,{category:'Ransomware',bank:org,name:org,evidence:title,stage:'early',country:'QA'}))
assert.equal(reconcile(mixed,prior,now,min),true)
assert.equal(publicCases(mixed)[0].reports.length,min)
assert.equal(reconcile(mixed,prior,now+86400000,min),false)
assert.equal(mixed.exec('SELECT * FROM v_sources').toArray().length,0)
assert.equal(publicCases(mixed).length,1)
console.log('Private relay, original reports, geography, map feed, source grouping, updates and existing cases passed.')
