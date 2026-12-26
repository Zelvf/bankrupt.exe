import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {initScreen,screen,worthy} from './screen.mjs'
import {candidate,compose} from './editor.mjs'
import {classify,initLeads,ingest,privateGroups,reviewQueue} from './x-leads.mjs'
import {initRelay,flush} from './relay.mjs'
import {initAlerts,queueAlerts} from '../research-alerts.mjs'
import {initKratos,receiveMentions} from '../kratos-rank.mjs'
import {initNews} from '../news.mjs'
import {initVerification} from '../verification.mjs'
import {earlyCandidate,resolveAuthors} from '../early-x.mjs'
import {rankNews} from '../x-priority.mjs'
import {updatesForNews} from '../live-news.mjs'

globalThis.fetch=async()=>{throw Error('Network access forbidden in wire review test')}
const now=Date.now(),created_at=new Date(now-45000).toISOString()
const report='🇲🇾 ALERT: Malaysian bank CIMB has cut its default online transfer limit by 80% as cyberattacks spread.'
const summary='CIMB reportedly lowered its default online transfer limit by 80% in Malaysia.'
const draft=text=>JSON.stringify({label:'breaking',reason:'attribution',text})
const exact={tag:'k2t.by.BSCNews'},mixed={tag:'k2t.bankwire'}
const packet={data:{id:'2136680907277009266',author_id:'241',created_at,text:report},matching_rules:[mixed,exact]}
function store(...init){
 const db=new DatabaseSync(':memory:')
 const sql={exec(q,...args){
  if(q.includes(';')&&!args.length)return db.exec(q)
  const rows=db.prepare(q).all(...args)
  return {toArray:()=>rows}
 }}
 for(const setup of init)setup(sql)
 return sql
}
// Model responses and the private service binding are local. Keep the two
// databases separate so no test can read attribution from the wrong side.
async function deliver(p,verdict='INCIDENT'){
 const sql=store(initScreen,initLeads,initRelay)
 const receiver=store(initAlerts,initKratos,initNews,initVerification)
 const leads=[],evidence=[],mentions=[],prompts=[]
 const desk={sql,env:{AI:{async run(_,req){
  const input=JSON.parse(req.messages[1].content)
  prompts.push(input)
  return {response:input.decision?draft(summary):verdict}
 }},ALERTS:{async accept(items,observations,counts){
  leads.push(...items);evidence.push(...observations);mentions.push(...counts)
  return {ack:queueAlerts(receiver,items,now),mentions:receiveMentions(receiver,counts,now),
   privateReady:true,groupReady:true,received:true}
 }}}}
 const code=await screen(desk,p,now)
 const copy=worthy(code)?(await compose(desk.env.AI,p,code,now)).draft:null
 ingest(sql,p,now,code,copy)
 await flush(desk)
 assert.equal(desk.relayState,'Both paired')
 assert.deepEqual(evidence,[])
 const row=()=>receiver.exec('SELECT post,gid,body FROM research_alerts JOIN alert_copy USING(gid)').toArray()[0]
 return {sql,receiver,leads,mentions,prompts,code,row}
}
async function checkSource(result,original){
 const {receiver,row}=result
 const early=earlyCandidate(row(),now)
 assert.equal(early.bank,'CIMB')
 assert.equal(early.phase,'service')
 assert.equal(early.official,false)
 assert.equal(early.verifiedSource,original?'BSCNews':undefined)
 assert.match(early.plain,/default online transfer limit by 80%/)
 assert.doesNotMatch(early.plain,/attack|breach|outage/i)
 await rankNews({sql:receiver,env:{}},[early],now)
 assert.equal(early.score,original?85:70)
 assert.equal(early.urgent,original)
 assert.equal(early.urgentVideo,original)
 const [story]=updatesForNews(receiver,now)
 assert.equal(story.verifiedSource,'BSCNews')
 assert.equal(story.unconfirmed,true)
 assert.equal(story.cc,'MY')
 assert.equal(story.link,'https://x.com/BSCNews/status/'+packet.data.id)
 assert.match(story.title,/CIMB.*Transfer limits/)
}
{
 const result=await deliver(packet)
 assert.equal(result.code,'INCIDENT')
 assert.equal(result.prompts[0].source,'News account')
 assert.equal(result.leads.length,1)
 assert.equal(result.mentions.length,1)
 const [lead]=result.leads
 assert.equal(lead.original,true)
 assert.equal(lead.disclosure,undefined)
 assert.equal(lead.reporter,undefined)
 assert.equal(lead.lane,'Service notice')
 assert.equal(lead.copy.text,summary)
 await checkSource(result,true)
}
// The percentage must belong to the same limit change, not a URL, a
// different statistic or a value invented by the editor.
for(const [source,proposed] of [
 [report,summary.replace('80%','90%')],
 [report.replace('by 80%','to 80%'),summary],
 [report.replace('its default online transfer limit by 80%','its payment cap by 80% and default online transfer limit by 10%'),summary],
 [report.replace('default ',''),summary],
 [report.replace('by 80%','as fraud rose 80%'),summary],
 [report.replace('by 80%','')+' https://example.org/80',summary],
 [report,summary.replace('default ','')],
 [report,summary.replace('in Malaysia','following a cyberattack on the bank')]
]){
 const ai={async run(){return {response:draft(proposed)}}}
 const p={...packet,data:{...packet.data,text:source}}
 assert.equal((await compose(ai,p,'INCIDENT',now)).draft,null,source+' → '+proposed)
}
{
 const quote=await deliver({...packet,data:{...packet.data,referenced_tweets:[{id:'120',type:'quoted'}]}})
 assert.equal(quote.leads[0].original,undefined)
 await checkSource(quote,false)
 const spoof=await deliver({data:{...packet.data,text:'Via @BSCNews: '+report,author:{username:'BSCNews'}},
  matching_rules:[mixed,{tag:'k2t.by.BSCNewsNow'}]})
 assert.equal(spoof.leads[0].byline,undefined)
 assert.equal(spoof.leads[0].original,undefined)
 assert.equal(earlyCandidate(spoof.row(),now),undefined)
 assert.equal(updatesForNews(spoof.receiver,now)[0].verifiedSource,undefined)
 // A canonical permalink identifies the author but cannot establish originality.
 globalThis.fetch=async()=>Response.json({url:'https://x.com/BSCNews/status/'+packet.data.id,author_url:'https://x.com/BSCNews'})
 await resolveAuthors({sql:spoof.receiver},now)
 await checkSource(spoof,false)
}
{
 const id='2136680907277009267'
 const text='BIG RUMOR: Stripe hit by an AI-driven cyberattack with losses of $150 million.'
 const held=await deliver({data:{id,created_at,text,author:{username:'RKMTimes'}},matching_rules:[{tag:'k2t.firms'}]},'FINANCE')
 assert.equal(held.code,'UNCLEAR')
 assert.equal(held.prompts.length,1)
 assert.deepEqual(held.leads,[])
 assert.deepEqual(held.mentions,[])
 assert.equal(held.row(),undefined)
 assert.deepEqual(updatesForNews(held.receiver,now),[])
 const queue=reviewQueue(held.sql,now)
 assert.equal(queue.length,1)
 assert.equal(queue[0].target,'stripe')
 assert.equal(queue[0].sector,'Payment processor')
 assert.equal(queue[0].kind,'Cyber incident')
 assert.deepEqual(queue[0].links,['https://x.com/i/status/'+id])
 assert.doesNotMatch(JSON.stringify(queue),/150|million|BIG RUMOR|USD/i)
 assert.deepEqual(reviewQueue(held.sql,now+86400000),[])
 const lead=JSON.parse(held.sql.exec('SELECT body FROM x_leads WHERE post=?',id).toArray()[0].body)
 for(const field of ['copy','disclosure','money','observation'])assert.ok(!lead[field],field)
 assert.deepEqual(privateGroups(held.sql,now),[])
}
console.log('BSCNews transfer limits, exact attribution, original-only ranking and private rumor review passed.')
for(const [username,verified_type,uid,expected] of [
 ['WatcherGuru','blue','241','WatcherGuru'],
 ['CompanyNotice','business','241','CompanyNotice'],
 ['Regulator','government','241','Regulator'],
 ['Impostor','blue','241',undefined],
 ['QuotedCompany','business','900',undefined]
]){
 const result=await deliver({...packet,matching_rules:[mixed],includes:{users:[{id:uid,username,verified_type,verified:true}]}})
 const story=updatesForNews(result.receiver,now)[0]
 assert.equal(story.verifiedSource,expected)
 const early=earlyCandidate(result.row(),now)
 assert.equal(early?.verifiedSource,expected)
 if(expected){
  await rankNews({sql:result.receiver,env:{}},[early],now)
  assert.equal(early.score,85)
  assert.equal(early.urgentVideo,true)
 }
}
console.log('WatcherGuru, organization and government originals, mismatched IDs and blue-check exclusions passed.')

