// Copy is tied to reviewed archive IDs. Use the archive's date, location and
// source rather than assigning an old incident the current publication date.
import {historical} from './history.mjs'
import {flag} from './cyber-briefs.mjs'
import {publicSource} from './x-wire.mjs'
const copy=[
 ['tes','Attackers took £2.26 million from Tesco Bank current accounts in 2016, according to the UK financial regulator.','How quickly should a bank have to replace money stolen from your account?'],
 ['jp','In 2014, JPMorgan Chase disclosed a breach of contact data affecting an estimated 76 million households and 7 million small businesses. It found no evidence that account credentials were compromised.','How do you spot a fake bank call when the caller already knows your details?'],
 ['mal','Bank of Valletta suspended operations in 2019 after unauthorized transfers. The Times of Malta reported €13 million in transfers overseas.','What backup should a bank provide for people who need to pay for groceries that day?'],
 ['sk','In July 2009, seven South Korean banks experienced online banking delays and outages. The regulator found no illegal transfers or disclosure of private information.','When an app goes down, how soon should customers get an update on the safety of their money?'],
 ['co','In 2019, the US Justice Department announced an arrest over unauthorized access to Capital One credit application data.','How long should a bank keep your personal details after you apply for credit?'],
 ['cl','In 2020, a ransomware attack forced Chile’s BancoEstado to close branches.','Where should customers be able to get cash when their local branch has to close?'],
 ['bmo2','Canada’s privacy commissioner documented two separate online banking breaches at the Bank of Montreal in 2017.','What proof should customers see that a bank has fixed the problem after a breach?'],
 ['post','South Africa’s Parliament described a three-day cyber theft of 42 million rand at Postbank in 2012.','How quickly should a bank flag a suspicious transfer for human review?'],
 ['boi','Computerworld reported in 2007 that the Bank of India website distributed malware. The report did not establish access to customer accounts.','Where should customers turn for trusted updates when the bank’s own website is compromised?'],
 ['flag2','A December 2021 network breach interrupted operations at Flagstar Bank, according to a later SEC order.','What should banks tell customers in the first hour of a disruption?'],
 ['isl','In 2018, BankIslami suspended international payments after unauthorized transactions. Dawn reported that customer charges were reversed.','What support should a bank offer a customer stranded abroad without a working card?'],
 ['est','In 2007, cyberattacks disrupted online banking at Hansapank and SEB Eesti Ühispank in Estonia.','Who should cover late fees when an outage makes it impossible to pay on time?']
]
export function archiveCandidates(sql,end){
 const used=new Set(sql.exec("SELECT source FROM news_x WHERE incident LIKE 'history:%'").toArray().map(r=>r.source))
 for(const row of sql.exec('SELECT source FROM daily_archive').toArray())used.add(row.source)
 const items=[]
 for(const [key,body,closing] of copy){
  const record=historical.find(r=>r.id==='H_'+key)
  if(record?.confidence!=='Reviewed')continue
  const source=publicSource(record.links[0])
  if(!source||used.has(source))continue
  const cc=record.c[0],year=record.date.slice(0,4),plain=flag(cc)+' '+body
  const incident='history:'+record.id
  items.push({incident,subject:incident,kind:'history',phase:'history',source,cc,plain,
   text:plain+'\n\n'+source,original:plain,stamp:end,score:0,year,closing,archiveTitle:record.org+' · '+record.cat,
   art:{headline:year+' · '+record.org+' · '+record.cat}})
 }
 return items
}

// Prefer records reserved for the daily film. Rotate by last use across both
// schedules. A preview reads the same choice without consuming it.
const dailyOnly=[
 ['pac','In 2021, Pacific City Bank detected unusual network activity. Its SEC filing later said an outside party accessed or acquired data.','When should a bank warn customers about a possible data exposure?'],
 ['aus','In 2015, Reuters documented USD 12 million in fraudulent international transfers from Banco del Austro’s account. That figure describes transfers, not the final loss.','Who should be able to stop a suspicious transfer before the money leaves the bank?'],
 ['dd','The US Justice Department described recurring outages at US financial institutions during a denial-of-service campaign that began in 2011 and continued through 2013.','Which service should a bank keep available first when online banking goes down?'],
 ['cay','In 2019, Cayman National reported data theft affecting its bank and trust operations in the Isle of Man.','How quickly should a bank tell customers which records were exposed?']
]
export function dailyArchive(sql,end){
 const previous=sql.exec('SELECT day,source FROM daily_archive WHERE day<=? ORDER BY day',end).toArray()
 const last=new Map()
 for(const r of sql.exec("SELECT source,attempted FROM news_x WHERE incident LIKE 'history:%' AND attempted<?",end).toArray()){
  last.set(r.source,r.attempted)
 }
 for(const {day,source} of previous)last.set(source,Math.max(day,last.get(source)||0))
 const fixed=previous.find(r=>r.day===end)
 const choices=[]
 for(const [key,body,closing] of [...dailyOnly,...copy]){
  const record=historical.find(r=>r.id==='H_'+key)
  if(record?.confidence!=='Reviewed')continue
  const source=publicSource(record.links[0])
  if(!source||fixed&&fixed.source!==source)continue
  choices.push({record,source,body,closing,used:last.get(source)||0})
 }
 return choices.sort((a,b)=>a.used-b.used)[0]
}
