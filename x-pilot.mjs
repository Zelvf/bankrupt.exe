// Local operator command. Verification of the actual X decision and account
// billing settings happens outside this process. Never parse a DM as a command.
import {spawnSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {settings} from './x-rules.mjs'
const cwd=fileURLToPath(new URL('.',import.meta.url))
const args=process.argv.slice(2)
const start=args.join(' ')==='--verified-x-approval --checked-one-dollar-cap'
if(!start&&args.length)throw Error('Unknown arguments')
const key=readFileSync(process.env.X_OWNER_KEY_FILE,'utf8').trim()
if(!/^[a-f0-9]{64}$/.test(key))throw Error('Owner credential required')
const r=await fetch('https://bankruptdotexe.xyz/api/x/status',{method:'POST',headers:{Authorization:'Bearer '+key},redirect:'error',signal:AbortSignal.timeout(20000)})
if(!r.ok)throw Error('Owner status unavailable')
const {mode,monitor}=await r.json()
const {groups,...status}=monitor
console.log(JSON.stringify({mode,...status}))
if(start){
 if(mode!=='preview only'||!status.credentialReady||!status.locked||status.active||
    status.claimed!==false||status.state!=='Off'||status.received!==0||status.cap!==200||status.profile!=='pilot')
  throw Error('Not eligible for a new trial')
 const run=(exe,params,options={})=>spawnSync(exe,params,{cwd,encoding:'utf8',...options})
 const git=(...params)=>{
  const result=run('git',params)
  if(result.status!==0)throw Error('Git status unavailable')
  return result.stdout.trim()
 }
 if(git('status','--porcelain')||git('branch','--show-current')!=='main'||git('rev-parse','HEAD')!==git('ls-remote','origin','refs/heads/main').split(/\s/)[0])throw Error('Use the clean, current GitHub main branch')
 const wrangler='node_modules/.bin/wrangler'
 const secrets=run(wrangler,['secret','list','--name','bankocalypse'])
 if(secrets.status!==0)throw Error('Cloudflare secret metadata unavailable')
 const names=JSON.parse(secrets.stdout).map(s=>s.name)
 if(!names.includes('X_STREAM_BEARER')||names.includes('X_PILOT_APPROVAL'))throw Error('Missing bearer or previous permit exists')
 const input=JSON.stringify({app:'33774859',decision:'verified-filtered-stream-pilot',profile:'pilot',cap:200,issued:Date.now()})
 if(!settings({X_OWNER_KEY:key,X_STREAM_BEARER:'a'.repeat(60),X_PILOT_APPROVAL:input}))throw Error('Unexpected trial settings')
 const result=run(wrangler,['secret','put','X_PILOT_APPROVAL','--name','bankocalypse'],{input,timeout:90000})
 if(result.status!==0)throw Error('Check provider status before any retry')
 console.log('Trial authorized. Verify the first scheduled run and the fixed end time.')
}
