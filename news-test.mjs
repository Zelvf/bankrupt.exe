import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import {initX} from './x-outbox.mjs'
import {initLeads} from './x-leads.mjs'
import {initTelegram,deliverTelegram} from './telegram.mjs'
import {stageNews,startNews,editNews,newsStatus} from './news.mjs'
import {relevant,regional,searches} from './news-sources.mjs'
import {review} from './news-editor.mjs'
import {collect} from './collect.mjs'
import {partners} from './signals.mjs'

const db=new DatabaseSync(':memory:')
const sql={exec(q,...args){
 if(q.includes(';'))return db.exec(q)
 const rows=db.prepare(q).all(...args)
 return {toArray:()=>rows}
}}
initX(sql);initLeads(sql);initTelegram(sql)
const now=Date.now(),date=new Date(now-30000).toISOString()
const world=startNews(sql,now)
const variants=['बैंक में साइबर हमला','銀行遭駭客攻擊','হ্যাকারদের সাইবার হামলায় ব্যাংক','銀行にサイバー攻撃','Банк сообщил о взломе','بنك يتعرض لهجوم سيبراني','بانک تحت حمله سایبری','은행 해킹','Ngân hàng bị tấn công','Shambulio la mtandao dhidi ya benki','بینک پر سائبر حملہ','வங்கி சைபர் தாக்குதல்','ธนาคารถูกแฮก','Bank diretas','Banco alvo de ataque hacker']
for(const title of variants)assert.ok(relevant({title}),title)
assert.equal(regional.length,27)
assert.equal(searches.length,18)
assert.equal(new Set([...partners,...regional,...searches].map(r=>r[1])).size,23)
const item={title:'Banco Nube confirma un ciberataque',summary:'El banco confirmó la interrupción de su app.',link:'https://www.redeszone.net/uno',lang:'es',source:'RedesZone',date}
const slot=new Date(Math.floor(now/540000)*540000+120000).toISOString()
globalThis.fetch=async url=>{
 const u=new URL(url)
 if(u.hostname==='public.api.bsky.app')return Response.json({feed:[]})
 if(u.hostname==='news.google.com')return new Response('',{status:429,headers:{'Retry-After':'1800'}})
 const yes=u.hostname==='www.redeszone.net'
 const bbc=u.hostname==='www.bbc.com'
 const link=bbc?'https://www.bbc.co.uk/hindi/news':u.origin+'/uno'
 return new Response('<rss><channel><item><title>'+(yes?item.title:bbc?variants[0]:'Other')+'</title><link>'+link+'</link><pubDate>'+date+'</pubDate><description>'+item.summary+'</description></item><item><title>'+item.title+'</title><link>https://unrelated.invalid/story</link><pubDate>'+date+'</pubDate></item></channel></rss>')
}
const publicData=await collect(slot,false,world)
assert.ok(world.pause>=now+1800000)
assert.ok(world.items.some(x=>x.link===item.link))
assert.ok(world.items.some(x=>x.lang==='hi'))
assert.ok(!world.items.some(x=>x.link.includes('unrelated.invalid')))
assert.ok(!publicData.rows.some(x=>x.link===item.link))
const news={...world,items:[item,{...item,link:item.link+'?copy'},item,{...item,link:item.link+'2',title:'Nube Bank confirms a cyberattack',lang:'en'},
 {...item,title:'Old news',link:item.link+'3',date:new Date(now-3600000).toISOString()}]}
