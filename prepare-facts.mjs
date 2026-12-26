import {historical} from './history.mjs'
import {writeFileSync} from 'node:fs'
import {isBank,bankTarget} from './bank-targets.mjs'
import data from './public/archive.json' with {type:'json'}
const banks=[...data,...historical].map(r=>({...r,coverage:'Archive'})).filter(isBank).map(bankTarget)
writeFileSync('archive-facts.json',JSON.stringify(banks))

// Compact country terms for Kratos. Skip shared names such as "Congolese"
// and prefer the common name of a country over any competing adjective.
import world from 'world-countries'
const terms=new Map()
for(const r of world){
 for(const name of [r.demonyms?.eng?.m,...Object.values(r.name.native||{}).map(n=>n.common)]){
  if(!name)continue
  const key=name.normalize('NFKC').toLowerCase()
  terms.set(key,terms.has(key)&&terms.get(key)!==r.cca2?null:r.cca2)
 }
}
for(const r of world)terms.set(r.name.common.toLowerCase(),r.cca2)
writeFileSync('report-places.json',JSON.stringify(Object.fromEntries([...terms].filter(([,cc])=>cc).sort())))