// Unlike cc (a national warning), these are report locations only. Drive
// actual ingest, private relay, receiver and public feed with no network.
import {reportPlaces,validPlaces} from '../report-places.mjs'
import {liveReports,reportMarkets} from '../reports.mjs'
import countries from '../public/countries.json' with {type:'json'}
import {xSignal} from '../verification.mjs'
for(const [input,expected] of [
 ['50 Chinese payment firms targeted', ['CN']],
 ['Banks across Tanzania disrupted', ['TZ']],
 ['Banks in Georgia and South Korea', ['GE','KR']],
 ['Banks in Chad report disruptions', ['TD']],
 ['Two Malaysian banks report a breach', ['MY']],
 ['Payments affected in the U.S. and the UK', ['US','GB']],
 ['🇯🇵 Some banks suspended payments', ['JP']],
 ['中國支付公司遭駭', ['CN']],
 ['日本の銀行', ['JP']],
 ['A new attack against Nigerian lenders 🇳🇬', ['NG']],
 ['Banks in Kenya and Uganda', ['KE','UG']],
 ['A French bank had a cyberattack', ['FR']],
 ['Attackers from Russia hit banks in Japan', ['JP']],
 ['🇨🇳 Chinese state-backed hackers disrupted Canadian banks', ['CA']],
 ['Indian banks targeted by North Korean hackers', ['IN']],
 ['China-linked group targets banks', []],
 ['Chinese hackers target banks in China', ['CN']],
 ['Hackers from 🇷🇺 attacked lenders in Kenya', ['KE']],
 ['New Jersey credit unions report outages', []],
 ['India Today reports a hack. @Canada https://example.org/Germany Tell us more', []],
 ['Payments halted by unknown bank', []]
])assert.deepEqual(reportPlaces(input),expected,input)
assert.deepEqual(validPlaces([['CN'],'UK','GB','FR','GB','__proto__','ZZ','cn']),['GB','FR'])
{
 const sql=store(initLeads,initRelay)
 const receiver=store(initAlerts,initKratos,initNews,initVerification)
 const incoming=[]
 const desk={sql,env:{ALERTS:{async accept(items,evidence){
  incoming.push(...items)
  assert.equal(evidence.length,0)
  for(const item of items)assert.equal(xSignal(receiver,item,now),false)
  return {ack:queueAlerts(receiver,items,now),privateReady:true,groupReady:true,received:true,mentions:true}
 }}}}
 const send=(id,text,code,copy)=>ingest(sql,{data:{id,created_at,text:'truncated',note_tweet:{text}}},now,code,copy?JSON.parse(draft(copy)):null)
 send('921','Hackers hit dozens of Chinese payment firms. INTERNAL_TOKEN','FINANCE')
 send('922','A cyberattack knocked banks offline in Kenya and Uganda.','INCIDENT','Several banks reportedly suspended online transfers after a cyberattack.')
 send('923','An unnamed bank was attacked by Russian hackers.','INCIDENT','A bank reportedly faced a cyberattack.')
 send('924','An unrelated movie about hacking in India.','OPINION')
 send('925','Several banks in Portugal suffered a cyberattack.','INCIDENT','Banks in Portugal reportedly experienced a cyberattack.')
 send('926','A breach in Chile is possible someday.','UNCLEAR')
 await flush(desk)
 assert.equal(incoming.length,4)
 assert.ok(!JSON.stringify(incoming).includes('INTERNAL_TOKEN'))
 assert.deepEqual(incoming.find(i=>i.post==='921').reportCountries,['CN'])
 assert.ok(!incoming.some(i=>i.cc))
 // Existing summaries must also gain pins without replay or re-publication.
 receiver.exec("UPDATE alert_copy SET body=json_remove(body,'$.reportCountries') WHERE gid='925'")
 const updates=updatesForNews(receiver,now)
 assert.equal(updates.length,4)
 const find=id=>updates.find(u=>u.link.endsWith('/'+id))
 assert.equal(find(921).cc,'CN')
 assert.equal(find(921).unconfirmed,true)
 assert.equal(find(921).bank,undefined)
 assert.match(find(921).title,/Payment processor/)
 assert.doesNotMatch(JSON.stringify(updates),/national cyber|INTERNAL_TOKEN|reportCountries.*truncated/i)
 assert.deepEqual(reportMarkets(find(922)),['KE','UG'])
 assert.equal(find(923).cc,undefined)
 assert.equal(find(925).cc,'PT')
 const filter=f=>liveReports([find(922),find(922)],[],f,countries,{},false,now).filter(p=>p.link===find(922).link)
 for(const country of ['KE','UG'])assert.equal(filter({country}).length,1)
 assert.equal(filter({q:'Uganda'}).length,1)
 assert.equal(filter({region:'Africa'}).length,1)
 assert.equal(filter({country:'CN'}).length,0)
 assert.equal(filter({banks:true}).length,0)
 assert.equal(updatesForNews(receiver,now+86400001).length,0)
 assert.equal(receiver.exec('SELECT * FROM v_cases').toArray().length,0)
}
console.log('Raw country tags, fallback copy, multi-country search, geography-only reports, actor exclusions and expiration passed.')