stageNews(sql,news,now)
const output={stage:'incident',name:'Banco Nube',bank:'Banco Nube',text:'Banco Nube says a cyberattack interrupted its mobile app.'}
const answer=(changes={})=>({response:JSON.stringify({...output,...changes})})
for(const changes of [{name:'Wrong Bank'},{stage:'spam'},{text:'Banco Nube reports a loss of 45 million.'},{text:'Banco Nube asks you to click example.com now.'}])assert.equal(review(answer(changes),item),null)
assert.equal(review({response:'HOLD'},item),null)
let calls=0
const ai={run:async(model,req)=>{
 calls++
 assert.equal(model,'gpt-5.4-mini')
 return JSON.parse(req.messages[1].content).lang==='es'?answer():answer({name:'Nube Bank',bank:'Nube Bank',text:'Nube Bank has confirmed a cyberattack on its mobile app.'})
}}
await Promise.all([editNews(sql,ai,now),editNews(sql,ai,now)])
assert.equal(calls,2)
assert.deepEqual(Object.fromEntries(newsStatus(sql).counts.map(x=>[x.state,x.n])),{duplicate:2,ready:1})
const config={chat:'123456789',token:'12345678:'+'t'.repeat(36),from:1,bot:'BankruptExeDraftsBot'}
const desk={sql,env:{TELEGRAM_DRAFTS:JSON.stringify(config)}}
sql.exec("INSERT INTO tg_group VALUES(1,'-23456789','123456789','12345678',1)")
sql.exec("INSERT INTO tg_delivery VALUES('hello:1',1,'delivered',0,1)")
sql.exec("INSERT INTO x_drafts(id,created,kind,body) VALUES('case:test',?,'First report',?)",now,JSON.stringify({source:item.link,text:'duplicate'}))
const sent=[]
globalThis.fetch=async(url,opts)=>{
 assert.equal(new URL(url).hostname,'api.telegram.org')
 const body=JSON.parse(opts.body)
 sent.push(body)
 return Response.json({ok:true,result:{message_id:1,chat:{id:Number(body.chat_id),type:body.chat_id.startsWith('-')?'group':'private'}}})
}
await deliverTelegram(desk,now)
await deliverTelegram(desk,now+60000)
assert.deepEqual(sent.map(m=>m.chat_id).sort(),['-23456789','123456789'])
for(const m of sent){
 const [[copy],[source]]=m.reply_markup.inline_keyboard
 assert.equal(copy.copy_text.text,'🚨 BREAKING\n\n'+output.text)
 assert.equal(source.url,item.link)
 assert.match(m.text,/RedesZone · Spanish/)
 assert.ok(!m.text.includes(item.summary))
 assert.equal(m.allow_paid_broadcast,false)
}
stageNews(sql,{...world,items:[{...item,link:item.link+'4',title:'Banco Nube recupera el servicio tras un ciberataque'}]},now)
await editNews(sql,{run:async()=>({response:'bad json'})},now)
await editNews(sql,{run:async()=>answer({stage:'recovery',text:'Banco Nube says its mobile service is back after a cyberattack.'})},now+60000)
await deliverTelegram(desk,now+61000)
assert.equal(sent.length,4)
assert.match(sent[2].text,/🚨 UPDATE/)
console.log('World feeds, native scripts, backoff, AI checks, deduplication, recovery, paired Telegram delivery and copy controls passed with mock services.')

const fallbackSlot=new Date((Math.floor(now/180000)*3+regional.findIndex(([name])=>name==='BleepingComputer')%3)*60000).toISOString()
const publisher='https://www.bleepingcomputer.com/news/security/test/'
const post={uri:'at://example/post/1',author:{handle:'bleepingcomputer.com'},record:{createdAt:date},
 embed:{external:{title:'Example Bank confirms cyberattack',uri:publisher+'?utm_source=social'}}}
let stamp=date
globalThis.fetch=async url=>{
 const u=new URL(url)
 if(u.hostname==='public.api.bsky.app')return Response.json({feed:[
  {post:{...post,author:{handle:'other.com'}}},{post:{...post,record:{createdAt:'invalid'}}},
  {post:{...post,record:{createdAt:stamp}}},{post:{...post,record:{createdAt:stamp}}}]})
 if(u.hostname==='www.bleepingcomputer.com')return new Response('',{status:403})
 if(u.hostname==='www.zataz.com')return u.pathname.endsWith('/atom/')?
  new Response('<feed><entry><title>Banque cyberattaque</title><updated>'+date+'</updated><link rel="self" href="https://other.com"/><link rel="alternate" href="https://www.zataz.com/actu"/></entry></feed>'):new Response('',{status:503})
 return new Response('<rss><channel><item><title>Other</title><link>'+u.origin+'/test</link><pubDate>'+date+'</pubDate></item></channel></rss>')
}
for(const fresh of [true,false]){
 if(!fresh)stamp=new Date(now-72*3600000).toISOString()
 const channel=startNews(sql,now)
 const data=await collect(fallbackSlot,true,channel)
 assert.equal(data.posts.length,1)
 assert.equal(channel.items.filter(r=>r.link===publisher).length,Number(fresh))
 assert.ok(channel.checks.some(r=>r.source==='ZATAZ'&&r.ok&&r.via==='Atom'))
 stageNews(sql,channel,now+Number(!fresh))
 const result=newsStatus(sql).feeds.find(r=>r.source==='BleepingComputer')
 assert.equal(result.checked===result.success,fresh)
 if(fresh)assert.equal(result.via,'Bluesky')
}

