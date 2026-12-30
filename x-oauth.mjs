import {preview} from './x-preview.mjs'
// Single-owner connection. Provider credentials and rotating tokens never enter a page.
const origin='https://bankruptdotexe.xyz'
const redirect=origin+'/api/x/callback'
const scope='tweet.read users.read tweet.write media offline.access'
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
async function exchange(desk,params,prior){
 const {X_CLIENT_ID:id,X_CLIENT_SECRET:secret}=desk.env
 const fail=async stage=>{await desk.ctx.storage.put('x:diagnostic',stage);throw Error('OAuth exchange failed')}
 const response=await fetch('https://api.x.com/2/oauth2/token',{method:'POST',redirect:'manual',
  headers:{Authorization:'Basic '+btoa(id+':'+secret),'Content-Type':'application/x-www-form-urlencoded'},
  body:new URLSearchParams({...params,client_id:id}).toString(),signal:AbortSignal.timeout(18000)}).catch(e=>fail(e.name==='TimeoutError'?'provider timeout':e.name==='TypeError'?'request rejected by runtime':'network'))
 if(!response)return fail('network')
 const value=await response.json().catch(()=>null)
 if(!response.ok){
  const reason=['invalid_request','unauthorized_client','invalid_grant','invalid_client','invalid_scope','access_denied','unsupported_grant_type'].includes(value?.error)?value.error:'other'
  const hint=['redirect','verifier','expired','not valid','client_id','blocked','mismatch','missing'].find(x=>String(value?.error_description||'').toLowerCase().includes(x))
  return fail('provider '+response.status+' '+reason+' '+(hint||''))
 }
 if(!value?.access_token)return fail('no access token')
 if(!value.refresh_token)return fail('no refresh token')
 if(!(Number(value.expires_in)>0))return fail('no expiry')
 const granted=new Set((value.scope||'').split(/ +/))
 // X renamed media.write to media. Existing token responses can use either name.
 if(granted.has('media.write'))granted.add('media')
 // A refresh token itself proves offline access. Some grants only echo API scopes.
 const missing=scope.split(' ').filter(s=>s!=='offline.access'&&!granted.has(s))
 if(value.scope&&missing.length)return fail('missing scopes '+missing.join(' '))
 let owner=prior?.owner
 if(params.grant_type==='authorization_code'){
  if(!granted.has('media')||!granted.has('tweet.write'))return fail('missing publishing scopes')
  const me=await fetch('https://api.x.com/2/users/me',{redirect:'manual',headers:{Authorization:'Bearer '+value.access_token},signal:AbortSignal.timeout(12000)})
  if(!me.ok)return fail('owner check '+me.status)
  const user=(await me.json()).data
  if(user?.username?.toLowerCase()!=='bankruptexe'||!/^\d+$/.test(user.id)||prior?.owner&&prior.owner!==user.id)return fail('wrong X account')
  owner=user.id
 }
 const expires=Date.now()+1000*Number(value.expires_in)
 const encrypted=await seal(desk.env,{access:value.access_token,refresh:value.refresh_token}).catch(()=>fail('token protection'))
 await desk.ctx.storage.put('x:grant',{encrypted,expires,owner,connectedAt:prior&&params.grant_type==='refresh_token'?prior.connectedAt:Date.now()})
 await desk.ctx.storage.delete('x:diagnostic')
 return value.access_token
}
export async function complete(desk,state,code){
 const pending=await desk.ctx.storage.get('x:pending')
 if(!pending||pending.until<Date.now()||!state||pending.state!==state)return false
 if(!await desk.ctx.storage.delete('x:pending'))return false
 if(!code||code.length>1800){await desk.ctx.storage.put('x:diagnostic','missing or invalid code');return false}
 try{
  await exchange(desk,{code,grant_type:'authorization_code',redirect_uri:redirect,code_verifier:pending.verifier},await desk.ctx.storage.get('x:grant'))
  return true
 }catch{if(!await desk.ctx.storage.get('x:diagnostic'))await desk.ctx.storage.put('x:diagnostic','grant persistence');return false}
}
export async function accessForPosting(desk,expected){
 if(!desk.postingToken)desk.postingToken=postingToken(desk).finally(()=>{desk.postingToken=null})
 const {owner,token}=await desk.postingToken
 if(expected&&owner!==expected)throw Error('Wrong X owner')
 return token
}
async function postingToken(desk){
 const grant=await desk.ctx.storage.get('x:grant')
 if(!grant||!grant.owner)throw Error('Connect @Bankruptexe first')
 const account=await unseal(desk.env,grant.encrypted)
 const token=grant.expires>Date.now()+90000?account.access:await exchange(desk,{grant_type:'refresh_token',refresh_token:account.refresh},grant)
 return {token,owner:grant.owner}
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
 if(request.method!=='POST'||!['/api/x/connect','/api/x/status','/api/x/verified-on','/api/x/verified-off','/api/x/pair-bankrupt','/api/x/telegram-private','/api/x/recap-preview','/api/x/recap-replacement'].includes(u.pathname))return hidden()
 const auth=request.headers.get('Authorization')||''
 if(!/^Bearer [a-f0-9]{64}$/.test(auth))return hidden()
 const [a,b]=await Promise.all([digest(auth),digest('Bearer '+env.X_OWNER_KEY)])
 if(!crypto.subtle.timingSafeEqual(a,b))return hidden()
 if(u.pathname==='/api/x/recap-preview')return Response.json(await desk.recapPreview(request.headers.get('X-Recap-Day')==='current',request.headers.get('X-Recap-Period')==='weekly'),{headers})
 if(u.pathname==='/api/x/recap-replacement'){
  const remote=request.headers.get('X-Deleted-Post'),proof=request.headers.get('X-Recap-Digest')
  if(!/^[1-9]\d{0,21}$/.test(remote||'')||proof!==null&&!/^[a-zA-Z0-9_-]{43}$/.test(proof))return hidden()
  return Response.json(await desk.replaceRecap(remote,proof),{headers})
 }
 if(['/api/x/verified-on','/api/x/verified-off'].includes(u.pathname))return Response.json(await desk.xAuto(u.pathname.endsWith('-on')),{headers})
 if(u.pathname==='/api/x/telegram-private'){
  const mode=request.headers.get('X-Telegram-Mode')
  if(!['check','leave-bankrupt','await-start','confirm-start'].includes(mode))return hidden()
  return Response.json(await desk.telegramPrivate(request.headers.get('X-Telegram-Owner'),mode),{headers})
 }
 if(u.pathname==='/api/x/pair-bankrupt')return Response.json(await desk.pairTelegramGroup(),{headers})
 return Response.json(u.pathname.endsWith('/connect')?{url:await desk.xBegin()}:await desk.xStatus(),{headers})
}
