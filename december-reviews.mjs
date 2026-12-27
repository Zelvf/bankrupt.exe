// Website cases from the Dec 27 review. Keep original publication dates on
// evidence. Related posts identify overlaps, never independent confirmation.
export function decemberReviews(entry,source){
 const reviewed=(id,org,cc,cat,confidence,impact,reports,relatedX,fields={})=>
  entry(id.slice(2),org,cc,cat,confidence,impact,reports,
   {id,relatedX,websiteOnly:true,verified:confidence!=='Reported',...fields})
 return [
  reviewed('B_saraswat_20261227','Saraswat Bank','IN','Disruption','Disclosed',
   'Saraswat Bank temporarily paused mobile and internet banking and its website after a cyber incident. The bank said customer accounts were unaffected.',[
   source('2026-12-27T07:02:57Z','en','Saraswat Bank','https://x.com/SaraswatBank/status/2137081784768901266','Saraswat Bank pauses digital channels as a precaution')
  ],[],{aliases:['Saraswat Co-operative Bank','Saraswat Cooperative Bank'],evidence:'The bank’s own notice covers a service suspension. It did not report a loss or data exposure.'}),
  reviewed('B_tn_cybertech_20261226','TN CyberTech Bank','ZW','Disruption','Disclosed',
   'TN CyberTech Bank temporarily restricted internet banking logins from the UK and the Americas after security incidents. Customer accounts remained active.',[
   source('2026-12-26','en','Positive Eye News','https://positiveeyenews.co.zw/2026/12/26/tn-cybertech-bank-restricts-online-banking-access-for-uk-and-americas-customers-following-cybersecurity-incidents/','TN CyberTech Bank restricts internet banking logins from certain regions'),
   source('2026-12-27','en','Three Men on a Boat','https://3-mob.com/technology/tn-cybertech-bank-temporarily-suspends-access-from-uk-and-the-americas-after-cybersecurity-incident-what-you-need-to-know/','TN CyberTech Bank says regional login limits are temporary')
  ],['https://x.com/kwirirayi/status/2137091173097296021'],
   {aliases:['TN CyberTech Bank Limited'],evidence:'Two outlets describe the same bank notice. Zimbabwe identifies the bank. The restriction applied to logins from abroad.'}),
  reviewed('B_ibt_20261226','International Bank of Tajikistan','TJ','Disruption','Disclosed',
   'The bank temporarily restricted its app, transfers, SMS alerts and other services after cyberattacks. It said funds and personal data remained safe.',[
   source('2026-12-26T09:48:22Z','ru','International Bank of Tajikistan','https://t.me/ibt_tajikistan/258','International Bank of Tajikistan restricts some services after cyberattacks'),
   source('2026-12-26T22:33:00+05:00','uz','Kun.uz','https://kun.uz/news/2026/12/26/tojikiston-banki-kiberhujumlarga-uchradi-66668','Tajik bank reports restrictions on transfers and digital services')
  ],['https://x.com/hAckedwIthcom/status/2136910956730954106','https://x.com/CyberBoardrooms/status/2136976411516670451'],
   {aliases:['IBT','Международный банк Таджикистана'],evidence:'The bank statement and subsequent coverage describe a single disruption.'}),
  reviewed('B_td_vendor_20261223','TD Bank','US','Intrusion','Disclosed',
   'TD Bank notified 532 Massachusetts residents that a former vendor may have exposed personal information. The vendor said it had ended the unauthorized access.',[
   source('2026-12-23','en','TD Bank via Massachusetts','https://www.mass.gov/doc/2026-2354-td-bank/download','TD Bank sends notices about possible exposure at a former vendor')
  ],['https://x.com/BreachHistoryBH/status/2137071092179087581'],
   {evidence:'The date is the Massachusetts filing date. The number describes notice recipients in one state and the letter does not establish what data was accessed.'}),
  reviewed('F_konfipay_20261223','konfipay','DE','Intrusion','Reported',
   'A notice attributed to cisbox said intruders accessed parts of its payment platform from December 17 and submitted unauthorized payment orders. The company took konfipay offline on December 23.',[
   source('2026-12-26','de','Born’s IT and Windows Blog','https://borncity.com/blog/2026/12/26/sicherheits-news-sammelbeitrag-zum-26-12-2026/','Provider notice describes unauthorized access at konfipay'),
   source('2026-12-26','en','TMC Insight','https://insight.tmcnet.com/insight/intruders-submitted-unauthorized-payment-orders-through-konfipay-9779e4','Reports describe unauthorized payment orders at konfipay')
  ],['https://x.com/BreachHistoryBH/status/2137078746565787876'],
   {sector:'Payment processor',period:'2026-12-23',basis:'Service suspension',aliases:['cisbox','cisbox GmbH','cisbox konfipay'],evidence:'Both articles rely on the same account of a customer notice. There is no documented total for completed transfers or financial losses.'}),
  reviewed('B_raj_coop_20261226','Rajasthan cooperative banks','IN','Disruption','Corroborated',
   'A shutdown of the Financial Inclusion Gateway disrupted crop loan disbursements and repayments at cooperative banks in Rajasthan. The cause of the shutdown remained under investigation.',[
   source('2026-12-26','en','The New Indian Express','https://www.newindianexpress.com/states/rajasthan/2026/Dec/26/cyberattack-keeps-rajasthan-govt-websites-down-for-third-day-30-lakh-farmers-affected','State systems outage interrupts cooperative banking in Rajasthan'),
   source('2026-12-26','en','The420','https://the420.in/rajasthan-cooperative-banks-cyberattack-farmers-affected/','Rajasthan cooperative banks face disruption to crop loans')
  ],['https://x.com/AegisRadar/status/2136996752569803086'],
   {aggregate:true,aliases:['Rajasthan cooperative banking network'],evidence:'Both reports describe the same gateway shutdown affecting 29 banks. The disruption is documented. The suspected ransomware cause is unconfirmed.'}),
  reviewed('B_karur_20261226','Karur Vysya Bank','IN','Disruption','Corroborated',
   'Karur Vysya Bank briefly suspended its DLite app after detecting suspicious IP addresses. It blocked the addresses and restored the service.',[
   source('2026-12-26T11:57:00+05:30','en','Mint','https://www.livemint.com/companies/news/karur-vysya-bank-briefly-suspends-services-on-mobile-banking-app-restores-later-what-customers-should-know-11798263541319.html','Karur Vysya Bank restores its mobile app after a precautionary pause'),
   source('2026-12-26T20:23:00+05:30','en','The Financial Express','https://www.financialexpress.com/business/banking-finance/karur-vysya-bank-briefly-suspends-dlite-app-services-after-detecting-suspicious-ip-addresses/4419970/','Karur Vysya Bank blocks suspicious IP addresses and restores DLite')
  ],['https://x.com/manikantbindass/status/2137058249065304334','https://x.com/yashdhakad__/status/2136867042187976734'],
   {aliases:['Karur Vysya','KVB DLite'],evidence:'Both reports quote the bank’s exchange filing. The pause and restoration were one event. No breach of customer data was established.'}),
  reviewed('F_nexi_20261221','Nexi','IT','Data breach','Disclosed',
   'Nexi said a security incident affected card data associated with about 42,000 transactions. It notified payment networks and affected customers.',[
   source('2026-12-21','it','Nexi','https://www.nexi.it/it/news/2026/dicembre/informativa-protezione-dati-personali','Nexi issues a data protection notice'),
   source('2026-12-25','en','Nexi','https://www.nexigroup.com/content/dam/corp/downloads/media/press-release/2026/2026-12-25-pr-press-note.pdf','Nexi clarifies the scope of the payment card incident')
  ],['https://x.com/moyapayments/status/2136740803896860678'],
   {sector:'Payment processor',aliases:['Nexi Group'],evidence:'The December 25 clarification updates the December 21 notice. The figure counts transactions. The number of individual cardholders is unknown.'}),
  reviewed('F_praemium_20261224','Praemium','AU','Intrusion','Disclosed',
   'Praemium revoked compromised credentials after unauthorized access to a secondary Powerwrap data environment. It found no evidence that anyone accessed client funds.',[
   source('2026-12-24','en','Praemium via ASX','https://announcements.asx.com.au/asxpdf/20261224/pdf/07874wzcxy61sx.pdf','Praemium discloses unauthorized access to a secondary Powerwrap system')
  ],['https://x.com/BreachHistoryBH/status/2136737852478075194'],
   {sector:'Investment platform',aliases:['Powerwrap','Praemium Powerwrap'],evidence:'The ASX filing describes a separate environment. The company was still investigating the extent of any data exposure.'}),
  reviewed('B_europabank_20261224','Europabank','BE','Intrusion','Corroborated',
   'Europabank said a cyberattack at its billing provider Basware may have exposed some customers’ invoice data. The bank said its own systems and customer accounts were unaffected.',[
   source('2026-12-24T11:10:00Z','fr','Sudinfo via Kiosk News','https://kiosknews.app/article/db2bb3ca343d49ba','Europabank reports possible data access through its billing provider'),
   source('2026-12-25','en','BelgiumNow','https://belgium-now.com/2026/12/25/europabank-basware-cyberattack-customer-data/','Europabank warns customers about invoice fraud after Basware incident')
  ],['https://x.com/BreachHistoryBH/status/2136824717856178673'],
   {aliases:['Europabank Belgium'],evidence:'Coverage of Europabank’s December 24 statement identifies the affected system as Basware’s invoicing platform. The extent of exposure remains uncertain.'}),
  reviewed('F_paycenter_20261223','PayCenter','DE','Disruption','Corroborated',
   'A cyberattack at a service provider interrupted PayCenter payments. Card payments resumed on December 23 while the app and online account service remained unavailable at the time of the update.',[
   source('2026-12-23','de','IT Finanzmagazin','https://www.it-finanzmagazin.de/paycenter-ausfall-online-konto-gesperrt-256375/','PayCenter confirms a cyberattack and partial service recovery'),
   source('2026-12-23','de','Freisinger Tagblatt via tz','https://www.tz.de/muenchen/region/ki-angriff-und-stoerung-bei-paycenter-kunden-nicht-informiert-94652956.html','PayCenter customers face payment disruption before Christmas')
  ],['https://x.com/getportora/status/2136785815321588198'],
   {sector:'Payment processor',aliases:['PayCenter GmbH'],evidence:'PayCenter attributed the interruption to an attack at its card processing provider. The December 23 update distinguished card access from online account access.'}),
  reviewed('F_jaccs_20261207','JACCS','JP','Data breach','Disclosed',
   'JACCS said a third party took personal data from its vendor’s application form system on December 4. Its December 23 review put the number of leaked records at 32,622.',[
   source('2026-12-07','ja','JACCS','https://www.jaccs.co.jp/information/emerge/page_01228.html','JACCS discloses a breach at a form processing vendor'),
   source('2026-12-23','ja','JACCS','https://www.jaccs.co.jp/information/emerge/page_01242.html','JACCS revises the breach total to 32,622 records')
  ],['https://x.com/NextElevenDev/status/2136732456485290241'],
   {sector:'Financial services',aliases:['ジャックス','JACCS Co.'],recordCount:32622,records:'32,622 records',evidence:'The December 23 finding replaces the original upper estimate. JACCS counted records and did not give a total of unique individuals.'}),
  reviewed('B_bhutan_20261215','Bank of Bhutan','BT','Theft','Reported',
   'Kuensel reported that a December 15 compromise of Bank of Bhutan’s contact centre led to unauthorized transfers from customer accounts. The bank reportedly refunded customers in full that day.',[
   source('2026-12-26','en','Kuensel','https://kuenselonline.com/news/can-bhutans-banking-system-withstand-a-major-cyberattack','Bank of Bhutan refunded customers after December 15 transfers, Kuensel reports')
  ],['https://x.com/KuenselOnline/status/2136734393377108012'],
   {period:'2026-12-15',basis:'Incident date',aliases:['Bank of Bhutan Limited'],evidence:'Kuensel cites a December 18 bank update. The article and its social post are one source. The December 26 analysis describes the earlier incident.'}),
  reviewed('B_khyber_20261207','Bank of Khyber','PK','Disruption','Corroborated',
   'The Bank of Khyber suspended digital banking on December 7 after detecting malicious activity. On December 21, IT Insider reported that mobile and internet banking were still unavailable.',[
   source('2026-12-08','en','Dawn','https://www.dawn.com/news/2049731','Bank of Khyber suspends digital banking after a cyberattack'),
   source('2026-12-21','en','IT Insider','https://itinsider.pk/bank-khyber-s-app-internet-banking/','Bank of Khyber app and internet access remain suspended two weeks later')
  ],['https://x.com/SIALGADGETS/status/2136872357386244530'],
   {period:'2026-12-07',basis:'Service suspension',aliases:['The Bank of Khyber','Bank of Kyber'],evidence:'The initial service suspension and later coverage of the extended outage relate to the same incident.'}),
  reviewed('F_hargreaves_20261209','Hargreaves Lansdown','GB','Data breach','Disclosed',
   'Hargreaves Lansdown said an unauthorized party obtained some client data. The company said it had found no evidence of continuing unauthorized access.',[
   source('2026-12-09','en','Trustnet','https://www.trustnet.com/news/13489913/hargreaves-lansdown-confirms-client-data-stolen-in-cyber-attack','Hargreaves Lansdown confirms unauthorized access to client data'),
   source('2026-12-11','en','Centre for Digital Consumers','https://www.cfdc.org.uk/news/hargreaves-lansdown-cyber-attack-client-data','December 9 disclosure describes data taken from Hargreaves Lansdown')
  ],['https://x.com/Bellcrier/status/2136877674932900257'],
   {sector:'Investment platform',links:['https://www.hl.co.uk/privacy-policy'],evidence:'The company’s privacy notice confirms the incident. Trustnet dates the disclosure to December 9.'}),
  reviewed('B_herring_20261118','Herring Bank','US','Data breach','Disclosed',
   'Herring Bank identified unusual activity on September 18 and confirmed on October 19 that an unauthorized person accessed information. The bank issued its public notice on November 18.',[
   source('2026-11-18','en','Herring Bank','https://www.herringbank.com/2026dataincident/','Herring Bank issues notice of unauthorized access to personal information')
  ],['https://x.com/Bellcrier/status/2136787060711170172'],
   {links:['https://www.matt.security/incidents/herring-bank-2026'],evidence:'The bank’s notice describes a September incident. The types of information affected varied by individual.'})
 ]
}
