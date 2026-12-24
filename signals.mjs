// Headlines are retained verbatim. Only the event type and institution are normalized.
export const partners=[
 ['ZATAZ','fr','https://www.zataz.com/feed/'],['RedesZone','es','https://www.redeszone.net/feed/'],
 ['Canaltech','pt','https://canaltech.com.br/rss/'],['heise Security','de','https://www.heise.de/security/feed.xml'],
 ['Al Jazeera Arabic','ar','https://www.aljazeera.net/aljazeerarss/a7c186be-4119-4c30-ab8f-fcceebcac45a/4e9f594a-03af-4696-ab98-880c58cd6718'],
 ['iThome','zh','https://www.ithome.com.tw/rss/security'],['Security NEXT','ja','https://www.security-next.com/feed'],
 ['BBC Hindi','hi','https://www.bbc.com/hindi/index.xml'],['SecurityLab','ru','https://www.securitylab.ru/_Services/Export/RSS/news/']]
export const banks=[
 ['Resona Bank','JP','りそな銀行'],['Korea Investment Savings Bank','KR','한국투자저축은행'],['Hana Savings Bank','KR','하나저축은행'],
 ['BAWAG (easybank)','AT','BAWAG','BAWAG P.S.K.','easybank'],['Grupo Cooperativo Cajamar','ES','Cajamar','Cajamar Caja Rural'],
 ['Interbank','PE','Banco Internacional del Perú'],
 ['Bank of America','US','bofa'],['JPMorgan Chase','US','jp morgan chase','jpmorgan'],['Citibank','US','citigroup'],['Wells Fargo','US'],['Western Alliance Bank','US'],['Huntington Bank','US'],['FinWise Bank','US'],
 ['Deutsche Bank','DE','ドイツ銀行'],['Commerzbank','DE'],['Santander','ES','banco santander'],['BBVA','ES'],['CaixaBank','ES'],['HSBC','GB','滙豐銀行','汇丰银行'],['Barclays','GB'],
 ['Crédit Agricole','FR'],['BNP Paribas','FR'],['La Banque Postale','FR'],['Société Générale','FR'],['Banco do Brasil','BR'],['Banco Itaú','BR','itaú unibanco'],['Banco Bradesco','BR'],
 ['State Bank of India','IN','भारतीय स्टेट बैंक'],['Bank of India','IN','बैंक ऑफ इंडिया'],['HDFC Bank','IN','एचडीएफसी बैंक'],['ICICI Bank','IN','आईसीआईसीआई बैंक'],
 ['Bank of China','CN','中国银行','中國銀行'],['ICBC','CN','中国工商银行','中國工商銀行'],['Cathay United Bank','TW','國泰世華銀行'],
 ['MUFG Bank','JP','三菱UFJ銀行'],['Mizuho Bank','JP','みずほ銀行'],['SMBC Bank','JP','三井住友銀行'],
 ['Sberbank','RU','сбербанк'],['VTB Bank','RU','банк втб'],['Al Rajhi Bank','SA','مصرف الراجحي'],['National Bank of Egypt','EG','البنك الأهلي المصري'],['Qatar National Bank','QA','بنك قطر الوطني'],
 ['Zenith Bank','NG'],['Access Bank','NG'],['Punjab & Sind Bank','IN','punjab and sind bank'],['Bank of Maharashtra','IN','बैंक ऑफ महाराष्ट्र'],['Caixa Geral de Depósitos','PT'],['Belize Bank','BZ']]
