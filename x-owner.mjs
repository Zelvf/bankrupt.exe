// Temporary, loopback-only account authorization. No local copy of the website.
import {createServer} from 'node:http'
import {randomBytes} from 'node:crypto'
import {readFileSync} from 'node:fs'
const file=process.env.X_OWNER_KEY_FILE
if(!file)throw Error('Set X_OWNER_KEY_FILE to the private owner credential file.')
const key=readFileSync(file,'utf8').trim()
if(!/^[a-f0-9]{64}$/.test(key))throw Error('Invalid owner credential')
const action=process.argv[2]||'status'
async function call(path,headers={}){
 const res=await fetch('https://bankruptdotexe.xyz/api/x/'+path,{method:'POST',headers:{...headers,Authorization:'Bearer '+key},redirect:'error',signal:AbortSignal.timeout(30000)})
 if(!res.ok)throw Error('Owner request failed ('+res.status+')')
 return res.json()
}
if(action==='verified-on'||action==='verified-off'){
 console.log(JSON.stringify(await call(action)))
}else if(action==='recap-preview'){
 console.log(JSON.stringify(await call(action,{'X-Recap-Day':process.argv.includes('current')?'current':'previous','X-Recap-Period':process.argv.includes('weekly')?'weekly':'daily'})))
}else if(action==='recap-replacement'){
 const [remote,digest]=process.argv.slice(3)
 if(!/^[1-9]\d{0,21}$/.test(remote||''))throw Error('Supply the deleted X post ID to preview the corrected recap.')
 const headers={'X-Deleted-Post':remote}
 if(digest)headers['X-Recap-Digest']=digest
 console.log(JSON.stringify(await call(action,headers)))
}else if(action==='status'){
 const data=await call('status')
 console.log(JSON.stringify(data,null,2))
}else if(action==='telegram-private'){
 const [mode,expected]=process.argv.slice(3)
 if(!['check','leave-bankrupt','await-start','confirm-start'].includes(mode)||!/^[a-zA-Z0-9_]{5,32}$/.test(expected||''))throw Error('Specify the private delivery action and the expected Telegram username.')
 console.log(JSON.stringify(await call('telegram-private',{'X-Telegram-Mode':mode,'X-Telegram-Owner':expected})))
}else if(action==='pair-bankrupt'){
 console.log((await call('pair-bankrupt')).state)
}else if(action==='connect'){
 let origin,claimed=false
 const nonce=randomBytes(32).toString('hex')
 const server=createServer(async(req,res)=>{
  res.setHeader('Cache-Control','no-store')
  res.setHeader('Content-Security-Policy',"default-src 'none'; frame-ancestors 'none'; base-uri 'none'")
  res.setHeader('Referrer-Policy','same-origin')
  res.setHeader('Content-Type','text/html; charset=utf-8')
  const reject=()=>{res.statusCode=403;res.end('Closed')}
  if(req.headers.host!==origin.slice(7)||req.url!=='/connect'||claimed)return reject()
  if(req.method==='GET')return res.end('<title>Bankrupt.exe · Private X authorization</title><h1>Connect @Bankruptexe</h1><p>Allow image uploads and Telegram confirmations by the owner in private or any member in the paired Bankrupt group. Connecting never sends a post.</p><form action="/connect" method="post"><input name="nonce" type="hidden" value="'+nonce+'"><button>Authorize through X</button></form>')
  if(req.method!=='POST'||(req.headers.origin!==origin&&req.headers.referer!==origin+'/connect')||!(Number(req.headers['content-length'])<=150))return reject()
  let raw='';for await(const chunk of req){raw+=chunk;if(raw.length>150)return reject()}
  if(claimed||raw!=='nonce='+nonce)return reject()
  claimed=true
  try{
   const url=new URL((await call('connect')).url)
   if(url.origin!=='https://x.com'||url.pathname!=='/i/oauth2/authorize')throw Error()
   res.writeHead(303,{Location:url.href})
   res.end()
  }catch{res.statusCode=502;res.end('Could not initiate owner connection.')}
  server.close()
 })
 server.listen(0,'127.0.0.1',()=>{origin='http://127.0.0.1:'+server.address().port;console.log(origin+'/connect')})
 setTimeout(()=>server.close(),600000).unref()
}else throw Error('Expected status, verified-on, verified-off, pair-bankrupt or connect.')
