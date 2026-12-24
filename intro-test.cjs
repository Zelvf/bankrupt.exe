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
 const scene=document.querySelector('#hero.revealing'),a=document.querySelector('#aura')
 if(scene&&a?.style.width)window.framesSeen.push([parseFloat(a.style.width),parseFloat(a.style.opacity),Number(scene.style.getPropertyValue('--arrival'))])
 if(!window.framesSeen.length||scene)requestAnimationFrame(watch)
 }
 requestAnimationFrame(watch)
 })
 await p.goto(process.env.URL||'https://bankrupt.test')
 await p.waitForFunction(()=>window.framesSeen.length>2)
 if(process.env.SHOTS){
  for(const [label,fraction] of [['rim',1],['dawn',.93],['atlantic',.82]]){
   await p.waitForFunction(f=>window.framesSeen.at(-1)[0]<=window.framesSeen[0][0]*f,fraction)
   await p.screenshot({path:process.env.SHOTS+'/'+label+width+'.png'})
  }
 }
 await p.waitForSelector('.bankPin:visible')
 const frames=await p.evaluate(()=>window.framesSeen)
 const settled=await p.locator('#aura').evaluate(a=>parseFloat(a.style.width))
 assert.ok(frames.length>=3)
 assert.ok(frames[0][0]>settled*1.4&&Math.abs(frames.at(-1)[0]-settled)<settled*.08)
 assert.ok(frames.every((f,i)=>!i||f[0]<=frames[i-1][0]+.01))
 assert.ok(frames[0][2]===0&&frames.at(-1)[2]>.7)
 assert.equal(await p.locator('.sunrise').count(),0)
 console.log(width,frames.length,'frames. Diameter',frames[0][0],'to',settled)
 await p.locator('#nav [data-a="go:News"]').click()
 await p.waitForTimeout(450)
 if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/behind'+width+'.png'})
 await p.locator('#nav [data-a="go:Overview"]').click()
 await p.waitForSelector('.bankPin:visible')
 assert.equal(await p.locator('#hero.revealing').count(),0)
 await p.close()
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
