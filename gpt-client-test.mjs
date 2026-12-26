import assert from 'node:assert/strict'
import {reviewClient,gptModel} from './gpt-client.mjs'
import {request,verdict} from './monitor/screen.mjs'
import {compose} from './monitor/editor.mjs'
import {request as article,review} from './news-editor.mjs'

for(const key of [null,undefined,'','   ','one\ntwo',{}])assert.equal(reviewClient(key),undefined)
const original=globalThis.fetch
const key='film-test-only'
const ai=reviewClient(key)
const envelope=text=>({status:'completed',output:[
 {type:'reasoning',summary:[],content:[{type:'output_text',text:'do not expose'}]},
 {type:'message',status:'completed',role:'assistant',content:[{type:'output_text',text}]}
],usage:{input_tokens:105,output_tokens:21,output_tokens_details:{reasoning_tokens:14}}})
const source='A bank has stopped new transfers after an attempted cyberattack.'
const input=request(source,'Public report')
let result=envelope(' INCIDENT\n'),calls=0,received
try{
 globalThis.fetch=async(url,init)=>{
  ++calls
  received={url,init,body:JSON.parse(init.body)}
  return typeof result==='function'?result(init):Response.json(result)
 }
 const answer=await ai.run('caller-cannot-change-provider',{...input,model:'ignored',store:true,tools:['ignored']})
 assert.equal(verdict(answer),'INCIDENT')
 assert.deepEqual(answer,{response:'INCIDENT',usage:{prompt_tokens:105,completion_tokens:21}})
 assert.equal(received.url,'https://api.openai.com/v1/responses')
 assert.equal(received.init.method,'POST')
 assert.equal(received.init.redirect,'manual')
 assert.equal(received.init.headers.Authorization,'Bearer '+key)
 assert.ok(received.init.signal instanceof AbortSignal)
 assert.equal(gptModel,'gpt-6.2-sol')
 assert.deepEqual(received.body,{model:gptModel,store:false,service_tier:'default',instructions:input.messages[0].content,
  input:input.messages[1].content,reasoning:{effort:'max'},max_output_tokens:512+2048})
 const draft={label:'alert',reason:'attribution',text:'A bank reportedly paused transfers following an attempted cyberattack.'}
 result=envelope(JSON.stringify(draft))
 const composed=await compose(ai,{data:{text:source}},'INCIDENT')
 assert.deepEqual(composed,{draft,input:105,output:21})
 assert.equal(calls,2)
 result=envelope('HOLD')
 const item={title:'Unrelated event',source:'Sample'}
 assert.equal(review(await ai.run(gptModel,article(item)),item),null)
 const before=calls
 for(const bad of [undefined,{...input,messages:[]},{...input,stream:true},
  {...input,messages:input.messages.slice().reverse()},{...input,max_tokens:Infinity},{...input,timeoutMs:60001}]){
  await assert.rejects(ai.run(gptModel,bad),/Invalid Sol request/)
 }
 assert.equal(calls,before)
 const ok=envelope('INCIDENT')
 const message=ok.output[1]
 for(const broken of [
  null,{}, {...ok,status:'incomplete'}, {...ok,error:{message:source}}, {...ok,output:[ok.output[0]]},
  {...ok,output:[message,message]}, {...ok,output:[{...message,status:'incomplete'}]},
  {...ok,output:[{...message,content:[{type:'refusal',text:'INCIDENT'}]}]},envelope('  '),envelope(null),
  ()=>new Response(source,{status:429}),()=>new Response(source,{status:302}),()=>new Response(source),
  ()=>{throw Error(source+' '+key)}
 ]){
  const start=calls
  result=broken
  await assert.rejects(ai.run(gptModel,input),error=>error.message.includes('Sol')&&!error.message.includes(source)&&!error.message.includes(key))
  assert.equal(calls,start+1)
 }
 result=init=>new Promise((_,fail)=>{
  const timer=setTimeout(()=>fail(Error('late')),1600)
  init.signal.addEventListener('abort',()=>{clearTimeout(timer);fail(Error('timeout'))},{once:true})
 })
 await assert.rejects(ai.run(gptModel,{...input,timeoutMs:1000}),/Sol request failed/)
 assert.equal(received.init.signal.aborted,true)
 console.log('Sol routing, model isolation, review, drafting, usage, redaction, timeouts and failure handling passed with mocked requests.')
}finally{globalThis.fetch=original}
