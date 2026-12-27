import {chinaPayments} from './china-payments.mjs'
import {coinbaseUSD,coinbaseEstimate} from './coinbase-estimate.mjs'
import {decemberReviews} from './december-reviews.mjs'
// Editorial review of bank disclosures and reporting. Store the publication
// time, never the time of this import.
// Midnight UTC denotes a date-only document. Keep translated titles concise.
const source=(date,lang,source,link,title)=>({
 date:new Date(date.length===10?date+'T00:00:00Z':date).toISOString(),
 ...(date.length===10?{dateOnly:true}:{}),lang,source,link,title
})
function entry(id,org,c,cat,confidence,impact,reports,fields={}){
 reports.sort((a,b)=>b.date.localeCompare(a.date))
 const first=reports.at(-1)
 return {id:'B_'+id,org,c:[c],cat,confidence,impact,reports,date:first.date.slice(0,10),
  title:first.title,backfill:true,links:[],coverage:'Feed',sector:'Finance',actor:'Unknown',motive:'Unknown',
  publishers:new Set(reports.map(p=>p.source)).size,
  evidence:confidence==='Disclosed'?'Reviewed bank or regulator disclosure. Dates follow the linked publications.':'Reviewed coverage from multiple publishers. Dates follow the linked publications.',
  ...fields}
}
export const reviewVersion='2026-12-27.2'
export const reviewed=[
 entry('indian_bank','Indian Bank','IN','Disruption','Corroborated',
  'Indian Bank took internet banking offline after a surge of malicious bot traffic. It restored access on December 23. Mobile banking remained available.',[
  source('2026-12-23T18:53:00+05:30','en','Moneycontrol','https://www.moneycontrol.com/news/business/banks/indian-bank-restores-internet-banking-after-bot-based-attacks-target-platform-14110328.html','Indian Bank restores online banking after bot attacks'),
  source('2026-12-23T22:48:00+05:30','en','The Financial Express','https://www.financialexpress.com/business/banking-finance-indian-bank-restores-internet-banking-after-security-maintenance-4417750/','Indian Bank attributes internet banking outage to malicious traffic')
 ]),
 entry('sangsangin','Sangsangin Plus Savings Bank','KR','Data breach','Corroborated',
  'The bank notified customers of exposed account information. December coverage expanded the reported scope of a November intrusion. The two notices are grouped because reporting differs on whether there was a second attack.',[
  source('2026-12-18T16:46:00+09:00','ko','SBS Biz','https://biz.sbs.co.kr/amp/article/20000353796','Sangsangin Plus Savings Bank reports exposure of customer account information'),
  source('2026-12-18','ko','DailySecu','https://www.dailysecu.com/news/articleView.html?idxno=210349','Further findings widen the scope of the Sangsangin Plus breach')
 ],{aliases:['상상인플러스저축은행']}),
 entry('woori','Woori Bank','KR','Data breach','Corroborated',
  'An intrusion into the bank’s application system for partner services exposed 14,175 records covering employees and applicants. Woori said bank customers were unaffected.',[
  source('2026-12-17T14:50:44+09:00','en','The Herald Business','https://biz.heraldcorp.com/article/10972834','Woori Bank reports a breach of its partner application system'),
  source('2026-12-17T16:40:00+09:00','en','The Korea Times','https://www.koreatimes.co.kr/business/banking-finance/20261217/woori-sc-bank-korea-hit-by-data-breaches-amid-lingering-ai-hacking-threats','Woori says exposed records belonged to employees and partner applicants')
 ],{aliases:['우리은행'],recordCount:14175,records:'14,175 employee and applicant records',ai:'The Herald Business reported suspected AI assistance.'}),
 entry('sc_korea','Standard Chartered Bank Korea','KR','Data breach','Disclosed',
  'The bank confirmed that unusual queries on December 13 exposed online banking identifiers and account numbers for 236 customers. It reported no evidence of misuse at disclosure.',[
  source('2026-12-17','ko','Standard Chartered Bank Korea','https://www.standardchartered.co.kr/url/lms/notice/privacy/privacy_noti.html','SC Bank Korea confirms exposure of data for 236 customers'),
  source('2026-12-17T14:13:00+09:00','ko','Yonhap','https://www.yna.co.kr/view/AKR20261217100152002','SC Bank Korea identifies an online banking add-on as the affected service')
 ],{customers:236,aliases:['SC제일은행','SC First Bank','SC Bank Korea']}),
 entry('sony','Sony Bank','JP','Data breach','Disclosed',
  'Sony Bank detected unauthorized access to its website on December 15. Names, addresses and bank account details of 121 customers were exposed. The bank found no resulting unauthorized transactions.',[
  source('2026-12-17','ja','Sony Bank','https://sonybank.jp/info/2026/1217-02.html','Sony Bank confirms website breach affecting 121 customers')
 ],{customers:121,aliases:['ソニー銀行']}),
 entry('lawson','Lawson Bank','JP','Intrusion','Corroborated',
  'Lawson Bank detected unauthorized access on December 15 to its ATM rewards and stamp services. It suspended affected features while investigating whether information was exposed.',[
  source('2026-12-17','ja','Security Measures Lab','https://rocket-boys.co.jp/security-measures-lab/lawson-bank-pontama-atm-cyberattack-service-suspension-20261217/','Lawson Bank suspends ATM loyalty features following unauthorized access'),
  source('2026-12-18','ja','Selectra Japan','https://selectra.jp/money/news/lawson-bank-pontama-atm-unauthorized-access-2026','Lawson Bank pauses point awards and coupon issuance')
 ],{aliases:['ローソン銀行']}),
 entry('hartford_al','First National Bank of Hartford','US','Intrusion','Disclosed',
  'The Alabama bank detected unauthorized network activity on September 6 and notified affected people in December. Investigators could not rule out copying of files. The bank reported no evidence of related fraud at disclosure.',[
  source('2026-12-10','en','First National Bank of Hartford via Massachusetts','https://www.mass.gov/doc/2026-2209-first-national-bank-of-hartford/download','First National Bank of Hartford discloses unauthorized access to its network')
 ]),
 entry('kdb','Korea Development Bank','KR','Data breach','Corroborated',
  'An attack on the bank’s retirement pension and banking website on December 3 exposed information about 216 customers. No financial loss was reported.',[
  source('2026-12-07T17:24:00+09:00','ko','SBS Biz','https://biz.sbs.co.kr/amp/article/20000351266','Korea Development Bank reports exposure of customer information'),
  source('2026-12-10T09:36:00+09:00','ko','Yonhap','https://www.yna.co.kr/view/AKR20261210036851002','Investigators report 216 customers affected at Korea Development Bank')
 ],{customers:216,aliases:['KDB','산업은행','한국산업은행']}),
 entry('hokkoku','Hokkoku Bank','JP','Data breach','Disclosed',
  'Unauthorized access on December 1–2 exposed details associated with 10,368 branch appointment bookings. This is a booking count and may include repeat visitors.',[
  source('2026-12-03','ja','Hokkoku Bank via CCI Group','https://www.ccig.co.jp/news/20261203-2/','Hokkoku Bank discloses a breach of its branch reservation system')
 ],{records:'10,368 appointment bookings',aliases:['北國銀行','Hokkoku Ginko']}),
 entry('jeju_documents','Jeju Bank','KR','Data breach','Corroborated',
  'The first of two November attacks exposed documents concerning seven corporate clients and 20 employees of partner firms. The later attack involved a different service for enrollment.',[
  source('2026-11-30T17:24:00+09:00','ko','MoneyToday','https://www.mt.co.kr/finance/2026/11/30/2026113016401080158','Jeju Bank document breach affects corporate clients and partner staff'),
  source('2026-12-08T13:56:00+09:00','ko','Digital Daily via Nate','https://m.news.nate.com/view/20261208n18307','Regulator reviews Jeju Bank’s first breach and separate enrollment incident')
 ],{aliases:['제주은행'],ai:'Reporting described suspected use of AI agents.'}),
 entry('jeju_enrollment','Jeju Bank','KR','Data breach','Corroborated',
  'A second attack on November 28–29 targeted remote enrollment for corporate customers, around two weeks after the document breach. Early reporting confirmed exposure for one customer.',[
  source('2026-12-08T16:34:52+09:00','en','Seoul Economic Daily','https://en.sedaily.com/finance/2026/12/08/fss-launches-on-site-inspection-of-jeju-bank-over-data-leak','Jeju Bank faces regulatory review after a second November attack'),
  source('2026-12-08T18:09:00+09:00','ko','SBS Biz','https://biz.sbs.co.kr/amp/article/20000351550','Supervisors investigate two separate Jeju Bank intrusions')
 ],{aliases:['제주은행'],ai:'Reporting described suspected use of AI agents.'}),
 entry('jeonbuk','Jeonbuk Bank','KR','Data breach','Corroborated',
  'An attack on the bank’s mobile product application service on November 24 exposed personal information of 462 customers and five employees.',[
  source('2026-11-27T10:28:00+09:00','ko','CBS No Cut News','https://www.nocutnews.co.kr/news/6613546','Jeonbuk Bank reports exposure of customer and staff information'),
  source('2026-11-27T17:28:00+09:00','ko','Financial News','https://www.fnnews.com/news/202611271653094732','Jeonbuk Bank notifies customers after a mobile website attack')
 ],{customers:462,aliases:['전북은행','JB Bank'],ai:'Korean coverage reported use of an AI agent.'}),
 entry('suhyup','Sh Suhyup Bank','KR','Data breach','Corroborated',
  'Unauthorized queries on the bank’s website exposed personal details of 54 customers on November 25–26. The bank stopped the affected lookup service.',[
  source('2026-11-27T09:47:00+09:00','ko','iNews24','https://inews24.com/view/2031098','Sh Suhyup Bank discloses a customer information leak'),
  source('2026-11-27T16:17:41+09:00','ko','MTN','https://news.mtn.co.kr/article/2026112716120592389','Sh Suhyup Bank blocks unauthorized access affecting 54 customers')
 ],{customers:54,aliases:['수협은행','Sh수협은행','Suhyup Bank']}),
 entry('banpara','Banpará','BR','Intrusion','Disclosed',
  'Pará state police confirmed an intrusion on November 23. Unauthorized Pix transfers moved BRL 8,494,558 from a state treasury account. The transferred amount is not a confirmed final loss.',[
  source('2026-11-24T21:43:00-03:00','pt','Banpará via Agência Pará','https://agenciapara.com.br/nota/12110/banpara-adota-medidas-em-caso-de-movimentacao-financeira-suspeita','Banpará flags suspicious Pix transfers from a state account'),
  source('2026-12-17T12:20:00-03:00','pt','Pará state government','https://agenciapara.com.br/noticia/81164/policia-civil-deflagra-operacao-em-quatro-estados-e-prende-suspeitos-de-desvios-no-banpara','Pará police confirm the Banpará system intrusion')
 ],{aliases:['Banpara','Banco do Estado do Pará']}),
 entry('interbank_pe','Interbank','PE','Disruption','Corroborated',
  'Interbank took digital services offline after detecting an attack on December 20. Peru’s banking supervisor said initial findings showed no impact on customers’ accounts or information.',[
  source('2026-12-23T15:52:00-05:00','es','Andina','https://andina.pe/agencia/noticia-interbank-explica-interrupcion-servicios-amenaza-digital-y-devolvera-comisiones-1104880.aspx','Interbank explains why it took digital services offline'),
  source('2026-12-23T19:41:00-05:00','es','El Comercio','https://elcomercio.pe/economia/peru/sergio-espinoza-superintendente-de-la-sbs-sobre-caso-interbank-no-ha-habido-afectacion-de-la-informacion-ni-de-las-cuentas-de-las-personas-noticia/','Peru’s banking supervisor gives initial assessment of Interbank attack')
 ],{aliases:['Banco Internacional del Perú'],attackDate:'2026-12-20',ai:'Interbank described the attack as AI-assisted.'}),
 entry('easybank_at','BAWAG (easybank)','AT','Intrusion','Corroborated',
  'Outsiders sent unauthorized push notifications through easybank on December 21. BAWAG temporarily disabled access to several services, including easybank. The bank said accounts and payment functions were unaffected.',[
  source('2026-12-23T10:30:00+01:00','de','DER STANDARD','https://www.derstandard.at/story/3000000355703/dubiose-nachrichten-der-easybank-app-waren-folge-von-sicherheitsvorfall','BAWAG confirms a security incident behind easybank notifications'),
  source('2026-12-23T12:35:00+01:00','de','ORF','https://orf.at/stories/3451855/','Unauthorized access triggered the easybank interruption')
 ],{aliases:['BAWAG','BAWAG P.S.K.','easybank'],attackDate:'2026-12-21'}),
 entry('cajamar_es','Grupo Cooperativo Cajamar','ES','Intrusion','Corroborated',
  'Cajamar confirmed unauthorized access to some internal systems. Personal information may have been exposed. Initial checks found no impact on customer banking data.',[
  source('2026-12-22T20:22:00+01:00','es','Europa Press','https://www.europapress.es/economia/finanzas-00340/noticia-cajamar-sufre-incidente-seguridad-afecta-datos-personales-clientes-no-bancarios-20261222202214.html','Cajamar confirms unauthorized access to internal systems'),
  source('2026-12-22T20:28:00+01:00','es','Diario de Almería','https://www.diariodealmeria.es/finanzasyagricultura/cajamar-detecta-incidente-seguridad-afecte-clientes_0_2008802388.amp.html','Cajamar notifies customers of possible personal data exposure')
 ],{aliases:['Cajamar','Cajamar Caja Rural']}),
 entry('resona_jp','Resona Bank','JP','Intrusion','Disclosed',
  'Resona confirmed unauthorized access on December 10 to its payment approval service for condominium associations. Payee information may have been viewed. The bank reported no resulting fraudulent transfers and said other banking services were unaffected.',[
  source('2026-12-16','ja','Resona Bank','https://www.resona-gr.co.jp/holdings/news/newsrelease_c/2026/files/20261216_1t.pdf','Resona Bank confirms unauthorized access to payment approval service')
 ],{aliases:['りそな銀行'],attackDate:'2026-12-10'}),
 entry('korea_investment','Korea Investment Savings Bank','KR','Data breach','Corroborated',
  'Unauthorized access to the mobile website on November 22 and 23 exposed personal information for over 86,000 customers. Reports differ on the exact number. The bank said account passwords were unaffected.',[
  source('2026-11-25T18:11:00+09:00','ko','Yonhap','https://www.yna.co.kr/amp/view/AKR20261125165600002','Korea Investment Savings Bank reports a mobile website breach'),
  source('2026-11-26T09:44:00+09:00','en','ChosunBiz','https://biz.chosun.com/en/en-finance/2026/11/26/OCJ6F2KAEZDV5BXET672XDYBRU/','Korea Investment Savings Bank reports exposure of customer information')
 ],{aliases:['한국투자저축은행'],attackDate:'2026-11-22'}),
 entry('hana_savings','Hana Savings Bank','KR','Data breach','Corroborated',
  'The bank detected unauthorized access to its mobile customer verification system on November 16. The breach exposed personal information for 552 customers. The bank notified those affected.',[
  source('2026-11-24T17:36:02+09:00','en','Seoul Economic Daily','https://en.sedaily.com/finance/2026/11/24/hana-savings-bank-says-hackers-leaked-data-of-552-customers','Hana Savings Bank says a breach affected 552 customers'),
  source('2026-11-24T19:53:00+09:00','ko','MoneyToday','https://www.mt.co.kr/amp/finance/2026/11/24/2026112419460277457','Hana Savings Bank discloses a mobile verification breach')
 ],{aliases:['하나저축은행'],customers:552}),
 entry('delubac_fr','Banque Delubac & Cie','FR','Data breach','Disclosed',
  'The bank detected an intrusion on November 20 and confirmed that some customer data leaked. The attackers failed to complete fraudulent transactions. The bank temporarily suspended online access and transfers.',[
  source('2026-11-23','fr','Banque Delubac & Cie','https://www.delubac.com/actualites/presse/intrusion-informatique-la-banque-delubac-cie-a-rapidement-maitrise-lincident/','Banque Delubac confirms customer data exposure after intrusion')
 ],{aliases:['Banque Delubac','Delubac & Cie'],attackDate:'2026-11-20'}),
 entry('kh_20261224','Banks in Cambodia','KH','Intrusion','Corroborated',
  'Cambodia’s central bank governor reported that intruders accessed systems at several banks and moved funds from customer accounts. The regulator announced a two-week limit of KHR 2 million per interbank transfer or cross-institution KHQR payment starting December 25. The affected banks were not named.',[
  source('2026-12-24T11:56:00+07:00','en','Kiripost','https://kiripost.com/stories/cybercriminals-infiltrated-several-cambodian-banks-it-systems-made-illegal-fund-transfers','Cambodian central bank governor confirms intrusions and unauthorized transfers'),
  source('2026-12-24','en','Kampucheathmey Daily','https://en.kampucheathmey.com/national/1154126/','Cambodia announces transfer limits following intrusions at several banks'),
  source('2026-12-24','en','Agence Kampuchea Presse','https://www.akp.gov.kh/post/detail/390445','Regulator sets temporary limits on interbank transfers and cross-institution KHQR payments')
 ],{aliases:['Cambodian banks','Several Cambodian banks'],aggregate:true,
  relatedX:['https://x.com/BSCNews/status/2136123231945818114'],
  reviewedAlert:'🚨 Cambodia’s central bank governor says hackers breached several banks and moved customer funds. From Dec 25, interbank transfers and cross-bank KHQR payments will be capped at about $500 per transaction for two weeks.'}),
 entry('boi_20261224','Bank of India','IN','Disruption','Disclosed',
  'Bank of India detected an attempted cyberattack in its Universal Application. It temporarily paused fund transfers and the addition of new payees across retail internet, mobile and corporate internet banking. The bank was investigating whether a few customers’ login credentials were compromised.',[
  source('2026-12-24T19:48:13+05:30','en','Bank of India via NSE','https://nsearchives.nseindia.in/corporate/BANKINDIA2_24122026194751_SKM_36726122414200.pdf','Bank of India pauses digital transfers after attempted cyberattack'),
  source('2026-12-24T22:12:00+05:30','en','Mint','https://www.livemint.com/industry/banking/bank-of-india-suspends-fund-transfers-qr-payments-after-cyber-threat-which-services-are-affected-11798128011427.html','Bank of India explains temporary restrictions on digital banking')
 ],{aliases:['BOI','बैंक ऑफ इंडिया'],evidence:'The bank disclosed the attempt and the service restrictions on December 24. Its filing did not confirm a successful breach or a financial loss.'}),
 // Historical security events. The assessment applies to the bank's documented
 // action, not to any wider claim about a successful intrusion or losses.
 entry('csb_20261224','CSB Bank','IN','Unauthorized transactions','Verified',
  'CSB Bank detected unauthorized transactions in some customer accounts. It temporarily suspended several digital services and restored them before filing its notice. The bank suspected a cyber incident but had not established the cause.',[
  source('2026-12-24T17:30:12+05:30','en','CSB Bank via NSE','https://nsearchives.nseindia.in/corporate/CSBBANK_24122026173012_BSENSEReg30Intimation24122026f.pdf','CSB Bank reports unauthorized transactions in customer accounts'),
  source('2026-12-24','en','Business Standard','https://www.business-standard.com/industry/banking/csb-bank-detects-unauthorised-transactions-in-suspected-cyber-incident-126122401112_1.html','CSB Bank reports unauthorized transactions and investigates the cause'),
  source('2026-12-24','en','Financial Express','https://www.financialexpress.com/business/banking-finance/csb-bank-flags-unauthorised-transactions-after-suspected-cyber-incident-digital-services-restored/4418818/lite/','CSB Bank restores affected digital services'),
  source('2026-12-25T03:22:49Z','en','News18','https://www.news18.com/business/banking-finance/bank-of-india-suspends-digital-services-after-suspect-cyber-breach-csb-bank-reports-unauthorised-transactions-ws-l-10482680.html','CSB Bank discloses suspicious transactions alongside a separate Bank of India filing'),
  source('2026-12-25T05:23:57Z','en','NewsBytes','https://www.newsbytesapp.com/news/science/csb-bank-reports-suspicious-transactions-in-customer-accounts-amid-cyberattack/story','CSB Bank investigates transactions in customer accounts'),
  source('2026-12-25T07:55:52Z','te','Eenadu','https://www.eenadu.net/telugu-news/business/csb-bank-reports-unauthorised-transactions/0101/126235403','CSB Bank reports unauthorized transactions')
 ],{verified:true,websiteOnly:true,aliases:['Catholic Syrian Bank','CSB Bank Limited','CSBBank'],evidence:'The bank confirmed unauthorized transactions and a temporary suspension of services. Its filing left the cause open.'}),
 entry('kotak_20261214','Kotak Mahindra Bank','IN','Disruption','Verified',
  'Kotak Mahindra Bank detected suspicious activity in its cloud infrastructure on December 13. It temporarily suspended some services, then restored mobile banking, net banking and UPI. The bank said it had found no customer data compromise or financial loss at the time of disclosure.',[
  source('2026-12-14','en','Kotak Mahindra Bank','https://www.kotak.bank.in/content/dam/Kotak/investor-relation/governance/governance-sebi-tab/2026/media-statement-15dec-2026/kmbl-security-instance-14122026.pdf','Kotak Mahindra Bank restores services following a cloud security alert'),
  source('2026-12-14','en','Reuters via MarketScreener','https://in.marketscreener.com/news/india-s-kotak-mahindra-bank-restores-services-after-suspicious-activity-in-cloud-infra-ce7850dedb8ff021','Kotak resumes banking services after detecting suspicious cloud activity'),
  source('2026-12-14','en','The Week · PTI','https://www.theweek.in/wire-updates/business/2026/12/14/suspicious-cloud-activity-leads-to-19-hour-outage-for-kotak-mahindra-bank-customers.html','Kotak customers regain access after disruption'),
  source('2026-12-14T13:56:11Z','en','NDTV Profit','https://www.ndtvprofit.com/business/kotak-bank-restores-upi-net-banking-services-says-suspicious-cloud-activity-forced-shutdown-12462866','Kotak restores UPI and online banking'),
  source('2026-12-14T14:59:00Z','en','Times of India','https://timesofindia.indiatimes.com/business/india-business/kotak-mahindra-bank-says-no-customer-data-breach-or-financial-loss-after-service-disruption-services-restored/articleshow/136732311.cms','Kotak reports no evidence of customer data compromise'),
  source('2026-12-14T15:08:49Z','en','ScanX','https://scanx.trade/stock-market-news/companies/kotak-mahindra-bank-restores-services-cloud-security-incident/58806115','Kotak Mahindra Bank restores services after cloud security incident')
 ],{verified:true,websiteOnly:true,aliases:['Kotak Bank'],attackDate:'2026-12-13',evidence:'The bank reported suspicious cloud activity and a service interruption. Its statement did not establish a successful breach.'}),
 entry('boi_ke_20261219','Bank of India Kenya','KE','Disruption','Verified',
  'Bank of India reported an unauthorized access attempt against its Kenya mobile app. It suspended the app while investigating. The bank said the application used separate infrastructure in Kenya.',[
  source('2026-12-19','en','Bank of India via NSE','https://nsearchives.nseindia.in/corporate/BANKINDIA6_19122026192250_SKM_36726121913540.pdf','Bank of India suspends Kenya mobile app after access attempt'),
  source('2026-12-19','en','ETLegalWorld','https://legal.economictimes.indiatimes.com/news/corporate-business/bank-of-india-suspends-kenya-mobile-app-after-unauthorised-access-attempt/136881430','Bank of India investigates an attempt to access its Kenya app'),
  source('2026-12-19','en','PSU Connect','https://www.psuconnect.in/bank-news/bank-of-india-suspends-kenya-mobile-app-after-unauthorized-access-attempt','Mobile banking in Kenya paused during investigation'),
  source('2026-12-19','en','HelloBanker','https://hellobanker.in/bank-of-india-suspends-kenya-mobile-app-after-unauthorized-access-attempts-puts-cbs-operations-on-hold/','Bank of India reports attempted access in Kenya'),
  source('2026-12-22','en','ITWeb Africa','https://itweb.africa/article/bank-of-india-halts-kenya-app-after-access-attempt/dgp45MaBeGOqX9l8','Kenya mobile app suspended after attempted access'),
  source('2026-12-22','en','TechTrendsKE','https://techtrendske.co.ke/2026/12/22/bank-of-india-kenya-mobile-banking-suspension/','Bank of India Kenya suspends mobile banking'),
  source('2026-12-23','en','The News Booth','https://www.thenewsbooth.co.ke/article/bank-of-india-suspends-kenya-banking-app-after-cyber-attempt','Bank of India pauses its Kenya app after an access attempt')
 ],{verified:true,websiteOnly:true,aliases:['BOI Kenya','Bank of India (Kenya)'],evidence:'The December 19 filing concerns the Kenya app. The bank reported an attempt and did not establish that access succeeded.'}),
 entry('boi_ug_20261221','Bank of India (Uganda) Limited','UG','Disruption','Verified',
  'Bank of India reported an unauthorized access attempt against its Ugandan subsidiary’s mobile app. The subsidiary suspended the mobile banking gateway while investigators examined logs. This was a separate disclosure from the Kenya app incident.',[
  source('2026-12-21','en','Bank of India via NSE','https://nsearchives.nseindia.in/corporate/BANKINDIA2_21122026191715_Uganda.pdf','Bank of India reports attempted access to Uganda mobile app'),
  source('2026-12-21','en','Business Today','https://www.businesstoday.in/amp/industry/banks/story/bank-of-india-flags-another-security-incident-suspends-uganda-mobile-banking-dmz-574842-2026-12-21','Bank of India suspends the Uganda mobile gateway'),
  source('2026-12-21','en','Rediff Money','https://money.rediff.com/news/market/bank-of-india-uganda-app-suspended-after-cyber-attempt/60527620261221','Mobile banking suspended in Uganda after attempted access'),
  source('2026-12-21','en','NewsBytes','https://www.newsbytesapp.com/news/business/bank-of-india-faces-2nd-overseas-cyber-incident-in-uganda/tldr','Bank of India discloses a separate incident in Uganda'),
  source('2026-12-21T14:51:00Z','en','CNBC-TV18','https://www.cnbctv18.com/business/companies/bank-of-india-reports-second-cyber-incident-in-overseas-operations-in-three-days-20058384.htm','Bank of India reports another overseas security incident'),
  source('2026-12-22','en','HelloBanker','https://hellobanker.in/after-kenya-bank-of-india-suspends-mobile-app-in-uganda/','Bank of India pauses Uganda mobile banking following the Kenya disclosure')
 ],{verified:true,websiteOnly:true,aliases:['BOI Uganda','Bank of India Uganda','Bank of India (Uganda)'],evidence:'The December 21 filing identifies the Ugandan subsidiary. It confirms an attempt and a precautionary interruption.'}),
 entry('japan_post_20261225','Japan Post Bank','JP','Data breach','Disclosed',
  'Japan Post Bank confirmed that intruders accessed its international remittance website. Information about 379 senders and 360 recipients leaked. The bank found no unauthorized international transfers.',[
  source('2026-12-25','ja','Japan Post Bank','https://www.jp-bank.japanpost.jp/aboutus/press/2026/pdf/pr26122501.pdf','Japan Post Bank details exposure of sender and recipient information'),
  source('2026-12-25','ja','Japan Post Bank','https://www.jp-bank.japanpost.jp/news/2026/news_id002656.html','Japan Post Bank reports unauthorized access to its international transfer service')
 ],{verified:true,websiteOnly:true,aliases:['ゆうちょ銀行','郵貯銀行','Yucho Bank'],records:'379 senders and 360 recipients',attackDate:'2026-12-20'}),
 entry('snappi_20261225','Snappi','GR','Data breach','Disclosed',
  'Snappi reported a December 24 security breach that put personal information of 20,737 customers at risk. It said services continued normally and it found no impact on customer funds.',[
  source('2026-12-25','el','Snappi','https://www.snappibank.com/el/blog/snappi-anakoinosi-peristatiko-paraviasis-asfaleias-dedomenon/','Snappi discloses a security breach involving customer information'),
  source('2026-12-25','en','Ink','https://ink.com/en/articles/693969/cyberattack-snappi-data-20737-customers-may-have-been-affected','Snappi investigates exposure risk for 20,737 customers')
 ],{verified:true,websiteOnly:true,aliases:['Snappi Bank'],attackDate:'2026-12-24',records:'20,737 customers at risk'}),
 entry('credibom_20261224','Banco Credibom','PT','Data breach','Disclosed',
  'Banco Credibom confirmed unauthorized access to customers’ personal information on an external provider’s platform. The bank identified the incident on December 17.',[
  source('2026-12-24','pt','RTP','https://www.rtp.pt/noticias/economia/credibom-confirma-que-ciberataque-a-prestador-externo-expos-informacao-de-clientes_n1787631','Banco Credibom confirms customer data exposure at a supplier')
 ],{verified:true,websiteOnly:true,aliases:['Credibom'],evidence:'Banco Credibom confirmed the exposure to Lusa. The affected platform belonged to a supplier.'}),
 entry('barclays_us_20261124','Barclays Bank Delaware','US','Data breach','Disclosed',
  'Barclays detected suspicious activity on November 4 in its credit card application status service. A third party obtained records containing applicants’ personal information.',[
  source('2026-11-24','en','Barclays via Massachusetts','https://www.mass.gov/doc/2026-2098-barclays-bank-delaware/download','Barclays Bank Delaware notifies credit card applicants of a breach')
 ],{verified:true,websiteOnly:true,aliases:['Barclays US','Barclays U.S.'],evidence:'The letter to applicants is dated November 24. Recent social coverage concerns that earlier disclosure.'}),
 entry('caja_social_20261225','Banco Caja Social','CO','Data breach','Corroborated',
  'Fundación Grupo Social said someone accessed databases containing customer information from Banco Caja Social and Colmena Seguros. The group said login credentials were protected and services continued.',[
  source('2026-12-25T19:09:46Z','es','El Tiempo','https://www.eltiempo.com/economia/finanzas-personales/banco-caja-social-y-colmena-fueron-victimas-de-ciberataque-el-incidente-incluyo-acceso-no-autorizado-a-bases-que-contenian-algunos-datos-3611911','Banco Caja Social and Colmena report unauthorized database access'),
  source('2026-12-25T19:54:00Z','es','El Colombiano','https://www.elcolombiano.com/colombia/ciberataque-banco-caja-social-la-colmenta-seguros-afectados-GF45263063','Banco Caja Social and Colmena Seguros disclose a shared incident')
 ],{verified:true,websiteOnly:true,aliases:['Colmena Seguros','Fundación Grupo Social'],evidence:'One disclosure by the parent group covers both institutions.'}),
 entry('dias_20261224','DIAS','GR','Data breach','Corroborated',
  'DIAS disclosed a limited leak of names, mobile numbers, tax IDs and IBANs. The operator said payments continued and no money was lost.',[
  source('2026-12-24T14:42:00+02:00','el','in.gr','https://www.in.gr/2026/12/24/economy/kyvernoepithesi-sto-systima-dias-dierreysan-prosopika-dedomena/','DIAS says payment services continued through a data breach'),
  source('2026-12-24','en','To Vima','https://www.tovima.com/society/dias-hit-by-ai-assisted-cyberattack-personal-data-leaked','DIAS discloses limited exposure of personal information')
 ],{id:'F_dias_20261224',sector:'Payment network',verified:true,websiteOnly:true,aliases:['ΔΙΑΣ'],evidence:'Both publishers quote the Greek interbank payment operator. The incident is counted once at the network.'}),
 entry('coinbase_20261225','Coinbase','US','Theft','Verified',
  'Coinbase said a deposit processing flaw allowed someone to steal company funds. The exchange patched the flaw and said customer funds were unaffected. Lookonchain estimated the withdrawals at '+coinbaseEstimate+'. Coinbase did not disclose the loss or confirm which withdrawals were connected.',[
  source('2026-12-25T12:10:49.536Z','en','Coinbase Support','https://x.com/CoinbaseSupport/status/2136434487609184487','Crypto exchange Coinbase confirms theft of corporate funds'),
  source('2026-12-25T14:10:00Z','en','ForkLog','https://forklog.com/en/coinbase-confirms-theft-of-corporate-funds/','Coinbase confirms theft of company funds'),
  source('2026-12-25T14:24:00Z','en','CoinDesk','https://www.coindesk.com/business/2026/12/25/coinbase-exploited-for-usd80-million','Lookonchain estimates Coinbase withdrawals at '+coinbaseEstimate),
  source('2026-12-25T18:28:02Z','en','The Next Web','https://thenextweb.com/news/coinbase-corporate-cash-theft-deposit-bug','Coinbase confirms theft of company cash as analysts offer different estimates')
 ],{id:'F_coinbase_20261225',sector:'Crypto exchange',websiteOnly:true,verified:true,
  evidence:'Coinbase confirmed the theft. The tracker uses Lookonchain’s '+coinbaseEstimate+' estimate once. The earlier identity verification vendor breach is a separate incident.',
  loss:coinbaseEstimate+' estimated by Lookonchain',money:['USD',coinbaseUSD]}),
 entry('china_payments_20261226',chinaPayments.org,chinaPayments.cc,'Theft','Reported',
  'Payment industry sources told Caixin that hackers used AI tools to target corporate settlement accounts linked to more than 50 payment firms in China. Attackers reportedly sent fraudulent transfer orders to banks from compromised company systems. The latest wave occurred on December 24. One company reportedly lost several million yuan.',[
  source('2026-12-26T18:56:42+08:00','zh','Caixin','https://finance.caixin.com/2026-12-26/102519369.html','AI-assisted attacks targeted accounts linked to over 50 Chinese payment firms, Caixin reports'),
  source('2026-12-26T14:34:26Z','zh','Odaily','https://www.odaily.news/zh-CN/newsflash/551311','Caixin reports AI-assisted attacks on accounts linked to over 50 Chinese payment firms')
 ],{id:chinaPayments.id,sector:chinaPayments.sector,websiteOnly:true,verified:false,aggregate:true,
  evidence:'Caixin cited multiple industry sources. Odaily summarized the same reporting. The affected companies were not named, and the reporting does not establish a breach of bank systems.',
  ai:'Industry sources told Caixin the attackers used AI tools. No specific model was identified.',
  loss:'Several million yuan reportedly stolen from one company. Total losses unknown.',
  aliases:['China payment providers','Chinese payment companies','Chinese settlement accounts','银企直连','第三方支付机构']}),
 ...decemberReviews(entry,source)
]

