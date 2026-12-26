import sites from './bank-sites.json' with {type:'json'}
import {byCase,byInstitution} from './bank-addresses.mjs'

// A case may name a different country's subsidiary. Never silently substitute
// the parent's location when we have an address for the local office.
export function streetLocation(b,r){
 const local=Object.hasOwn(byCase,r?.id)
 const office=local?byCase[r.id]:byInstitution[b?.name]
 const key=local?r.id:b?.name
 const site=Object.hasOwn(sites,key)?sites[key]:null
 const point=site?.point||(!local&&b?.latlng?.length?b.latlng:null)
 const approximate=!!point&&!site&&b.basis!=='site'
 const address=office?.address
 return {
  point,site,approximate,office,local,
  maps:address?'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(address):null,
  panorama:point?'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint='+encodeURIComponent(point.join(',')):null
 }
}
