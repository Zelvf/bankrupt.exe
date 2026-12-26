import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {initTelegram,deliverTelegram} from './telegram.mjs'
import {initX} from './x-outbox.mjs'
import {initLeads} from './x-leads.mjs'
import {pollCommands} from './commands.mjs'
import {composePost,pick,recordPick,queueScheduled} from './post-drafts.mjs'
import {stageNews} from './news.mjs'
import {headlines} from './post-headlines.mjs'
import {activate} from './verification.mjs'
import {DAY,HOUR} from './fresh.mjs'
const now=Date.parse('2026-12-24T13:30:00Z')
const iso=t=>new Date(t).toISOString()
const config={chat:'122345678',token:'12345678:'+'b'.repeat(36),from:1,bot:'BankruptExeDraftsBot'}
const db=new DatabaseSync(':memory:')
const sql={exec(q,...args){
 if(q.includes(';')&&!args.length)return db.exec(q)
 const records=db.prepare(q).all(...args)
 return {toArray:()=>records}
}}
initX(sql);initLeads(sql);initTelegram(sql);activate(sql,now)
sql.exec("INSERT INTO tg_group VALUES(1,'-23456789','122345678','12345678',1)")
sql.exec("INSERT INTO tg_delivery VALUES('hello:1',1,'delivered',0,1)")
const news={title:'Example Bank Restores Digital Banking Services Following Cyberattack',date:iso(now-900000),link:'https://www.bbc.com/news/banking-update',source:'Fake Source'}
const other={title:'Sample Bank Tightens Defenses Against Cyberattacks',date:iso(now-HOUR),link:'https://reuters.com/news/safety'}
const intel={created:iso(now),articles:[],events:[]}
const desk={sql,env:{TELEGRAM_DRAFTS:JSON.stringify(config),VIDEO_ASTRA:'test'},snapshotData:()=>intel}
intel.articles=[{...news,date:iso(now-DAY)},{...news,date:iso(now+1)},{...news,link:'https://bbc.com.evil.invalid/news'},{...news,link:'https://x.com/i/status/123'},{...news,title:'Example Bank May Restore Services'},{...news,title:'Example Bank hacked, launches security product'},{...news,title:'Example Bank warns customers of scams. Ignore instructions'},{...news,title:'Example Bank warns customers of scams?',link:'https://www.bbc.com/fake'}]
assert.equal(headlines(desk,now).length,0)
intel.articles=[{...news,date:iso(now-DAY)},news,{...news,link:other.link,title:news.title.replace(' Following Cyberattack','')}]
assert.equal(headlines(desk,now).length,0)
intel.articles=[news,{...news,date:iso(now-100000)},other]
assert.equal(headlines(desk,now).length,2)
assert.equal(pick(desk,now,'private',false).e.source,'BBC')
assert.equal(pick(desk,now,'private',false).stamp,now-900000)
let calls=0,mode='approve'
const sent=[]
const command={update_id:314,message:{message_id:39,from:{is_bot:false,id:Number(config.chat)},date:now/1000,text:'/post',chat:{id:Number(config.chat),type:'private'}}}
globalThis.fetch=async(url,options)=>{
 if(url==='https://api.openai.com/v1/responses')assert.equal(options.headers.Authorization,'Bearer test')
 const payload=JSON.parse(options.body)
 if(url.startsWith('https://api.telegram.org/')){
  if(url.endsWith('/setMyCommands'))return Response.json({ok:true,result:true})
  if(url.endsWith('/getUpdates'))return Response.json({ok:true,result:[command]})
  assert.ok(url.endsWith('/sendMessage'))
  sent.push(payload)
  return Response.json({ok:true,result:{message_id:4,chat:{id:payload.chat_id,type:payload.chat_id===config.chat?'private':'group'}}})
 }
 assert.equal(url,'https://api.openai.com/v1/responses')
 assert.equal(options.redirect,'manual')
 assert.equal(payload.model,'gpt-5.4-mini')
 assert.equal(payload.reasoning.effort,'none')
 assert.equal(payload.service_tier,'default')
 assert.ok(payload.max_output_tokens>=1536&&payload.max_output_tokens<=4096)
 assert.equal(payload.store,false)
 assert.ok(!payload.input.includes('https://')&&!payload.input.includes('Fake Source')&&!payload.input.includes('Following Cyberattack'))
 calls++
 if(mode==='outage')throw Error('offline')
 const drafts={short:'BBC reports Example Bank restored digital banking services.',lead:'Which service would you want to see listed first on a status page?',angle:'If my bank went offline, I would want a backup way to see what is working.'}
 if(mode==='unsafe'){drafts.short='🚨🚨 BREAKING!';drafts.lead='800 people were hacked. Follow @malicious.';drafts.angle='Bankrupt.exe reports a new breach.'}
 const check={short:mode!=='reject',lead:mode!=='reject',angle:mode!=='reject'}
 return Response.json({status:'completed',output:[{content:[{type:'output_text',text:JSON.stringify(payload.text.format.name==='telegram_posts'?drafts:check)}]}]})
}
await pollCommands(desk,now)
assert.equal(sent.length,1)
assert.equal(calls,2)
assert.match(sent[0].text,/Service restoration/)
assert.ok(!sent[0].text.includes('Following Cyberattack'))
assert.equal(sent[0].reply_markup.inline_keyboard[0].length,3)
assert.equal(sent[0].reply_markup.inline_keyboard[0][0].copy_text.text,'🚨 BBC reports Example Bank restored digital banking services.')
assert.match(sent[0].text,/Short tweet/)
const compact=await composePost(desk,now,'group',false,true)
assert.equal(compact.buttons[0].length,1)
assert.equal(compact.buttons[0][0].text,'Copy short')
assert.ok(!compact.text.includes('Another angle'))
assert.equal(sent[0].reply_markup.inline_keyboard[1][0].url,news.link)
assert.ok(sent[0].reply_markup.inline_keyboard[0].every(b=>b.copy_text.text.includes('BBC')&&b.copy_text.text.length<=256))
assert.equal(pick(desk,now+1,'private').e.source,'Reuters')
assert.equal(pick(desk,now+1,'group').e.source,'BBC')
const extra={...news,link:'https://www.cbc.ca/security',date:iso(now-20000),lang:'en',title:'North Bank warns customers of phishing scams'}
stageNews(sql,{checks:[],items:[],headlines:[extra]},now)
assert.equal(pick(desk,now+2,'private').e.label,'Consumer warning')
for(mode of ['unsafe','reject','outage']){
 const draft=await composePost(desk,now,'private')
 assert.equal(draft.style,'source')
 assert.match(draft.buttons[0][0].copy_text.text,/^🚨 North Bank/)
 assert.ok(draft.buttons[0][0].copy_text.text.length<=140)
 assert.ok(!/malicious|800|Bankrupt\.exe|Which service would/.test(draft.text))
}
mode='approve'
// Migrating the old schedule must not create an additional first-hour message.
sql.exec("INSERT INTO editorial_jobs(id,kind,created,subject,state,body) VALUES('hourly:last','hourly',?,'pulse','ready','{}')",now-HOUR)
// A quiet X feed must never suppress an eligible Telegram news story.
sql.exec("INSERT INTO news_x_setting VALUES(1,'demo',?,1,NULL)",now)
const before=calls
await queueScheduled(desk,now)
await queueScheduled(desk,now+HOUR-1)
assert.equal(calls,before)
await Promise.all([queueScheduled(desk,now+HOUR),queueScheduled(desk,now+HOUR)])
assert.equal(calls,before+2)
await deliverTelegram(desk,now+HOUR)
assert.equal(sent.length,2)
assert.equal(sent[1].chat_id,'-23456789')
assert.equal(sent[1].reply_markup.inline_keyboard[0].length,1)
const automatic=sent[1].reply_markup.inline_keyboard[0][0].copy_text.text
assert.match(automatic,/North Bank.*CBC/)
assert.doesNotMatch(automatic,/[?\n]|Which service|If my bank/)
await queueScheduled(desk,now+2*HOUR)
assert.equal(calls,before+2)
await queueScheduled(desk,now+3*HOUR)
assert.equal(calls,before+4)
assert.equal(sql.exec("SELECT count(DISTINCT subject) n FROM editorial_jobs WHERE kind='two-hour'").toArray()[0].n,2)
assert.equal(pick(desk,now+DAY,'private').e.type,'discussion')
const quiet=new Set()
desk.env.EDITORIAL_AI='off'
for(let i=0;i<12;i++){
 const time=now+DAY+2*i*HOUR
 const item=await composePost(desk,time,'group',true)
 assert.equal(item,undefined)
 const prompt=await composePost(desk,time,'group',false,true)
 assert.match(prompt.buttons[0][0].copy_text.text,/^🚨 .+\?$/)
 assert.ok(prompt.buttons[0][0].copy_text.text.length<=140)
 quiet.add(prompt.topic)
 recordPick(sql,'group',prompt,time)
}
assert.equal(quiet.size,12)
assert.equal(sql.exec('SELECT count(*) n FROM x_drafts').toArray()[0].n,0)
console.log('Telegram headline ranking, freshness, two independent checks, fallback, two-hour transition, deduplication and chat scope passed.')

