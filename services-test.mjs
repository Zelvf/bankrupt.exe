import {writeFileSync,mkdtempSync,unlinkSync,rmdirSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {build} from 'esbuild'
import assert from 'node:assert/strict'
import {limiter,requestFor} from './services.mjs'
import {research,ledger,indexFor} from './research.mjs'
import C from './public/countries.json' with {type:'json'}
const limit=limiter()
for(let i=0;i<60;i++)assert.ok(limit('a',60,0))
assert.ok(!limit('a',60,0))
assert.ok(limit('a',60,1))
const packed=await build({entryPoints:['worker.js'],platform:'node',target:'node22',loader:{'.wasm':'binary'},format:'esm',bundle:true,write:false,plugins:[{name:'test',setup(b){
 b.onResolve({filter:/^cloudflare:workers$/},()=>({path:'worker',namespace:'mock'}))
 b.onLoad({filter:/.*/,namespace:'mock'},()=>({contents:'export class WorkerEntrypoint{constructor(ctx,env){this.ctx=ctx;this.env=env}} export class DurableObject{constructor(ctx,env){this.ctx=ctx;this.env=env}}'}))
}}]})
const dir=mkdtempSync(join(tmpdir(),'bankrupt-test-'))
const file=join(dir,'worker.mjs')
writeFileSync(file,packed.outputFiles[0].contents)
const {default:worker,Desk,ResearchRelay}=await import(pathToFileURL(file).href).finally(()=>{unlinkSync(file);rmdirSync(dir)})
// Keep a decoy legacy key present. Missing video credentials must disable GPT.
const env={OPENAI_API_KEY:'idle',VIDEO_ASTRA:'simulated',DB:{getByName:()=>desk}}
const desk=new Desk({storage:{sql:{exec:()=>({toArray:()=>[]})}}},env)
const r={org:'Belize Bank',id:'B_bz',c:['BZ'],cat:'Disruption',coverage:'Feed',date:'2026-01-10',impact:'Online services offline'}
desk.cache={created:'2026-01-11',events:[r,{...r,id:'A1',org:'Food Bank'}],articles:[{title:'Bank report',id:r.id,link:'https://example.org/report',date:r.date}]}
const make=(path,options)=>worker.fetch(new Request('https://example.org/api/'+path,options),env)
const pub=await (await make('v1/incidents?country=bz')).json()
assert.equal(pub.total,1)
assert.equal((await make('v1/incidents?since=2026-02-30')).status,400)
assert.equal(pub.incidents[0].id,r.id)
assert.equal((await make('v1/incidents?limit=-1')).status,400)
assert.equal((await make('v1/incidents?country=IN')).status,200)
assert.equal(research([r],'What happened to Belize Bank?',C).found[0].id,r.id)
assert.equal(indexFor([r],Date.parse('2026-01-11')).score,14)
assert.equal(ledger([{id:'E842'},{id:'E1144'}]).stolen.USD,94500000)
assert.equal(requestFor('What happened?','',[r]).body.store,false)
const body=JSON.stringify({q:'What happened?',ids:[r.id]})
const opts={method:'POST',body,headers:{Origin:'https://example.org','Content-Type':'application/json','Content-Length':String(body.length)}}
function assertMini(payload){
 assert.equal(payload.model,'gpt-5.4-mini')
 assert.equal(payload.reasoning.effort,'none')
 assert.equal(payload.service_tier,'default')
 assert.ok(payload.max_output_tokens>=1536&&payload.max_output_tokens<=4096)
 assert.equal(payload.store,false)
}
let prompts=0
globalThis.fetch=async(url,request)=>{
 assert.equal(request.headers.Authorization,'Bearer simulated')
 assert.equal(url,'https://api.openai.com/v1/responses')
 const payload=JSON.parse(request.body)
 assertMini(payload)
 assert.equal(JSON.parse(payload.input).evidence[0].bank,'Belize Bank')
 prompts++
 return Response.json({status:'completed',output:[{content:[{type:'output_text',text:'Example [1]'}]}]})
}
assert.equal((await make('chat',{...opts,headers:{...opts.headers,Origin:'https://elsewhere.invalid'}})).status,403)
for(let i=0;i<4;i++)assert.equal((await (await make('chat',opts)).json()).answer,'Example [1]')
assert.equal((await make('chat',opts)).status,429)
assert.equal(prompts,4)
// A forecast shares the chat limiter and only uses server-side aggregate data.
const question=JSON.stringify({q:'Forecast next week',ids:[],estimate:9999})
const forecastOpts={...opts,body:question,headers:{...opts.headers,'Content-Length':String(question.length),'CF-Connecting-IP':'192.0.2.44'}}
assert.equal((await make('chat',{...forecastOpts,headers:{...forecastOpts.headers,'CF-Connecting-IP':'local'}})).status,429)
desk.cache={created:new Date().toISOString(),events:[],articles:[]}
assert.ok((await (await make('chat',forecastOpts)).json()).forecast.reason)
assert.equal(prompts,4)
const created=new Date().toISOString()
desk.cache={created,events:[],articles:[]}
desk.outlook=null
for(let n=1;n<=7;n++){
 const id='B_day'+n
 desk.cache.events.push({...r,id})
 desk.cache.articles.push({id,date:new Date(Date.now()-86400000*n).toISOString()})
}
globalThis.fetch=async(url,request)=>{
 assert.equal(request.headers.Authorization,'Bearer simulated')
 const payload=JSON.parse(request.body)
 assertMini(payload)
 assert.equal(JSON.parse(payload.input).estimate,7)
 assert.doesNotMatch(payload.input,/Belize|9999|Forecast next week/)
 prompts++
 return Response.json({status:'completed',output:[{content:[{type:'output_text',text:'Weekly pace explained.'}]}]})
}
const outlook=await (await make('chat',forecastOpts)).json()
assert.equal(outlook.forecast.estimate,7)
assert.equal(outlook.answer,'Weekly pace explained.')
assert.equal(prompts,5)
delete env.VIDEO_ASTRA
assert.equal((await make('chat',opts)).status,503)
assert.equal((await make('report',opts)).status,503)
assert.equal((await desk.chat('legacy','Test','',[r.id])).status,503)
assert.equal(prompts,5)
console.log('Public API, incident filtering, analyst, index, ledger, origins, disabled key and rate limits passed with mocked inference.')

env.VIDEO_ASTRA='simulated'
const askPDF=async(ids,extra={})=>{
 const body=JSON.stringify({ids,...extra})
 return make('report',{...opts,body,headers:{...opts.headers,'Content-Length':String(body.length),'CF-Connecting-IP':'192.0.2.71'}})
}
assert.equal((await askPDF(['B_day1'])).status,503)
env.REPORT_AI='on'
assert.equal((await askPDF(['B_day1','B_day1'])).status,400)
assert.equal((await askPDF([])).status,400)
globalThis.fetch=async(url,request)=>{
 assert.equal(request.headers.Authorization,'Bearer simulated')
 const payload=JSON.parse(request.body)
 assertMini(payload)
 assert.doesNotMatch(payload.input,/unauthorized/)
 assert.equal(JSON.parse(payload.input).evidence[0].bank,'Belize Bank')
 return Response.json({status:'completed',output:[{content:[{type:'output_text',text:'Test analysis [1]'}]}]})
}
assert.equal((await (await askPDF(['B_day1'],{prompt:'unauthorized'})).json()).answer,'Test analysis [1]')
assert.equal((await askPDF(['B_day2'])).status,200)
assert.equal((await askPDF(['B_day2'])).status,429)
// A token-limited answer must never be shown as a finished report.
globalThis.fetch=async()=>Response.json({status:'incomplete',output:[{content:[{type:'output_text',text:'Partial [1]'}]}]})
assert.equal((await desk.chat('partial','Question','',['B_day1'])).status,502)
assert.equal((await desk.report('partial',['B_day1'])).status,502)
console.log('PDF generation gates, input limits and simulated analysis checks passed.')

{
 const {monitorEnvironment,gptEnvironment,gptModel}=await import('./gpt-client.mjs')
 const {request:screenRequest}=await import('./monitor/screen.mjs')
 const {direct}=await import('./film/direct.mjs')
 const calls=[]
 const old={run(){throw Error('legacy API invoked')}}
 const relay=new ResearchRelay({},env)
 const listener=monitorEnvironment({AI:old,ALERTS:relay})
 const request=screenRequest('An illustrative bank temporarily suspended transfers.','Bank account')
 const example=JSON.stringify({motion:Array.from({length:3},()=>Array(6).fill([0,0,1,1,1]))})
 globalThis.fetch=async(url,req)=>{
  assert.equal(req.headers.Authorization,'Bearer simulated')
  assert.equal(url,'https://api.openai.com/v1/responses')
  const body=JSON.parse(req.body)
  calls.push(body.model)
  assert.equal(body.reasoning.effort,body.model==='gpt-6.3-astra'?'max':'none')
  assert.equal(body.store,false)
  const text=body.model==='gpt-6.3-astra'?example:'NOTICE'
  return Response.json({status:'completed',output:[{type:'message',status:'completed',role:'assistant',content:[{type:'output_text',text}]}]})
 }
 const main=gptEnvironment({...env,AI:old,DOCUMENTS:{toMarkdown:()=>['PDF text']}})
 assert.deepEqual(main.AI.toMarkdown([]),['PDF text'])
 assert.equal((await main.AI.run(gptModel,request)).response,'NOTICE')
 assert.equal((await listener.AI.run(gptModel,request)).response,'NOTICE')
 assert.equal(listener.VIDEO_ASTRA,undefined)
 assert.equal((await direct(env.VIDEO_ASTRA,{iso:'IN',category:'Banking'})).motion.length,3)
 const missing={AI:old,OPENAI_API_KEY:'idle'}
 assert.equal(gptEnvironment(missing).AI,undefined)
 await assert.rejects(new ResearchRelay({},missing).reviewPost(request),/Review unavailable/)
 assert.deepEqual(calls,['gpt-5.4-mini','gpt-5.4-mini','gpt-6.3-astra'])
 console.log('Kratos and news use GPT-5.4 mini. Film planning retains Astra Max. The legacy key stays idle.')
}
