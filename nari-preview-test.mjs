import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {build} from 'esbuild'
import preview from './nari-preview.mjs'

const config=JSON.parse(readFileSync(new URL('./wrangler.nari.jsonc',import.meta.url)))
assert.equal(config.name,'bankrupt-nari-map-preview')
assert.equal(config.main,'nari-worker.mjs')
assert.equal(config.assets.directory,'./public')
assert.equal(config.assets.run_worker_first,true)
assert.deepEqual(config.services,[{binding:'PUBLIC_FEED',service:'bankocalypse'}])
assert.deepEqual(config.triggers.crons,[])
assert.deepEqual(config.durable_objects.bindings,[{name:'COMMUNITY',class_name:'Community'}])
assert.deepEqual(config.migrations,[{tag:'community-v1',new_sqlite_classes:['Community']}])
assert.deepEqual(Object.keys(preview),['fetch'])
const csp=readFileSync(new URL('./public/_headers',import.meta.url),'utf8').match(/Content-Security-Policy: (.+)/)[1]
for(const host of ['server.arcgisonline.com','photon.komoot.io','platform.twitter.com'])assert.ok(csp.includes(host))

// Exercise the actual production HTTP router. All state, storage and model calls
// are replaced with inert fixtures. No listeners, credentials or live requests.
const packed=await build({entryPoints:['worker.js'],platform:'node',target:'node22',loader:{'.wasm':'binary'},format:'esm',bundle:true,write:false,plugins:[{name:'mock-platform',setup(b){
 b.onResolve({filter:/^cloudflare:workers$/},()=>({path:'worker',namespace:'mock'}))
 b.onLoad({filter:/.*/,namespace:'mock'},()=>({contents:'export class WorkerEntrypoint{} export class DurableObject{}'}))
}}]})
const {default:production,Desk}=await import('data:text/javascript;base64,'+Buffer.from(packed.outputFiles[0].contents).toString('base64'))
const site='https://bankrupt-nari-map-preview.example.org'
const origin='https://bankruptdotexe.xyz'
const live=JSON.parse(readFileSync(new URL('./wrangler.jsonc',import.meta.url)))
assert.equal(live.name,'bankocalypse')
assert.deepEqual(live.durable_objects.bindings,[{name:'DB',class_name:'Desk'},{name:'COMMUNITY',class_name:'Community'}])
assert.deepEqual(live.migrations,[{tag:'v1',new_sqlite_classes:['Desk']},{tag:'v2-community',new_sqlite_classes:['Community']}])
assert.deepEqual(live.triggers.crons,['* * * * *'])
const ip='192.0.2.11'
const secret={Cookie:'visitor=private',Authorization:'Bearer private','X-Owner-Key':'private','X-Forwarded-Host':'private','X-Forwarded-For':'private','CF-Connecting-IP':ip}
const data={intel:{created:'2026-12-26T05:00:00Z',events:[{id:'one',amount:{estimated:true}}]},
 posts:[{title:'post'}],updates:[{headline:'New transfer limits'}],serviceSignals:[{bank:'Example'}],monitoring:{headlines:42},runs:[]}
