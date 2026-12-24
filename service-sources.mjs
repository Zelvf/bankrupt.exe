// Service Watch is a separate, non-incident evidence lane. No headlines,
// excerpts, author data, raw posts or geographic coordinates are persisted.
import {banks} from './signals.mjs'
import countries from './public/countries.json' with {type:'json'}
const hour=3600000,windowMs=12*hour,expiry=48*hour
export const serviceSearches=[
 ['service-en','(bank OR banks OR banking OR ATM) AND ("cash shortage" OR "out of cash" OR "cash deliveries" OR "cash withdrawals" OR "banking outage" OR "keep cash" OR "branches closed" OR "ATM outage")'],
 ['service-eu','(banque OR banques OR banco OR bancos OR bancaria) AND ("manque de liquidités" OR "retrait" OR panne OR "falta de efectivo" OR interrupción OR "falta de dinheiro" OR indisponível)']
]
// Related outlets count as a single publisher. A publisher's country is
// never used to locate a service disruption.
const outlets=[
 ['Reuters','reuters.com'],['AP','apnews.com'],['Bloomberg','bloomberg.com'],['BBC','bbc.com bbc.co.uk'],
 ['The Guardian','theguardian.com'],['Financial Times','ft.com'],['CNBC','cnbc.com'],['CNN','cnn.com'],
 ['CBC','cbc.ca radio-canada.ca'],['Global News','globalnews.ca'],['CTV News','ctvnews.ca ctvnews.com'],
 ['The Globe and Mail','theglobeandmail.com'],['Toronto Star','thestar.com'],['Postmedia','nationalpost.com financialpost.com ottawacitizen.com'],
 ['ABC News Australia','abc.net.au'],['Nine','smh.com.au theage.com.au 9news.com.au'],['SBS','sbs.com.au'],
 ['RNZ','rnz.co.nz'],['CNA','channelnewsasia.com'],['The Straits Times','straitstimes.com'],
 ['The Hindu','thehindu.com thehindubusinessline.com'],['Indian Express','indianexpress.com financialexpress.com'],
 ['Times Group','timesofindia.indiatimes.com economictimes.indiatimes.com'],['NDTV','ndtv.com'],['Hindustan Times','hindustantimes.com livemint.com'],
 ['Dawn','dawn.com'],['The Daily Star','thedailystar.net'],['The Business Standard','tbsnews.net'],
 ['Daily Trust','dailytrust.com'],['The Punch','punchng.com'],['Channels Television','channelstv.com'],['The Nation','nation.africa'],
 ['News24','news24.com'],['Daily Maverick','dailymaverick.co.za'],['Al Jazeera','aljazeera.com aljazeera.net'],
 ['Le Monde','lemonde.fr'],['France Télévisions','franceinfo.fr francetvinfo.fr'],['France 24','france24.com rfi.fr'],
 ['Le Figaro','lefigaro.fr'],['Le Parisien','leparisien.fr lesechos.fr'],['El País','elpais.com'],['RTVE','rtve.es'],
 ['El Universal','eluniversal.com.mx'],['Milenio','milenio.com'],['La Nación','lanacion.com.ar'],['Clarín','clarin.com'],
 ['Globo','globo.com'],['Folha','uol.com.br folha.uol.com.br'],['Agência Brasil','ebc.com.br'],['Público','publico.pt'],['RTP','rtp.pt']
]
const trusted=new Map(outlets.flatMap(([source,hosts])=>hosts.split(' ').map(host=>[host,source])))
export const knownOutlet=host=>trusted.get(host)
const wires=[['Reuters',/\breuters\b/i],['AP',/\b(?:Associated Press|AP)\b/],['Bloomberg',/\bbloomberg\b/i],['AFP',/\b(?:afp|agence france.presse)\b/i],['Canadian Press',/\b(?:canadian press|presse canadienne)\b/i],['PTI',/\b(?:pti|press trust of india)\b/i]]
const normalize=t=>t.toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim()
const mentions=(text,term)=>(' '+text+' ').includes(' '+term+' ')
const places=new Map(Object.entries(countries).filter(([k])=>!['GE','JO','TR','TD','NE'].includes(k)).map(([k,[name]])=>[normalize(name),k]))
for(const [k,list] of Object.entries({GB:['uk','u k','britain','british','royaume uni','reino unido'],US:['u s','usa','estados unidos','etats unis'],CA:['canadian','canadiens'],AU:['australian','australians'],IN:['indian','indians','inde'],NG:['nigeria','nigerian','nigerians'],FR:['french','francais','francaise','francia'],ES:['espana','espanoles','spanish','espagne'],PT:['portuguese'],BR:['brasil','brasileiro','brasileiros'],DE:['german','allemagne','alemania'],IT:['italia','italie'],MX:['mexican','mexicain'],ZA:['south african'],SG:['singaporeans']}))
 for(const t of list)places.set(t,k)
