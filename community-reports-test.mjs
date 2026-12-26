import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {clean} from './community-safety.mjs'
import {initReports,reportAction,recheckReports,listReports,reportExists,verifiedCount,reportPins,reportKinds} from './community-reports.mjs'

// Exercise the report store in isolation. There is deliberately no publisher,
// upstream database, network access or live user data in these fixtures.
const start=Date.parse('2026-12-26T12:00:00Z'),day=86400000
const iso=ms=>new Date(ms).toISOString()
const bank='Barclays',country='GB'
const login={action:'report',bank,country,kind:'Login failure',text:'The app returns to the login screen.',link:'https://news.example.org/notice?utm_medium=test#section'}
const second={...login,text:'I cannot sign in from the website either.',link:'https://example.org/status'}
function setup(){
 const db=new DatabaseSync(':memory:')
 const sql={exec(q,...args){
  if(!args.length&&q.trim().replace(/;$/,'').includes(';'))return db.exec(q)
  const data=db.prepare(q).all(...args)
  return {toArray:()=>data,one:()=>{assert.equal(data.length,1);return data[0]},[Symbol.iterator]:()=>data.values()}
 }}
 initReports(sql)
 initReports(sql)
 const messages=[]
 const ctx={now:start,banks:new Map([[bank,[country,'US']],['HSBC',[country]]]),clean,
  notify:(...args)=>messages.push(args),profile:id=>({id,name:'Viewer '+id,reputation:10*verifiedCount(sql,id)}),
  intel:{created:iso(start),events:[],articles:[]},updates:[]}
 const who=uid=>({...ctx,uid,admin:uid==='moderator'})
 const action=(uid,input)=>reportAction(sql,who(uid),input)
 const list=(uid,bank='',id='')=>listReports(sql,who(uid),bank,id)
 const check=()=>recheckReports(sql,who(''))
 const pins=()=>reportPins(sql,ctx.now)
 const submit=(uid,input=login)=>{
  const result=action(uid,input)
  assert.ok(result.id,result.error)
  return result.id
 }
 return {sql,ctx,messages,action,list,check,pins,submit,close:()=>db.close()}
}
{
 const {action,list,messages,pins,close}=setup()
 assert.ok(reportKinds.includes('Other'))
 for(const bad of [{bank:'Unknown'},{country:'FR'},{kind:'Fake category'},{text:[]},{text:'short'},
  {text:'a'.repeat(501)},{text:'My account number is 12345678'},{text:'Call me on +1 222 333 4444'},
  {text:'Send details to user@example.org'},{text:'Go to https://example.org'},{text:'<script>bad</script>'}]){
  assert.equal(action('a',{...login,...bad}).status,400)
 }
 for(const link of ['http://example.com','javascript:alert(1)','https://localhost/report','https://127.0.0.1/report',
  'https://user:pwd@example.org','https://example.org/?token=secret','https://example.org/?email=me%40example.org',
  'https://example.org/?%74oken=secret','https://example.org/person%40example.org','https://example.org:8443/private','https://example.org/'+ 'x'.repeat(800),{}]){
  assert.equal(action('a',{...login,link}).status,400,String(link))
 }
 assert.deepEqual(list('moderator'),[])
 assert.deepEqual(messages,[])
 assert.deepEqual(pins(),[])
 close()
}
{
 const {sql,ctx,submit,action,list,pins,messages,close}=setup()
 const id=submit('a')
 assert.equal(list('a')[0].link,'https://news.example.org/notice')
 assert.equal(list('a')[0].text,login.text)
 assert.equal(list('b')[0].status,'pending')
 assert.equal(list('b')[0].count,1)
 assert.equal(list('b')[0].mine,false)
 assert.ok(messages.some(([room])=>room==='bank:'+bank))
 assert.equal(action('a',login).status,409)
 assert.equal(action('a',{action:'affected',id,on:true}).status,400)
 assert.equal(action('b',{action:'affected',id,on:1}).status,400)
 const set=on=>submit('b',{action:'affected',id,on})
 set(true)
 set(true)
 assert.equal(list('b')[0].affected,true)
 assert.equal(list('b')[0].status,'multiple')
 assert.equal(pins()[0].count,2)
 assert.equal(verifiedCount(sql,'a'),0)
 set(false)
 set(false)
 assert.equal(list('a')[0].status,'pending')
 assert.equal(pins()[0].count,1)
 set(true)
 ctx.now++
 assert.equal(submit('b',second),id)
 assert.equal(list('b')[0].text,second.text)
 assert.equal(list('a')[0].text,login.text)
 assert.equal(list('moderator')[0].notes.length,2)
 assert.equal(pins()[0].count,2)
 assert.ok(messages.some(([room])=>room==='report:'+id))
 for(const value of [list('c'),pins(),messages]){
  const json=JSON.stringify(value)
  for(const term of [login.text,second.text,'news.example.org','example.org/status'])assert.ok(!json.includes(term))
 }
 assert.deepEqual(list('c','HSBC'),[])
 assert.equal(action('c',{action:'withdraw',id}).status,403)
 submit('a',{action:'withdraw',id})
 assert.equal(reportExists(sql,id),true)
 assert.equal(list('b')[0].mine,true)
 assert.equal(list('b')[0].count,1)
 assert.equal(list('b')[0].status,'pending')
 submit('b',{action:'withdraw',id})
 assert.equal(reportExists(sql,id),false)
 assert.deepEqual(pins(),[])
 assert.equal(action('c',{action:'affected',id,on:true}).status,404)
 close()
}
{
 const {sql,ctx,submit,action,list,pins,close}=setup()
 const id=submit('a')
 ctx.now++
 const us=submit('a',{...login,country:'US'})
 ctx.now++
 const card=submit('a',{...login,kind:'Card payment',link:''})
 assert.deepEqual(list('b',bank).map(r=>r.id),[card,us,id])
 const verify={action:'review',status:'verified',id}
 assert.equal(action('b',verify).status,403)
 assert.equal(action('moderator',verify).status,400)
 assert.equal(action('moderator',{...verify,link:'http://example.org'}).status,400)
 const link='https://x.com/BarclaysUKHelp/status/123'
 assert.equal(action('moderator',{...verify,link:'https://example.org/public-advisory'}).status,422)
 assert.equal(action('moderator',{...verify,link}).status,422)
 ctx.updates=[{verifiedSource:'BarclaysUKHelp',title:'Barclays login failure confirmed',date:iso(ctx.now),cc:'GB',link}]
 submit('moderator',{...verify,link})
 const reviewed=list('b','',id)[0]
 assert.equal(reviewed.status,'verified')
 assert.equal(reviewed.sources[0].link,link)
 assert.equal(reviewed.text,'')
 assert.equal(reviewed.link,'')
 assert.equal(verifiedCount(sql,'a'),1)
 assert.equal(action('b',{action:'withdraw',id}).status,403)
 submit('moderator',{...verify,status:'rejected'})
 assert.equal(verifiedCount(sql,'a'),0)
 assert.equal(list('a','',id)[0].status,'rejected')
 assert.deepEqual(list('b','',id),[])
 assert.equal(reportExists(sql,id),false)
 assert.ok(!pins().some(p=>p.id===id))
 assert.equal(action('a',{action:'affected',id,on:true}).status,404)
 close()
}
const official='https://example.org/disclosure'
const disclosure={...login,kind:'Data breach',link:official,text:'I received an incident notice from the bank.'}
const event={id:'case1',org:bank,c:[country],title:'Bank disclosure',cat:'Data breach',date:'2026-12-26',verified:true,confidence:'Bank disclosure'}
const article={id:event.id,title:'Customer data breach disclosed',date:iso(start-10000),source:'Example',link:official}
{
 const {ctx,submit,list,check,sql,pins,messages,close}=setup()
 const id=submit('a',disclosure)
 const update={date:iso(start-5000),cc:country,title:'Barclays · Data breach',link:'https://x.com/example/status/123',social:true,verifiedSource:'example',unconfirmed:true}
 ctx.updates=[{...update,cc:'US'},{...update,date:iso(start-2*day),link:'https://example.org/stale'},
  {...update,title:'Different Bank · Data breach',link:'https://example.org/unrelated'},update]
 ctx.now+=300000
 check()
 const pending=list('b')[0]
 assert.equal(pending.status,'pending')
 assert.deepEqual(pending.sources.map(s=>s.link),[update.link])
 ctx.intel.events=[event]
 ctx.intel.articles=[article]
 const snapshot=structuredClone(ctx.intel)
 ctx.now+=300000
 check()
 check()
 assert.deepEqual(ctx.intel,snapshot)
 assert.equal(verifiedCount(sql,'a'),1)
 assert.equal(list('b')[0].status,'verified')
 assert.equal(list('b')[0].sources[0].link,official)
 assert.equal(list('b')[0].text,'')
 assert.ok(messages.some(([room,s])=>room==='report:'+id&&s.includes('Verified')))
 ctx.now+=day
 assert.deepEqual(pins(),[])
 ctx.now+=7*day
 check()
 assert.equal(list('a','',id)[0].text,'')
 assert.equal(list('a','',id)[0].link,'')
 assert.equal(verifiedCount(sql,'a'),1)
 close()
}
{
 const {ctx,submit,list,check,close}=setup()
 ctx.intel.events=[{...event,confidence:'Corroborated'}]
 const news={...article,link:'https://other.example.org/notice',title:'Bank confirms customer data leak'}
 ctx.intel.articles=[article,news]
 submit('a',disclosure)
 assert.equal(list('c')[0].status,'pending','Two articles from the same publisher cannot corroborate a report.')
 ctx.now+=300000
 ctx.intel.articles=[article,{...news,source:'Independent newsroom'}]
 check()
 assert.equal(list('c')[0].status,'verified')
 close()
}
for(const [change,report={},pub={}] of [
 [{verified:false}],[{confidence:'Reported'}],[{org:'HSBC'}],[{c:['US']}],[{cat:'Disruption'}],
 [{date:'2026-12-20'}],[{confidence:'Corroborated'}],[{},{link:''}],[{},{link:'https://other.example.org/disclosure'}],
 [{},{kind:'Login failure'}],[{},{},{date:iso(start+day)}],[{},{},{id:'different'}],
 [{},{link:'https://x.com/example/status/456'},{link:'https://x.com/example/status/456'}]
]){
 const {ctx,submit,list,close}=setup()
 ctx.intel.events=[{...event,...change}]
 ctx.intel.articles=[{...article,...pub}]
 submit('a',{...disclosure,...report})
 assert.equal(list('b')[0].status,'pending',JSON.stringify([change,report,pub]))
 close()
}
{
 const {ctx,sql,submit,list,check,pins,action,close}=setup()
 const id=submit('a')
 ctx.now+=day
 assert.deepEqual(pins(),[])
 assert.equal(action('b',{action:'affected',id,on:true}).status,409)
 assert.notEqual(submit('b'),id)
 assert.equal(list('c').length,1)
 ctx.now+=31*day
 check()
 assert.equal(reportExists(sql,id),false)
 assert.deepEqual(list('moderator'),[])
 close()
}
{
 const {submit,action,list,pins,close}=setup()
 const id=submit('a')
 const edit={...second,action:'edit',id}
 assert.equal(action('b',edit).status,403)
 assert.equal(action('b',{action:'withdraw',id}).status,403)
 assert.equal(action('a',{...edit,link:'http://example.org'}).status,400)
 assert.equal(list('a')[0].text,login.text)
 assert.equal(submit('a',edit),id)
 assert.equal(list('a')[0].text,second.text)
 assert.equal(list('a')[0].contributed,true)
 assert.equal(list('b')[0].contributed,false)
 assert.equal(list('b')[0].author,undefined)
 assert.equal(submit('b',login),id)
 assert.equal(list('b')[0].contributed,true)
 assert.equal(action('b',{action:'affected',id,on:false}).status,400)
 const other=submit('a',{...edit,kind:'Transfer issue'})
 assert.notEqual(other,id)
 assert.equal(list('b','',id)[0].text,login.text)
 assert.equal(list('b','',id)[0].count,1)
 assert.equal(list('b','',id)[0].mine,true)
 submit('a',{action:'withdraw',id:other})
 assert.equal(pins().length,1)
 submit('b',{action:'withdraw',id})
 assert.equal(list('a').length,0)
 close()
}
{
 const {ctx,submit,list,pins,close}=setup()
 ctx.intel.events=[event];ctx.intel.articles=[article]
 const id=submit('a',disclosure)
 assert.equal(list('a')[0].status,'verified')
 submit('a',{...disclosure,link:'',id,action:'edit'})
 assert.equal(list('a')[0].status,'pending')
 submit('a',{...disclosure,id,action:'edit'})
 assert.equal(list('a')[0].status,'verified')
 submit('a',{action:'withdraw',id})
 assert.equal(pins().length,0)
 assert.deepEqual(ctx.intel.events,[event])
 close()
}
console.log('Community report privacy, grouping, withdrawal, moderation, evidence checks, contributor credit and expiry passed.')
