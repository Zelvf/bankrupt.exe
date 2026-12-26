import {gapPlan,relevantFinance} from './coverage-gaps.mjs'
import {nationalAlert,queueAlert} from './cyber-briefs.mjs'
// https://gnews.io/docs/search-endpoint · https://gnews.io/docs/error-handling
// Essential only. Configure GNEWS_API_KEY as a Worker secret after activation.
// Each query pairs local bank terms with evidence of a cyber incident. Restrict
// matching to headline/description, never pass article bodies or media through.
import {cleanText,relevant,markets} from './news-sources.mjs'
import {canonical} from './incident.mjs'
import {routes} from './direct.mjs'
import {initService,stageService,pruneService,serviceSearches,serviceWatch} from './service-sources.mjs'
export {serviceWatch}
const minute=60000,day=1440*minute,quota=1000
const topics=[
 ['en','(bank OR banks OR banking OR HSBC OR Barclays OR Citi) AND (cyberattack OR "cyber attack" OR ransomware OR DDoS OR "data breach" OR "unauthorized access" OR "data theft" OR hacked OR "cyber incident")'],
 ['es-pt','(banco OR bancos OR bancaria OR bancário OR Interbank) AND (ciberataque OR "ataque hacker" OR hackeo OR "filtración de datos" OR ransomware OR "vazamento de dados" OR invasão OR "amenaza digital")'],
 ['ja-zh','(銀行 OR 银行) AND (サイバー攻撃 OR 不正アクセス OR 情報漏洩 OR 情報流出 OR ランサムウェア OR 駭客 OR 外洩 OR 網路攻擊 OR 黑客 OR 数据泄露 OR 网络攻击 OR 勒索软件)'],
 ['hi-mr-bn','(बैंक OR बँक OR बँकेवर OR ব্যাংক OR ব্যাঙ্ক) AND (हैक OR "साइबर हमला" OR "डेटा लीक" OR "सायबर हल्ला" OR হ্যাক OR সাইবার OR "তথ্য ফাঁস")'],
 ['fr-it','(banque OR banques OR banca OR banche) AND (cyberattaque OR piratage OR "fuite de données" OR rançongiciel OR ransomware OR "attacco informatico" OR "furto di dati")'],
 ['ar-he','(بنك OR بنوك OR البنك OR المصرف OR בנק OR הבנק) AND (اختراق OR "هجوم سيبراني" OR تسريب OR "هجوم إلكتروني" OR "מתקפת סייבר" OR "דליפת מידע" OR כופרה)'],
 ['de-nl-no-sv','(Bank OR Banken OR banker OR easybank) AND (Cyberangriff OR Hackerangriff OR Datenleck OR datalek OR cyberaanval OR dataangrep OR hackerangrepp OR dataintrång OR "unbefugter Zugriff")'],
 ['id-tr','(bank OR banka OR bankası) AND (diretas OR "serangan siber" OR "kebocoran data" OR "siber saldırı" OR "veri sızıntısı" OR hacklendi)'],
 ['ru-uk','(банк OR банка OR банки OR банку) AND (кибератака OR взлом OR "утечка данных" OR кібератака OR злам OR "витік даних" OR DDoS)'],
 ['ta-te-ml-pa','(வங்கி OR బ్యాంక్ OR ബാങ്ക് OR ਬੈਂਕ) AND (ஹேக் OR சைபர் OR "தரவு கசிவு" OR హ్యాక్ OR "సైబర్ దాడి" OR ഹാക്ക് OR "സൈബർ ആക്രമണം" OR ਹੈਕ OR "ਸਾਈਬਰ ਹਮਲਾ")'],
 ['ro-el','(bancă OR banca OR bănci OR τράπεζα OR τράπεζες) AND ("atac cibernetic" OR "scurgere de date" OR ransomware OR κυβερνοεπίθεση OR "διαρροή δεδομένων")']
]
// Combining marks in Indic words are not letters in Unicode. Quote those
// tokens too so they obey GNews's literal-phrase query syntax.
const queryText=q=>q.replace(/"[^"]+"|[\p{L}\p{M}\p{N}]+/gu,word=>
 !word.startsWith('"')&&/\p{M}/u.test(word)?'"'+word+'"':word)
