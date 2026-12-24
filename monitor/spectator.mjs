import {nationalAlert} from '../cyber-briefs.mjs'
export const spectatorRule=['spectator','from:spectatorindex (cyber OR cybersecurity OR cyberattack OR cyberattacks OR cyberthreat OR ransomware OR "data breach" OR "data leak" OR hacked OR hackers OR "bank outage" OR "banking outage" OR "bank transfers" OR "bank run" OR "suspends transfers" OR "freezes withdrawals" OR "payment disruption" OR "financial institutions")']
export const spectator=p=>p?.data?.author_id==='1626294277'||p?.matching_rules?.some(r=>r.tag==='k2t.spectator')
export function alertPlace(p){
 if(!spectator(p))return
 const text=p.data.note_tweet?.text||p.data.text||''
 return nationalAlert(text.replace(/^(?:[\p{Regional_Indicator}\s🚨]|BREAKING:|JUST IN:)+/iu,'').replace(/https?:\/\/\S+/g,'').trim().slice(0,180))
}
