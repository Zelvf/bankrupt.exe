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

import {streetLocation} from './street-location.mjs'
import sites from './bank-sites.json' with {type:'json'}
for(const [key,{point,source,label}] of Object.entries(sites)){
 assert.ok(Object.hasOwn(byInstitution,key)||Object.hasOwn(byCase,key),key)
 assert.ok(point.length===2&&point.every(Number.isFinite)&&Math.abs(point[0])<85&&Math.abs(point[1])<=180,key)
 assert.ok(label&&new URL(source).protocol==='https:',key)
}
for(const b of buildings){
 const {point,panorama,maps,approximate}=streetLocation(b)
 assert.equal(new URL(maps).searchParams.get('query'),byInstitution[b.name].address)
 if(!point){assert.equal(panorama,null);continue}
 const query=new URL(panorama).searchParams
 assert.equal(query.get('map_action'),'pano')
 assert.equal(query.get('viewpoint'),point.join(','))
 if(approximate)assert.deepEqual(point,b.latlng)
}
const mumbai=buildings.find(b=>b.name==='Bank of India')
assert.deepEqual(streetLocation(mumbai).point,sites[mumbai.name].point)
for(const id of Object.keys(byCase)){
 const branch=streetLocation(mumbai,{id})
 assert.deepEqual(branch.point,sites[id]?.point||null)
 assert.equal(new URL(branch.maps).searchParams.get('query'),byCase[id].address)
}
assert.equal(streetLocation(null,{id:'unknown'}).point,null)
assert.deepEqual(streetLocation(null,{id:'E3585'}).point,sites.E3585.point)
console.log('Street zoom available for '+buildings.filter(b=>streetLocation(b).point).length+' photographed banks and '+Object.keys(byCase).filter(id=>sites[id]).length+' case offices.')
