// The same directory supplies the report form and the server allowlist.
// A photo's country is only a default. A documented local branch wins.
import buildings from './buildings.json' with {type:'json'}
import {byInstitution} from './bank-addresses.mjs'
import {banks as monitored} from './signals.mjs'
import {researchBanks} from './bank-coverage.mjs'
import {isTracked,bankTarget} from './bank-targets.mjs'
import countries from './public/countries.json' with {type:'json'}

const codes=new Map(Object.entries(countries).map(([cc,[name]])=>[name,cc]))
codes.set('USA','US')
const normalize=s=>s.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
const aliases=new Map(buildings.flatMap(b=>[b.name,...b.aliases].map(n=>[normalize(n),b.name])))
const known={E906:'Oesterreichische Nationalbank',E923:'Alfa-Bank',E770:'Bank of Russia',E769:'Central Bank of Azerbaijan',E3700:'Central Bank of Iran',H_est:'Hansapank'}
export function canonicalBank(name,id){
 const clean=(known[id]||name||'').trim().replace(/ and other institutions$/i,'')
 return aliases.get(normalize(clean))||clean
}
export function communityDirectory(rows){
 const banks=new Map(),cases=new Map()
 function add(name,cc){
  if(!Object.hasOwn(countries,cc)||!name||name.length>135||/^(?:Not available|Unnamed |Unknown)|\bbanks$|^(?:Russian|Ukrainian|Pakistani public sector) bank$/i.test(name))return
  if(!banks.has(name))banks.set(name,[])
  const codes=banks.get(name)
  if(!codes.includes(cc))codes.push(cc)
 }
 for(const b of buildings)add(b.name,codes.get(byInstitution[b.name]?.address.split(', ').at(-1)))
 for(const [name,cc] of [...monitored,...researchBanks])add(canonicalBank(name),cc)
 for(const r of rows){
  if(!r?.id)continue
  cases.set(r.id,r)
  if(!isTracked(r))continue
  const {org,c}=bankTarget(r)
  for(const cc of c||[])add(canonicalBank(org,r.id),cc)
 }
 return {banks,cases}
}