const aliases=banks.flatMap(([org,c,...names])=>[org,...names].map(s=>[s.toLowerCase(),org,c])).sort((a,b)=>b[0].length-a[0].length)
const types=[
 ['Ransomware',/ransomware|rançongiciel|ランサムウェア|勒索軟體|勒索软件|برمجيات الفدية|रैनसमवेयर|вымогател/i],
 ['Disruption',/ddos|déni de service|denegación de servicio|拒绝服务|阻斷服務|サービス拒否|حجب الخدمة/i],
 ['Data breach',/fuite de données|filtración de datos|vazamento de dados|datenleck|datendiebstahl|تسريب بيانات|資料外洩|数据泄露|情報漏[え洩]|डेटा लीक|утечк[аи] данных/i],
 ['Intrusion',/cyberattaque|piraté|ciberataque|ataque cibernético|hackeado|cyberangriff|hackerangriff|هجوم (?:سيبراني|إلكتروني)|اختراق|網路攻擊|网络攻击|遭駭|サイバー攻撃|不正アクセス|साइबर हमला|हैक हुआ|кибератак|взломан/i]]
export function translate(title){
 if(/phishing|hameçonnage|clientes|clients|kunden|risque|simula|dément|falso|nega |kein |warnung|prevención|未遭|未受|否认|否認|防止|訓練|顧客|عملاء|ग्राहक|клиент|опроверг|[?？]/i.test(title))return
 const match=aliases.find(([n])=>title.toLowerCase().includes(n))
 const cat=types.find(([,re])=>re.test(title))?.[0]
 if(match&&cat)return {target:match[1],country:match[2],category:cat,normalized:match[1]+' hit by '+({Intrusion:'cyberattack',Disruption:'DDoS','Data breach':'data breach',Ransomware:'ransomware'})[cat]}
}
export const filings=[[1212545,'Western Alliance Bancorporation'],[49196,'Huntington Bancshares'],[19617,'JPMorgan Chase'],[70858,'Bank of America'],[72971,'Wells Fargo'],[831001,'Citigroup']]
export function notices([id,org],d){
 if(Number(d.cik)!==id)throw Error('Issuer mismatch')
 const f=d.filings.recent
 return f.items.flatMap((items,i)=>{
 const a=f.accessionNumber[i]
 if(!/^8-K(\/A)?$/.test(f.form[i])||!items.split(',').some(x=>x.trim()==='1.05')||!/^\d{10}-\d\d-\d{6}$/.test(a))return []
 return [{source:'SEC EDGAR',origin:'filing',title:org+' · '+f.form[i]+' · Item 1.05 material cybersecurity incident',date:new Date(f.acceptanceDateTime[i]).toISOString(),link:'https://www.sec.gov/Archives/edgar/data/'+id+'/'+a.replaceAll('-','')+'/'+a+'-index.htm',issuer:org}]
 })
}
export function signature(t){
 const group=t.match(/\b(?:lockbit|qilin|cl0p|alphv|blackcat|akira|play ransomware|ransomhouse|predatory sparrow|killnet|shinyhunters|black basta)\b/i)?.[0]?.toLowerCase()
 const type=/ddos/i.test(t)?'ddos':/ransomware/i.test(t)?'ransomware':/data breach|data leak/i.test(t)?'breach':''
 const event=t.match(/(?:incident|attack|breach) (?:of|on) (\d{4}-\d\d-\d\d)/i)?.[1]
 return {group,type,event}
}
export function related(r,p,follow=false){
 const a=signature(r.reports.map(x=>x.normalized||x.title).join(' ')), b=signature(p.normalized||p.title)
 if(a.event&&b.event)return a.event===b.event
 if(a.group&&b.group&&a.group!==b.group)return false
 if(a.type&&b.type&&a.type!==b.type&&[a.type,b.type].includes('ddos'))return false
 const days=Math.abs(Date.parse(p.date)-Date.parse(r.date))/864e5
 if(days<=90&&overlap(r.reports.map(x=>x.title).join(' '),p.title)>=.6)return true
 return follow||days<(b.group&&a.group===b.group||b.type&&a.type===b.type||!r.id.startsWith('A')?90:14)
}
export function enrich(r){
 if(!r.reports.length)return
 const text=r.reports.map(p=>p.title).join(' | ')
 const group=signature(text).group
 r.publishers=new Set(r.reports.map(p=>(p.source||'unknown').toLowerCase().split(' · ')[0])).size
 if(r.confidence==='Automated'){
 r.confidence=/claim|alleged|suspected/i.test(text)?'Claim':r.publishers>1?'Multiple reports':'Automated'
 r.evidence+=' '+r.publishers+' named publisher(s). Headline matches are provisional.'
 }
 if(group)r.group=group
 if(!r.ai&&/\bAI[- ](?:powered|assisted|driven|enabled) (?:cyber)?(?:attack|hack|intrusion)/i.test(text))r.ai='AI involvement stated in linked headline'
 for(const p of r.reports){
 if(/could|may |estimated|up to|denies|no loss|demand|avert|prevent|alleged|nearly/i.test(p.title))continue
 const m=p.title.match(/(?:loses|lost|stole|theft of|loss of)\s+(USD|EUR|GBP|INR|€|£)\s*([\d,]+(?:\.\d+)?)\s*(million|billion|crore|thousand)?\b/i)
 if(m&&!r.loss){
 const amount=Number(m[2].replaceAll(',',''))*({million:1e6,billion:1e9,crore:1e7,thousand:1e3}[m[3]?.toLowerCase()]||1)
 if(Number.isSafeInteger(amount)){r.money=[({'€':'EUR','£':'GBP'})[m[1]]||m[1].toUpperCase(),amount];r.loss=m[0];r.lossSource=p.link}
 }
 const n=p.title.match(/(?<![\d,.])\b(\d{1,3}(?:,\d{3})+|\d+)\s+(?:customer )?records\b/i)
 if(n&&!r.records){r.recordCount=Number(n[1].replaceAll(',',''));r.records=n[0];r.recordSource=p.link}
 }
}
export function trends(rows,now=Date.now()){
 const dates=rows.map(r=>Date.parse(r.reports.at(-1)?.date||r.date)).filter(t=>t<=now)
 const count=(a,b)=>dates.filter(t=>t>now-b*864e5&&t<=now-a*864e5).length
 const periods=[7,30,365].map(n=>[n,count(0,n),count(n,n*2)])
 const recent=count(0,2),baseline=count(2,30)/14
 return {periods,recent,baseline,warning:recent>=4&&baseline>=1&&recent>=baseline*2}
}

