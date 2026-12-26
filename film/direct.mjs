import {props,classic} from './sequence.mjs'
// Planning is isolated from publishing. No article, account, post or user text goes to the model.
export async function direct(key,{iso,category,early,shots=classic,landscape=false}){
 if(!key||!/^[A-Z]{2}$/.test(iso)||!/^[-A-Za-z ]{3,30}$/.test(category))throw Error('planner inputs')
 const input='Direct camera and lighting for a 19 second green-on-black 3D '+(landscape?'widescreen 16:9':'vertical')+' news film. Territory '+iso+', topic '+category+', '+(early?'early report':'banking news')+'. No prose. Return JSON { "motion": [shot1, shot2, shot3] }. Each shot is SIX smooth keyframes, each [yaw,pitch,scale,spread,light]. Use varied filmic parallax, subtle slow-down at each reveal. Degrees yaw -17..17 pitch -9..9, scale .85..1, spread 0..1, light .2..1. Ordered shots: '+shots.map(k=>props[k]).join(', ')+'. Slow for readable details. Build to a bright finish. Use a distinctive camera trajectory reflecting the story. Only valid JSON.'
 const res=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},redirect:'manual',body:JSON.stringify({model:'gpt-6.3-astra',reasoning:{effort:'max'},service_tier:'default',input,store:false,max_output_tokens:4200}),signal:AbortSignal.timeout(160000)})
 if(!res.ok)throw Error('planner '+res.status)
 const data=await res.json()
 if(data.status!=='completed')throw Error('incomplete plan')
 const raw=data.output.flatMap(o=>o.content||[]).find(c=>c.type==='output_text')?.text
 const {motion}=JSON.parse(raw.trim().replace(/^```(json)?\s*|\s*```$/g,''))
 if(!Array.isArray(motion)||motion.length!==3||!motion.every(s=>Array.isArray(s)&&s.length===6&&s.every(f=>Array.isArray(f)&&f.length===5&&f.every(Number.isFinite))))throw Error('invalid plan')
 const motionSafe=motion.map(s=>s.map(f=>f.map((n,i)=>Math.max([-17,-9,.85,0,.2][i],Math.min([17,9,1,1,1][i],n)))))
 return {motion:motionSafe,usage:[data.usage?.input_tokens,data.usage?.output_tokens]}
}
