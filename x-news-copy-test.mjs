import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {singleReport,roundup} from './x-roundup.mjs'
import {flag} from './cyber-briefs.mjs'
import {hasFigure,figureAlert} from './x-figures.mjs'
import {storyArt} from './art/story.mjs'
import {renderImage} from './art/render.mjs'
import {leadCard} from './art/lead-card.mjs'
import {formatDraft} from './draft-format.mjs'
import {rankNews} from './x-priority.mjs'
import {initPublication} from './x-publication.mjs'
import {DatabaseSync} from 'node:sqlite'
const now=Date.parse('2026-12-27T11:45Z')
const story=(cc,org,plain,score=85)=>({
 item:{cc,org,plain,score,phase:'incident',stamp:now-3000,source:'post:123'},
 text:'🚨 BREAKING '+flag(cc)+'\n\n'+plain
})
const french=story('FR','Crédit Mutuel Arkéa',"French police estimate nearly €100 million in losses at Crédit Mutuel Arkéa. Hackers targeted the bank's own accounts. Police reported multiple intrusions between July and December. The bank says customer funds were unaffected.")
const cy=story('CY','Bank of Cyprus','Reports say Bank of Cyprus suspended web banking, the Joey app and insurance apps after a suspected cyberattack.')
const low=story('DE','Example Bank','Example Bank lost €12 million in a cyberattack. It says customer deposits were unaffected.')
const {text,cover}=singleReport(french)
assert.match(text,/^🚨 BREAKING: FRENCH POLICE ESTIMATE NEARLY €100 MILLION.* 🚨\n\n🇫🇷 HACKERS TARGETED THE BANK'S OWN ACCOUNTS\.\n\nPolice reported/)
assert.equal(cover.amount,'€100M')
assert.equal(cover.qualifier,'NEARLY')
assert.equal(cover.institution,'Crédit Mutuel Arkéa')
const grouped=roundup([low,cy,french],now)
assert.deepEqual(grouped.art.cover,cover)
assert.deepEqual(grouped.art.codes,['FR','DE','CY'])
assert.deepEqual(grouped.art.cover.codes,['FR'])
assert.equal(grouped.art.service,undefined)
assert.ok(grouped.text.includes('Example Bank lost €12 million')&&grouped.text.includes('Bank of Cyprus')&&grouped.text.includes(cover.middle))
const noAmount=singleReport(cy)
assert.equal(noAmount.cover.amount,'')
assert.equal(noAmount.cover.event,'WEB BANKING SUSPENDED')
assert.match(noAmount.text,/OVER SUSPECTED CYBERATTACK 🚨\n\n🇨🇾 JOEY AND INSURANCE APPS ALSO SUSPENDED\./)
const wasm=await WebAssembly.compile(readFileSync('node_modules/@resvg/resvg-wasm/index_bg.wasm'))
for(const input of [cy,french,low]){
 const {text,cover}=singleReport(input)
 const graphic=storyArt(input.item,text,cover)
 const svg=leadCard(cover,graphic.stamp)
 assert.doesNotMatch(svg,/undefined|NaN|FINANCIAL REPORT|30 MINUTES|UNCONFIRMED/)
 const image=Buffer.from(await renderImage(wasm,graphic))
 assert.deepEqual([image.readUInt32BE(16),image.readUInt32BE(20)],[1600,800])
}
for(const sample of ['€100 million','USD 86,000,000','₹13.96 crore','604,000 USDC','80%','12,456 customers','50 Chinese payment companies','13 branches','379 senders and 360 recipients'])assert.ok(hasFigure(sample),sample)
for(const sample of ['12:30 UTC · 2026-12-27','Dec 27','ID 435457','Bank 3','https://example.org/100accounts','Transfer delays reported.'])assert.equal(hasFigure(sample),false,sample)
assert.ok(formatDraft({label:'alert',reason:'summary',text:'The bank reported a loss of $12 million in the cyberattack.'}))
assert.equal(formatDraft({label:'alert',reason:'summary',text:'The bank mentioned $TOKEN in its report on the incident.'}),null)
assert.equal(figureAlert({...french.item,stamp:now-3600000},now),false)
assert.equal(figureAlert({...low.item,kind:'verified',loss:'EUR 86,000,000'},now),true)
assert.equal(figureAlert({...cy.item,kind:'verified',customers:2200},now),true)
assert.equal(figureAlert({...low.item,plain:'The bank denied the claim of a €12M loss.'},now),false)
const db=new DatabaseSync(':memory:')
const sql={exec(q,...args){if(q.includes(';'))return db.exec(q);const rows=db.prepare(q).all(...args);return {toArray:()=>rows}}}
initPublication(sql)
const web={...low.item,kind:'verified',incident:'case:test',source:'https://example.org/link',loss:'EUR 12,000,000'}
const [ranked]=await rankNews({sql,env:{AI:{run:async()=>({response:'[35]'})}}},[web],now)
assert.equal(ranked.score,35)
assert.equal(ranked.urgent,true)
assert.equal(ranked.urgentFigure,true)
db.close()
console.log('Wide news artwork, selected story, linked lead, formatted captions and immediate figure eligibility passed.')

// Scope and principal must match. Never link to a source/status input,
// a failed or uncertain attempt, or the latest repeat of an estimate.
{
 const {figureFacts,estimateFor,storeEstimate}=await import('./x-estimates.mjs')
 const receipts=new DatabaseSync(':memory:')
 const sql={exec(q,...args){if(q.includes(';'))return receipts.exec(q);const rows=receipts.prepare(q).all(...args);return {toArray:()=>rows}}}
 initPublication(sql)
 const loss='Crédit Mutuel Arkéa reportedly lost nearly €100 million in a cyberattack.'
 const final='Crédit Mutuel Arkéa confirms a €98 million loss in the cyberattack.'
 const follow={phase:'scope',incident:'new',source:'post:125',stamp:now}
 const find=copy=>estimateFor(sql,figureFacts(follow,copy),follow,now)
 const save=(id,stamp,remote,state,body=loss)=>{
  const item={phase:'incident',source:'post:'+id,incident:'social:'+id,stamp}
  sql.exec('INSERT INTO news_x(incident,source,state,remote,attempted) VALUES(?,?,?,?,?)',item.incident,item.source,state,remote,stamp)
  storeEstimate(sql,figureFacts(item,body),item)
 }
 save('1',now-30000,'10','uncertain')
 save('2',now-20000,null,'sent')
 save('3',now-19000,'https://example.org','sent')
 assert.equal(find(final),undefined)
 save('4',now-18000,'9001','sent')
 save('5',now-14000,'9002','sent')
 assert.equal(find(final).remote,'9001')
 assert.equal(find(final.replace('98','100')).remote,'9001')
 for(const other of [final.replace('€','£'),final.replace('Crédit Mutuel Arkéa','Saraswat Bank'),final.replace('the cyberattack','a separate cyberattack'),loss,final.replace('confirms','estimates'),final.replace('confirms','denies'),final.replace('loss','refund')])assert.equal(find(other),undefined,other)
 const revised='Saraswat Bank confirms the data breach affected 12,652 customers.'
 save('6',now-28000,'9010','sent','Saraswat Bank estimates the data breach affected about 12,000 customers.')
 assert.equal(find(revised).remote,'9010')
 assert.equal(find(revised.replace('customers','records')),undefined)
 const link='https://example.org/news/revised-scope'
 const input=story('IN','Saraswat Bank',revised)
 const confirmed=singleReport({...input,item:{...input.item,source:link,estimateRemote:'9010'}})
 assert.ok(confirmed.text.includes(link))
 assert.ok(confirmed.text.endsWith('https://x.com/Bankruptexe/status/9010'))
 assert.equal(confirmed.cover.source,'example.org')
 receipts.close()
}
console.log('First sent receipt, currency and metric matching, failed receipts and source preservation passed.')

// Reproduce a sparse pair with a flag-only prefix and no country on the
// second source. A grouped post must never reuse another story's subject.
{
 const {bankPost}=await import('./x-flags.mjs')
 const {headline}=await import('./x-priority.mjs')
 const {reportText}=await import('./x-news-copy.mjs')
 const raw=(text,cc)=>{
  const plain='🚨 EARLY REPORT\n\n'+text
  const item={plain,text:plain,kind:'social',phase:'incident',stamp:now-3000,source:'post:123',art:{codes:cc?[cc]:[]}}
  return {item,text:bankPost(headline(item,now),{cc})}
 }
 const first=raw('DNB Finans reportedly said customer personal data was exposed in a data breach.','NO')
 const second=raw('UP Gramin Bank reportedly faced a cyberattack, according to a third-party report.')
 const pair=roundup([first,second],now)
 const [norway,india]=pair.text.split(/\n\n(?=🚨 BREAKING:)/u)
 assert.match(norway,/^🚨 BREAKING: DATA BREACH REPORTED AT DNB FINANS 🚨\n\n🇳🇴 CUSTOMER DATA MAY HAVE BEEN EXPOSED\.\n\nReports say DNB Finans disclosed the breach\.$/u)
 assert.match(india,/^🚨 BREAKING: CYBERATTACK REPORTED IN INDIA 🚨\n\n🇮🇳 UP GRAMIN BANK NAMED AS THE TARGET\.\n\nA third-party report says UP Gramin Bank faced a cyberattack\.$/u)
 assert.doesNotMatch(pair.text,/reportedly said|reports of a|🇳🇴 ·|🇮🇳 ·/iu)
 assert.equal(pair.art.cover.middle,'CUSTOMER DATA MAY HAVE BEEN EXPOSED.')
 assert.deepEqual(pair.art.codes,['NO','IN'])
 assert.ok(!JSON.stringify(pair.art).includes('Gramin'))
 const bare={item:first.item,text:'🚨 BREAKING 🇳🇴\n\nDNB Finans reportedly said customer personal data was exposed in a data breach.'}
 assert.equal(roundup([bare,second],now).text,pair.text)
 for(const suffix of ['The report is still undergoing verification.','We couldn’t verify it independently.','Independent verification is pending.']){
  const body='Example Bank reportedly paused transfers.'
  assert.equal(reportText(body+' '+suffix),body)
  assert.doesNotMatch(roundup([first,raw(body+' '+suffix)],now).text,/verif/i)
 }
 const three=raw('UP Gramin Bank reports a cyberattack. Digital services are under maintenance. The bank says it is working to protect customer data.','IN')
 const full=roundup([french,three],now)
 assert.ok(full.text.startsWith(singleReport(french).text+'\n\n'))
 assert.ok(full.text.endsWith('🚨 BREAKING: UP GRAMIN BANK REPORTS A CYBERATTACK 🚨\n\n🇮🇳 DIGITAL SERVICES ARE UNDER MAINTENANCE.\n\nThe bank says it is working to protect customer data.'))
 assert.deepEqual(full.art.cover,cover)
 console.log('Separate story blocks, impact text, sources and country flags passed.')
}

{
 const app=story('IN','Karur Vysya Bank','Karur Vysya Bank reportedly took its DLite app offline after suspicious activity from multiple IP addresses. The app is now back online.')
 const shop=story('LU','Central Bank of Luxembourg','Central Bank of Luxembourg reportedly took its online coin shop offline as a precaution after a supplier incident may have exposed customer data.')
 app.item.source='https://example.org/bank'
 shop.item.source='https://example.org/shop'
 const {art,text}=roundup([app,shop],now)
 assert.deepEqual(art.codes,['IN','LU'])
 assert.deepEqual(art.service.details,[
  {cc:'IN',institution:'Karur Vysya Bank',detail:'DLite app restored'},
  {cc:'LU',institution:'Central Bank of Luxembourg',detail:'Online coin shop suspended'}
 ])
 assert.match(text,/^🚨 BREAKING: SERVICE DISRUPTION ACROSS TWO COUNTRIES\. 🚨/)
 assert.doesNotMatch(text,/SERVICE SUSPENSION REPORTED|CRITICAL/)
 for(const row of [app,shop])assert.ok(text.includes(flag(row.item.cc)+' '+row.item.plain+'\n\n'+row.item.source))
 const outage=cc=>story(cc,'Example Bank','Example Bank reported a critical service outage.')
 assert.match(roundup([outage('IN'),outage('LU')],now).text,/CRITICAL SERVICE DISRUPTION ACROSS TWO COUNTRIES\./)
 for(const body of ['The bank denied a critical outage.','The bank warned of a possible outage.','The bank has restored payments.','The bank lost €100M in the outage.']){
  assert.equal(roundup([shop,story('IN','The bank',body)],now).art.service,undefined)
 }
 assert.deepEqual(roundup([app,shop,app],now).art.codes,['IN','LU'])
 console.log('Grouped interruption captions, incident-specific details and all country markers passed.')
}

{
 const draft={...cover,institution:'Test Bank',amount:'',qualifier:'',event:'SERVICE SUSPENSION REPORTED',middle:'Test Bank · Service disruption.'}
 const svg=leadCard(draft,'2026-12-27')
 assert.doesNotMatch(svg,/SERVICE SUSPENSION REPORTED|Service disruption|M56 650H1544/)
 assert.ok(svg.indexOf('id="redGlow"')<svg.indexOf('>ALERT<')&&svg.indexOf('>ALERT<')<svg.indexOf('id="bloomFront"'))
 const mixed=leadCard(grouped.art.cover,grouped.art.stamp,grouped.art)
 for(const country of ['France','Germany','Cyprus'])assert.ok(mixed.includes('>'+country+'<'))
 assert.match(mixed,/€100M/)
 assert.doesNotMatch(mixed,/€12M/)
 const png=Buffer.from(await renderImage(wasm,grouped.art))
 assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[1600,800])
 assert.ok(png.length<5000000)
 console.log('Corner beacon, distinct footer, all grouped pins and X upload dimensions passed.')
}