// Target a known old estimate. Never replace a later company disclosure.
export const estimateCorrections=new Map([['F_coinbase_20261225',['USD',80000000]]])

// Follow-ups only attach to the original record. They cannot create a case.
export const followups=[
 {id:'L27',impact:'Bangladesh Bank identified 12 banks among 14 affected institutions and ordered audits and customer reimbursements. An NRB Bank official reported that the bank had recovered most of the funds stolen from it. The regulator’s group and the NRB update are counted together.',
  aliases:['NRB Bank','Bangladesh Krishi Bank','Dutch-Bangla Bank','Islami Bank Bangladesh','Bangladesh Development Bank'],
  reports:[
   source('2026-12-24','en','The Daily Star','https://www.thedailystar.net/news/bangladesh/news/banks-nbfis-ordered-trace-losses-repay-clients-4368131','Bangladesh Bank orders audits and customer reimbursements'),
   source('2026-12-24T19:40:00+06:00','en','The Business Standard','https://www.tbsnews.net/economy/banking/nrb-bank-recovers-tk19cr-tk21cr-stolen-cyberattack-refunds-customers-1642301','NRB Bank official reports recovery of most stolen funds')
  ]},
 {id:'B_arkea',reports:[
   source('2026-12-23','en','ITPro','https://www.itpro.com/cyber-resilience/cyber-attacks/credit-mutuel-arkea-attack-nine-arrested-following-eur100-million-cyber-bank-heist','Nine arrests reported in the Crédit Mutuel Arkéa investigation')
 ]}
]

