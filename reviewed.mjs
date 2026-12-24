// Editorial review of bank disclosures and reporting from 23 Nov through
// 24 Dec 2026. Store the publication time, never the time of this import.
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
export const reviewVersion='2026-12-24.5'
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
 ],{aliases:['BOI','बैंक ऑफ इंडिया'],evidence:'The bank disclosed the attempt and the service restrictions on December 24. Its filing did not confirm a successful breach or a financial loss.'})
]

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
