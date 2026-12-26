import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {rules} from './x-rules.mjs'
import {initScreen,screen,stats,worthy} from './screen.mjs'
import {initLeads,ingest} from './x-leads.mjs'
import {initRelay,flush} from './relay.mjs'
import {initReported,recordReported,reportedSnapshot} from '../reported-cases.mjs'

const now=Date.now(),published=now-10000
function store(...setup){
 const db=new DatabaseSync(':memory:')
 const sql={exec(q,...params){
  if(q.includes(';')&&!params.length)return db.exec(q)
  const rows=db.prepare(q).all(...params)
  return {toArray:()=>rows}
 }}
 for(const init of setup)init(sql)
 return sql
}
const sql=store(initLeads,initScreen,initRelay),server=store(initReported)
const read=()=>reportedSnapshot(server,{created:new Date(now-60000).toISOString(),events:[],articles:[],latest:[]})
const only=rules('pilot').at(-1)
assert.equal(only.tag,'k2t.paymentscope')
for(const part of ['"payment firms"','"payment processors"','"settlement accounts"','hackers','cyberattacks'])assert.ok(only.value.includes(part))
assert.doesNotMatch(only.value,/\bfrom:(?!Bankruptexe)/i)

let acknowledge=false,verdict='SITE'
const sent=[],alerts=[]
const desk={sql,env:{AI:{async run(_,req){
 assert.match(req.messages[0].content,/SITE —/)
 return {response:verdict}
}},ALERTS:{async accept(leads,evidence,mentions,extra,sites){
 sent.push(sites)
 alerts.push(...leads,...evidence.filter(x=>x.report!==null),...mentions,...extra)
 recordReported(server,sites,now)
 return {sites:acknowledge,ack:leads.map(x=>x.gid),privateReady:true,groupReady:true,mentions:true,received:true}
}}}}
const text='Hackers used AI to target corporate settlement accounts at more than 50 payment firms.'
function packet(id,words=text,root=id,tag=only.tag){
 return {data:{id,author_id:'22',created_at:new Date(published).toISOString(),edit_history_tweet_ids:[root],text:words},
  matching_rules:[{tag}],includes:{users:[{id:'123',username:'WatcherGuru'},{id:'22',username:'LocalReporter'}]}}
}
const site=id=>JSON.parse(sql.exec('SELECT body FROM x_leads WHERE root=?',id).toArray()[0].body).site
const original=packet('101',text+' INTERNAL_TOKEN')
const code=await screen(desk,original,now)
assert.equal(code,'SITE')
assert.equal(worthy(code),false)
assert.equal(stats(sql).selected,1)
ingest(sql,original,now,code)
await flush(desk)
assert.equal(sent[0].length,1)
const [{root,post,gid,report}]=sent[0]
assert.deepEqual([root,post,gid],['101','101','101'])
assert.equal(report.published,published)
assert.equal(report.byline,'LocalReporter')
assert.equal(report.org,'')
assert.equal(report.sector,'Payment processor')
assert.equal(report.cat,'Intrusion')
assert.equal(report.scope,'50 firms')
assert.equal(report.title,'AI-assisted attack reported against more than 50 payment firms')
assert.deepEqual(report.c,[])
assert.ok(report.sig.every(Number.isSafeInteger))
assert.doesNotMatch(JSON.stringify([sent,sql.exec('SELECT * FROM x_leads').toArray()]),/INTERNAL_TOKEN/)
assert.equal(read().events.length,1)
assert.deepEqual(read().events[0].c,[])
assert.equal(read().events[0].verified,false)
assert.equal(sql.exec('SELECT * FROM sent_site').toArray().length,0)
acknowledge=true
await flush(desk)
assert.deepEqual(sent[0],sent[1])
assert.equal(read().events.length,1)
await flush(desk)
assert.equal(sent.length,2)

