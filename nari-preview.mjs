import {communityRoute} from './community-edge.mjs'
// Community storage and the moderator key belong only to this preview. Only the
// exact public routes below may reach the live Worker over its service binding.
const origin='https://bankruptdotexe.xyz'
const read=new Set(['/api','/api/v1/incidents','/api/v2/incidents','/api/v2/weekly'])
const analyze=new Set(['/api/chat','/api/report'])
const unavailable=()=>Response.json({error:'Live data unavailable'},{status:503})
function copyHeaders(input,allowed){
 const result=new Headers()
 for(const name of allowed)if(input.has(name))result.set(name,input.get(name))
 return result
}

async function live(req,url,env){
 const path=url.pathname,post=analyze.has(path)
 if(!post&&!read.has(path))return new Response(null,{status:404})
 if(req.method!==(post?'POST':'GET'))return new Response(null,{status:405,headers:{Allow:post?'POST':'GET'}})
 // Preserve the edge-supplied visitor address for the production rate limits.
 // No cookies, authorization, owner tokens or forwarded-host headers cross.
 const headers=copyHeaders(req.headers,['CF-Connecting-IP'])
 const options={method:req.method,headers,redirect:'manual'}
 if(post){
  const n=Number(req.headers.get('Content-Length'))
  if(req.headers.get('Origin')!==url.origin||req.headers.get('Content-Type')!=='application/json'||
    !Number.isSafeInteger(n)||n<=0||n>8192)return new Response(null,{status:403})
  const body=await req.arrayBuffer()
  if(body.byteLength!==n)return new Response(null,{status:400})
  // Only a validated same-origin request can be re-originated. The production
  // handler still validates the JSON, record IDs, query and per-IP quotas.
  headers.set('Origin',origin)
  headers.set('Content-Type','application/json')
  headers.set('Content-Length',String(n))
  options.body=body
 }else if(path==='/api'&&req.headers.has('X-Intel')){
  headers.set('X-Intel',req.headers.get('X-Intel'))
 }
 const query=path.endsWith('/incidents')?url.search:''
 const request=new Request(origin+path+query,options)
 const response=await env.PUBLIC_FEED.fetch(request)
 if(response.status>=300&&response.status<400||response.status>=500&&
    !response.headers.get('Content-Type')?.startsWith('application/json'))return unavailable()
 // Stream the full production payload, including compact X-Intel updates, CSV
 // and rate limits. Never reconstruct or cache a reduced incident snapshot.
 const safe=copyHeaders(response.headers,['Content-Type','Content-Disposition','X-Total-Count',
  'Access-Control-Allow-Origin','Allow','Retry-After'])
 return new Response(response.body,{status:response.status,headers:safe})
}

async function asset(req,url,env){
 if(!['GET','HEAD'].includes(req.method))return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}})
 if(url.pathname==='/robots.txt')return new Response(req.method==='HEAD'?null:'User-agent: *\nDisallow: /\n')
 const headers=copyHeaders(req.headers,['Accept','If-None-Match','If-Modified-Since','Range'])
 return env.ASSETS.fetch(new Request(url,{headers,method:req.method,redirect:'manual'}))
}

export default {async fetch(req,env){
 const url=new URL(req.url),api=url.pathname==='/api'||url.pathname.startsWith('/api/')
 if(url.pathname==='/api/community'||url.pathname==='/api/community/moderate')return communityRoute(req,env)
 let res
 try{res=api?await live(req,url,env):await asset(req,url,env)}
 catch{res=unavailable()}
 const result=new Response(res.body,res)
 result.headers.delete('Set-Cookie')
 result.headers.set('X-Robots-Tag','noindex, nofollow, noarchive')
 result.headers.set('Referrer-Policy','no-referrer')
 result.headers.set('X-Content-Type-Options','nosniff')
 if(api||result.headers.get('Content-Type')?.includes('text/html'))result.headers.set('Cache-Control','no-store')
 return result
}}
