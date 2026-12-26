// Preview-only entry point. No production database, cron, or publisher binding.
import {DurableObject} from 'cloudflare:workers'
import {Community as CommunityStore} from './community-server.mjs'
export {default} from './nari-preview.mjs'
export class Community extends DurableObject {
 constructor(ctx,env){
  super(ctx,env)
  this.store=new CommunityStore(ctx,env)
 }
 alarm(){return this.store.alarm()}
 fetch(request){return this.store.fetch(request)}
}