const second=packet('102','Threat actors breached over 50 Chinese payment companies.','102','k2t.by.WatcherGuru')
second.data.entities={urls:[{expanded_url:'https://news.example/report?t=1'}]}
ingest(sql,second,now,'SITE')
await flush(desk)
assert.equal(site('102').byline,'WatcherGuru')
assert.equal(site('102').citation,'https://news.example/report')
assert.deepEqual(site('102').c,['CN'])
assert.equal(read().events.length,1)
assert.equal(read().articles.length,2)
assert.deepEqual(read().events[0].c,['CN'])
ingest(sql,packet('103','Retracted.','102'),now,'UNCLEAR')
await flush(desk)
assert.equal(sent.at(-1)[0].report,null)
assert.deepEqual(read().events[0].c,[])
ingest(sql,packet('104','Denied.','101'),now,'UNCLEAR')
await flush(desk)
assert.equal(read().events.length,0)
assert.deepEqual(alerts,[])

verdict='FINANCE'
assert.equal(await screen(desk,packet('105'),now),'SITE')
assert.equal(await screen(desk,packet('106',text,'106','k2t.press'),now),'FINANCE')
verdict='FINANCE_UPDATE'
assert.equal(await screen(desk,packet('205'),now),'UNCLEAR')
assert.equal(await screen(desk,packet('206',text,'206','k2t.press'),now),'FINANCE_UPDATE')
ingest(sql,packet('107',text),now,'FINANCE')
assert.equal(site('107').scope,'50 firms')
ingest(sql,packet('108','Threat actors breached HSBC. Customer data was exposed. No funds were stolen.'),now,'INCIDENT')
assert.equal(site('108').org,'HSBC')
assert.equal(site('108').cat,'Data breach')
assert.deepEqual(site('108').c,[])
ingest(sql,packet('109','We detected a data breach affecting our systems. No funds were stolen.','109','k2t.notice.HSBC_UK'),now,'NOTICE')
assert.equal(site('109').org,'HSBC')
assert.equal(site('109').cat,'Data breach')
ingest(sql,packet('110','Ransomware hit PayPal overnight.'),now,'FINANCE')
assert.equal(site('110').org,'PayPal')
ingest(sql,packet('111','A data breach at a bank exposed 50,000 customer records.'),now,'SITE')
assert.equal(site('111').scope,'50000 records')
assert.match(site('111').title,/50,000 records/)
ingest(sql,packet('112','Hackers stole $5 million from customer accounts at HSBC.'),now,'INCIDENT')
assert.equal(site('112').scope,'')
assert.doesNotMatch(site('112').title,/million/)
ingest(sql,packet('113','Threat actors used AI to target 63 settlement accounts.'),now,'SITE')
assert.equal(site('113').scope,'63 accounts')
for(const [index,words] of [
 'Banks were hacked.', 'An attack could hit 50 payment firms.', 'Rumor of a cyberattack on 50 banks.',
 'A cyberattack on 50 payment processors was denied.', 'A data breach at 50 stores exposed bank details.',
 'HSBC cut transfer limits by 80% as cyberattacks spread.', 'Threat alert for 50 banks.',
 'An attempted breach against 50 payment firms was blocked.', 'A survey of 50 firms on cyberattack risk.',
 'HSBC denied a breach.', 'Hackers hit 50 payment firms last year.', 'A planned outage at 50 banks.'
].entries()){
 const id=String(200+index)
 ingest(sql,packet(id,words),now,'SITE')
 assert.equal(site(id),undefined,words)
}
for(const [index,review] of ['UNAVAILABLE','UNCLEAR','OPINION','OTHER','UPDATE','FINANCE_UPDATE'].entries()){
 const id=String(300+index)
 ingest(sql,packet(id),now,review)
 assert.equal(site(id),undefined,review)
}
const old=packet('401')
old.data.created_at=new Date(now-86400000).toISOString()
ingest(sql,old,now,'SITE')
assert.equal(site('401'),undefined)
console.log('Site-only reports passed: anonymous and named targets, trusted and ordinary sources, retries, edits and exclusions.')
