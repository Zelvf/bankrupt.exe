import assert from 'node:assert/strict'
import {liveReports,diasReport,sourceId,linkArticles,reportMarkets} from './reports.mjs'
const now=Date.parse('2026-12-25T00:00:00Z')
const C={GR:['Greece','Europe'],IN:['India','Asia']}
const one={date:new Date(now-20000).toISOString(),social:true,source:'X',link:'https://x.com/i/status/1234567',cc:'IN',title:'Sample bank · Update'}
const other={...one,link:'https://x.com/source/status/5432100000',date:new Date(now-10000).toISOString()}
const report={title:'Early coverage',date:new Date(now-15000).toISOString(),source:'Example',link:'https://example.org/story?utm_source=rss',unconfirmed:true}
const rows=[one,other,{...one,link:'https://x.com/source/status/1234567?s=20'},report,
 {...one,link:'javascript:alert(1)'},{...one,date:new Date(now+1).toISOString(),link:'https://x.com/i/status/458'},
 {...one,link:diasReport.references[2].link},{...one,date:new Date(now-86400000).toISOString(),link:'https://x.com/i/status/825'}]
const read=(filters={},published=[],date=now)=>liveReports(rows,published,filters,C,{country:'Country',region:'Region',actor:'Actor'},false,date)
assert.deepEqual(read().map(p=>p.link),[other.link,report.link,diasReport.link])
assert.equal(read()[0].also.length,1)
assert.equal(read()[0].unconfirmed,true)
assert.equal(read({q:'Greece'})[0].cc,'GR')
assert.equal(read({q:'MarioNawfal'}).length,1)
assert.equal(read({region:'Asia'}).length,1)
assert.equal(read({actor:'Other'}).length,0)
assert.equal(read({country:'IN'},[one]).at(0).also.length,0)
assert.equal(read({},[{link:'https://example.org/story'}]).length,2)
assert.equal(read({},[],now+86400001).length,0)
assert.equal(sourceId('https://bad@example.com/a'),undefined)
assert.equal(sourceId('http://x.com/i/status/12'),undefined)
console.log('Time bounds, country and term filters, confirmed-link suppression, X post identity and grouped reporting passed.')

import {mergeCoverage,socialReports,foldHeadlines} from './reports.mjs'
import {reportTopic,coverageKey} from './report-topic.mjs'
const make=(id,title,extra={})=>({...one,link:'https://x.com/source/status/'+id,title,...extra})
const boi=make(201,'Bank of India · Payment disruption',{topic:'bankofindia:restriction'})
const seenAgain=make(202,'Bank of India · Data exposure',{topic:'bankofindia:exposure'})
const article={...report,title:'BOI pauses online payments after cyberattack'}
const roll=rows=>liveReports(rows,[],{},C,{},false,now).filter(p=>p.link!==diasReport.link)
const mixed=roll([boi,seenAgain,article,{...article,link:'https://example.org/story'}])
assert.equal(mixed.length,1)
assert.equal(mixed[0].also.length,2)
assert.equal(socialReports(mixed)[0].also.length,1)
const verified={...article,id:'first',item:{org:'Bank of India'},date:new Date(now-36e5).toISOString(),link:'https://bank.example/notice',unconfirmed:false}
const combined=mergeCoverage([verified],mixed)
assert.equal(combined.length,1)
assert.equal(combined[0].also.length,3)
assert.equal(combined[0].link,verified.link)
assert.equal(combined[0].date,verified.date)
assert.equal(combined[0].unconfirmed,false)
assert.equal(mergeCoverage([verified,{...verified,id:'other',link:'https://bank.example/second'}],mixed).length,3)
assert.equal(mergeCoverage([{...verified,date:new Date(now-864e5*6).toISOString()}],mixed).length,2)
assert.equal(mergeCoverage([verified,{...verified,link:article.link,title:'Bank of India reports a breach'}],[]).length,1)
assert.equal(roll([boi,make(203,'Bank of India restored transfers'),make(204,'Bank of India denies a breach'),
 make(205,'State Bank of India · Cyber incident',{topic:boi.topic}),make(206,'CSB Bank · Cyber incident'),
 make(207,'Bank of India · Service recovery',{topic:'bankofindia:incident'}),
 make(208,'Bank of India raised its estimate to 300 victims'),make(209,'Police arrested suspects in Bank of India attack')]).length,7)
assert.equal(reportTopic('BankOfIndia suspended transfers'),'bankofindia:restriction')
assert.equal(reportTopic('CGD hit by a cyberattack'),'caixageraldedepositos:incident')
assert.equal(reportTopic('CSBBank reported a data leak'),'csbbank:exposure')
assert.equal(reportTopic('Bank of Baroda data leak'),'bankofbaroda:exposure')
assert.equal(reportTopic('インド銀行 suspended payments'),'bankofindia:restriction')
assert.equal(reportTopic('An unnamed Indian bank reported a breach'),undefined)
assert.equal(coverageKey(make(210,'Bank of India · Disruption',{topic:'accessbank:restriction'})),'bankofindia:incident')
const generic=roll([make(211,'Banking · Cyber incident'),make(212,'Banking · Cyber incident'),make(213,'Banking · Cyber incident',{cc:'GR'})])
assert.equal(generic.length,3)
const folders=foldHeadlines(generic)
assert.equal(folders.length,2)
assert.equal(folders[0].collection.length,1)
assert.equal(folders[0].also.length,0)
assert.equal(generic[0].collection,undefined)
console.log('Cross-source aliases, confirmed links, independent cases, updates and generic caption collections passed.')

