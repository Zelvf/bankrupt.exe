import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {rules} from './x-rules.mjs'
import {screen,initScreen} from './screen.mjs'
import {initLeads,ingest} from './x-leads.mjs'
import {initRecovery,connected,queries} from './recovery.mjs'
import {flush,initRelay} from './relay.mjs'
import {queueAlerts} from '../research-alerts.mjs'
import {initTelegram,deliverResearch} from '../telegram.mjs'
import {updatesForNews} from '../live-news.mjs'
import {xSignal} from '../verification.mjs'
const db=new DatabaseSync(':memory:')
const sql={exec(q,...args){if(q.includes(';')&&!args.length)return db.exec(q)
 const rows=db.prepare(q).all(...args);return {toArray:()=>rows}}}
initScreen(sql);initLeads(sql);initRelay(sql);initRecovery(sql);initTelegram(sql)
const chat='122345678',group='-23456789',token='12345678:'+'b'.repeat(36)
sql.exec('INSERT INTO tg_group VALUES(1,?,?,?,1)',group,chat,'12345678')
const now=Date.now(),filters=rules('pilot').slice(0,27),rule=filters.at(-1)
assert.equal(rule.tag,'k2t.spectator')
assert.match(rule.value,/from:spectatorindex .*cyber.*-from:Bankruptexe -is:retweet -is:reply$/)
connected({sql,recoveryEnabled:true},filters.slice(0,-1),now-5000)
sql.exec('UPDATE recovery SET used=44')
connected({sql,recoveryEnabled:true},filters,now)
const row=db.prepare('SELECT idx FROM gaps WHERE initial=2').get()
assert.equal(queries(filters)[row.idx].tag,rule.tag)
const text='🇸🇬 Singapore has raised its national cyber threat alert level after a rise in reported incidents.'
const packet={matching_rules:[rule],data:{id:'1931222',text,created_at:new Date(now-60000).toISOString()}}
const desk={sql,env:{TELEGRAM_DRAFTS:JSON.stringify({chat,token,from:1,bot:'BankruptExeDraftsBot'}),
 AI:{run:async()=>({response:'NATIONAL'})},ALERTS:{async accept(items){
 assert.equal(items.length,1)
 assert.equal(xSignal(sql,items[0]),false)
 assert.ok(!JSON.stringify(items).includes(text))
 return {ack:queueAlerts(sql,items),privateReady:true,groupReady:true}
}}}}
assert.equal(await screen(desk,{...packet,data:{...packet.data,in_reply_to_user_id:'1'}},now),undefined)
assert.equal(await screen(desk,packet,now),'NATIONAL')
assert.equal(await screen(desk,packet,now),undefined)
assert.equal(await screen(desk,{data:{...packet.data,id:'1931223'}},now),'UNCLEAR')
assert.equal(await screen(desk,{...packet,data:{...packet.data,id:'1931224',text:'Singapore may raise its cyber alert level.'}},now),'UNCLEAR')
ingest(sql,packet,now,'NATIONAL')
ingest(sql,{...packet,data:{...packet.data,id:'1931225'}},now,'NATIONAL')
await flush(desk)
const publicRows=updatesForNews(sql,now)
assert.equal(publicRows.length,1)
assert.equal(publicRows[0].title,'Singapore · National cyber alert')
assert.equal(publicRows[0].date,packet.data.created_at)
assert.ok(publicRows[0].link.includes('/spectatorindex/status/'))
assert.ok(!JSON.stringify(publicRows).includes('reports a higher'))
assert.equal(updatesForNews(sql,now+86400000).length,0)
const targets=[]
globalThis.fetch=async(url,opt)=>{
 assert.ok(url.endsWith('/sendMessage'))
 const payload=JSON.parse(opt.body)
 assert.ok(payload.text.includes('🇸🇬')&&payload.text.includes('Unverified X report')&&!payload.text.includes('Bank unidentified'))
 const id=payload.chat_id
 targets.push(id)
 return Response.json({ok:true,result:{message_id:1,chat:{id,type:id===chat?'private':'supergroup'}}})
}
await Promise.all([deliverResearch(desk),deliverResearch(desk)])
await deliverResearch(desk)
assert.deepEqual(targets.sort(),[chat,group].sort())
assert.equal(db.prepare("SELECT count(*) n FROM tg_delivery WHERE state='delivered'").get().n,2)
assert.equal(db.prepare('SELECT count(*) n FROM v_signals').get().n,0)
console.log('National alert screening, recovery, public fields, source time, immediate dual delivery and duplicate suppression passed.')
const sample={kind:'Cyber incident',lane:'Unverified lead',seen:now,copy:{reason:'attribution',label:'alert',
 text:'Several Cambodian banks reportedly introduced new transfer limits.'}}
queueAlerts(sql,[{...sample,post:'912121',gid:'912121'}],now)
const example=updatesForNews(sql,now).find(r=>r.link.endsWith('/912121'))
assert.equal(example.title,'Cambodian banks · Transfer limits')
assert.equal(example.cc,'KH')
assert.ok(!JSON.stringify(example).includes('introduced'))
queueAlerts(sql,[{...sample,kind:'Theft',post:'912124',gid:'912124',copy:{...sample.copy,text:'DIAS reportedly disclosed exposed phone numbers but no funds were taken.'}}],now)
assert.match(updatesForNews(sql,now).find(r=>r.link.endsWith('/912124')).title,/DIAS · Data security/)
sql.exec("UPDATE alert_copy SET body=json_remove(body,'$.kind') WHERE gid='912124'")
assert.ok(updatesForNews(sql,now).every(r=>!r.title.includes('null')))
const {stageNews}=await import('../news.mjs')
const unconfirmed={link:'https://example.org/report',title:'North Bank investigating a suspected data breach',date:new Date(now-20000).toISOString(),summary:'private fields'}
stageNews(sql,{headlines:[unconfirmed,{...unconfirmed,link:'javascript:void(1)'},{...unconfirmed,title:'How to protect yourself against a bank data breach',link:'https://example.org/advice'}],items:[],checks:[]},now)
const pending=updatesForNews(sql,now).filter(p=>!p.social)
assert.equal(pending.length,1)
assert.ok(pending[0].unconfirmed)
assert.equal(pending[0].link,unconfirmed.link)
assert.ok(!JSON.stringify(pending).includes('private fields'))
assert.equal(updatesForNews(sql,now+86400000).length,0)
