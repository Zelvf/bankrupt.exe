import {banks} from './signals.mjs'
// Only fixed diagnostics can enter the route status and private feed warning.
export function feedDiagnostic(value){
 return typeof value==='string'&&/^(?:HTTP [345]\d\d|Invalid feed|No valid entries|Request timed out|Rate limited)$/.test(value)?value:''
}
// Small regional feeds rotate independently of the public incident index.
// The optional last field is the publisher's article host when it differs.
export const regional=[
 ['BBC Indonesia','id','https://feeds.bbci.co.uk/indonesia/rss.xml'],
 ['BBC Bangla','bn','https://feeds.bbci.co.uk/bengali/rss.xml'],
 ['BBC Brasil','pt','https://feeds.bbci.co.uk/portuguese/rss.xml'],
 ['BBC Swahili','sw','https://feeds.bbci.co.uk/swahili/rss.xml'],
 ['BBC Urdu','ur','https://feeds.bbci.co.uk/urdu/rss.xml'],
 ['BBC Persian','fa','https://feeds.bbci.co.uk/persian/rss.xml'],
 ['BBC Turkish','tr','https://feeds.bbci.co.uk/turkce/rss.xml'],
 ['BBC Tamil','ta','https://feeds.bbci.co.uk/tamil/rss.xml'],
 ['Indian Express','en','https://indianexpress.com/section/business/feed/'],
 ['ABC Australia','en','https://www.abc.net.au/news/feed/51120/rss.xml'],
 ['CBC Canada','en','https://www.cbc.ca/webfeed/rss/rss-business'],
 ['Daily Trust','en','https://dailytrust.com/feed/'],
 ['BleepingComputer','en','https://www.bleepingcomputer.com/feed/'],
 ['BBC Mundo','es','https://feeds.bbci.co.uk/mundo/rss.xml','bbc.com'],
 ['CyberDefence24','pl','https://cyberdefence24.pl/rss'],
 ['TechCabal','en','https://techcabal.com/feed/'],
 ['BBC Arabic','ar','https://feeds.bbci.co.uk/arabic/rss.xml','bbc.com'],
 ['ETNews','ko','https://rss.etnews.com/Section902.xml','etnews.com'],
 ['Siber Bülten','tr','https://siberbulten.com/feed/'],
 ['Cybersecurity360','it','https://www.cybersecurity360.it/feed/'],
 ['KrebsOnSecurity','en','https://krebsonsecurity.com/feed/'],
 ['Security.NL','nl','https://www.security.nl/rss/headlines.xml'],
 ['VnExpress','vi','https://vnexpress.net/rss/kinh-doanh.rss'],
 ['Blognone','th','https://www.blognone.com/atom.xml'],
 ['CNA','en','https://www.channelnewsasia.com/api/v1/rss-outbound-feed?_format=xml'],
 ['Sekurak','pl','https://sekurak.pl/feed/'],
 ['The Cyber Express','en','https://thecyberexpress.com/feed/']
]
export const markets=[
 ['BR','pt-BR','banco (invasão OR ciberataque OR "ataque hacker" OR vazamento)'],
 ['JP','ja','銀行 (サイバー攻撃 OR 不正アクセス OR 情報流出 OR ランサムウェア)'],
 ['NG','en','bank (cyberattack OR hacked OR breach OR ransomware)'],
 ['MX','es-419','banco (ciberataque OR hackeo OR filtración OR ransomware)'],
 ['IN','hi','बैंक (हैक OR "साइबर हमला" OR "डेटा लीक")'],
 ['FR','fr','banque (cyberattaque OR piratage OR "fuite de données" OR rançongiciel)'],
 ['EG','ar','بنك (اختراق OR "هجوم سيبراني" OR تسريب)'],
 ['DE','de','Bank (Cyberangriff OR Datenleck OR Hackerangriff OR Ransomware)'],
 ['ID','id','bank (diretas OR "serangan siber" OR "kebocoran data")'],
 ['ES','es','(banco OR banca OR Cajamar OR Kutxabank) (ciberataque OR hackeo OR filtración OR ransomware OR "acceso no legítimo" OR "acceso no autorizado")'],
 ['KR','ko','은행 (해킹 OR 사이버공격 OR 유출 OR 랜섬웨어)'],
 ['TR','tr','banka ("siber saldırı" OR "veri sızıntısı" OR hacklendi)'],
 ['TW','zh-TW','銀行 (駭客 OR 外洩 OR 網路攻擊 OR 勒索軟體)'],
 ['IT','it','banca ("attacco informatico" OR "attacco hacker" OR "furto di dati")'],
 ['ZA','en','bank (cyberattack OR hacked OR "data breach" OR ransomware)'],
 ['PL','pl','bank (cyberatak OR "wyciek danych" OR ransomware)'],
 ['RU','ru','банк (кибератака OR взлом OR утечка)'],
 ['IN','en','bank (cyberattack OR hacked OR "data breach" OR ransomware)']
]
export const searches=markets.map(([country,locale,query])=>{
 const lang=locale.split('-')[0]
 const params=new URLSearchParams({q:query+' when:1d',hl:locale==='en'?'en-'+country:locale,gl:country,ceid:country+':'+locale})
 return ['News search '+country+'-'+lang,lang,'https://news.google.com/rss/search?'+params]
})

