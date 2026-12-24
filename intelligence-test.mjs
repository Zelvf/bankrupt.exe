import {translate,notices,enrich,trends} from './signals.mjs'
import {cluster} from './incident.mjs'
import {isBank} from './bank-targets.mjs'
import assert from 'node:assert/strict'
for(const t of ['Cyberattaque contre Crédit Agricole','Banco Santander sufre ciberataque','Banco do Brasil sofre vazamento de dados','Deutsche Bank meldet Cyberangriff','هجوم إلكتروني على بنك قطر الوطني','中国银行遭网络攻击','みずほ銀行にサイバー攻撃','एचडीएफसी बैंक पर साइबर हमला','Сбербанк сообщил о взломанном сервере']){
 const fields=translate(t)
 assert.ok(fields,t)
 const a=new Map(),p={...fields,title:t,date:'2026-12-05T10:00:00Z',source:'sample',link:'https://example.org/1'}
 cluster(a,[p],{})
 assert.ok(isBank(p.item),t)
 assert.deepEqual(p.item.c,[fields.country])
}
assert.equal(translate('Phishing gegen Deutsche Bank Kunden'),undefined)
const filings=notices([12,'Test Bank'],{cik:12,filings:{recent:{items:['1.05','2.01'],accessionNumber:['0000000012-26-000123',''],acceptanceDateTime:['2026-12-05T17:00:00Z'],form:['8-K','8-K']}}})
assert.equal(filings.length,1)
const titles=['Zenith Bank confirms LockBit ransomware attack','Zenith Bank reports ransomware attack by LockBit','Zenith Bank reports DDoS attack','Zenith Bank reports ransomware attack by Akira']
const news=titles.map((title,i)=>({title,link:'https://example.org/'+i,date:new Date(1796000000000+i*3600000).toISOString(),source:'Source'+i}))
const events=new Map()
cluster(events,[...news,...filings].reverse(),{})
assert.equal(events.size,3)
assert.equal(news[0].id,news[1].id)
assert.equal(news[0].item.publishers,2)
assert.equal(filings[0].id,undefined)
const r={reports:[{title:'Bank lost EUR 2 million and exposed 15,000 records',link:'https://example.org'}]}
enrich(r)
assert.deepEqual(r.money,['EUR',2000000]);assert.equal(r.recordCount,15000)
const test=Array.from({length:20},(_,i)=>({date:new Date(Date.now()-(i<5?1:i)*86400000),reports:[]}))
assert.ok(trends(test).warning)
assert.ok(!trends(test.slice(0,5)).warning)
console.log('Passed nine languages, bank mapping, filings, group and type separation, money, record counts and warning thresholds')
import {warnings,overlap} from './signals.mjs'
assert.equal(overlap('Online banking offline','Banking app outage'),1)
assert.equal(overlap('Credit cards stolen','Email account offline'),0)
assert.deepEqual(warnings(test.map(r=>({...r,c:['DE','FR'],cat:'Intrusion'})),{DE:['Germany','Europe'],FR:['France','Europe']}).map(s=>[s.region,s.recent]),[['Worldwide',5],['Europe',5]])
console.log('Regional warnings, cross-country counting and related concepts passed')
