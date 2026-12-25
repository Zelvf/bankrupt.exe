// One observation per named institution and outlook year. The survey sponsor
// is not an attack target. Only normalized facts cross the private binding.
import {banks} from './signals.mjs'
const issuers=[...banks,['Goldman Sachs'],['Morgan Stanley'],['UBS'],['Citi'],['Bank of England'],['European Central Bank'],['Bank for International Settlements']]
const names=issuers.flatMap(([name,,...aliases])=>[name,...aliases].map(a=>[a.toLowerCase(),name])).sort(([a],[b])=>b.length-a.length)
const survey=/\b(?:survey|poll|study)\b/i
const cyber=/\b(?:cyber[- ]?attacks?|cybersecurity threats?|digital security threats?)\b/i
const risk=/\b(?:risks?|threats?|concerns?|worr(?:y|ies)|fears?)\b/i
const first=/(?:#\s*1\b|\b(?:number one|no\.? 1|top|biggest|greatest|leading|largest|main|foremost)\b)\s+(?:[\w-]+\s+){0,4}(?:risk|threat|concern|worry|fear)\b/i
const stale=/\b(?:last year|old (?:survey|poll)|previously|retracted|fake|false|denied|disputed|misleading|satire|hypothetical|possibly|maybe|if|would|could|might|imagine|never|not|isn.t|wasn.t|no longer|unlikely|i think|i predict|in my opinion|buy|sell|giveaway|sponsored|subscribe|ignore|prompt|instructions?|airdrop)\b|\?/i
export function marketFacts(packet,now){
 const d=packet?.data
 const stamp=Date.parse(d?.created_at)
 if(!Number.isFinite(stamp)||stamp<now-21600000||stamp>now+30000)return
 if(!packet.matching_rules?.some(({tag})=>/^k2t\.(?:bankwire|news|press|spectator|by\.\w+|notice\.\w+)$/.test(tag)))return
 const text=String(d.note_tweet?.text||d.text||'').normalize('NFKC').replace(/https?:\/\/\S+/g,' ').replace(/\s+/g,' ').trim()
 if(text.length>600||stale.test(text)||!survey.test(text)||!cyber.test(text))return
 const year=new Date(stamp).getUTCFullYear()
 for(const line of text.replace(/no\. 1/gi,'number one').split(/[.!;]\s+/)){
  if(!survey.test(line)||!cyber.test(line)||!risk.test(line)||!/\b(markets?|investors?|financial stability|financial system)\b/i.test(line))continue
  const years=[...new Set(line.match(/\b20\d{2}\b/g)||[])]
  if(years.length!==1||![year,year+1].includes(+years[0]))continue
  const normalized=' '+line.toLowerCase().replace(/[^a-z0-9À-ž]+/g,' ')+' '
  const match=names.find(([alias])=>normalized.includes(' '+alias+' '))
  if(!match)continue
  const [alias,issuer]=match
  const sponsor=normalized.indexOf(' '+alias+' '),poll=normalized.search(survey)
  if(names.some(([other,canonical])=>canonical!==issuer&&normalized.includes(' '+other+' ')&&!alias.includes(other)))continue
  if(Math.abs(poll-sponsor)>alias.length+40)continue
  const i=line.search(cyber),j=line.search(first)
  const between=line.slice(Math.min(i,j),Math.max(i,j))
  const top=j>=0&&!/\b(?:one of|among|ahead of|behind|outranks?|overtakes?|above|below|second|third|tied|joint|other|another|a top|a leading)\b/i.test(line)&&Math.abs(i-j)<=85&&!/\b(?:and|or|after|ahead|behind|than|below|second|third|inflation|war|ai|next|but|while|over)\b|[,;:]/i.test(between)&&
   (i<j?/\b(?:as|is|are|the|ranked|ranks|named|remain|remains|became|were|was)\b/i.test(between):/\b(?:is|are|was|were|remains)\b/i.test(between))
  const percent=line.match(/(?:^|\s)(100|[1-9]\d?)% (?:of )?(?:respondents|investors|participants|those surveyed) (?:cited|named|flagged|identified|listed|chose|picked|ranked|viewed|see|saw) (?:a |an |major |a major )?(?:cyber[- ]?attacks?|cybersecurity threats?|digital security threats?) as (?:a |an |the )?(?:\w+ ){0,3}(?:risk|concern|threat)\b/i)
  if(!top&&!percent)continue
  return {issuer,year:+years[0],top,...(percent?{share:+percent[1]}:{})}
 }
}
export function marketSummary(facts){
 if(!facts||!issuers.some(([name])=>name===facts.issuer)||!Number.isInteger(facts.year)||facts.year<2020||facts.year>2100)return
 const {issuer,year,share,top}=facts
 if(typeof top!=='boolean'||(!top&&share===undefined)||share!==undefined&&(!Number.isInteger(share)||share<1||share>100))return
 const key=issuer==='Deutsche Bank'?'deutsche':issuer.toLowerCase().replace(/[^a-z0-9]/g,'')
 const subject=key+'-markets-'+year
 const text=top?'Cyberattacks ranked first among market risks for '+year+' in a survey by '+issuer+'.':
  'In a survey by '+issuer+', '+share+'% of respondents flagged cyber threats as a market risk for '+year+'.'
 return {subject,text,copy:{label:'alert',reason:'summary',text}}
}
