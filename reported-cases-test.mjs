import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {recordReported,initReported,reportedSnapshot} from './reported-cases.mjs'
import {feedRows,apiResponse} from './services.mjs'
import {researchResponse} from './library.mjs'
import {isBank,isTracked} from './bank-targets.mjs'
import {signature} from './report-evidence.mjs'
import {chinaPayments,chinaPaymentPosts} from './china-payments.mjs'

function store(){
 const db=new DatabaseSync(':memory:')
 const sql={exec(q,...args){
  if(q.includes(';')&&!args.length)return db.exec(q)
  const rows=db.prepare(q).all(...args)
  return {toArray:()=>rows}
 }}
 initReported(sql)
 return sql
}
const now=Date.UTC(2026,11,26,20,30)
const base={created:new Date(now-60000).toISOString(),events:[],articles:[],latest:[],history:[]}
const sector='Payment processor'
const incident={published:now-1000,org:'',sector,cat:'Intrusion',c:[],scope:'72 firms',
 title:'Intrusion reported at 72 payment providers',sig:signature('Hackers gained access to the settlement accounts of 72 payment companies.')}
const packet=(root,report=incident,post=root,gid=root)=>({root,post,gid,report})
const read=(sql,b=base)=>reportedSnapshot(sql,b)
const send=(sql,...rows)=>recordReported(sql,rows,now)
const sql=store()
assert.equal(read(sql),base)
assert.equal(send(sql,packet('1',{...incident,published:now-86400001}),packet('2',{...incident,sig:[]}),packet('bad')),false)
assert.ok(send(sql,packet('11')))
const first=read(sql)
const [row]=feedRows(first)
assert.equal(first.events.length,1)
assert.equal(first.latest[0],'R_11')
assert.equal(row.id,'R_11')
assert.equal(row.confidence,'Reported')
assert.equal(row.verified,false)
assert.equal(row.unnamed,true)
assert.equal(isBank(row),false)
assert.equal(isTracked({...row,verified:true}),false)
assert.equal(row.money,undefined)
assert.deepEqual(row.c,[])
assert.deepEqual(first.articles.map(x=>x.link),['https://x.com/i/status/11'])
assert.doesNotMatch(JSON.stringify(first),/sig"|scope"|citation"|settlement/)
assert.equal(base.events.length,0)
assert.equal(base.articles.length,0)
assert.ok(first.created>base.created)
assert.equal(send(sql,packet('11')),false)
assert.equal(read(sql).created,first.created)
const api=country=>apiResponse(feedRows(read(sql)),new URL('https://example.org/api/v1/incidents'+country),read(sql).created)
assert.equal(api('').total,1)
assert.equal(api('?country=JP').total,0)
const details=await researchResponse(first,new URL('https://example.org/api/v2/incidents?id=R_11')).json()
assert.equal(details.total,1)
assert.equal(details.incidents[0].profile_url,null)
assert.deepEqual(details.incidents[0].amounts,{})
assert.ok(send(sql,packet('12',{...incident,byline:'Reporter',title:'Attack reported against 72 payment firms in Japan',
 c:['JP','XX','JP'],sig:signature('A different report describes the confirmed attack on Japan’s 72 payment firms')})))
assert.equal(api('').total,1)
assert.equal(api('?country=JP').total,1)
assert.equal(read(sql).events[0].id,row.id)
assert.equal(read(sql).articles.length,2)
assert.ok(read(sql).created>first.created)
initReported(sql)
assert.deepEqual(read(sql).events[0].c,['JP'])
// Losing a source through an edit must also retract its location.
assert.ok(send(sql,packet('12',null,'13')))
assert.equal(send(sql,packet('12')),false)
assert.deepEqual(read(sql).events[0].c,[])
assert.ok(send(sql,packet('11',null,'14')))
assert.equal(api('').total,0)
assert.ok(read(sql).created>first.created)

const other=store()
send(other,packet('20'),packet('21',{...incident,scope:'12 firms',sig:signature('Twelve financial institutions were hit in a different attack')},'21','20'))
assert.equal(read(other).events.length,2,'unrelated attacks in the same group are distinct')
const similar=store()
send(similar,...['50','55'].map(n=>packet(n,{...incident,scope:n+' firms',
 sig:signature('Hackers used AI to target corporate settlement accounts at more than '+n+' payment firms.')})))
assert.equal(read(similar).events.length,2,'near-identical wording with conflicting scope')
const ref='https://example.org/report'
const named={...incident,sector:'Bank',org:'Example Bank',cat:'Theft',citation:ref}
const library={...base,events:[{id:'B_example',org:named.org,c:['BR'],coverage:'Feed',cat:'Theft',verified:true,date:'2026-12-26'}]}
for(const match of [
 {articles:[{id:'B_example',link:'https://x.com/i/web/status/20?s=19',date:base.created}]},
 {events:[{...library.events[0],relatedX:['https://x.com/Journalist/status/20']}]}
]){
 const promoted=read(other,{...library,...match})
 assert.deepEqual(promoted.events.map(x=>x.id),['R_21','B_example'])
}
const namedSql=store()
send(namedSql,packet('45',named),packet('46',{...named,c:['BR']}))
assert.equal(read(namedSql).events.length,1)
assert.deepEqual(read(namedSql,library).events,library.events)
assert.deepEqual(read(namedSql,{...library,events:[{...library.events[0],org:'Different Bank'}],
 articles:[{id:'B_example',link:ref+'?utm_source=wire',date:base.created}]}).events.length,1)
const china=store()
const story={...chinaPayments,coverage:'Feed',cat:'Theft',c:['CN'],date:'2026-12-26',confidence:'Reported',verified:false,aggregate:true,backfill:true,websiteOnly:true}
send(china,packet([...chinaPaymentPosts][0]),packet('70',{...incident,c:['CN'],scope:'50 firms',sig:signature('Payment providers hit in China')}))
assert.deepEqual(read(china,{...base,events:[story]}).events,[story])
const verdicts=[],ledger=store()
assert.equal(recordReported(ledger,[packet('11'),packet('11'),packet('13',{...incident,sig:[]}),packet('11',null,'12'),null],now,verdicts),true)
assert.deepEqual(verdicts.map(r=>r.status),['accepted','unchanged','invalid','withdrawn','invalid'])
assert.deepEqual(verdicts[3],{root:'11',post:'12',status:'withdrawn'})
assert.equal(read(ledger).events.length,0)

// One campaign, reported as both payments and fintech. Another count or
// market remains distinct, even in a story with the same publication date.
const activities=store(),chinaReport={...incident,c:['CN'],sector:'Fintech',scope:'50 firms',title:'AI-assisted attack reported against more than 50 firms'}
send(activities,packet('71',chinaReport),packet('72',{...chinaReport,c:['BR']}),packet('73',{...chinaReport,scope:'51 firms'}))
assert.deepEqual(read(activities,{...base,events:[story]}).events.map(r=>r.id),['R_73','R_72',story.id])
const histories=store()
const bank={...incident,org:'International Bank of Tajikistan',c:['TJ'],scope:'',sector:'Bank',title:'International Bank of Tajikistan hit by cyberattacks',sig:[1]}
send(histories,packet('74',bank),packet('75',{...bank,cat:'Disruption',sig:[2],title:'International Bank of Tajikistan restricted services after a cyberattack.'}))
assert.equal(read(histories).events.length,1)
const namedDisruption={...bank,cat:'Disruption',title:'Bank temporarily offline after cyberattack.'}
send(histories,packet('76',{...namedDisruption,cat:'Data breach'},'76','74'))
assert.equal(read(histories).events.length,2,'different category must not merge on group ID alone')
const older={...library.events[0],org:bank.org,c:['TJ'],date:'2026-12-23',cat:'Disruption'}
assert.deepEqual(read(histories,{...base,events:[older]}).events.map(r=>r.id),['R_76',older.id])
const distinct=store()
send(distinct,packet('80',named),packet('81',{...named,org:'Other Bank'}))
assert.equal(read(distinct).events.length,2,'a shared link cannot merge different targets')

// Simulate rows already stored by the previous version. A read is enough
// to repair the count, and retraction of a source still removes its data.
const past=store()
function previous(id,body){
 const {published,...data}=body
 past.exec('INSERT INTO site_sources VALUES(?,?,?,?,?,?)',id,id,id,'R_'+id,published,JSON.stringify(data))
}
const parent='2137043169510564096',subsidiary='2137074211193802829'
const jio={...bank,c:[],sector:'Financial services',org:'Jio Financial Services',cat:'Theft',title:'Jio Financial Services said a software compromise led to unauthorized transfers at Jio Payments Bank.'}
const lender={...jio,org:'Jio Payments Bank',c:['IN'],cat:'Intrusion',title:'Jio Payments Bank lost funds after a third-party software compromise.'}
previous(parent,jio)
previous(subsidiary,lender)
previous('2136979991065661535',{...jio,org:'Coinbase',title:'Coinbase theft',c:['IN','SE','FR']})
previous('2137080389705531802',{...incident,scope:'7 banks',c:['IN']})
past.exec('INSERT INTO site_revision VALUES(1,?)',now)
assert.equal(read(past).events.length,1)
const [vendor]=read(past).events
assert.equal(vendor.id,'R_'+parent)
assert.equal(vendor.org,'Jio Payments Bank')
assert.deepEqual(vendor.c,['IN'])
assert.equal(read(past).articles.length,2)
send(past,packet('82',lender))
assert.equal(read(past).events.length,1,'next matching report must join the repaired case')
send(past,packet('83',{...jio,title:'A theft of equipment was reported at Jio Financial Services.'}))
assert.equal(read(past).events.length,2,'the parent is independent outside the vendor incident')
send(past,packet('82',null,'84'),packet(subsidiary,null,String(BigInt(subsidiary)+1n)))
assert.deepEqual(read(past).events.find(e=>e.id===vendor.id).c,[])
assert.equal(past.exec('SELECT COUNT(*) n FROM site_sources').toArray()[0].n,6)
console.log('Reported cases passed: no location, scope matching, edits, replays, APIs and reconciliation.')


// Exercise both sides of the service binding. The website-only decision must
// not enter the publication or corroboration queues.
import {initLeads,ingest} from './monitor/x-leads.mjs'
import {initRelay,flush} from './monitor/relay.mjs'
const monitor=store(),website=store()
initLeads(monitor)
initRelay(monitor)
const sent=[],desk={sql:monitor,env:{ALERTS:{async accept(items,evidence,mentions,extra,sites){
 sent.push({items,evidence,mentions,extra,sites})
 recordReported(website,sites)
 return {ack:items.map(i=>i.gid),sites:true,privateReady:true,groupReady:true,received:true,mentions:true}
}}}}
const instant=Date.now()-2000
const wire=async(n,decision,text,root=n)=>{
 const id=String((BigInt(instant+n)-1288834974657n)<<22n)
 const first=String((BigInt(instant+root)-1288834974657n)<<22n)
 const data={id,author_id:String(99+n),text,created_at:new Date(instant+n).toISOString(),edit_history_tweet_ids:[first,id]}
 ingest(monitor,{data,matching_rules:[{tag:n===1?'k2t.by.WatcherGuru':'k2t.bankwire'}]},Date.now(),decision)
 await flush(desk)
}
await wire(1,'SITE','Hackers used AI to target corporate settlement accounts at more than 50 payment firms.')
assert.equal(sent[0].sites.length,1)
assert.equal(sent[0].items.length+sent[0].evidence.length+sent[0].mentions.length+sent[0].extra.length,0)
assert.equal(desk.relayState,'Both paired')
const anonymous=feedRows(read(website))
assert.equal(anonymous.length,1)
assert.deepEqual(anonymous[0].c,[])
assert.match(anonymous[0].title,/50 payment firms/)
await wire(2,'FINANCE','In China, hackers targeted over 50 payment providers with AI tools.')
const updated=feedRows(read(website))
assert.equal(updated.length,1)
assert.equal(updated[0].id,anonymous[0].id)
assert.equal(updated[0].reports.length,2)
assert.deepEqual(updated[0].c,['CN'])
await wire(3,'OTHER','Correction. The earlier report was about an exercise.',2)
assert.deepEqual(feedRows(read(website))[0].c,[])
await wire(4,'OTHER','Correction. The story has been retracted.',1)
assert.equal(feedRows(read(website)).length,0)
console.log('Kratos to website relay passed: location-free report, repeat, new geography and corrections.')
{
 const sql=store(),root='2137166997523702260'
 const site={...incident,org:'Crédit Mutuel Arkéa',sector:'Bank',c:['FR'],scope:'',title:'The police reported arrests in the Arkéa cyberattack.'}
 send(sql,packet(root,site))
 assert.equal(read(sql).events.length,1)
 const record={id:'B_arkea',org:site.org,c:['FR'],cat:'Intrusion',date:'2026-11-04',coverage:'Feed',money:['EUR',100000000],relatedX:['https://x.com/Moontok_ai/status/'+root]}
 assert.deepEqual(read(sql,{...base,events:[record]}).events,[record])
}