// XML fallbacks must not intercept the SEC submissions JSON requests.
const {readSEC}=await import('./collect.mjs')
const {filings}=await import('./signals.mjs')
const sec={checks:[]}
let retry=true
for(const [cik,org] of filings){
 globalThis.fetch=async url=>{
  assert.equal(url,'https://data.sec.gov/submissions/CIK'+String(cik).padStart(10,'0')+'.json')
  if(retry){retry=false;return new Response('',{status:502})}
  return Response.json({cik,filings:{recent:{items:['1.05'],form:['8-K'],accessionNumber:['0000000001-26-000001'],acceptanceDateTime:[date]}}})
 }
 const filingsFound=await readSEC([cik,org],sec)
 assert.equal(filingsFound[0].issuer,org)
 assert.ok(sec.checks.at(-1).ok)
}
assert.equal(sec.checks.length,filings.length)
globalThis.fetch=async()=>Response.json({cik:0})
await assert.rejects(readSEC(filings[0],sec))
assert.equal(sec.checks.at(-1).ok,false)

// A screened estimate remains attributed even before a second article appears.
// A subsequent statement confirming the loss has its own scope update.
{
 const {moreCandidates}=await import('./x-wire.mjs')
 const {expanded,figureAlert}=await import('./x-figures.mjs')
 const text='Police estimate Banco Nube lost nearly €100 million in the cyberattack.'
 const source={...item,lang:'en',title:'Banco Nube cyberattack',summary:text}
 const first=review(answer({text}),source)
 assert.ok(first)
 for(const change of ['€100 billion','$100 million','€101 million','100 million customers']){
  assert.equal(review(answer({text:text.replace('€100 million',change)}),source),null)
 }
 assert.equal(review(answer({text:text.replace('nearly ','')}),source),null)
 assert.equal(review(answer({text:text.replace('estimate','confirm')}),source),null)
 const update='Banco Nube confirms it lost €98 million in the cyberattack.'
 const confirmation=review(answer({text:update,stage:'disclosure'}),{...source,summary:text+' '+update})
 assert.ok(confirmation)
 const put=(link,copy,official=false,screened=true)=>{
  const row={org:'Banco Nube',country:'ES',cat:'Intrusion',publisher:new URL(link).hostname,article:{link,date},tweet:copy.text,
   screened,newDisclosure:true,directArticle:true,stage:copy.stage,official,document:official}
  sql.exec('INSERT INTO v_signals VALUES(?,?,?,?,NULL)',link,'nube',now-50,JSON.stringify(row))
 }
 db.exec('SAVEPOINT figures')
 put('https://example.org/first',first)
 put('https://bank.example.org/update',confirmation,true)
 put('https://example.org/unchecked',first,false,false)
 const reports=moreCandidates(sql,now-100,now).filter(i=>i.org==='Banco Nube')
 assert.equal(reports.length,2)
 const initial=reports.find(i=>i.kind==='article'),follow=reports.find(i=>i.phase==='scope')
 assert.equal(expanded(initial,initial.plain),text)
 assert.ok(figureAlert(initial,now))
 assert.equal(follow.official,true)
 assert.ok(follow.plain.includes(update))
 assert.ok(figureAlert(follow,now))
 db.exec('ROLLBACK TO figures; RELEASE figures')
}
