import {preview} from './x-preview.mjs'
// Single-owner connection. Provider credentials and rotating tokens never enter a page.
const origin='https://bankruptdotexe.xyz'
const redirect=origin+'/api/x/callback'
const scope='tweet.read users.read tweet.write offline.access'
const encoder=new TextEncoder()
const bytes=s=>encoder.encode(s)
const b64=v=>btoa(String.fromCharCode(...new Uint8Array(v)))
const un64=s=>Uint8Array.from(atob(s),ch=>ch.charCodeAt(0))
const url64=v=>b64(v).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
const rand=()=>url64(crypto.getRandomValues(new Uint8Array(32)))
const digest=s=>crypto.subtle.digest('SHA-256',bytes(s))
export const fingerprint=async s=>url64(await digest(s))
const headers={'Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'; base-uri 'none'"}
const reply=(text,status=200)=>new Response(text,{status,headers})
const hidden=()=>reply('Not found',404)
export const configured=e=>!!(e.X_CLIENT_ID&&e.X_CLIENT_SECRET&&/^[a-f0-9]{64}$/.test(e.X_OWNER_KEY))
const lock=async env=>crypto.subtle.importKey('raw',await digest('bankrupt-x-v1:'+env.X_CLIENT_SECRET),'AES-GCM',false,['encrypt','decrypt'])
async function seal(env,value){
 const iv=crypto.getRandomValues(new Uint8Array(12))
 const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},await lock(env),bytes(JSON.stringify(value)))
 return {iv:b64(iv),data:b64(data)}
}
async function unseal(env,v){
 const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:un64(v.iv)},await lock(env),un64(v.data))
 return JSON.parse(new TextDecoder().decode(plain))
}
export async function begin(desk){
 const state=rand(),verifier=rand()
 const url=new URL('https://x.com/i/oauth2/authorize')
 url.search=new URLSearchParams({response_type:'code',redirect_uri:redirect,client_id:desk.env.X_CLIENT_ID,scope,state,code_challenge:await fingerprint(verifier),code_challenge_method:'S256'})
 await desk.ctx.storage.put('x:pending',{state,verifier,until:Date.now()+600000})
 return url.href
}
async function exchange(desk,params){
 const {X_CLIENT_ID:id,X_CLIENT_SECRET:secret}=desk.env
 const response=await fetch('https://api.x.com/2/oauth2/token',{method:'POST',redirect:'error',
  headers:{Authorization:'Basic '+btoa(id+':'+secret),'Content-Type':'application/x-www-form-urlencoded'},
  body:new URLSearchParams(params),signal:AbortSignal.timeout(18000)})
 if(!response.ok)throw Error('OAuth rejected')
 const value=await response.json()
 const granted=new Set((value.scope||'').split(/ +/))
 if(!value.access_token||!value.refresh_token||!(Number(value.expires_in)>0)||!scope.split(' ').every(s=>granted.has(s)))throw Error('Incomplete grant')
 const expires=Date.now()+1000*Number(value.expires_in)
 const encrypted=await seal(desk.env,{access:value.access_token,refresh:value.refresh_token})
 await desk.ctx.storage.put('x:grant',{encrypted,expires,connectedAt:Date.now()})
 return value.access_token
}
export async function complete(desk,state,code){
 const pending=await desk.ctx.storage.get('x:pending')
 if(!pending||pending.until<Date.now()||!state||pending.state!==state)return false
 if(!await desk.ctx.storage.delete('x:pending'))return false
 if(!code||code.length>1800)return false
 try{
  await exchange(desk,{code,grant_type:'authorization_code',redirect_uri:redirect,code_verifier:pending.verifier})
  return true
 }catch{return false}
}
export async function accessForPosting(desk){
 const grant=await desk.ctx.storage.get('x:grant')
 if(!grant)throw Error('Connect X first')
 const account=await unseal(desk.env,grant.encrypted)
 if(grant.expires>Date.now()+90000)return account.access
 return exchange(desk,{grant_type:'refresh_token',refresh_token:account.refresh})
}
const sessionName='__Host-bexe-drafts'
async function signature(env,time){
 const k=await crypto.subtle.importKey('raw',bytes(env.X_OWNER_KEY),{name:'HMAC',hash:'SHA-256'},false,['sign'])
 return url64(await crypto.subtle.sign('HMAC',k,bytes('preview-v1:'+time)))
}
export async function xRoute(request,env,desk){
 const u=new URL(request.url)
 if(u.origin!==origin||!configured(env))return hidden()
 if(u.pathname==='/api/x/callback'&&request.method==='GET'){
  const state=u.searchParams.get('state')
  if(!/^[\w-]{43}$/.test(state||''))return hidden()
  const ok=await desk.xComplete(state,u.searchParams.get('code'))
  if(!ok)return reply('Authorization expired or was declined. Start again from the owner console.',400)
  const time=Date.now()+30*86400000
  const cookie=sessionName+'='+time+'.'+await signature(env,time)+'; Max-Age=2592000; Path=/; Secure; HttpOnly; SameSite=Lax'
  return new Response(null,{status:303,headers:{...headers,Location:origin+'/api/x/preview','Set-Cookie':cookie}})
 }
 if(request.method==='GET'&&u.pathname==='/api/x/preview'){
  const cookie=(request.headers.get('Cookie')||'').split(/; */).find(x=>x.startsWith(sessionName+'='))
  const [time,proof]=cookie?.slice(sessionName.length+1).split('.')||[]
  if(!(Number(time)>Date.now())||!/^[-_a-zA-Z0-9]{43}$/.test(proof||''))return hidden()
  if(!crypto.subtle.timingSafeEqual(bytes(proof),bytes(await signature(env,time))))return hidden()
  return new Response(preview(await desk.xStatus()),{headers:{...headers,'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':headers['Content-Security-Policy']+"; style-src 'unsafe-inline'",'X-Robots-Tag':'noindex'}})
 }
 if(request.method!=='POST'||!['/api/x/connect','/api/x/status'].includes(u.pathname))return hidden()
 const auth=request.headers.get('Authorization')||''
 if(!/^Bearer [a-f0-9]{64}$/.test(auth))return hidden()
 const [a,b]=await Promise.all([digest(auth),digest('Bearer '+env.X_OWNER_KEY)])
 if(!crypto.subtle.timingSafeEqual(a,b))return hidden()
 return Response.json(u.pathname.endsWith('/connect')?{url:await desk.xBegin()}:await desk.xStatus(),{headers})
}