const names=banks.flatMap(([name,,...aliases])=>[name,...aliases].map(alias=>[normalize(alias),name])).filter(([alias])=>alias.length>2)
const exclude=/\b(?:rumou?rs?|alleged|unconfirmed|fears?|speculation|may|might|could|possible|potential|risk|predicts?|planned|scheduled|maintenance|simulation|drills?|denies|denied|rejects|no|not|false|hoax|scam|fake|fraud|restored|resumed|resolved|last year|last month|opinion|rumeur|risque|pourrait|dement|aucun|aucune|sans|pas de|faux|retablie?|podria|rumores|niega|falso|nao|boato|nega|normalizado|restablecido|prevista|programada)\b/
const banking=/\b(?:bank|banks|banking|atms?|cash machines?|banques?|bancaire[s]?|bancos?|bancari[oa]s?|cajeros|caixas eletronicos)\b/
const topics=[
 ['Cash preparedness guidance',/\b(?:central bank|government|regulator|authorities|finance ministry|banque centrale|banco central)\b/,/\b(?:urges?|urge[ds]|advises?|advised|recommends?|calls on|guidance|advisory|conseille|recommande|recomienda|recomenda)\b/,/\b(?:cash|banknotes?|especes|efectivo|dinheiro)\b/],
 ['Cash delivery delays',/\b(?:cash deliveries|cash delivery|banknote deliveries|cash shipments|livraison de billets|entrega de efectivo|transporte de valores)\b/,/\b(?:delays?|delayed|disrupted|suspended|retards?|retrasos?|atrasos?)\b/],
 ['Cash access reports',/\b(?:cash shortages?|shortage of cash|out of cash|low on cash|ran out of notes|cash withdrawals? (?:limited|suspended|restricted)|limits? cash withdrawals?|restrictions on cash withdrawals|manque de liquidites|retraits? (?:limites?|suspendus?)|falta de efectivo|sin efectivo|falta de dinheiro|sem dinheiro)\b/],
 ['Branch access disruptions',/\b(?:branches|agences|sucursales|agencias)\b/,/\b(?:closed|shut|closures|fermees|cerradas|fechadas)\b/,/\b(?:temporary|temporarily|unexpectedly|outage|disruption|technical|temporairement|panne|temporalmente|interrupcion|temporariamente)\b/],
 ['ATM service interruptions',/\b(?:atms?|cash machines?|distributeurs|cajeros|caixas eletronicos)\b/,/\b(?:outages?|offline|unavailable|out of service|disrupted|down|panne|indisponibles?|interrupcion|indisponivel)\b/],
 ['Digital banking interruptions',/\b(?:online banking|mobile banking|internet banking|banking (?:apps?|outages?)|digital banking|banque en ligne|banca digital|banca en linea|aplicativo)\b/,/\b(?:outages?|offline|unavailable|disrupted|down|panne|indisponibles?|interrupcion|indisponivel)\b/]
]
// Duplicate detection only. Fingerprints are never used as public identifiers.
function fingerprint(s){
 let v=2166136261
 for(const c of s)v=Math.imul(v^c.charCodeAt(0),16777619)
 return v>>>0
}
export function initService(sql){
 sql.exec(`CREATE TABLE IF NOT EXISTS service_refs(link TEXT PRIMARY KEY,source TEXT,owner TEXT,stamp INTEGER,
 topic TEXT,country TEXT,bank TEXT,headline INTEGER,excerpt INTEGER);
 CREATE INDEX IF NOT EXISTS service_date ON service_refs(stamp)`)
}
export function stageService(sql,item){
 const {link,title,summary,date}=item
 const host=new URL(link).hostname.replace(/^(?:www|m|amp)\./,'')
 const source=trusted.get(host)
 if(!source||/[?？]/.test(title)||/\/(?:opinion|sponsored|press-releases?|blogs?|advertorial|liveblog)\//i.test(link))return
 const text=normalize(title+' '+summary)
 if(!banking.test(text)||exclude.test(text))return
 const countryCodes=new Set([...places].filter(([word])=>word&&mentions(text,word)).map(([,c])=>c))
 if(countryCodes.size!==1)return
 const country=[...countryCodes][0]
 const topic=topics.find(([, ...rules])=>rules.every(r=>r.test(text)))?.[0]
 if(!topic)return
 if(country==='CA'&&(topic.startsWith('Cash')||topic.startsWith('Branch'))&&date>='2026-12-22'&&date<'2026-12-25')return
 const owner=wires.find(([,re])=>re.test(title+' '+summary+' '+item.source))?.[0]||source
 const bank=names.find(([alias])=>mentions(text,alias))?.[1]||''
 sql.exec('INSERT OR IGNORE INTO service_refs VALUES(?,?,?,?,?,?,?,?,?)',link,source,owner,Date.parse(date),
  topic,country,bank,fingerprint(normalize(title)),summary.length<40?0:fingerprint(normalize(summary)))
}
// A single pair describes reporting on one topic. It never implies that
// all branches are affected, or that a cyberattack caused a service change.
export function serviceWatch(sql,now=Date.now(),age=expiry){
 if(!sql.exec("SELECT 1 FROM sqlite_master WHERE type='table' AND name='service_refs'").toArray().length)return []
 const items=sql.exec('SELECT * FROM service_refs WHERE stamp BETWEEN ? AND ? ORDER BY stamp DESC,link LIMIT 400',now-Math.min(age,expiry),now).toArray()
 const rows=[],used=new Set()
 for(const item of items){
  const key=item.country+'|'+item.topic
  if(used.has(key))continue
  const partner=items.find(x=>x.country===item.country&&x.topic===item.topic&&x.source!==item.source&&x.owner!==item.owner&&
   Math.abs(item.stamp-x.stamp)<=windowMs&&x.headline!==item.headline&&(!x.excerpt||x.excerpt!==item.excerpt)&&
   (!x.bank||!item.bank||item.bank===x.bank))
  if(!partner)continue
  used.add(key)
  rows.push({topic:item.topic,country:item.country,date:new Date(item.stamp).toISOString(),links:[item,partner].map(({source,link})=>({source,link}))})
  if(rows.length>=8)break
 }
 return rows
}
export const pruneService=(sql,now)=>sql.exec('DELETE FROM service_refs WHERE stamp<?',now-expiry)