const names=banks.flatMap(([name,,...aliases])=>[name,...aliases]).map(s=>s.toLowerCase())
const institution=/ធនាគារ|ব্যাংক|ব্যাঙ্ক|வங்கி|بینک|بانک|benki|interbank|cajamar|kutxabank|bawag|bancari[oa]|bank|credit union|banc[ao]|banque|caisse d['’]épargne|sparkasse|kredi|bănci|banco|сбер|банк|बैंक|بنك|بنوك|مصرف|銀行|银行|은행|ngân hàng|ธนาคาร|itau|itaú|bradesco|nubank|caixa|icici|hdfc|mufg|smbc|sbi\b|dbs\b|ocbc|maybank|gtco|gtb\b|zenith|uba\b|firstbank|opay|chase\b|citi\b|capital one|lloyds|natwest|scotiabank|rabobank/iu
const cyber=/infiltrat|fraudulent transactions|unauthori[sz]ed transfers|intrusi[oó]n|លួច|হ্যাক|সাইবার|তথ্য ফাঁস|இணையத் தாக்குதல்|சைபர்|ஹேக்|தரவு கசிவு|سائبر|ہیک|ڈیٹا لیک|سایبری|هک|نشت اطلاعات|نفوذ|dukuzi|mtandao|hack|cyber|breach|zugriff|acceso no (?:autorizado|legítimo)|amenaza digital|unauthori[sz]ed transactions|cyberatak|wyciek|ransom|leak|intrusion|ddos|data theft|unauthori[sz]ed access|stolen data|compromis|ciber|filtra[çc]|vazamento|invas[aã]o|ataque inform[aá]tico|fuite|pirat|rançongiciel|attaque informatique|angriff|datenleck|datenpanne|furto di dati|attacco informatico|violazione|wyciek|włamanie|siber|saldırı|sızıntı|datalek|diretas|kebocoran|кибер|взлом|утеч|атак|اختراق|اخترق|هجوم|هجمات|تسريب|فدية|साइबर|हैक|लीक|सेंध|サイバー|不正アクセス|流出|漏[え洩]|攻[撃击擊]|ランサム|駭客|黑客|外[洩泄]|勒索|入侵|泄露|해킹|사이버|유출|랜섬|tấn công|rò rỉ|xâm nhập|แฮก|โจมตี|รั่วไหล/iu
const zhProvider=/第三方支付|[电電]子支付|支付(?:機構|机构|平台|公司|業者|业者)/u
export function relevant({title,summary='',search}){
 const raw=(title+' '+summary).normalize('NFKC').toLowerCase()
 // A local search already targets banks. Allow unfamiliar institution names.
 return (cyber.test(raw)||raw.includes('遭駭'))&&(search||institution.test(raw)||zhProvider.test(raw)||names.some(n=>raw.includes(n)))
}
export const cleanText=(value,limit)=>String(value?.['#text']??(typeof value==='string'?value:''))
 .replace(/<[^>]*>/g,' ').replace(/&(?:nbsp|#160);/g,' ').replace(/&amp;/g,'&')
 .replace(/[\p{C}\s]+/gu,' ').trim().slice(0,limit)
