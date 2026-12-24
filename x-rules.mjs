// No RPC toggles, public controls or environment-only activation.
export const releaseAllowsMonitoring=false
const officials=[
 ['MyMaybank','Maybank'],['AskCiti','Citibank'],['BankofAmerica','Bank of America'],
 ['HSBC_UK','HSBC'],['BarclaysUKHelp','Barclays'],['AskNationwide','Nationwide'],
 ['CommBank','Commonwealth Bank'],['Westpac','Westpac'],['HDFCBank_Cares','HDFC Bank'],
 ['TheOfficialSBI','State Bank of India'],['ZenithBank','Zenith Bank']
]
export const bankAccounts=new Map(officials)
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
 ['incident','(bank OR banks OR banking OR "credit union") ("digital heist" OR "cyber heist" OR cyberheist OR "data breach" OR "third-party IT provider" OR ransomware OR cyberattack OR "unauthorized transfers" OR "cyber attack")'],
 ['ai','(bank OR banks OR banking OR ATM) (AI OR "artificial intelligence" OR deepfake) (disruption OR outage OR cyberattack OR cyberattacks OR breach OR fraud)'],
 ['context','(banks OR banking) ("heightened alert" OR "cash on hand" OR "data leaks" OR "disclosed cyberattacks" OR "emergency cash")'],
 ['watch','(from:Kalshi OR from:Polymarket OR from:coinbureau OR from:BRICSinfo OR from:LeadingReport OR from:DSBatten) (cybersecurity OR "encryption standards" OR "digital heist" OR cyberattack OR cyberattacks OR ransomware)']
]
export function rules(profile){
 if(!['pilot','extended'].includes(profile))throw Error('Unknown rule profile')
 return [...primary,...local,...(profile==='extended'?extra:[])].map(([tag,value])=>({tag:'bxe.'+tag,value:value+' -is:retweet -from:Bankruptexe'}))
}
export function settings(env,now=Date.now()){
 if(!releaseAllowsMonitoring||env.X_WATCH_APPROVAL!=='approved'||
    !env.X_STREAM_BEARER||!env.X_OWNER_KEY||!['pilot','extended'].includes(env.X_WATCH_PROFILE))return null
 const from=Date.parse(env.X_WATCH_FROM),until=Date.parse(env.X_WATCH_UNTIL),cap=Number(env.X_WATCH_MAX_POSTS)
 if(!(from<=now&&now<until&&until-from<=86400000&&Number.isSafeInteger(cap)&&cap>0&&cap<=5000))return null
 return {from,until,cap,profile:env.X_WATCH_PROFILE}
}
