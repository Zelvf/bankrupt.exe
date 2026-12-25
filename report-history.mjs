// Context belongs to the website only. Never pass these items into publishing,
// the incident dataset or the film selection queue.
export const background=[
 {cc:'CN',bank:true,date:'2026-12-25T08:33:00.000Z',topic:'chinamerchantsbank:exposure',
  title:'China Merchants Bank disputes customer data leak claim',label:'Bank denial',
  detail:'The bank said the records offered for sale did not match its customer information and denied a leak. The listing alone does not establish a breach.',
  source:'Securities Times',link:'https://egs.stcn.com/news/detail/2377549.html',
  references:[{source:'Beijing Daily',link:'https://news.bjd.com.cn/2026/12/25/12081170.shtml'},
   {source:'Xinhua Finance',link:'https://www.cnfin.com/gs-lb/detail/20261225/4513875_1.html'}]},
 {cc:'IN',bank:true,date:'2026-12-25T04:55:52.000Z',topic:'bankofbaroda:exposure',
  title:'Bank of Baroda named in a data theft allegation',label:'Claim',
  detail:'The reports trace back to a claim about stolen files. The authenticity and scope of the data remain unresolved. This claim is separate from the July email incident.',
  source:'India Today',link:'https://www.indiatoday.in/technology/news/story/after-rs-92-crore-bank-of-maharashtra-hack-bank-of-baroda-faces-alleged-5tb-data-leak-3068590-2026-12-25',
  references:[{source:'Dainik Bhaskar',link:'https://www.bhaskar.com/g/business/news/bank-baroda-data-leak-hacker-claim-customer-privacy-risk-140093421.html'},
   {source:'NewsBytes',link:'https://www.newsbytesapp.com/news/science/after-maharashtra-bank-hack-bank-of-baroda-faces-5tb-leak/story'}]},
 {cc:'PT',bank:true,date:'2026-12-24T13:14:00.000Z',topic:'credibom:exposure',
  title:'Credibom reports exposure of customer information at a service provider',label:'Provider incident',
  detail:'Credibom said the attack affected an external provider. It reported no evidence of access to its own systems.',
  source:'ECO',link:'https://eco.sapo.pt/2026/12/24/ciberataque-a-plataforma-externa-do-credibom-expoe-informacao-de-clientes/',
  references:[{source:'RTP',link:'https://www.rtp.pt/noticias/economia/credibom-confirma-que-ciberataque-a-prestador-externo-expos-informacao-de-clientes_n1787631'},
   {source:'Jornal de Notícias',link:'https://www.jn.pt/nacional/artigo/ciberataque-ao-banco-credibom-expoe-informacao-de-clientes/18162460'}]}
]
