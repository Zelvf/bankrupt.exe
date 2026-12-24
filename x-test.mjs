import assert from 'node:assert/strict'
import {timingSafeEqual} from 'node:crypto'
import {DatabaseSync} from 'node:sqlite'
import {build} from 'esbuild'
import {readFileSync} from 'node:fs'
import {begin,complete,xRoute,accessForPosting,fingerprint} from './x-oauth.mjs'
import {initX,compareFeed,enqueue,inspect,dispatch,releaseAllowsPosts} from './x-outbox.mjs'
import {dayBrief} from './desk-data.mjs'
crypto.subtle.timingSafeEqual??=timingSafeEqual
const env={X_OWNER_KEY:'a'.repeat(64),X_CLIENT_ID:'example-client',X_CLIENT_SECRET:'example-secret',X_MODE:'approved'}
const db=new DatabaseSync(':memory:'),store=new Map()
const sql={exec(q,...a){if(q.includes(';')){db.exec(q);return}
 const result=db.prepare(q).all(...a);return {toArray:()=>result}}}
initX(sql)
const storage={sql,get:async k=>store.get(k),put:async(k,v)=>store.set(k,v),delete:async k=>store.delete(k),transactionSync:f=>f()}
const desk={env,ctx:{storage},sql,xBegin:()=>begin(desk),xStatus:()=>inspect(desk),xComplete:(s,c)=>complete(desk,s,c)}
const base='https://bankruptdotexe.xyz/api/x/'
const request=(path,key=env.X_OWNER_KEY,method='POST')=>xRoute(new Request(base+path,{method,headers:{Authorization:'Bearer '+key}}),env,desk)
let authCalls=0,posts=0,uncertain=false
globalThis.fetch=async(url,options)=>{
 if(url==='https://api.x.com/2/users/me')return Response.json({data:{username:'Bankruptexe',id:'1234'}})
 assert.equal(options.method,'POST')
 assert.equal(options.redirect,'manual')
 if(url==='https://api.x.com/2/tweets'){
  posts++
  assert.equal(options.headers.Authorization,'Bearer example-access')
  if(uncertain)throw Error('Simulated loss of response')
  return Response.json({data:{id:'1234'}})
 }
 assert.equal(url,'https://api.x.com/2/oauth2/token')
 assert.equal(options.headers.Authorization,'Basic '+btoa('example-client:example-secret'))
 authCalls++
 return Response.json({access_token:'example-access',refresh_token:'example-refresh',expires_in:7200,scope:'offline.access tweet.read tweet.write media users.read'})
}
assert.equal((await request('status','b'.repeat(64))).status,404)
assert.equal((await request('connect','bad')).status,404)
assert.equal((await request('post')).status,404)
assert.equal((await request('pair-bankrupt','b'.repeat(64))).status,404)
assert.equal((await request('pair-bankrupt',env.X_OWNER_KEY,'GET')).status,404)
assert.equal((await request('callback?code=abc&state=bad','','GET')).status,404)
const u=new URL((await (await request('connect')).json()).url)
assert.ok(u.searchParams.get('scope').split(' ').includes('media'))
assert.equal(u.origin,'https://x.com')
const state=u.searchParams.get('state'),pending=store.get('x:pending')
assert.equal(u.searchParams.get('code_challenge'),await fingerprint(pending.verifier))
assert.equal(u.searchParams.get('redirect_uri'),base+'callback')
assert.ok(!u.href.includes(env.X_CLIENT_SECRET))
assert.equal(await complete(desk,'untrusted','fake'),false)
const action='callback?state='+state+'&code=simulated'
const redirected=await request(action,'','GET')
assert.equal(redirected.status,303)
const cookie=redirected.headers.get('set-cookie').split(';')[0]
const read=val=>xRoute(new Request(base+'preview',{headers:{Cookie:val}}),env,desk)
assert.equal((await read('')).status,404)
assert.equal((await read(cookie.slice(0,-1)+'!')).status,404)
assert.equal((await read(cookie)).status,200)
assert.equal((await request(action,'','GET')).status,400)
assert.ok(!JSON.stringify(store.get('x:grant')).includes('example-access'))
assert.equal(await accessForPosting(desk),'example-access')
store.get('x:grant').expires=1
assert.equal(await accessForPosting(desk),'example-access')
assert.equal(authCalls,2)
const now=Date.now(),date=t=>new Date(t).toISOString(),today=date(now).slice(0,10)
const bank={id:'B_case',org:'Example Bank',c:['CA'],confidence:'Reported',cat:'Disruption',coverage:'Feed'}
const story=(link,title)=>({id:bank.id,source:'Example News',title,date:date(now-10000),link:'https://example.org/'+link})
const a=story(1,'Example Bank reports disruption'),b=story(2,'Another article on the same disruption'),c=story(3,'Example Bank services restored')
const before={created:date(now-120000),events:[],articles:[]}
const first={created:date(now-90000),events:[bank],articles:[a]}
const again={...first,created:date(now-60000),articles:[b,a]}
const restored={...first,created:date(now),articles:[c,b,a]}
const returnVisit={...first,created:date(now+1000),articles:[story(4,'Example Bank back online'),c,b,a]}
assert.equal(compareFeed(before,first,now).length,1)
assert.deepEqual(compareFeed(first,again,now),[])
assert.deepEqual(compareFeed(restored,returnVisit,now),[])
assert.equal(compareFeed(again,restored,now)[0].kind,'Service recovery')
assert.equal(compareFeed(first,{...again,events:[{...bank,money:['CAD',500]}]},now)[0].kind,'Financial update')
assert.equal(compareFeed(before,{...first,events:[{...bank,id:'no',org:'Food Bank'}],articles:[{...a,id:'no'}]},now).length,0)
assert.equal(compareFeed(before,{...first,articles:[{...a,date:date(now-5*86400000)}]},now).length,0)
assert.ok(!compareFeed(before,{...first,events:[{...bank,org:'@other id.test'}]},now)[0].text.includes('@'))
enqueue(desk,before,first,now-5000)
assert.equal((await inspect(desk)).drafts.length,0)
desk.outlook={from:today,estimate:9,daily:1.4,total:8}
desk.edition=dayBrief([{...bank,reports:[{...a,date:date(now-86400000)}]}],now)
enqueue(desk,again,restored,now-1000)
enqueue(desk,again,restored,now-1000)
const status=await (await request('status')).json()
assert.equal(status.drafts.length,3)
const page=await (await read(cookie)).text()
assert.ok(page.includes('Daily briefing')&&!page.includes(status.drafts[0].approval)&&!page.includes('example-access')&&!page.includes('<script'))
assert.ok(status.connected&&status.mode==='preview only')
assert.ok(!JSON.stringify(status).includes('example-access'))
assert.equal(releaseAllowsPosts,false)
env.X_ALLOW_FROM=date(now-60000);env.X_ALLOW_UNTIL=date(now+60000)
env.X_APPROVED_DRAFTS=status.drafts[0].approval
await dispatch(desk)
assert.equal(posts,0)
// Only run this transformed copy inside this process, with the mocked fetch above.
const bundle=await build({stdin:{contents:readFileSync('x-outbox.mjs','utf8').replace('releaseAllowsPosts=false','releaseAllowsPosts=true'),resolveDir:process.cwd()},format:'esm',bundle:true,write:false})
const simulated=await import('data:text/javascript;base64,'+Buffer.from(bundle.outputFiles[0].contents).toString('base64'))
await Promise.all([simulated.dispatch(desk),simulated.dispatch(desk)])
assert.equal(posts,1)
assert.equal((await inspect(desk)).drafts[0].remote,'1234')
env.X_APPROVED_DRAFTS=status.drafts[1].approval
await simulated.dispatch(desk)
assert.equal(posts,1)
db.exec('UPDATE x_drafts SET attempt=1 WHERE attempt IS NOT NULL')
uncertain=true
await simulated.dispatch(desk)
db.exec('UPDATE x_drafts SET attempt=1 WHERE attempt IS NOT NULL')
await simulated.dispatch(desk)
assert.equal(posts,2)
assert.equal((await inspect(desk)).drafts[1].state,'check manually')
console.log('X tests passed. Mocked OAuth, refresh, private access, bank-only feed, follow-ups, preview lock, duplicate and ambiguous delivery checks.')