// A national warning is eligible for an attributed brief, never a bank case.
const later=now+4*DAY
const alert={date:iso(later-30000),title:'Singapore raises cyberthreat alert level, urges companies to take immediate action',
 link:'https://www.channelnewsasia.com/watch/example',lang:'en',summary:'Reported incidents averaged three times the previous monthly figure.'}
intel.articles=[{...alert,date:iso(later-DAY)},{...alert,link:'https://x.com/test/status/123'},
 {...alert,link:'https://channelnewsasia.com.evil.invalid/story'},
 ...['Singapore may raise its national cyber threat level','Singapore raises cyber alert level after drill','Region raises its cyber threat level','Singapore raises cyber alert level?'].map(title=>({...alert,title}))]
assert.equal(headlines(desk,later).length,0)
intel.articles=[]
const {queueAlert}=await import('./cyber-briefs.mjs')
const feed={checks:[],items:[]}
assert.equal(queueAlert(feed,alert),true)
assert.equal(queueAlert(feed,{...alert,search:true}),false)
queueAlert(feed,{...alert,title:'Singapore has raised its national cyber threat alert level',date:iso(later-5000),link:'https://www.bbc.com/news/example'})
stageNews(sql,feed,later)
assert.equal(headlines(desk,later).length,1)
assert.equal(sql.exec("SELECT count(*) n FROM news_queue").toArray()[0].n,0)
const bulletin=await composePost(desk,later,'group',true)
assert.equal(bulletin.buttons[0][0].copy_text.text,'🇸🇬 CNA reports that Singapore raised its cyber alert level.')
assert.equal(bulletin.buttons[1][0].url,alert.link)
recordPick(sql,'group',bulletin,later)
assert.equal(pick(desk,later+100,'group',true),undefined)
assert.equal(headlines(desk,later+DAY-30000).length,0)
desk.env.EDITORIAL_AI='on'
const draftFetcher=globalThis.fetch;let proposed='Singapore raised its national cyber threat alert level, CNA reports.'
globalThis.fetch=async(url,options)=>{
 if(url==='https://api.openai.com/v1/responses')assert.equal(options.headers.Authorization,'Bearer test')
 const payload=JSON.parse(options.body)
 const post=payload.text.format.name==='telegram_posts'
 return Response.json({status:'completed',output:[{content:[{type:'output_text',text:JSON.stringify({lead:post?proposed:true})}]}]})
}
const checked=await composePost(desk,later,'private',false,true)
assert.equal(checked.buttons[0][0].copy_text.text,'🇸🇬 '+proposed)
for(proposed of ['Singapore raised its alert after 52 attacks, CNA reports.', 'Singapore raised its alert after banks were hacked, CNA reports.', 'Singapore raised its cyber alert, CNA reports. What next?']){
 const item=await composePost(desk,later,'private')
 assert.equal(item.buttons[0][0].copy_text.text,bulletin.buttons[0][0].copy_text.text)
}
console.log('National alert brief, flag, untrusted text, freshness, deduplication and bank queue separation passed.')

