// Server-side only. The callers supply editorial instructions and evidence.
// Neither a legacy model identifier nor the evidence can select a provider.
export const gptModel='gpt-6.2-sol'
const count=value=>Number.isSafeInteger(value)&&value>=0?value:0

function completion(data){
 if(data?.status!=='completed'||data.error||!Array.isArray(data.output))throw Error('Incomplete Sol review')
 // Ignore private reasoning, and never turn a refusal or tool call into copy.
 const messages=data.output.filter(item=>item?.type!=='reasoning')
 const [message]=messages
 if(messages.length!==1||message?.type!=='message'||message.role!=='assistant'||message.status!=='completed'||
    !Array.isArray(message.content)||message.content.some(p=>p?.type!=='output_text'||typeof p.text!=='string'))
  throw Error('Invalid Sol review')
 const response=message.content.map(p=>p.text).join('').trim()
 if(!response)throw Error('Empty Sol review')
 return {response,usage:{prompt_tokens:count(data.usage?.input_tokens),completion_tokens:count(data.usage?.output_tokens)}}
}

export function reviewClient(key){
 if(typeof key!=='string'||!key.trim()||/\s/.test(key.trim()))return
 return {async run(_model,request){
  const {messages,max_tokens,stream,timeoutMs=36000}=request||{}
  if(stream||!Array.isArray(messages)||messages.length!==2||
     messages[0]?.role!=='system'||messages[1]?.role!=='user'||
     messages.some(m=>typeof m.content!=='string'||!m.content.trim())||
     !Number.isInteger(max_tokens)||max_tokens<16||max_tokens>2048||
     !Number.isInteger(timeoutMs)||timeoutMs<1000||timeoutMs>60000)
   throw Error('Invalid Sol request')
  // The Responses API counts reasoning against the same output limit as copy.
  const body=JSON.stringify({model:gptModel,store:false,service_tier:'default',
   instructions:messages[0].content,input:messages[1].content,
   reasoning:{effort:'max'},max_output_tokens:max_tokens+2048})
  // No automatic retries, redirects, raw provider errors or second credential.
  let res,data
  try{
   res=await fetch('https://api.openai.com/v1/responses',{
    method:'POST',redirect:'manual',signal:AbortSignal.timeout(timeoutMs),
    headers:{Authorization:'Bearer '+key.trim(),'Content-Type':'application/json'},body})
   if(res.ok)data=await res.json()
  }catch{throw Error('Sol request failed')}
  if(!res.ok)throw Error('Sol HTTP '+res.status)
  return completion(data)
 }}
}

// Keep the PDF converter separate from inference. Do not mutate the shared
// Worker bindings or let an old provider handle a failed model request.
export function gptEnvironment(env){
 const ai=reviewClient(env.VIDEO_ASTRA)
 if(ai&&env.DOCUMENTS)ai.toMarkdown=files=>env.DOCUMENTS.toMarkdown(files)
 return Object.create(env,{AI:{value:ai}})
}
export function monitorEnvironment(env){
 const ai={run:(_model,request)=>env.ALERTS.reviewPost(request)}
 return Object.create(env,{AI:{value:ai}})
}
