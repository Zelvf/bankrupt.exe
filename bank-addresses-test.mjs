import assert from 'node:assert/strict'
import buildings from './buildings.json' with {type:'json'}
import {byInstitution,byCase} from './bank-addresses.mjs'

for(const {name} of buildings)assert.ok(byInstitution[name],'Missing office for '+name)
for(const [key,r] of Object.entries({...byInstitution,...byCase})){
 assert.ok(r.kind&&r.address?.length>15&&r.address.includes(','),key)
 assert.doesNotMatch(r.address,/unknown|undefined|unavailable/i)
 assert.equal(new URL(r.source).protocol,'https:',key)
}
assert.match(byInstitution['Bank of India'].address,/Mumbai/)
assert.match(byCase.B_boi_ke_20261219.address,/Nairobi/)
assert.match(byCase.B_boi_ug_20261221.address,/Kampala/)
assert.match(byCase.B_barclays_us_20261124.address,/Wilmington/)
assert.deepEqual(byCase.B_jeju_documents,byCase.B_jeju_enrollment)
console.log('Sourced bank offices verified for '+buildings.length+' photographed institutions and '+Object.keys(byCase).length+' additional cases.')