// Compare event details independently of a publisher's wording.
function clues(text){
 const tags=new Set()
 for(const [key,pattern] of Object.entries({
  cards:/card payments?|debit cards?|credit cards?/i, transfers:/unauthori[sz]ed (?:payments?|transfers?)|wire transfers?|swift transfers?/i,
  atm:/cash withdrawals?|atms?\b/i, online:/mobile banking|online services|banking app|online banking/i,
  email:/mailbox|email account/i, identities:/social security|\bssns?\b/i,
  offline:/offline|service disruption|suspends|outage/i, theft:/theft|stolen|stole|exfiltrat/i, extortion:/extortion|ransom demand/i
 }))if(pattern.test(text))tags.add(key)
 for(const n of text.match(/\b\d[\d,]{3,}\s+(?:records|customers|accounts|people)\b/gi)||[])tags.add(n.replaceAll(',','').toLowerCase())
 return tags
}
export function overlap(a,b){
 const left=clues(a),right=clues(b),union=new Set([...left,...right])
 return union.size<2?0:[...left].filter(x=>right.has(x)).length/union.size
}
export function warnings(rows,C,now=Date.now()){
 const groups=new Map([['Worldwide',rows]])
 for(const r of rows)for(const region of new Set(r.c.map(k=>C[k]?.[1]).filter(Boolean))){
 if(!groups.has(region))groups.set(region,[])
 groups.get(region).push(r)
 }
 return [...groups].flatMap(([region,events])=>{
 const t=trends(events,now)
 if(!t.warning)return []
 const cats=new Map()
 for(const e of events){
 const date=Date.parse(e.reports.at(-1)?.date||e.date)
 if(date<=now&&date>now-2*864e5)cats.set(e.cat,(cats.get(e.cat)||0)+1)
 }
 return [{region,recent:t.recent,baseline:t.baseline,top:[...cats].sort((a,b)=>b[1]-a[1])[0][0]}]
 })
}
