import {spectatorRule} from './spectator.mjs'
import {exclude} from './recovery.mjs'
import {bankRules} from '../bank-coverage.mjs'
import {financeRules} from '../finance-coverage.mjs'
// Read access requires a separate grant and a single persistent claim.
const officials=[
 ['MyMaybank','Maybank'],['AskCiti','Citibank'],['BankofAmerica','Bank of America'],
 ['HSBC_UK','HSBC'],['BarclaysUKHelp','Barclays'],['AskNationwide','Nationwide'],
 ['CommBank','Commonwealth Bank'],['Westpac','Westpac'],['HDFCBank_Cares','HDFC Bank'],
 ['TheOfficialSBI','State Bank of India'],['ZenithBank','Zenith Bank']
]
export const bankAccounts=new Map([...officials,['SaraswatBank','Saraswat Bank']])
// A verified matching rule or the expanded author with the exact author ID.
// Names in the post, display names and authors of quoted posts are ignored.
export function bankAuthor(packet){
 const d=packet.data
 const tag=packet.matching_rules?.find(r=>r.tag?.startsWith('k2t.notice.')&&bankAccounts.has(r.tag.slice(11)))?.tag.slice(11)
 const username=d.author_id&&packet.includes?.users?.find(u=>u.id===d.author_id)?.username
 if(username)return [...bankAccounts.keys()].find(k=>k.toLowerCase()===username.toLowerCase()&&(!tag||tag===k))
 return tag
}
const saraswat=['notice.SaraswatBank','from:SaraswatBank ("cyber incident" OR "security incident" OR cyberattack OR "data breach" OR "digital channels" OR "internet banking" OR outage OR precautionary)']
import {trustedHandles} from '../source-identity.mjs'
const bylines=trustedHandles.filter(name=>name!=='BSCNews').map(name=>['by.'+name,'from:'+name+' (cyberattack OR cyberattacks OR "cyber attack" OR "data breach" OR ransomware OR hacked OR "data leak" OR "security incident" OR "bank transfers" OR "bank hack" OR "bank outage" OR "banking outage" OR "interbank payments" OR "cyber incident" OR "payment disruption" OR "unauthorized transfers")'])
// Monitor banking reports only. This is a source filter, never bank confirmation.
const darkWeb=['darkweb','from:DarkWebInformer (bank OR banks OR banking OR "credit union" OR "credit unions" OR "payment processor" OR "payment network" OR "financial institution" OR "financial institutions" OR "credit card issuer" OR "digital lender" OR "savings and loan" OR banco OR banque OR HSBC OR Barclays OR Citibank OR Santander OR JPMorgan OR Maybank OR Sberbank)']
const networks=['networks','(from:MarioNawfal OR "interbank payment" OR "interbank payments" OR "payment network" OR "payments network" OR "payment switch" OR "interbank network" OR "clearing house" OR "ΔΙΑΣ") (cyberattack OR cyberattacks OR "cyber attack" OR ransomware OR hacked OR "data breach" OR "data leak" OR "security incident" OR κυβερνοεπίθεση)']
const primary=officials.map(([handle])=>['notice.'+handle,'from:'+handle+' ("security incident" OR "cyber incidents" OR cyberattack OR precautionary OR "temporary unavailability" OR "security precaution" OR gangguan OR keselamatan OR #MBBAlert)'])
const local=[
 ['fr','(banque OR banques OR Arkéa OR Arkea OR "Crédit Mutuel") (cyberattaque OR piratage OR cyberbraquage OR "opérations frauduleuses" OR "virements suspendus")'],
 ['follow','(Arkéa OR Arkea OR "Crédit Mutuel") (préjudice OR "mis en examen" OR "mises en examen" OR parquet OR recovered OR losses)'],
 ['es-pt','(banco OR bancos OR BBVA OR Santander) (ciberataque OR "ataque cibernético" OR "filtración de datos" OR "vazamento de dados" OR ransomware)'],
 ['de','(Bank OR Banken OR Commerzbank) (Cyberangriff OR Hackerangriff OR Datenleck)'],
 ['ms','(bank OR perbankan OR Maybank2u) ("serangan siber" OR "insiden siber" OR "kebocoran data")'],
 ['asia','(銀行 OR 银行) (サイバー攻撃 OR 情報漏洩 OR 網路攻擊 OR 网络攻击 OR 数据泄露)'],
 ['news','(from:RFI OR from:ladepechedumidi OR from:le20hfrancetele OR from:BleepinComputer OR from:SecurityWeek OR from:TheRecord_Media OR from:DataBreachesNet) (bank OR banks OR banking OR banque OR Arkéa OR Arkea) (cyberattaque OR piratage OR cyberattack OR hacked OR ransomware OR breach OR heist)']
]
const extra=[
 ['ai','(bank OR banks OR banking OR ATM) (AI OR "artificial intelligence" OR deepfake) (disruption OR outage OR cyberattack OR cyberattacks OR breach OR fraud)'],
 ['context','(banks OR banking) ("heightened alert" OR "cash on hand" OR "data leaks" OR "disclosed cyberattacks" OR "emergency cash")'],
 ['watch','(from:Kalshi OR from:Polymarket OR from:coinbureau OR from:BRICSinfo OR from:LeadingReport OR from:DSBatten) (cybersecurity OR "encryption standards" OR "digital heist" OR cyberattack OR cyberattacks OR ransomware)']
]
// A widespread loss of access need not mention an attack or transfer freeze.
const access=['access',`(bank OR banks OR banking OR Chase OR "Wells Fargo" OR BofA OR HSBC OR Barclays OR Santander OR Citibank OR JPMorgan OR HDFC OR Maybank) (customers OR clients OR users OR "account holders" OR depositors OR thousands OR hundreds OR millions OR widespread OR nationwide OR "multiple banks" OR "several banks") ("cannot access" OR "can not access" OR "can't access" OR "unable to access" OR "lost access" OR "locked out" OR "cannot log in" OR "can't log in" OR "unable to log in" OR "cannot login" OR "unable to login" OR "cannot sign in" OR "can't sign in" OR "unable to sign in" OR "login issues" OR "login problems" OR "app down" OR "banking down" OR "banking unavailable" OR outage OR outages) lang:en`]
// Keep this source-specific query under 512 characters including exclusions.
// The shared bankwire filter also matches AimInvestments and cannot prove authorship.
const bscNews=['by.BSCNews','from:BSCNews (cyberattack OR cyberattacks OR "cyber attack" OR "cyber incident" OR "security incident" OR breach OR "data leak" OR ransomware OR hacked OR hackers OR hack OR exploit OR exploited OR drained OR stolen OR "unauthorized access" OR heist OR outage OR "bank run" OR "bank fraud" OR ((transfer OR transfers OR payments OR withdrawals OR deposits) (limit OR limits OR restrictions OR restricted OR suspended OR paused OR halted OR blocked OR frozen)))']
// Catch campaigns that identify a sector instead of naming any firm or bank.
const paymentScope=['paymentscope','("payment firms" OR "payment companies" OR "payment providers" OR "payment processors" OR "payment platforms" OR "settlement accounts" OR "settlement account") (hackers OR hacking OR hacked OR cyberattack OR cyberattacks OR "cyber attack" OR "data breach" OR ransomware OR "unauthorized transfers" OR "unauthorised transfers" OR ((AI OR "artificial intelligence") (attack OR attacks OR targeted)))']
export function rules(profile){
 if(!['pilot','extended'].includes(profile))throw Error('Unknown rule profile')
 return [...primary,...local,...financeRules,...bankRules,spectatorRule,networks,...bylines,darkWeb,access,bscNews,paymentScope,saraswat,...(profile==='extended'?extra:[])].map(([tag,value])=>({tag:'k2t.'+tag,value:value+exclude+' -is:retweet -is:reply'}))
}
export function credentialReady(env){
 return typeof env.X_STREAM_BEARER==='string'&&/^[A-Za-z0-9%_.~+\/=-]{45,768}$/.test(env.X_STREAM_BEARER)
}
// Created by the local approval check only after an explicit, scoped X decision.
// The credential, an OAuth grant or legacy X_WATCH flags cannot authorize reads.
// A separately authorized increase never changes the original grant timestamp.
export function deliveryLimit(env){
 if(env.KRATOS_LIMIT!=='33775359:USD5:1000')return 200
 // The approved extension belongs to this continuous run only. Reapplying
 // the setting cannot increment the ceiling or restart the cumulative meter.
 const start=env.KRATOS_CONTINUOUS_FROM
 if(!/^[1-9]\d{12}$/.test(start)||env.KRATOS_EXTENSION!=='33775359:USD25:5000:'+start)return 1000
 // Ongoing billing requires a separate opt-in for this continuous run.
 return env.KRATOS_ONGOING==='33775359:ongoing:'+start?Infinity:6000
}
export function settings(env,now=Date.now()){
 if(!credentialReady(env)||!env.X_OWNER_KEY||!env.X_PILOT_APPROVAL)return null
 let a
 try{a=JSON.parse(env.X_PILOT_APPROVAL)}catch{return null}
 if(a?.app!=='33775359'||a.decision!=='verified-filtered-stream-pilot'||a.cap!==200||
    a.profile!=='pilot'||!Number.isSafeInteger(a.issued)||a.issued>now)return null
 // Only extend the configured existing claim. A stale grant cannot start a new run.
 const start=Number(env.KRATOS_CONTINUOUS_FROM)
 const continuousFrom=Number.isSafeInteger(start)&&start>=a.issued&&start-a.issued<900000&&start<=now?start:null
 if(!continuousFrom&&now-a.issued>=86400000+900000)return null
 return {issued:a.issued,cap:deliveryLimit(env),profile:'pilot',continuousFrom}
}
