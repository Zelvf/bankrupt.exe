import {DurableObject,WorkerEntrypoint} from 'cloudflare:workers'
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
export class Studio extends DurableObject{
 async send(path,body){
  const box=this.ctx.container
  if(!box.running){
   if(path!=='/start')return Response.json({state:'offline'})
   box.start({enableInternet:false})
  }
  await box.setInactivityTimeout(195000)
  const port=box.getTcpPort(8080)
  if(path==='/start'){
   for(let i=0;i<45;i++){
    try{const r=await port.fetch('http://studio/');if(r.ok){await r.text();break}}catch{}
    await wait(750)
   }
  }
  return port.fetch('http://studio'+path,body?{method:'POST',body:JSON.stringify(body)}:{})
 }
 async run(id,action,input){
  const box=this.ctx.container
  const previous=await this.ctx.storage.get('job')
  if(action!=='start'&&previous!==id)return Response.json({state:'offline'})
  if(action==='start'&&previous!==id){
   if(box.running)await box.destroy()
   await this.ctx.storage.put('job',id)
  }
  if(action==='stop'){
   if(box.running)await box.destroy()
   return Response.json({state:'stopped'})
  }
  return this.send('/'+action,input)
 }
}
export default class extends WorkerEntrypoint {
 async run(id,action,input){return this.env.STUDIO.getByName('render').run(id,action,input)}
 async fetch(){return new Response(null,{status:404})}
}
