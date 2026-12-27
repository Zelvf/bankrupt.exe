// Shared with the independent read-only X listener. Every result is a lead
// for screening. A transfer suspension alone does not establish an attack.
export const bankSources=['BSCNews','AimInvestments']
// Long names must be in the shared intake and receiver directories. Otherwise
// the shorter "Bank of India" alias wins before the story matcher sees them.
export const researchBanks=[
 ['TN CyberTech Bank','ZW'],
 ['Central Bank of India','IN'],['Union Bank of India','IN'],['Reserve Bank of India','IN'],
 ['CIMB Niaga','ID'],['CIMB Thai','TH'],['CIMB Philippines','PH'],['CIMB Singapore','SG'],['CIMB','MY'],
 ['CSB Bank','IN','Catholic Syrian Bank'],['China Merchants Bank','CN','招商银行','招商銀行']]
const target='(bank OR banks OR banking OR "credit union" OR "credit unions" OR "building society" OR HSBC OR Citibank OR Barclays OR Santander OR JPMorgan OR "Wells Fargo" OR "Standard Chartered" OR "BNP Paribas" OR BBVA OR ICBC OR Commerzbank OR Maybank OR Westpac OR "Deutsche Bank" OR "Goldman Sachs")'
const attack='(cyberattack OR cyberattacks OR "cyber attack" OR "cyber attacks" OR "cyber incident" OR "cyber incidents" OR "cybersecurity incident" OR "security breach" OR "security incident" OR "data breach" OR "data breaches" OR "data leak" OR "digital heist" OR "cyber heist" OR cyberheist OR "third-party IT provider" OR ransomware OR "hackers stole" OR "hackers broke into" OR "bank hack" OR "bank suffers hack" OR "hackers breached" OR "hackers targeted" OR "hacked into" OR "bank hacked" OR "bank was hacked" OR "bank has been hacked" OR "unauthorised access" OR "unauthorized access" OR "DDoS attack")'
const impact='("suspended transfers" OR "suspended online transfers" OR "suspended money transfers" OR "suspended fund transfers" OR "suspended funds transfers" OR "suspended online money transfers" OR "suspended online fund transfers" OR "suspended online funds transfers" OR "transfers suspended" OR "transfers halted" OR "paused transfers" OR "halted online transfers" OR "halted transfers" OR "suspended digital banking" OR "suspended internet banking" OR "unauthorised transactions" OR "unauthorized transactions" OR "unauthorised transfers" OR "unauthorized transfers")'
const wire='('+bankSources.map(name=>'from:'+name).join(' OR ')+')'
const wireNews='(cyberattack OR cyberattacks OR "cyber attack" OR "cyber attacks" OR "cyber incident" OR "cybersecurity incident" OR "security incident" OR "data breach" OR "data leak" OR ransomware OR hacked OR hackers OR heist OR "security breach" OR "unauthorised access" OR "unauthorized access" OR "unauthorised transactions" OR "unauthorized transactions" OR "unauthorised transfers" OR "unauthorized transfers" OR "fund transfers" OR "money transfers" OR "suspended transfers" OR "transfers suspended" OR "banking services" OR "login details")'
export const bankRules=[
 ['bankwire',wire+' '+wireNews],
 ['incident',target+' '+attack+' lang:en'],
 ['transfers',target+' '+impact+' lang:en']
]
