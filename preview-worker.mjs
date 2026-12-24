// Isolated, read-only preview. No production Worker import, jobs, mutable
// bindings or owner endpoints. Only public, fixed-origin GETs leave the Worker.
import {researchResponse} from './library.mjs'
import {snapshot} from './pipeline.js'
import {apiResponse,feedRows} from './services.mjs'

const origin='https://bankruptdotexe.xyz'
const apiHeaders={'Cache-Control':'no-store','Access-Control-Allow-Origin':'*'}
const json=(value,status=200)=>Response.json(value,{status,headers:apiHeaders})
const pick=(value,fields)=>Object.fromEntries(fields.split(' ').filter(key=>Object.hasOwn(value,key)).map(key=>[key,value[key]]))
const rowFields='id title org cat date coverage sector actor group motive confidence impact evidence c aliases records recordCount customers money loss ai publishers published links verified relatedX backfill'
const articleFields='id title source link date seen seeded dateOnly normalized lang origin'
function publicSnapshot(value){
 const d=value.intel
 if(!d||d.version!==2||!d.created||![d.events,d.articles,d.history].every(Array.isArray))throw Error('Missing snapshot')
 const intel={...pick(d,'version reviewVersion created warnings trends latest'),
  history:d.history.map(r=>pick(r,rowFields)),events:d.events.map(r=>pick(r,rowFields)),
  articles:d.articles.map(r=>pick(r,articleFields))}
 return {intel,chatEnabled:false,reportAI:false,rows:[],
  runs:(value.runs||[]).slice(0,24).map(r=>pick(r,'slot at errors count added revised events total')),
  posts:(value.posts||[]).map(p=>pick(p,'date link url')),withdrawn:value.withdrawn||[],
  forecast:value.forecast,edition:value.edition}
}
// Cache only parsed, public data in the isolate. Never share a Response body
// or a pending request across requests. Retain the last good feed on failure.
let cached,expires=0,mode='bundled'
async function load(){
 if(cached&&Date.now()<expires)return cached
 try{
  const res=await fetch(origin+'/api',{method:'GET',headers:{'X-Intel':'preview'},redirect:'error',signal:AbortSignal.timeout(7500)})
  if(!res.ok)throw Error('Unavailable')
  cached=publicSnapshot(await res.json())
  mode='public'
 }catch{
  if(!cached)cached=publicSnapshot({intel:snapshot([])})
  if(mode==='public')mode='stale'
 }
 expires=Date.now()+60000
 return cached
}
async function v1(url){
 // Do not forward the browser's path, request headers, or arbitrary query keys.
 const target=new URL('/api/v1/incidents',origin)
 for(const k of ['country','since','limit'])if(url.searchParams.has(k))target.searchParams.set(k,url.searchParams.get(k))
 try{
  const upstream=await fetch(target.href,{method:'GET',redirect:'error',signal:AbortSignal.timeout(6000)})
  if(upstream.status>=500)throw Error('Unavailable')
  if(!upstream.ok)return json({error:upstream.status===429?'Rate limited':'Invalid filters'},upstream.status)
  const result=await upstream.json()
  if(!Array.isArray(result.incidents))throw Error('Missing feed')
  return json(pick(result,'version created index total incidents'))
 }catch{
  const {intel}=await load()
  const result=apiResponse(feedRows(intel),target,intel.created)
  return json(result,result.error?400:200)
 }
}
async function route(req,env){
 const url=new URL(req.url),path=url.pathname
 const api=path==='/api'||path.startsWith('/api/')
 if(req.method!=='GET'&&(api||req.method!=='HEAD'))return json({error:'Read-only preview'},405)
 if(path==='/robots.txt')return new Response('User-agent: *\nDisallow: /\n')
 if(!api)return env.ASSETS.fetch(req)
 if(path==='/api/v1/incidents')return v1(url)
 if(!['/api','/api/v2/incidents','/api/v2/weekly'].includes(path))return json({error:'Unavailable in preview'},404)
 const data=await load()
 if(path!=='/api')return researchResponse(data.intel,url)
 const {intel,edition,forecast,runs}=data
 const result=req.headers.get('X-Intel')===intel.created?
  {unchanged:true,edition,forecast,runs,chatEnabled:false,reportAI:false}:data
 return json({...result,previewSource:mode})
}
export default {async fetch(req,env){
 let res
 try{res=await route(req,env)}catch{res=json({error:'Preview unavailable'},503)}
 const result=new Response(res.body,res)
 result.headers.set('X-Robots-Tag','noindex, nofollow, noarchive')
 result.headers.set('Referrer-Policy','no-referrer')
 result.headers.set('X-Content-Type-Options','nosniff')
 if(result.headers.get('Content-Type')?.includes('text/html')){
  result.headers.set('Cache-Control','no-store')
  result.headers.set('Content-Security-Policy',"connect-src 'self'; form-action 'none'; object-src 'none'")
 }
 return result
}}
