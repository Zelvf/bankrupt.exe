import assert from 'node:assert/strict'
import {parentTile,tileCoverage,tileUrl} from './tile-coverage.mjs'

// Cianjur Siliwangi branch. The street-scale camera asks for 19, but
// the available imagery and street layers stop at different levels.
const branch={layer:'World_Imagery',level:19,x:418175,y:272102}
const street={...branch,layer:'World_Street_Map'}
const label={...branch,layer:'Reference/World_Transportation'}
const probes=[]
const covered=tileCoverage(async url=>{
 probes.push(url)
 const [,z,y,x]=url.match(/tilemap\/(\d+)\/(\d+)\/(\d+)\/32\/32/)
 const max=url.includes('World_Imagery')?18:17
 const data=Array(32*32).fill(Number(+z<=max))
 return {ok:true,json:async()=>({data,location:{width:32,height:32,top:+y,left:+x}})}
})
assert.deepEqual(await Promise.all([covered(branch),covered({...branch,x:branch.x-1})]),[false,false])
assert.equal(probes.length,1)
const coarse=parentTile(branch,19)
assert.equal(coarse.key,'World_Imagery/18/209087/136051')
assert.equal(parentTile({...branch,x:branch.x-1},19).key,coarse.key)
assert.equal(await covered(coarse),true)
assert.match(tileUrl(coarse),/\/tile\/18\/136051\/209087\?blankTile=false$/)
assert.equal(await covered(street),false)
assert.equal(await covered(parentTile(street,19)),false)
assert.equal(await covered(parentTile(parentTile(street,19),19)),true)
assert.equal(parentTile(label,19),null)
assert.equal(parentTile({...branch,level:14},19),null)

// An adjusted grid is relative to its returned origin. If the server has
// no coverage information, still try the actual tile with blankTile=false.
const partial=tileCoverage(async()=>({ok:true,json:async()=>({
 location:{top:branch.y,left:branch.x-1,width:2,height:1},data:[1,0]
})}))
assert.equal(await partial(branch),false)
assert.equal(await partial({...branch,x:branch.x-1}),true)
assert.equal(await partial({...branch,x:branch.x-2}),true)
assert.equal(await tileCoverage(async()=>{throw Error('offline')})(branch),true)
console.log('Map coverage passed for Cianjur, neighboring tiles, layer changes, partial grids and missing metadata.')