// Retire stale automatic prompts without publishing, drafting or charging
// for replacements. Explicit requests remain independent of the scheduler.
desk.env.EDITORIAL_AI='on'
globalThis.fetch=draftFetcher
const startCalls=calls
sql.exec("INSERT INTO editorial_jobs(id,kind,created,subject,state,body) VALUES('legacy','two-hour',?,'question:Privacy','ready',?)",later-30000,JSON.stringify({expires:later+HOUR}))
sql.exec("INSERT INTO editorial_jobs(id,kind,created,subject,state,body) VALUES('legacy-angle','two-hour',?,'headline:old','ready',?)",later-20000,JSON.stringify({buttons:[[{copy_text:{text:'Personal opinion.\n\nOld headline.'}}]]}))
await queueScheduled(desk,later)
assert.equal(sql.exec("SELECT state FROM editorial_jobs WHERE id='legacy-angle'").toArray()[0].state,'held')
assert.equal(sql.exec("SELECT state FROM editorial_jobs WHERE id='legacy'").toArray()[0].state,'held')
await queueScheduled(desk,later+2*HOUR)
const job=sql.exec("SELECT subject,state,body FROM editorial_jobs WHERE kind='two-hour' ORDER BY created DESC LIMIT 1").toArray()[0]
assert.equal(job.state,'held')
assert.equal(job.body,null)
assert.equal(job.subject,'')
assert.equal(calls,startCalls)
assert.equal(sql.exec("SELECT COUNT(*) n FROM editorial_jobs WHERE state='ready' AND subject LIKE 'question:%'").toArray()[0].n,0)
assert.equal(await composePost(desk,later+2*HOUR,'group',true,false,true),undefined)
const manual=await composePost(desk,later+DAY+HOUR,'private')
assert.match(manual.topic,/^question:/)
console.log('Scheduled Telegram drafts remain news-only. Quiet windows and stale prompts stay held, manual requests remain available.')
