import {chinaPayments} from './china-payments.mjs'
import {banks} from './signals.mjs'
// Explicit bank targets in the fixed EuRepoC extract. For multi-target records,
// isolate the bank, not an unrelated first-listed victim or its country.
const reviewed=new Set('4092 4079 3989 3969 3785 3700 3642 3634 3585 3559 3467 3321 3160 3145 3134 2773 2725 2548 2469 2440 2433 2422 2362 2347 2297 2291 2286 2253 2151 2046 2027 2019 2015 1945 1835 1818 1797 1753 1653 1575 1511 1503 1437 1145 1144 1134 1056 923 911 906 902 842 817 770 769 752 576 502 442 200 177'.split(' ').map(n=>'E'+n))
const named={E3989:'Bank of Italy',E3785:'ICBC London',E3700:'Iranian banks',E3467:'Santander',E3134:'Crédit Agricole',E2440:'Pakistani public sector bank',E2433:'Russian bank',E2286:'Portuguese banks',E2151:'Israeli banks',E2027:'VTB Bank',E2019:'Mexican banks',E2015:'Petersburg Social Commercial Bank',E1753:'VTB Bank',E1575:'Ukrainian banks',E1511:'Ukrainian bank',E1144:'Cosmos Bank',E1056:'Far Eastern Bank',E911:'Polish banks',E177:'Citigroup'}
const location={E4092:['UG'],E2433:['RU'],E911:['PL']}
const institution=/\b(?:banks?|banco|banca|banque|banking institutions?|hsbc|barclays|citigroup|citibank|santander|jpmorgan(?: chase)?|jp morgan|wells fargo|capital one|bnp paribas|societe generale|unicredit|natwest|lloyds|standard chartered|scotiabank|gtbank|intesa sanpaolo|icbc|rabobank|raiffeisenbank|commerzbank)\b/i
const unrelated=/\b(?:food|blood|power|river|memory|gene|seed|organ|sperm|cell|tissue|word|question|subject|data|milk|eye|land|water|fuel|battery|bone marrow|community food)\s+banks?\b|\b(?:bank|banking)\s+(?:accounts?|cards?|details|information|credentials|software|vendors?|providers?|malware|trojans?|consultants?|suppliers?|partners?|regulators?|customers?|users?|technology|apps?|insurance)\b/i
const indirect=/\b(?:supplier|vendor|third[- ]party|service provider|contractor|food bank|blood bank|banking trojan|phishing (?:targets?|campaign)|impersonat\w*)\b/i
// A sector label alone cannot promote an unrelated case or change bank-only views.
const financialCases=new Map([
 ['F_nexi_20261221',['Nexi','Payment processor']],['F_paycenter_20261223',['PayCenter','Payment processor']],
 ['F_jaccs_20261207',['JACCS','Financial services']],['F_praemium_20261224',['Praemium','Investment platform']],
 ['F_hargreaves_20261209',['Hargreaves Lansdown','Investment platform']],
 ['F_coinbase_20261225',['Coinbase','Crypto exchange']],['F_dias_20261224',['DIAS','Payment network']],
 ['L37',['Fidelity UK','Investment platform']],['L3',['Voya Financial','Financial services']],
 ['L28',['Allstate','Insurance']],['L1',['Sompo','Insurance']]
])
const nonBankSectors=new Set([...financialCases.values()].map(([,sector])=>sector).concat('Payment processor','Brokerage','Fintech'))
export function isTracked(r){
 if(r?.reportedOnly)return r.reportedOnly===true&&/^R_[1-9]\d{0,21}$/.test(r.id)&&r.confidence==='Reported'&&
  r.coverage==='Feed'&&r.verified===false&&r.websiteOnly===true&&Array.isArray(r.c)
 // This country-level report has one original publication. Keep it separate
 // from corroborated financial cases and out of the bank-only dataset.
 if(r?.id===chinaPayments.id)return r.org===chinaPayments.org&&r.sector===chinaPayments.sector&&
  r.c?.length===1&&r.c[0]===chinaPayments.cc&&r.coverage==='Feed'&&r.confidence==='Reported'&&
  r.aggregate===true&&r.backfill===true&&r.websiteOnly===true&&r.verified===false
 // Two articles refer to one provider notice. Keep this a reported case.
 if(r?.id==='F_konfipay_20261223')return r.org==='konfipay'&&r.sector==='Payment processor'&&
  r.c?.length===1&&r.c[0]==='DE'&&r.coverage==='Feed'&&r.confidence==='Reported'&&
  r.backfill===true&&r.websiteOnly===true&&r.verified===false
 const entry=financialCases.get(r?.id)
 if(r?.financialReview&&r.verified&&r.websiteOnly&&r.coverage==='Feed'&&/^V[a-f0-9]{32}$/.test(r.id)&&nonBankSectors.has(r.sector)&&r.publishers>=2)return true
 return isBank(r)||!!(entry&&r.org===entry[0]&&r.sector===entry[1]&&r.verified&&r.websiteOnly)
}
export function isBank(r){
 if(!r||r.reportedOnly||r.id===chinaPayments.id||financialCases.has(r.id)||nonBankSectors.has(r.sector))return false
 if(r.verified===true&&r.coverage==='Feed')return true
 if(r.coverage==='Archive')return reviewed.has(r.id)||r.id.startsWith('H_')
 if(r.id.startsWith('B_')||r.id==='L27')return true // DataBreaches explicitly identifies targeted banks.
 const org=(r.org||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 if((!institution.test(org)&&!banks.some(([name])=>name===r.org))||unrelated.test(org)||indirect.test(r.title))return false
 if(/\b(?:customers?|clients?|depositors?|users?|employees?|subsidiary|bank accounts?|payment processor|retailer|school|hospital|university|insurer|fintech)\b/i.test(org))return false
 if(/\b(?:bank|hsbc|santander|barclays|citibank)(?:['’]s)?\s+(?:customers?|users?|clients?|accounts?)\s+(?:hit|hacked|targeted|attacked|fall|lose|suffer)/i.test(r.title))return false
 return true
}
export function bankTarget(r){
 return {...r,org:named[r.id]||r.org,c:location[r.id]||r.c}
}
export function bankAlerts(all,limit=3){
 return all.filter(r=>isTracked(r)&&r.date).map(item=>{
 const first=item.coverage==='Feed'?item.reports.at(-1):null
 return {item,id:item.id,title:first?.title||item.title,date:first?.date,sortDate:first?.date||item.date}
 }).sort((a,b)=>b.sortDate.localeCompare(a.sortDate)||a.id.localeCompare(b.id)).slice(0,limit)
}