{
 const item={id:'R_73001',reportedOnly:true,verified:false,confidence:'Reported',org:'Unnamed payment firms',unnamed:true,c:[],reports:[],links:[]}
 const first=make(73001,'Settlement accounts targeted',{id:item.id,cc:undefined})
 const latest=make(73002,'Payment providers face attacks',{id:item.id,cc:undefined,date:new Date(now-1000).toISOString()})
 const copy={...first,link:'https://twitter.com/i/web/status/73001?s=19'}
 item.links=[copy.link,latest.link,'https://example.org/statement','https://example.org/statement?utm_source=app']
 const news=linkArticles([item],[latest,first,copy])
 assert.equal(news.length,2)
 assert.deepEqual(item.reports.map(p=>p.link),[latest.link,first.link])
 assert.deepEqual(item.links,['https://example.org/statement'])
 const live=liveReports([copy,latest],news,{},C,{},false,now).filter(r=>r!==diasReport&&r.link!==diasReport.link)
 assert.equal(live.length,0)
 const all=mergeCoverage(news,live)
 const cases=mergeCoverage(news,[])
 for(const list of [all,cases,socialReports(all)]){
  assert.equal(list.length,1)
  assert.equal(list[0].id,item.id)
  assert.equal(list[0].label,'Reported')
  assert.equal(list[0].item.verified,false)
  assert.deepEqual(reportMarkets(list[0]),[])
  assert.deepEqual(list[0].also.map(p=>p.link),[first.link])
 }
 const located={...item,id:'R_74001',c:['IN','GR'],reports:[]}
 const country=make(74001,'Settlement accounts targeted',{cc:undefined,id:located.id})
 const both=mergeCoverage([...news,...linkArticles([located],[country])],[])
 assert.equal(both.length,2)
 assert.deepEqual(both.flatMap(reportMarkets),located.c)
 assert.equal(both[1].cc,'IN')
 assert.equal(foldHeadlines(both.map(r=>({...r,title:'Banking · Cyber incident',unconfirmed:true}))).length,2)
 console.log('Reported incidents retain location-free details, one case in each stream, distinct links and only supplied markets.')
}

import {background} from './report-history.mjs'
const checkAt=Date.parse('2026-12-25T13:50:00Z')
const lead={...one,cc:'CN',title:'China Merchants Bank · Data exposure',topic:'chinamerchantsbank:exposure',date:new Date(checkAt-1500).toISOString()}
const archiveNotes=liveReports([lead],[],{},C,{},true,checkAt,background)
const denied=archiveNotes.filter(p=>p.cc==='CN')
assert.equal(denied.length,1)
assert.equal(denied[0].label,'Bank denial')
assert.equal(denied[0].also[0].link,lead.link)
assert.equal(liveReports([],[],{q:'Credibom'},C,{},true,checkAt+10*86400000,background).length,1)
assert.equal(liveReports([],[],{q:'Credibom'},C,{},false,checkAt+10*86400000,background).length,0)
assert.equal(liveReports([],[],{},C,{},false,checkAt).some(p=>background.some(x=>p.link===x.link)),false)

{
const {incidentHeadline,broadCoverage}=await import('./feed-headline.mjs')
const lead={bank:'Bank of India',edited:1,draftLabel:'alert',reason:'attribution',summary:'Bank of India reportedly paused online transfers and blocked new payees.'}
const caption=incidentHeadline(lead,lead.bank)
assert.equal(caption,'Reports say Bank of India paused online transfers and blocked new payees')
assert.equal(incidentHeadline({...lead,edited:0},lead.bank),undefined)
assert.equal(incidentHeadline({...lead,summary:'A possible cyber incident involving Bank of India has been reported.'},lead.bank),undefined)
assert.equal(incidentHeadline({...lead,summary:'Bank of India reported a breach. Contact me for private details.'},lead.bank),undefined)
assert.match(incidentHeadline({...lead,lane:'Check claim',summary:'Bank of India denied that hackers had accessed customer accounts.'},lead.bank),/denied/)
assert.equal(incidentHeadline({...lead,summary:'The Bank of India reportedly paused online transfers and blocked new payees.'},lead.bank),caption)
assert.equal(incidentHeadline({...lead,summary:'The bank reportedly paused online transfers and blocked new payees.'},lead.bank),caption)
assert.equal(broadCoverage(lead,lead.bank),false)
assert.equal(broadCoverage({...lead,summary:'BOI reportedly halted all fund transfers as a precaution.'},lead.bank),false)
assert.equal(broadCoverage({...lead,summary:'State Bank of India paused online transfers.'},lead.bank),true)
assert.equal(broadCoverage({...lead,summary:'BoI customers in Ireland reported payment disruptions.'},lead.bank),true)
assert.equal(broadCoverage({...lead,summary:'Several banks including Bank of India and Bank of Baroda reported transfer issues.'},lead.bank),true)
assert.equal(broadCoverage({...lead,summary:'Cambodian banks limited interbank transfers.'},'Cambodian banks'),false)
assert.equal(broadCoverage({...lead,summary:'Banks in Bangladesh, Cambodia, India and Portugal reported outages.'},'Cambodian banks'),true)
assert.equal(broadCoverage({...lead,summary:'A ransomware attack affected sites in Rajasthan.'},lead.bank),true)
const newer=make(950,'Bank of India · Cyber incident',{topic:'bankofindia:incident',pendingDetails:true})
const detailed=make(951,boi.title,{topic:'bankofindia:restriction',headline:caption,date:new Date(now-60000).toISOString()})
const group=roll([newer,detailed])[0]
assert.equal(group.title,caption)
assert.equal(group.date,detailed.date)
assert.equal(group.also[0].link,newer.link)
console.log('Specific public headlines, privacy, denial scope and richer source selection passed.')

}
