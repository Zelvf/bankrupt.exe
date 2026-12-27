import assert from 'node:assert/strict'
import {recapList} from './recap-list.mjs'

const time=Date.parse('2026-12-27T23:00Z')
const social=(text,cc,phase='incident')=>({text,cc,phase,early:true,source:'post:56'})
const rows=[
 social('Saraswat coop bank faced cyber attacks and has stopped some services, according to a media report.','IN'),
 social('Saraswat Bank says it temporarily paused mobile and internet banking and its website after a cyber incident. Customer accounts were unaffected.','IN'),
 social('Indian Regional Rural Bank Uttar Pradesh Gramin Bank said its digital services are under maintenance after a cyberattack.','IN'),
 social('Uttar Pradesh Gramin Bank said its digital services are under maintenance after a cyberattack, with no details yet on scope, data access or when service will return.'),
 social('BDD News says Grameen Bank branches were attacked and Bangladesh’s central bank kept digital banking limits after a cyberattack.','JP'),
 social('Jio Payments Bank faced unauthorized transfers after a third-party software breach, with only part of the funds frozen so far.')
]
for(const input of [rows,[...rows].reverse()]){
 const recap=recapList(input,null,time)
 assert.equal(recap.length,4)
 assert.equal(recap.filter(r=>r.cc==='IN').length,3)
 assert.match(recap.find(r=>r.name==='Saraswat Bank').line,/Customer accounts were unaffected/)
 assert.match(recap.find(r=>r.name==='Uttar Pradesh Gramin Bank').line,/no details yet on scope/)
 assert.match(recap.find(r=>r.cc==='BD').line,/^🇧🇩 Bangladesh · BDD News says Grameen Bank/)
 assert.match(recap.find(r=>r.name==='Jio Payments Bank').line,/only part of the funds frozen/)
}
const followups=recapList([rows[0],
 social('Saraswat Co-operative Bank resumed mobile banking.','IN','restored'),
 social('Saraswat Cooperative Bank says the incident affected 1,205 accounts.','IN','scope'),
 social('Saraswat Bank denies a data breach.','IN','correction')],null,time)
assert.equal(followups.length,4)
assert.ok(followups.every(r=>r.name==='Saraswat Bank'))
assert.match(followups.find(r=>r.phase==='scope').line,/1,205 accounts/)
assert.equal(recapList([social('Bank of India paused transfers.','KE')],null,time)[0].cc,'KE')
console.log('Daily brief aliases, expanded details, follow-ups, attribution and geography passed.')