// Apply additional reporting to its existing incident, preserving the original ID and date.
export const archiveReviews=[
 {id:'L37',org:'Fidelity UK',sector:'Investment platform',aliases:['Fidelity International'],
  impact:'Fidelity International said an unauthorized party obtained personal data belonging to some UK Personal Investing customers.',
  evidence:'The Record and ITPro cite the notice to UK customers.',reports:[
   source('2026-12-24','en','ITPro','https://www.itpro.com/cyber-resilience/cyber-attacks/fidelity-cyber-attack-pension-provider-reveals-customer-data-stolen-in-cyber-attack','Fidelity International discloses theft of customer information')
 ]},
 {id:'L28',org:'Allstate',sector:'Insurance',
  impact:'Allstate said measures to contain cyberattacks temporarily disrupted customer service, agent support and new sales.',
  evidence:'Allstate described the attacks and its response in a regulatory filing.',reports:[
   source('2026-12-15','en','US SEC','https://www.sec.gov/Archives/edgar/data/899051/000089905126000166/all-20261215.htm','Allstate discloses cyberattacks and temporary service interruptions')
 ]},
 {id:'L3',org:'Voya Financial',sector:'Financial services',
  impact:'Voya Financial disclosed unauthorized portal access and theft of financial advisers’ personal information.',
  evidence:'Voya reported the incident in a regulatory filing.',reports:[
   source('2026-12-21','en','US SEC','https://www.sec.gov/Archives/edgar/data/1535929/000153592926000202/voya-20261221.htm','Voya Financial discloses theft of adviser data')
 ]},
 {id:'L1',org:'Sompo',sector:'Insurance',aliases:['Sompo Japan'],
  impact:'Sompo Japan disclosed unauthorized access to its supplier’s customer survey system. The insurer said it found no unauthorized access to its own systems.',
  evidence:'Sompo Japan identified the affected system as a contractor’s survey platform. The record estimate is an upper bound.',reports:[
   source('2026-12-07','ja','Sompo Japan','https://www.sompo-japan.co.jp/-/media/SJNK/files/news/2026/20261207_1.pdf','Sompo Japan reports unauthorized access at survey provider'),
   source('2026-12-21','ja','Sompo Japan','https://www.sompo-japan.co.jp/-/media/SJNK/files/news/2026/20261221_1.pdf','Sompo Japan updates the scope of the supplier incident')
 ]},
 {id:'B_maha',evidence:'The bank disclosed a security incident. Investigators later reported action to trace and freeze funds.',reports:[
  source('2026-12-20T15:08:25.000Z','en','Financial Express','https://www.financialexpress.com/india-news/1113-transactions-57-accounts-how-rs-92-5-crore-was-siphoned-off-from-bank-of-maharashtra/4415359','Bank of Maharashtra investigation traces transfers between accounts'),
  source('2026-12-21T14:04:30Z','en','Deccan Herald','https://www.deccanherald.com/india/maharashtra/pune-cyber-fraud-how-hackers-bypassed-banking-safeguards-to-siphon-off-rs-9254-crore-4262601','Investigators examine unauthorized transfers at Bank of Maharashtra'),
  source('2026-12-20T04:15:40Z','en','Mint','https://www.livemint.com/industry/banking/bank-of-maharashtra-s-rs-92-crore-fraud-two-major-accounts-one-linked-to-govt-scheme-targeted-what-we-know-so-far-11797738241128.html','Two accounts affected by the Bank of Maharashtra incident'),
  source('2026-12-22T01:34:43Z','en','India TV','https://www.indiatvnews.com/maharashtra/bank-of-maharashtra-cyberattack-six-detained-rs-15-crore-frozen-in-rs-92-crore-fraud-probe-2026-12-22-1062501','Investigators report frozen funds in Bank of Maharashtra case')
 ]},
 {id:'B_psb',evidence:'Punjab & Sind Bank disclosed an attempted intrusion. The filing did not establish financial loss.',reports:[
  source('2026-12-23T05:06:07Z','en','Business Today','https://www.businesstoday.in/markets/stocks/story/punjab-sind-bank-shares-lender-flags-cyber-incident-says-operations-unlikely-to-be-affected-575190-2026-12-23','Punjab & Sind Bank reports a security incident'),
  source('2026-12-23T07:26:15Z','en','Financial Express','https://www.financialexpress.com/business/industry-4th-bank-cyber-alert-in-december-punjab-sind-bank-reports-attempt-no-loss-found-4417570','Punjab & Sind Bank reports an attempted attack and no loss'),
  source('2026-12-23T03:27:38Z','en','Economic Times','https://economictimes.indiatimes.com/markets/stocks/news/cyber-attack-alert-punjab-sind-bank-shares-in-focus-after-becoming-latest-lender-to-report-cyber-security-incident/articleshow/136968070.cms','Punjab & Sind Bank discloses a cyber incident'),
  source('2026-12-22T18:39:38Z','en','NewsBytes','https://www.newsbytesapp.com/news/business/punjab-and-sind-bank-flags-attempted-cyber-attack-no-losses/tldr','Punjab & Sind Bank identifies an attempted attack')
 ]},
 {id:'B_cgd',evidence:'Caixa Geral de Depósitos confirmed disruption to digital banking and reported a gradual return to service.',reports:[
  source('2026-12-21T20:27:17Z','pt','ECO','https://eco.sapo.pt/2026/12/21/caixa-geral-de-depositos-anuncia-reposicao-gradual-dos-servicos-apos-ciberataque','Caixa Geral de Depósitos reports gradual restoration of services'),
  source('2026-12-24T10:13:00Z','pt','Jornal de Notícias','https://www.jn.pt/nacional/artigo/app-e-homebanking-da-caixa-geral-ja-funcionam/18162398','Caixa Geral de Depósitos restores app and web banking')
 ]},
 {id:'B_interbank_pe',evidence:'The bank confirmed a precautionary shutdown after detecting a cyberattack. The assessment does not establish the role of AI.',reports:[
  source('2026-12-23T17:00:19Z','es','Gestión','https://gestion.pe/tu-dinero/finanzas-personales/interbank-revela-que-apago-sus-canales-tras-detectar-ciberataque-potenciado-por-ia-noticia','Interbank explains why it took digital channels offline'),
  source('2026-12-23T17:19:33Z','es','Diario Correo','https://diariocorreo.pe/economia/interbank-reconoce-ciberataque-potenciado-por-inteligencia-artificial-y-anuncia-reembolsos-noticia','Interbank acknowledges the incident and addresses customers'),
  source('2026-12-23T14:15:47Z','es','RPP','https://rpp.pe/economia/economia/interbank-admite-que-detecto-una-amenaza-digital-potenciada-por-ia-y-pide-disculpas-por-fallas-en-la-comunicacion-a-sus-clientes-noticia-1724059','Interbank describes its response to the digital threat'),
  source('2026-12-23T13:24:07Z','es','Caretas','https://caretas.pe/home_web/home_principal_secundario/interbank-revela-que-desconecto-sus-servicios-para-contener-una-amenaza-digital-potenciada-por-inteligencia-artificial','Interbank reports a precautionary shutdown')
 ]},
]