// Simulate a fresh dispatch of the BSCNews arrest example. The private
// editor in deliver() supplies unrelated copy, forcing the grounded fallback.
{
 const text='🇮🇳 HACK ARRESTS: Indian police arrested five more people yesterday over a ₹13.96 crore (about $1.5M) cyber heist at Central Bank of India. Hackers got into the bank’s system in October and move…'
 const p={...packet,data:{...packet.data,id:'2136909159971082320',text}}
 const update=await deliver(p,'UPDATE')
 const lead=update.leads[0]
 assert.equal(lead.bank,'Central Bank of India')
 assert.equal(lead.edited,true)
 assert.equal(lead.copy.label,'update')
 assert.equal(lead.copy.text,'Police in India reportedly made five more arrests in the ₹13.96 crore cyber heist at Central Bank of India.')
 assert.equal(earlyCandidate(update.row(),now).trustedOriginal,true)
 assert.equal(update.receiver.exec("SELECT count(*) AS n FROM urgent_copy WHERE post=?",p.data.id).toArray()[0].n,1)
 const msg=lead.copy.text
 const edit=s=>candidate(draft(s),text,'UPDATE','',now-1000,now)
 assert.equal(edit(msg)?.text,msg)
 assert.ok(edit(msg.replace('five','5')))
 for(const s of [msg.replace('Central ',''),msg.replace('Central ','Union '),msg.replace('five','7'),
  msg.replace('five','six'),msg.replace(' more',''),msg.replace('13.96','13.69'),msg.replace('crore','lakh'),
  msg.replace('arrests','arrests yesterday'),msg.replace('arrests','arrests today')])assert.ok(!edit(s),s)
 const failed={run:async()=>{throw Error('No reviewed draft')}}
 const getCopy=async data=>(await compose(failed,data,'UPDATE',now)).draft
 assert.deepEqual(await getCopy(p),lead.copy)
 assert.equal(await getCopy({...p,matching_rules:[mixed]}),null)
 assert.equal(await getCopy({...p,data:{...p.data,referenced_tweets:[{type:'quoted'}]}}),null)
 assert.equal(await getCopy({...p,data:{...p.data,text:text+' Correction: Police denied the arrests.'}}),null)
 for(const bank of ['Central Bank of India','State Bank of India','Union Bank of India','Reserve Bank of India','Bank of India']){
  const record={...p,data:{...p.data,text:text.replace('Central Bank of India',bank)}}
  assert.equal(classify(record).bank,bank)
  const sql=store(initLeads)
  ingest(sql,record,now,'UPDATE')
  const stored=JSON.parse(sql.exec('SELECT body FROM x_leads').toArray()[0].body)
  assert.deepEqual(stored.event.institutions,[bank])
 }
}
console.log('Trusted arrest update, amount, timing, full bank name, qualifier, quote exclusion and urgent relay passed.')