const moreBanks=/בנק|बँक|బ్యాంక|ബാങ്ക|ਬੈਂਕ|τράπεζ|bancă|bănci/iu
const moreCyber=/סייבר|דליפת מידע|כופרה|सायबर|హ్యాక్|సైబర్|ഹാക്ക്|സൈബർ|ਹੈਕ|ਸਾਈਬਰ|κυβερνοεπίθεση|διαρροή δεδομένων|scurgere de date|dataangrep|dataintrång|кібер|злам|витік/iu
const blocked=/(^|\.)(?:x\.com|twitter\.com|t\.co|facebook\.com|reddit\.com|instagram\.com|youtube\.com|tiktok\.com|news\.google\.com|gnews\.io|t\.me|linkedin\.com|localhost|local|internal)$/i
const normalizeHost=h=>h.replace(/^(?:www|m|amp)\./,'')
function article(a,from,now,service=false,targeted=false){
 try{
  const title=cleanText(a.title,400),summary=cleanText(a.description,780)
  const text=title+' '+summary
  const stamp=Date.parse(a.publishedAt)
  if(!title||!(stamp>=from&&stamp<=now)||!/^[a-z]{2}$/.test(a.lang))return
  const u=new URL(a.url),publisher=new URL(a.source.url)
  const domain=normalizeHost(publisher.hostname),host=normalizeHost(u.hostname)
  if(u.protocol!=='https:'||u.username||u.password||u.port||u.href.length>1024||
     !['https:','http:'].includes(publisher.protocol)||!domain.includes('.')||!/[a-z]$/i.test(domain)||
     blocked.test(domain)||blocked.test(host)||host!==domain&&!host.endsWith('.'+domain)||
     u.pathname==='/'&&!u.search)return
  const source=cleanText(a.source.name,100)||domain
  if(!service&&!relevantFinance(text)&&!(targeted&&/breach|hack|attack|ransomware|unauthorized access|ciberataque|cyberattaque|不正アクセス|漏えい|κυβερνοεπίθεση/i.test(text))&&!relevant({title,summary})&&!(moreCyber.test(text)&&(/bank|банк|banca/iu.test(text)||moreBanks.test(text)))
     &&!(moreBanks.test(text)&&relevant({title,summary,search:true})))return
  const link=canonical(u.href)
  return {title,summary,link,source,date:new Date(stamp).toISOString(),lang:a.lang,
   domain,search:false,via:'GNews'}
 }catch{return}
}
const one=(sql,q,...args)=>sql.exec(q,...args).toArray()[0]
function init(sql){
 initService(sql)
 sql.exec(`CREATE TABLE IF NOT EXISTS gnews_log(slot INTEGER PRIMARY KEY,at INTEGER,topic TEXT,status INTEGER,seen INTEGER,added INTEGER,overlap INTEGER,resume INTEGER);
 CREATE TABLE IF NOT EXISTS investigation(identity TEXT PRIMARY KEY,checked INTEGER);
 CREATE TABLE IF NOT EXISTS search_pages(topic TEXT PRIMARY KEY,query TEXT,start INTEGER,until INTEGER,page INTEGER,checked INTEGER);
 CREATE INDEX IF NOT EXISTS gnews_time ON gnews_log(at);
 CREATE TABLE IF NOT EXISTS gnews_sources(link TEXT PRIMARY KEY,at INTEGER);
 CREATE INDEX IF NOT EXISTS gnews_on ON gnews_sources(at)`)
}
const titleKey=t=>t.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
function stage(sql,world,articles,now,from,until,targeted){
 const known=new Set(),titles=new Set()
 for(const i of world.items){
  // Prefer a direct, full publisher link over an index redirect.
  if(i.search)continue
  known.add(canonical(i.link));titles.add(titleKey(i.title))
 }
 let added=0,overlap=0
 for(const a of articles){
  const item=article(a,from,until,false,targeted)
  if(!item)continue
  const k=titleKey(item.title)
  if(known.has(item.link)||titles.has(k)||one(sql,'SELECT 1 FROM news_queue WHERE link=? OR titlekey=? LIMIT 1',item.link,k)){
   overlap++;continue
  }
  known.add(item.link);titles.add(k)
  world.items.push({...item,recovered:Date.parse(item.date)<world.since})
  sql.exec('INSERT OR IGNORE INTO gnews_sources VALUES(?,?)',item.link,now)
  added++
 }
 return {added,overlap}
}
// 960 slots per UTC day, including recovery and evidence searches.
const globalSearches=[
 ['se-asia','(bank OR banks OR ธนาคาร OR ធនាគារ OR "ngân hàng") AND (hackers OR cyberattack OR breached OR แฮก OR โจมตี OR លួច OR "tấn công")'],
 ['africa','(bank OR banks OR benki OR banque) AND (Kenya OR Ghana OR Nigeria OR Uganda OR Africa OR Tanzania) AND (cyberattack OR hacked OR cyberattaque OR udukuzi OR breach)'],
 ['latam','(banco OR bancoop OR Interbank OR bancaria) AND (Perú OR Argentina OR Chile OR Colombia OR México OR Ecuador) AND (hackeo OR ciberataque OR intrusión OR "amenaza digital")'],
 ['regulators','(banks OR banking) AND (governor OR regulator OR "central bank") AND (hacked OR hackers OR infiltrated OR unauthorized OR cyberattack OR breach)'],
 ['korea','(은행 OR 저축은행 OR "savings bank") AND (해킹 OR 개인정보 OR 침해 OR 유출 OR breach OR hacked)'],
 ['europe','(bank OR banque OR banca OR banco OR BAWAG OR Cajamar) AND (intrusion OR "unbefugter Zugriff" OR "acceso no legítimo" OR Cyberangriff OR ciberataque OR cyberattaque)']
]
const recoveryTopics=[...topics,...globalSearches]
// Rotate disjoint groups every 15 min. Every six hours run all search groups
// over the last week. Four older slices together cover days 7–30 daily.
export function recoveryPlan(j,now){
 const offset=j%240,block=Math.floor(j/240)%4
 const make=(name,idx,days,to=0)=>{
  const [key,q]=recoveryTopics[idx%recoveryTopics.length]
  return {topic:name+'-'+key,q,from:now-days*day,until:now-to*day,route:name}
 }
 if(j%10===1)return make('24h',Math.floor(j/10),1)
 const i=Math.floor(offset/10)
 if(j%10===3&&i<recoveryTopics.length)return make('7d',i,7)
 if(j%10===5&&i<recoveryTopics.length){
  const midnight=Math.floor(now/day)*day
  const high=midnight+day-[7,13,19,25][block]*day
  return {...make('30d',i,30),from:Math.max(now-30*day,high-7*day),until:high}
 }
}
function investigate(sql,now,backupOnly=false){
 // Search the same market on a different transport after repeated failures.
 const failure=one(sql,`SELECT f.source,f.lang FROM news_feeds f JOIN coverage_routes c USING(source)
 LEFT JOIN investigation i ON i.identity='feed:'||f.source
 WHERE (c.fails>=2 OR (c.fails>=1 AND f.success IS NULL)) AND f.source NOT LIKE 'GNews · %' AND (i.checked IS NULL OR i.checked<?)
 ORDER BY i.checked IS NULL DESC,i.checked,c.started LIMIT 1`,now-3600000)
 if(failure){
  const name=routes.find(r=>r[0]===failure.source)?.[4]||failure.source.split(' · ')[1]
  const m=marketSearches.find(r=>r[0]===failure.source)
  const q=failure.source==='NSE India'?'(bank OR banks) AND (NSE OR BSE OR exchange OR India) AND (breach OR hacked OR cyberattack OR "cyber incident")':
   failure.source==='Nasdaq Company News'?'(bank OR banking OR banks) AND (Nasdaq OR SEC OR "8-K" OR "US bank") AND (breach OR cyberattack OR intrusion OR hacked)':
   failure.source==='Resona Bank'?'(りそな銀行 OR "Resona Bank") AND (不正アクセス OR 情報漏えい OR サイバー攻撃 OR breach OR hack)':
   failure.source==='iThome'?'(銀行 OR 银行 OR 支付機構 OR 支付机构 OR 第三方支付 OR 電子支付 OR 电子支付 OR 支付平台 OR 支付公司 OR 支付業者) AND (駭客 OR 黑客 OR 遭駭 OR 外洩 OR 泄露 OR 網路攻擊 OR 网络攻击 OR 勒索軟體 OR 勒索软件 OR 入侵)':
   name?'"'+name+'" AND (breach OR hack OR cyberattack OR intrusion OR ransomware OR "unauthorized access")':
   m?.[2]||recoveryTopics.find(([region])=>region.split('-').includes(failure.lang))?.[1]||topics[0][1]
  return {identity:'feed:'+failure.source,route:'backup',topic:'backup-'+failure.source,q,from:now-day,until:now}
 }
 if(backupOnly)return
 const pending=one(sql,`SELECT v.identity,json_extract(v.body,'$.org') org FROM v_signals v
  LEFT JOIN investigation i ON v.identity=i.identity
  WHERE v.matched IS NULL AND v.stamp>? AND (i.checked IS NULL OR i.checked<?)
  ORDER BY (i.checked IS NULL) DESC,v.stamp DESC LIMIT 1`,now-30*day,now-12*3600000)
 if(pending){
  const name=String(pending.org).replace(/[^\p{L}\p{M}\p{N} .&'-]/gu,' ').trim().slice(0,65)
  if(name.length>=3)return {identity:pending.identity,topic:'follow-up',route:'follow-up',
   q:'"'+name+'" AND (cyberattack OR breach OR hacked OR intrusion OR attack OR cyberattaque OR ciberataque OR hack OR ransomware)',from:now-30*day,until:now}
 }
 const backlog=one(sql,'SELECT * FROM search_pages WHERE checked>? ORDER BY checked LIMIT 1',now-day)
 if(backlog)return {...backlog,route:'more',q:backlog.query,from:backlog.start}
}
// For countries outside the index's country filters search by names globally.
const outside={
 NG:'(Nigeria OR Nigerian OR Lagos OR Zenith OR GTBank)',
 ZA:'("South Africa" OR "South African" OR Capitec OR Nedbank OR Absa)',
 KR:'(은행 OR "Korean bank" OR "savings bank" OR Kookmin OR Shinhan) AND (해킹 OR 유출 OR cyberattack OR breach)',
 PL:'(bank OR banku OR "Polish bank") AND (cyberatak OR "wyciek danych" OR ransomware OR włamanie OR "data breach")'
}
export const marketSearches=[['Bank search','en','(bank OR banks OR banking) AND (cyberattack OR hacked OR "data breach" OR "cyber incident" OR "unauthorized transactions" OR "unauthorised transactions")','us'],
 ...markets.map(([country,locale,pattern])=>{
  const lang=locale.split('-')[0]
  let query=pattern.replace(' (',' AND (')
  if(country==='ES')query=pattern.replace(') (',') AND (')
  if(country==='NG'||country==='ZA')query=outside[country]+' AND '+query
  if(country==='KR'||country==='PL')query=outside[country]
  return ['News search '+country+'-'+lang,lang,query,outside[country]?null:country.toLowerCase()]
 })]
const regions=[1,3,5,7,9,11,13,15,17]
export function schedule(j){
 if(j%20===19)return serviceSearches[Math.floor(j/20)%serviceSearches.length]
 if(j%40===12)return ['en','(bank OR insurer OR "payment network" OR "payment processor" OR "investment platform" OR "financial services" OR "crypto exchange" OR fintech OR brokerage) AND (cyberattack OR breach OR ransomware)']
 if(j%4===0)return topics[0]
 if(j%4===2){
  const m=marketSearches[Math.floor(j/4)%marketSearches.length]
  return [m[0],m[2],m]
 }
 return topics[1+(Math.floor(j/20)*regions.length+regions.indexOf(j%20))%(topics.length-1)]
}
// The three direct publishers sometimes block datacenter requests. Search
// their markets together in two of the five broad English slots every half
// hour. Keep running the other language, filing and deep recovery searches.
const watch=['NSE India','Nasdaq Company News','Resona Bank']
const fallbackQuery='((bank OR banks) AND (NSE OR BSE OR India OR Nasdaq OR SEC OR "8-K") AND (breach OR cyberattack OR hacked OR intrusion)) OR ((りそな OR Resona) AND (不正アクセス OR 情報漏洩 OR サイバー攻撃 OR breach OR cyberattack))'
function outagePlan(sql,j,now){
 if(j%4!==0||(![8,16].includes(j%20)&&one(sql,"SELECT 1 FROM gnews_log WHERE topic='disclosure-watch' AND at>?",now-1800000)))return
 const failed=sql.exec('SELECT source FROM coverage_routes WHERE fails>=2').toArray().filter(r=>watch.includes(r.source))
 if(!failed.length)return
 return {route:'disclosure watch',topic:'disclosure-watch',q:fallbackQuery,from:now-6*3600000,until:now}
}
export async function ingestGNews(sql,env,world,now=Date.now()){
 if(!env.GNEWS_API_KEY||!world)return
 init(sql)
 const slot=Math.floor(now/minute)
 if(slot%3===2){
  // Urgent failover uses only unused quota above the 960 regular slots.
  const plan=investigate(sql,now,true)
  const start=Math.floor(now/day)*day
  if(plan&&one(sql,'SELECT count(*) n FROM gnews_log WHERE at>=? AND (slot<0 OR slot%3=2)',start).n<40)
   return search(sql,env,world,now,slot,plan.topic,plan.q,null,false,plan)
  return
 }
 const j=Math.floor(slot/3)*2+slot%3
 // Reserve one of the follow-up slots per half hour for a missing name.
 const plan=outagePlan(sql,j,now)||recoveryPlan(j,now)||(j%20===7&&gapPlan(sql,now))||
  ([7,17].includes(j%20)&&investigate(sql,now))||(j%20===17&&gapPlan(sql,now))
 if(plan)return search(sql,env,world,now,slot,plan.topic,plan.q,null,false,plan)
 const [topic,q,market]=schedule(j)
 await search(sql,env,world,now,slot,topic,q,market,j%20===19)
}
// Bootstrap failed legacy routes once, within the same hard daily quota.
// Negative IDs are reserved for these probes, separate from cron minute IDs.
export async function recoverMarkets(sql,env,world){
 if(!env.GNEWS_API_KEY||!world)return
 const missing=new Set(sql.exec(`SELECT source FROM news_feeds WHERE success IS NULL
  AND NOT EXISTS (SELECT 1 FROM gnews_log WHERE topic=news_feeds.source)`).toArray().map(r=>r.source))
 let attempts=0
 for(const [i,market] of marketSearches.entries()){
  if(!missing.has(market[0]))continue
  if(attempts++>=5||one(sql,'SELECT resume FROM gnews_log ORDER BY at DESC LIMIT 1')?.resume>Date.now())break
  await new Promise(resolve=>setTimeout(resolve,1250))
  await search(sql,env,world,Date.now(),-1-i,market[0],market[2],market,false)
 }
}
// Validate all three windows immediately after initial installation. The
// persisted marker survives rollouts, restarts and short log retention.
export async function startRecovery(sql,env,world){
 if(!env.GNEWS_API_KEY||!world)return
 if(one(sql,"SELECT 1 FROM x_state WHERE k='windowsChecked'")){
  // Test an unused fallback promptly. Stay inside the same reserve even
  // when an entire region fails. No repeated warmup after recovery.
  const t=Date.now()
  const plan=investigate(sql,t,true)
  if(!plan||one(sql,'SELECT 1 FROM investigation WHERE identity=?',plan.identity))return
  const start=Math.floor(t/day)*day
  if(one(sql,'SELECT count(*) n FROM gnews_log WHERE at>=? AND (slot<0 OR slot%3=2)',start).n>=40)return
  if(one(sql,'SELECT resume FROM gnews_log ORDER BY at DESC LIMIT 1')?.resume>t)return
  await new Promise(resolve=>setTimeout(resolve,1300))
  await search(sql,env,world,Date.now(),-Math.floor(t/minute),plan.topic,plan.q,null,false,plan)
  return
 }
 const now=Date.now()
 if(one(sql,'SELECT count(*) n FROM gnews_log WHERE at>=? AND (slot<0 OR slot%3=2)',Math.floor(now/day)*day).n>37)return
 for(const offset of [1,3,5]){
  if(one(sql,'SELECT 1 FROM gnews_log WHERE slot=? AND status=200',-100-offset))continue
  if(one(sql,'SELECT resume FROM gnews_log ORDER BY at DESC LIMIT 1')?.resume>Date.now())return
  await new Promise(resolve=>setTimeout(resolve,1300))
  const at=Date.now(),plan=recoveryPlan(Math.floor(at/day)*960+offset,at)
  sql.exec('DELETE FROM gnews_log WHERE slot=? AND at<? AND status!=200',-100-offset,Math.floor(at/day)*day)
  await search(sql,env,world,at,-100-offset,plan.topic,plan.q,null,false,plan)
  if(!one(sql,'SELECT 1 FROM gnews_log WHERE slot=? AND status=200',-100-offset))return
 }
 sql.exec("INSERT OR IGNORE INTO x_state VALUES('windowsChecked',?)",String(now))
}
async function search(sql,env,world,now,slot,topic,q,market,service,plan){
 const last=one(sql,'SELECT status,resume FROM gnews_log ORDER BY at DESC LIMIT 1')
 if(last?.resume>now)return
 const start=Math.floor(now/day)*day
 if(one(sql,'SELECT count(*) n FROM gnews_log WHERE at>=?',start).n>=quota)return
 if(!one(sql,'INSERT OR IGNORE INTO gnews_log VALUES(?,?,?,0,0,0,0,?) RETURNING slot',slot,now,topic,now+20000))return
 if(slot>=0&&slot%60===0){
  pruneService(sql,now)
  sql.exec('DELETE FROM investigation WHERE checked<?',now-31*day)
  sql.exec('DELETE FROM search_pages WHERE checked<?',now-day)
  sql.exec('DELETE FROM gnews_log WHERE at<?',now-14*day)
  sql.exec('DELETE FROM gnews_sources WHERE at<? AND link NOT IN (SELECT link FROM v_signals WHERE matched IS NOT NULL)',now-14*day)
 }
 const from=plan?.from??world.since,until=plan?.until??now
 const url=new URL('https://gnews.io/api/v4/search')
 url.search=new URLSearchParams({q:queryText(q),from:new Date(from).toISOString(),sortby:'publishedAt',max:'25',
  in:'title,description',nullable:'description,content,image',truncate:'content'})
 if(plan){url.searchParams.set('to',new Date(until).toISOString());url.searchParams.set('page',String(plan.page||1))}
 if(market?.[3]){
  url.searchParams.set('country',market[3])
  url.searchParams.set('lang',market[1])
 }
 let status=0,seen=0,added=0,overlap=0,resume=0
 try{
  const res=await fetch(url.href,{redirect:'manual',headers:{'X-Api-Key':env.GNEWS_API_KEY},signal:AbortSignal.timeout(6500)})
  status=res.status
  if(!res.ok){
   const retry=res.headers.get('Retry-After')
   const minimum=retry?(/^\d+$/.test(retry)?now+Number(retry)*1000:Date.parse(retry)):0
   const wait=status===403?start+day:status===401?now+3600000:status===400?now+minute:now+(status===last?.status?15:3)*minute
   resume=Math.max(minimum||0,wait)
   await res.body?.cancel()
  }else{
   const data=await res.json()
   if(!Array.isArray(data.articles)||data.errors?.length||data.articles.length>25)throw Error()
   seen=data.articles.length
   for(const a of data.articles){
    if(nationalAlert(a?.title))queueAlert(world,article(a,Math.max(now-day,from),until,true))
   }
   if(service){
    for(const a of data.articles){
     const item=article(a,world.since,now,true)
     if(item)stageService(sql,item)
    }
   }else{
    const stats=stage(sql,world,data.articles,now,from,until,topic==='coverage-gap')
    const checks=plan?.identities||(plan?.identity?[plan.identity]:[])
    for(const key of checks)sql.exec('INSERT OR REPLACE INTO investigation VALUES(?,?)',key,now)
    if(plan){
     const page=plan.page||1
     if(plan.page)sql.exec('DELETE FROM search_pages WHERE topic=?',topic)
     if(seen===25&&page<40&&data.totalArticles>25*page)
      sql.exec('INSERT OR IGNORE INTO search_pages VALUES(?,?,?,?,?,?)',topic,q,from,until,page+1,now)
    }
    added=stats.added;overlap=stats.overlap
   }
  }
 }catch{
  status=0;resume=now+(last?.status===0?15:3)*minute
 }
 sql.exec('UPDATE gnews_log SET status=?,seen=?,added=?,overlap=?,resume=? WHERE slot=?',status,seen,added,overlap,resume,slot)
 world.checks.push({source:market?topic:'GNews · '+(plan?.route||topic),lang:market?.[1]||'mul',ok:status===200,seen,via:'GNews',detail:status===200?'':'Search '+(status||'unavailable')})
}
export function gnewsStatus(sql,env,now=Date.now()){
 if(!env.GNEWS_API_KEY)return {configured:false}
 init(sql)
 const today=one(sql,`SELECT count(*) requests,coalesce(sum(status=200),0) success,coalesce(sum(seen),0) results,
 coalesce(sum(added),0) candidates,coalesce(sum(overlap),0) overlapping FROM gnews_log WHERE at>=?`,Math.floor(now/day)*day)
 const recent=one(sql,`SELECT count(v.link) evidence,count(DISTINCT v.matched) casesWithEvidence
 FROM gnews_sources g JOIN v_signals v ON v.link=g.link WHERE g.at>=?`,now-10*day)
 const backups=sql.exec("SELECT substr(identity,6) source,checked FROM investigation WHERE identity LIKE 'feed:%' AND checked>? ORDER BY checked DESC",now-day).toArray()
 const watchSearch=one(sql,"SELECT at,status,seen,added FROM gnews_log WHERE topic='disclosure-watch' ORDER BY at DESC LIMIT 1")
 const replacements=watch.filter(name=>one(sql,'SELECT 1 FROM coverage_routes WHERE source=? AND fails>=2',name)).map(source=>({source,via:'GNews disclosure watch',...watchSearch}))
 const gaps=one(sql,"SELECT count(*) searches, count(CASE WHEN status=200 THEN 1 END) success, max(at) last,coalesce(sum(added),0) candidates FROM gnews_log WHERE topic='coverage-gap' AND at>=?",now-day)
 return {configured:true,quota,today,gaps,backups,replacements,serviceGroups:serviceWatch(sql,now).length,last:one(sql,'SELECT * FROM gnews_log ORDER BY at DESC LIMIT 1'),last10Days:recent}
}
