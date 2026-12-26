// A browser gets a random first-party credential. Store only its one-way public
// ID. Never forward cookies to the feed service or put credentials in URLs.
const name='__Host-bankrupt-community'
const encoder=new TextEncoder()
const hex=data=>Array.from(new Uint8Array(data),v=>v.toString(16).padStart(2,'0')).join('')
const hash=async value=>hex(await crypto.subtle.digest('SHA-256',encoder.encode(value)))
const actions=new Set(['pulse','leave','state','profile','message','follow','read','flag','remove','report','affected','withdraw','edit'])
const moderation=new Set(['queue','review','remove'])
const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, nofollow, noarchive','Referrer-Policy':'no-referrer'}
const fail=(status,error)=>Response.json({error},{status,headers})
async function authorized(req,env){
 const secret=env.COMMUNITY_ADMIN
 if(!/^[0-9a-f]{64}$/.test(secret||''))return false
 const auth=req.headers.get('Authorization')
 if(!auth||auth.length!==71)return false
 const [a,b]=await Promise.all([hash(auth),hash('Bearer '+secret)])
 let diff=0
 for(let i=0;i<a.length;i++)diff|=a.charCodeAt(i)^b.charCodeAt(i)
 return diff===0
}
export async function communityRoute(req,env){
 if(!env.COMMUNITY)return fail(503,'Community is unavailable.')
 const url=new URL(req.url),admin=url.pathname==='/api/community/moderate'
 if(req.method!=='POST')return fail(405,'Use POST.')
 if(admin?!await authorized(req,env):req.headers.get('Origin')!==url.origin||!['same-origin',null].includes(req.headers.get('Sec-Fetch-Site')))
  return fail(403,'Request denied.')
 if(req.headers.get('Content-Type')!=='application/json')return fail(415,'Expected JSON.')
 const size=Number(req.headers.get('Content-Length'))
 if(!Number.isSafeInteger(size)||size<2||size>6144)return fail(413,'Invalid request size.')
 const bytes=await req.arrayBuffer()
 if(bytes.byteLength!==size)return fail(400,'Invalid request length.')
 let input
 try{input=JSON.parse(new TextDecoder().decode(bytes))}catch{return fail(400,'Invalid request.')}
 if(!input||!(admin?moderation:actions).has(input.action))return fail(400,'Unknown community action.')
 const cookie=(req.headers.get('Cookie')||'').split(/;\s*/).find(v=>v.startsWith(name+'='))?.slice(name.length+1)
 const fresh=!/^[0-9a-f]{64}$/.test(cookie||'')
 if(!admin&&fresh&&!['pulse','state','leave'].includes(input.action))return fail(401,'Enable first-party cookies and reopen Community.')
 const token=fresh?hex(crypto.getRandomValues(new Uint8Array(32))):cookie
 const uid=admin?'moderator':(await hash('community.v1.'+token)).slice(0,32)
 const ip=req.headers.get('CF-Connecting-IP')||'local'
 try{
  const result=await env.COMMUNITY.getByName('community-v1').fetch('https://internal/community',{
   method:'POST',body:JSON.stringify({input,uid,admin,ip})})
  const out=new Headers(headers)
  out.set('Content-Type','application/json')
  if(!admin&&fresh&&result.ok&&input.action!=='leave')
   out.set('Set-Cookie',name+'='+token+'; Secure; HttpOnly; SameSite=Strict; Path=/; Max-Age=15552000')
  return new Response(result.body,{status:result.status,headers:out})
 }catch{return fail(503,'Community is reconnecting. Try again shortly.')}
}
