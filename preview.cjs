// Serve the deployed bundle on loopback and read the same public feed as the hosted site.
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')
const root = path.join(__dirname,'public')
const types = {html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',json:'application/json',svg:'image/svg+xml',jpg:'image/jpeg'}
const files = new Set(fs.readdirSync(root).filter(f=>types[path.extname(f).slice(1)]))
async function serve(req,res){
 res.setHeader('Cache-Control','no-store')
 res.setHeader('X-Content-Type-Options','nosniff')
 if(!['GET','HEAD'].includes(req.method))return res.writeHead(405).end()
 const pathname=req.url.split('?')[0]
 if(pathname==='/api'){
  try{
   const response=await fetch('https://bankocalypse.opensa.workers.dev/api',{signal:AbortSignal.timeout(9000),redirect:'error',headers:req.headers['x-intel']?{'X-Intel':req.headers['x-intel']}:{}})
   if(!response.ok)throw Error()
   const feed=await response.json()
   return res.writeHead(200,{'Content-Type':'application/json'}).end(JSON.stringify(feed))
  }catch{return res.writeHead(503).end()}
 }
 const file=pathname==='/'?'index.html':pathname.slice(1)
 if(!files.has(file))return res.writeHead(404).end()
 fs.readFile(path.join(root,file),(err,body)=>{
  if(err)return res.writeHead(404).end()
  res.writeHead(200,{'Content-Type':types[path.extname(file).slice(1)]}).end(body)
 })
}
for(const host of ['127.0.0.1','::1']) http.createServer(serve).listen(8832,host,()=>console.log('Local preview on',host,8832))
