const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
 for(const width of [1366,390]){
 const p=await b.newPage({viewport:{width,height:width===390?844:768},reducedMotion:'no-preference',serviceWorkers:'block'})
 p.setDefaultTimeout(12000)
 if(!process.env.URL)await p.route('**/*',r=>{
 const path=new URL(r.request().url()).pathname
 if(path==='/api')return r.fulfill({path:'tests/feed.json',contentType:'application/json'})
 return r.fulfill({path:'public'+(path==='/'?'/index.html':path)})
 })
 await p.addInitScript(()=>{
 window.framesSeen=[]
 function watch(){
 const globe=document.querySelector('#globe'),a=document.querySelector('#aura')
 if(globe?.classList.contains('rolling')&&globe.style.translate)window.framesSeen.push([parseFloat(globe.style.translate),parseFloat(a.style.width),parseFloat(a.style.opacity)])
 if(!window.framesSeen.length||globe?.classList.contains('rolling'))requestAnimationFrame(watch)
 }
 requestAnimationFrame(watch)
 })
 await p.goto(process.env.URL||'https://bankrupt.test')
 await p.waitForFunction(()=>window.framesSeen.some(f=>f[2]>.03))
 if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/rolling'+width+'.png'})
 await p.waitForSelector('.bankPin:visible')
 const frames=await p.evaluate(()=>window.framesSeen)
 assert.ok(frames.length>=3)
 assert.ok(frames[0][0]<-frames[0][1]*.88&&frames.at(-1)[0]>-frames[0][1]*.15)
 assert.ok(frames.every((f,i)=>f[1]===frames[0][1]&&(!i||f[0]>=frames[i-1][0])))
 assert.ok(frames[0][2]<.1&&frames.at(-1)[2]>.7)
 console.log(width,frames.length,'frames with fixed diameter',frames[0][1])
 await p.locator('#nav [data-a="go:News"]').click()
 await p.waitForTimeout(450)
 if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/behind'+width+'.png'})
 await p.locator('#nav [data-a="go:Overview"]').click()
 await p.waitForSelector('.bankPin:visible')
 assert.equal(await p.locator('#globe.rolling').count(),0)
 await p.close()
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
