// Private, one-shot container. No network credentials or external navigation.
import {compose,sampleRate,cuts} from './score.mjs'
import http from 'node:http'
import chromium from '@sparticuz/chromium'
import {chromium as browser} from 'playwright-core'
import {spawn} from 'node:child_process'
import fs from 'node:fs'
import {once} from 'node:events'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
let state='ready',progress=0,video,error='',first
const local=process.platform==='darwin'
async function render(job){
 state='startup'
 const daily=job.daily===true,fps=daily?24:30
 const {pcm,wave,duration}=compose(job)
 fs.writeFileSync('score.pcm',pcm)
 const context=await browser.launch(local?{channel:'chrome',args:['--allow-file-access-from-files','--use-angle=metal']}:
 {executablePath:await chromium.executablePath(),args:[...chromium.args,'--allow-file-access-from-files','--disable-dev-shm-usage'],headless:true})
 try{
  const wide=job.landscape===true&&(!daily||(!job.weekly&&job.cover))
  const viewport=wide?{width:1920,height:1080}:{width:1080,height:1350}
  const p=await context.newPage({viewport})
  p.on('pageerror',e=>{error=e.message.slice(0,160)})
  await p.route(/^https?:/,route=>route.abort())
  await p.addInitScript(data=>window.INPUT=data,{...job,wave,cuts})
  await p.goto(pathToFileURL(resolve('screen.html')).href)
  await p.waitForFunction(()=>window.ready,null,{timeout:35000})
  state='rendering'
  const encoder=spawn(local?'../../ffmpeg':'node_modules/@ffmpeg-installer/linux-x64/ffmpeg',
   ['-v','error','-y','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','pipe:0','-f','s16le','-ar',String(sampleRate),'-ac','2','-i','score.pcm','-map','0:v:0','-map','1:a:0','-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','17','-threads','3','-maxrate',daily?Math.min(4800,Math.floor(147000/duration)-145)+'k':'6300k','-bufsize',daily?'3M':'8M','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','aac','-b:a',daily?'128k':'192k','-t',String(duration),'-movflags','+faststart','clip.mp4'],{stdio:['pipe','ignore','pipe']})
  const end=once(encoder,'close')
  encoder.stderr.on('data',b=>error=b.toString().slice(0,160))
  encoder.stdin.on('error',()=>{})
  for(let i=0;i<fps*duration;i++){
   if(encoder.exitCode!==null)throw Error('encoding')
   const frame=Buffer.from((await p.evaluate(t=>window.frame(t),i/fps)).split(',')[1],'base64')
   if(i===70)first=frame
   if(!encoder.stdin.write(frame))await once(encoder.stdin,'drain')
   progress=i+1
  }
  encoder.stdin.end()
  if((await end)[0]!==0)throw Error('encoding')
  video=fs.readFileSync('clip.mp4')
  if(video.length<500000||video.length>20000000||video.toString('ascii',4,8)!=='ftyp')throw Error('size')
  state='complete'
 }finally{await context.close()}
}
setTimeout(()=>process.exit(0),1440000).unref()
http.createServer(async(req,res)=>{
 if(req.url==='/movie'&&state==='complete'){res.setHeader('Content-Type','video/mp4');return res.end(video)}
 if(req.url==='/cover'&&first){res.setHeader('Content-Type','image/jpeg');return res.end(first)}
 if(req.url==='/start'&&req.method==='POST'&&state==='ready'){
  let raw=''
  for await(const c of req){raw+=c;if(raw.length>160000){res.writeHead(400);return res.end()}}
  if(state==='ready')render(JSON.parse(raw)).catch(e=>{error=error||String(e).slice(0,180);state='failed'})
 }
 res.setHeader('Content-Type','application/json')
 res.end(JSON.stringify({state,progress,size:video?.length,error}))
}).listen(local?8199:8080,local?'127.0.0.1':'0.0.0.0')
