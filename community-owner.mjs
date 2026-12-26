// Preview only. The moderator secret stays in a private file outside the repo.
import {readFileSync} from 'node:fs'
const [action,id,link]=process.argv.slice(2)
const commands={queue:{action:'queue'},verify:{action:'review',id,status:'verified',link},reject:{action:'review',id,status:'rejected'},remove:{action:'remove',id}}
if(!Object.hasOwn(commands,action)||action!=='queue'&&!id||action==='verify'&&!link)throw Error('Use queue, verify <report ID> <source URL>, reject <report ID>, or remove <message ID>.')
const file=process.env.COMMUNITY_KEY_FILE
if(!file)throw Error('Set COMMUNITY_KEY_FILE to the private preview credentials file.')
const {COMMUNITY_ADMIN:key}=JSON.parse(readFileSync(file,'utf8'))
if(!/^[0-9a-f]{64}$/.test(key))throw Error('Invalid moderator key')
const res=await fetch('https://bankrupt-nari-map-preview.opensa.workers.dev/api/community/moderate',{
 method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
 body:JSON.stringify(commands[action]),redirect:'error',signal:AbortSignal.timeout(25000)})
const result=await res.json()
if(!res.ok)throw Error(result.error||'Review failed ('+res.status+')')
console.log(JSON.stringify(result,null,2))
