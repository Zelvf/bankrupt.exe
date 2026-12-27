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
const only=rules('pilot').find(r=>r.tag==='k2t.paymentscope')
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
const hsbc=packet('109','We detected a data breach affecting our systems. No funds were stolen.','109','k2t.notice.HSBC_UK')
hsbc.includes.users[1].username='HSBC_UK'
ingest(sql,hsbc,now,'NOTICE')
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
// Replays of the services and vendor disclosures missed on the website.
// Use distinct synthetic IDs so production curation cannot satisfy a test.
const reviewed=(text,firm)=>({text,label:'alert',reason:'attribution',firm})
const pause=packet('501','Bank’s digital channels, mobile banking and website were put on hold as a matter of precaution due to a cyber incident. No customer account is impacted.','501','k2t.notice.SaraswatBank')
pause.includes.users[1].username='SaraswatBank'
ingest(sql,pause,now,'INCIDENT')
assert.equal(site('501').org,'Saraswat Bank')
assert.equal(site('501').cat,'Disruption')
assert.deepEqual(site('501').c,[])
ingest(sql,packet('502','INTERNATIONAL BANK OF TAJIKISTAN RESTRICTS SOME SERVICES AFTER CYBERATTACK'),now,'INCIDENT',
 reviewed('International Bank of Tajikistan restricted some services after a cyberattack.'))
assert.equal(site('502').org,'International Bank of Tajikistan')
assert.deepEqual(site('502').c,['TJ'])
ingest(sql,packet('503','A bank restricted some services after a cyberattack.'),now,'INCIDENT',
 reviewed('Imaginary Bank restricted access to its services after a cyberattack.'))
assert.equal(site('503').org,'')
assert.deepEqual(site('503').c,[])
assert.doesNotMatch(site('503').title,/Imaginary/)
ingest(sql,packet('504','TD Bank is writing to customers about a data breach at a former vendor. There may have been limited unauthorized access to personal information. It does not name the company.'),now,'INCIDENT',
 reviewed('TD Bank said there may have been exposure of personal information at a vendor.'))
assert.equal(site('504').org,'TD Bank')
assert.match(site('504').title,/Vendor incident.*possible exposure/)
assert.notEqual(site('504').cat,'Data breach')
ingest(sql,packet('505','The payment platform konfipay is offline after a security incident. The operator reported unauthorized payments.'),now,'FINANCE',
 reviewed('The payment platform konfipay went offline after a security incident.','konfipay'))
assert.equal(site('505').org,'konfipay')
assert.equal(site('505').cat,'Disruption')
ingest(sql,packet('506','A bank temporarily suspended its app after a suspected security event. Services were restored. No confirmed data breach was disclosed.'),now,'INCIDENT')
assert.equal(site('506').cat,'Disruption')
assert.match(site('506').title,/restored/)
assert.doesNotMatch(site('506').title,/cyberattack|breach/i)
for(const [i,words] of [
 'A bank is planning maintenance and may suspend services during a cyber incident.',
 'A bank denies its online services were restricted after a cyber incident.',
 'A vendor may have exposed the personal information of TD Bank customers.',
 'A bank was offline for scheduled maintenance. No cyberattack occurred.',
 'Cyber incidents reported at 7 Indian banks: BoI, CSB Bank and other banks.',
 '7 Indian banks hit by cyberattacks: fraud, DDoS, credential theft.',
 'Cyberattacks hit SBI, BoI and 6 other Indian banks.',
 'Bangladesh: Hackers stole money across 4 banks. India: a theft hit a bank.',
 'A wave of cybersecurity incidents has hit the banking sector. Indian Bank was disrupted.',
 'A series of AI cyberattacks this week hit banks and agencies. • 🇨🇿 Fio Bank • 🇮🇳 Bank of India'
].entries()){
 const id=String(520+i)
 ingest(sql,packet(id,words),now,'INCIDENT')
 assert.equal(site(id),undefined,words)
}
ingest(sql,packet('550','Hackers targeted 50 payment firms in Kenya and Uganda with a single cyberattack.'),now,'SITE')
assert.deepEqual(site('550').c,['KE','UG'])
console.log('Site-only reports passed: anonymous and named targets, trusted and ordinary sources, retries, edits and exclusions.')
ingest(sql,packet('551','TN CyberTech Bank temporarily suspends access from the UK and the Americas after a cybersecurity incident.'),now,'INCIDENT',
 reviewed('TN CyberTech Bank reportedly restricted online banking access after a security incident.'))
assert.equal(site('551').org,'TN CyberTech Bank')
assert.equal(site('551').cat,'Disruption')
ingest(sql,packet('552','Example Bank restricts online access from abroad following cybersecurity incidents.'),now,'INCIDENT',
 reviewed('Example Bank reportedly limited overseas logins after security incidents.'))
assert.equal(site('552').org,'Example Bank')
assert.equal(site('552').cat,'Disruption')