const calls=[],assets=[]
const desk={
 read(compact,stamp){
  if(!compact||stamp!==data.intel.created)return data
  const {intel,...updates}=data
  return {...updates,unchanged:true}
 },
 publicData(ip,href){return {ip,filter:new URL(href).search}},
 library(ip,href){
  if(new URL(href).searchParams.get('format')==='csv')
   return new Response('id,bank\n1,Example',{headers:{'Content-Type':'text/csv','Content-Disposition':'attachment; filename="export.csv"','X-Total-Count':'1','Access-Control-Allow-Origin':'*','Set-Cookie':'never=copy','X-Secret':'never'}})
  return Response.json({ip,path:new URL(href).pathname})
 },
 chat(ip,q,previous,ids){return {ip,q,previous,ids,answer:'test'}},
 report(ip){return {ip,status:429}}
}
const env={
 PUBLIC_FEED:{fetch(req){
  calls.push(req)
  return production.fetch(req,{VIDEO_ASTRA:'mock',REPORT_AI:'on',DB:{getByName:()=>desk}})
 }},
 ASSETS:{fetch(req){
  assets.push(req)
  return new Response(req.method==='HEAD'?null:'asset',{headers:{'Content-Type':'text/html','Content-Security-Policy':csp}})
 }}
}
const get=(path,headers={},method='GET')=>preview.fetch(new Request(site+path,{method,headers:{...secret,...headers}}),env)
const post=(path,body,extra={})=>{
 const text=JSON.stringify(body)
 return preview.fetch(new Request(site+path,{method:'POST',body:text,headers:{...secret,Origin:site,
  'Content-Type':'application/json','Content-Length':String(Buffer.byteLength(text)),...extra}}),env)
}
const original=globalThis.fetch
globalThis.fetch=()=>{throw Error('Unexpected network call')}
try{
 // Live viewer traffic is isolated from publishing and the Nari database.
 const state={snapshotData:()=>data.intel,cachedNews:()=>data.updates}
 assert.deepEqual(await Desk.prototype.communityFeed.call(state,'initial'),{intel:data.intel,updates:data.updates})
 assert.deepEqual(await Desk.prototype.communityFeed.call(state,data.intel.created),{updates:data.updates})
 const binding={COMMUNITY:{getByName:name=>({fetch:(_,options)=>{
  const {input,admin}=JSON.parse(options.body)
  return Response.json({name,action:input.action,admin})
 }})}}
 const pulse=JSON.stringify({action:'pulse',tab:'review01'})
 const options={method:'POST',body:pulse,headers:{Origin:origin,'Content-Length':String(pulse.length),'Content-Type':'application/json'}}
 const visit=await production.fetch(new Request(origin+'/api/community',options),binding)
 assert.equal(visit.status,200)
 assert.match(visit.headers.get('Set-Cookie'),/^__Host-bankrupt-community=.*Secure; HttpOnly;/)
 assert.deepEqual(await visit.json(),{name:'community-v1',action:'pulse',admin:false})
 assert.equal((await production.fetch(new Request(origin+'/api/community/moderate',options),binding)).status,403)
 assert.equal((await production.fetch(new Request(origin+'/api/community',{...options,headers:{...options.headers,Origin:site}}),binding)).status,403)
 const response=await get('/api',{'X-Intel':'initial'})
 assert.deepEqual(await response.json(),{...data,chatEnabled:true,reportAI:true})
 assert.equal(response.headers.get('Cache-Control'),'no-store')
 data.updates.push({headline:'Fresh news without an incident snapshot change'})
 const compact=await (await get('/api',{'X-Intel':data.intel.created})).json()
 assert.equal(compact.unchanged,true)
 assert.deepEqual(compact.updates,data.updates)
 assert.deepEqual(compact.posts,data.posts)
 assert.deepEqual(compact.serviceSignals,data.serviceSignals)
 assert.equal(calls.length,2)
 assert.deepEqual(await (await get('/api/v1/incidents?country=MY&limit=4')).json(),{ip,filter:'?country=MY&limit=4'})
 assert.deepEqual(await (await get('/api/v2/weekly')).json(),{ip,path:'/api/v2/weekly'})
 const csv=await get('/api/v2/incidents?format=csv')
 assert.equal(await csv.text(),'id,bank\n1,Example')
 assert.equal(csv.headers.get('X-Total-Count'),'1')
 assert.equal(csv.headers.get('Content-Disposition'),'attachment; filename="export.csv"')
 assert.equal(csv.headers.get('Access-Control-Allow-Origin'),'*')
 assert.equal(csv.headers.has('Set-Cookie'),false)
 assert.equal(csv.headers.has('X-Secret'),false)
 const question={q:'What happened in São Paulo?',previous:'',ids:['one']}
 assert.deepEqual(await (await post('/api/chat',question)).json(),{...question,ip,answer:'test'})
 assert.equal(calls.at(-1).headers.get('Origin'),origin)
 assert.equal((await post('/api/report',{ids:['one']})).status,429)
 assert.equal((await post('/api/report',{ids:[]})).status,400)
 assert.equal((await post('/api/chat',{q:'',ids:[]})).status,400)
 const before=calls.length
 // A missing preview community binding never falls back to production.
 for(const path of ['/api/community','/api/community/moderate']){
  assert.equal((await post(path,{action:'state'})).status,503)
 }
 for(const path of ['/api/x','/api/x/status','/api/x/preview','/api/x/callback','/api/x/post','/api/admin','/api/chat/','/api/owner']){
  assert.equal((await get(path)).status,404)
  assert.equal((await post(path,{})).status,404)
 }
 for(const path of ['/api/chat','/api/report']){
  assert.equal((await get(path)).status,405)
  for(const wrong of [{Origin:origin},{Origin:'null'},{'Content-Type':'text/plain'},{'Content-Length':'8193'}])
   assert.equal((await post(path,question,wrong)).status,403)
  assert.equal((await post(path,question,{'Content-Length':'1'})).status,400)
 }
 assert.equal((await post('/api',{})).status,405)
 assert.equal((await get('/api/v2/incidents',{},'DELETE')).status,405)
 assert.equal((await post('/random',{})).status,405)
 assert.equal(calls.length,before)
 for(const path of ['/','/world.json','/app.js','/buildings/example.jpg']){
  const a=await get(path)
  assert.ok(a.headers.get('X-Robots-Tag').includes('noindex'))
  assert.equal(a.headers.get('Content-Security-Policy'),csp)
  assert.equal(await a.text(),'asset')
 }
 assert.equal((await get('/app.js',{},'HEAD')).body,null)
 assert.match(await (await get('/robots.txt')).text(),/Disallow: \//)
 assert.equal(calls.length,before)
 for(const r of [...calls,...assets]){
  for(const h of Object.keys(secret))if(h!=='CF-Connecting-IP')assert.equal(r.headers.has(h),false)
  assert.equal(r.redirect,'manual')
 }
 for(const r of calls)assert.equal(new URL(r.url).origin,origin)
 for(const fail of [()=>{throw Error('internal details')},()=>Response.redirect(origin+'/api/x/status'),()=>new Response('private',{status:502})]){
  env.PUBLIC_FEED.fetch=fail
  const failure=await get('/api')
  assert.equal(failure.status,503)
  assert.deepEqual(await failure.json(),{error:'Live data unavailable'})
 }
 console.log('Nari preview passed. Live and compact feed, X updates, maps, filters, CSV, chat and reporting, rate limits, owner isolation, stale-data prevention.')
}finally{globalThis.fetch=original}
