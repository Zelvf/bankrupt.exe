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
const packed=await build({entryPoints:['worker.js'],format:'esm',bundle:true,write:false,plugins:[{name:'test',setup(b){
 b.onResolve({filter:/^cloudflare:workers$/},()=>({path:'worker',namespace:'mock'}))
 b.onLoad({filter:/.*/,namespace:'mock'},()=>({contents:'export class DurableObject{constructor(ctx,env){this.ctx=ctx;this.env=env}}'}))
}}]})
const dir=mkdtempSync(join(tmpdir(),'bankrupt-test-'))
const file=join(dir,'worker.mjs')
writeFileSync(file,packed.outputFiles[0].contents)
const {default:worker,Desk}=await import(pathToFileURL(file).href).finally(()=>{unlinkSync(file);rmdirSync(dir)})
const env={OPENAI_API_KEY:'simulated',DB:{getByName:()=>desk}}
const desk=new Desk({storage:{sql:{exec:()=>{}}}},env)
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
let prompts=0
globalThis.fetch=async(url,request)=>{
 assert.equal(url,'https://api.openai.com/v1/responses')
 const payload=JSON.parse(request.body)
 assert.equal(payload.model,'gpt-5.4-mini')
 assert.equal(JSON.parse(payload.input).evidence[0].bank,'Belize Bank')
 prompts++
 return Response.json({output:[{content:[{type:'output_text',text:'Example [1]'}]}]})
}
assert.equal((await make('chat',{...opts,headers:{...opts.headers,Origin:'https://elsewhere.invalid'}})).status,403)
for(let i=0;i<4;i++)assert.equal((await (await make('chat',opts)).json()).answer,'Example [1]')
assert.equal((await make('chat',opts)).status,429)
assert.equal(prompts,4)
delete env.OPENAI_API_KEY
assert.equal((await make('chat',opts)).status,503)
console.log('Public API, incident filtering, analyst, index, ledger, origins, disabled key and rate limits passed with mocked inference.')
