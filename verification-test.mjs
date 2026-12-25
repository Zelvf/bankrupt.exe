import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {build} from 'esbuild'
import {initX} from './x-outbox.mjs'
import {initLeads} from './x-leads.mjs'
import {initTelegram,deliverTelegram} from './telegram.mjs'
import {stageNews,startNews,editNews} from './news.mjs'
import {activate,reconcile,publicCases,xSignal,verificationStatus} from './verification.mjs'
import {disclosure} from './x-evidence.mjs'
import {apiResponse,feedRows} from './services.mjs'
import {queueAlerts} from './research-alerts.mjs'
const bundle=await build({entryPoints:['pipeline.js'],bundle:true,format:'esm',write:false})
const {snapshot}=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64'))
const db=new DatabaseSync(':memory:')
const sql={exec(q,...args){
 if(q.includes(';'))return db.exec(q)
 const rows=db.prepare(q).all(...args)
 return {toArray:()=>rows}
}}
initX(sql);initLeads(sql);initTelegram(sql)
const now=Date.now(),date=new Date(now-30000).toISOString()
activate(sql,now)
const config={chat:'123456789',token:'12345678:'+'t'.repeat(36),from:1,bot:'BankruptExeDraftsBot'}
const desk={sql,env:{TELEGRAM_DRAFTS:JSON.stringify(config)}}
sql.exec("INSERT INTO tg_group VALUES(1,'-23456789','123456789','12345678',1)")
sql.exec("INSERT INTO tg_delivery VALUES('hello:1',1,'delivered',0,1)")
const sent=[]
globalThis.fetch=async(url,opts)=>{
 assert.equal(new URL(url).hostname,'api.telegram.org')
 const body=JSON.parse(opts.body)
 sent.push(body)
 return Response.json({ok:true,result:{message_id:1,chat:{id:Number(body.chat_id),type:body.chat_id.startsWith('-')?'group':'private'}}})
}
const rows=[]
let intel=snapshot([])
const initial=new Set(feedRows(intel).filter(r=>r.verified).map(r=>r.id))
async function run(minute){
 const at=now+minute*60000
 reconcile(sql,intel,at)
 intel=snapshot(rows,[],publicCases(sql),intel)
 await deliverTelegram(desk,at)
 return feedRows(intel).filter(r=>r.verified&&!initial.has(r.id))
}
const probe={title:'HSBC confirms cyberattack',source:'One',link:'https://one.example/1',lang:'en',date,summary:'The attack affected 45 customers. The bank lost USD 100,000.'}
const ai={run:async(_,req)=>{
 const item=JSON.parse(req.messages[1].content)
 return {response:JSON.stringify({name:'HSBC',bank:'HSBC',stage:'incident',category:'Intrusion',country:'GB',evidence:item.title,
  customers:'45 customers',loss:'USD 100,000',text:'HSBC says it experienced a cyberattack affecting customer services.'})}
}}
async function ingest(item){
 rows.push(item)
 const world=startNews(sql,now)
 world.items.push(item)
 stageNews(sql,world,now)
 await editNews(sql,ai,now)
}
await ingest(probe)
assert.equal((await run(0)).length,0)
assert.ok(!feedRows(intel).some(r=>r.reports.some(p=>p.link===probe.link)))
await ingest({...probe,link:'https://one.example/2',title:'HSBC says it suffered a cyberattack'})
await ingest({...probe,source:'Reprint',link:'https://two.example/copy'})
await ingest({...probe,source:'Unknown',link:'https://news.google.com/rss/articles/123',domain:'unknown.invalid',title:'HSBC reports attack on systems'})
assert.equal((await run(1)).length,0)
assert.equal(sent.length,0)
const unverified={bank:'HSBC',post:'122',gid:'122',seen:now,lane:'Bank lead',kind:'Cyber incident',copy:{label:'breaking',reason:'notice',text:'HSBC says it suffered a cyberattack on its own infrastructure.'}}
queueAlerts(sql,[unverified],now)
assert.equal(xSignal(sql,unverified,now),false)
queueAlerts(sql,[{...unverified,post:'120',gid:'120',seen:now-60000}],now)
assert.equal((await run(2)).length,0)
assert.equal(sent.length,2)
assert.ok(sent.every(m=>m.text.startsWith('Unverified X lead')&&m.text.endsWith('status/122')))
sent.length=0
await ingest({...probe,link:'https://two.example/es',title:'HSBC confirma un ciberataque contra sus sistemas',lang:'es',source:'Dos'})
const published=await run(3)
assert.equal(published.length,1)
const [event]=published
assert.equal(event.confidence,'Corroborated')
assert.deepEqual(event.money,['USD',100000])
assert.equal(event.customers,45)
assert.ok(intel.latest.includes(event.id))
assert.equal(event.reports.length,2)
assert.equal(sent.length,2)
assert.ok(sent.every(m=>m.reply_markup.inline_keyboard.flat().some(b=>b.url?.endsWith('status/122'))))
assert.ok(sent.every(m=>m.reply_markup.inline_keyboard.flat().some(b=>b.url?.endsWith('#incident='+event.id))))
const packet={data:{id:'123',text:'We experienced a cyberattack on our network.',created_at:date},matching_rules:[{tag:'test.notice.HSBC_UK'}]}
const get=p=>disclosure(p,'NOTICE','test.notice.',now)
assert.equal(get({...packet,matching_rules:[]}),undefined)
for(const text of ['Our app is undergoing maintenance.','A bank suffered a cyberattack.','We have not suffered a cyberattack.','We experienced a cyberattack exercise.','We experienced a cyberattack at a vendor.'])assert.equal(get({...packet,data:{...packet.data,text}}),undefined)
assert.equal(get({...packet,data:{...packet.data,referenced_tweets:[{type:'quoted'}]}}),undefined)
const verified={...unverified,post:'123',gid:'123',disclosure:get(packet)}
assert.equal(xSignal(sql,{...verified,bank:'Westpac'},now),false)
xSignal(sql,verified,now)
xSignal(sql,verified,now)
const updated=await run(4)
assert.equal(updated.length,1)
assert.equal(updated[0].confidence,'Bank disclosure')
assert.equal(updated[0].id,event.id)
assert.equal(updated[0].reports.length,3)
assert.equal(sent.length,2)
const second={...verified,post:'124',gid:'124',bank:'Maybank',copy:null,disclosure:get({...packet,matching_rules:[{tag:'test.notice.MyMaybank'}]})}
xSignal(sql,second,now)
const both=await run(5)
assert.equal(both.length,2)
assert.equal(sent.length,4)
for(const msg of sent.slice(2)){
 const [copy,source]=msg.reply_markup.inline_keyboard[0]
 assert.equal(copy.text,'Copy quote')
 assert.match(copy.copy_text.text,/^🚨 .*Maybank/)
 assert.equal(source.url,'https://x.com/i/status/124')
 assert.ok(msg.text.includes('Quote the original with this\n\n'+copy.copy_text.text))
 assert.equal(msg.text.match(/Quote the original/g).length,1)
 assert.ok(msg.reply_markup.inline_keyboard.flat().some(b=>b.text==='View incident'))
}
const api=apiResponse(feedRows(intel),new URL('https://example.org/api/v1/incidents?country=MY'),intel.created)
assert.ok(api.incidents.some(x=>x.source_urls.includes('https://x.com/i/status/124')))
assert.ok(!JSON.stringify(intel).includes('We experienced a cyberattack'))
assert.ok(!JSON.stringify(intel).includes('https://x.com/i/status/122'))
await run(6)
assert.equal(sent.length,4)
assert.equal(verificationStatus(sql).delivered,4)
console.log('Verified publication, X authorship, multilingual correlation, independent publishers, historical isolation, repeat imports, API links and two Telegram destinations passed.')
