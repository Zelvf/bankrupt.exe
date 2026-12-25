const {chromium}=require('playwright')
const assert=require('node:assert/strict'),fs=require('node:fs')
const exact='AbBkpmV3W7LdADZuAb5wMAps4kp2jNJJSzW4t1eZpump'
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
  const p=await b.newPage({serviceWorkers:'block',reducedMotion:'reduce'})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>{window.copiedText=t}}}))
  if(!process.env.LIVE)await p.route('https://bankruptdotexe.xyz/**',route=>{
   const path=new URL(route.request().url()).pathname
   const file='public'+(path==='/'?'/index.html':path)
   if(fs.existsSync(file)&&fs.statSync(file).isFile())return route.fulfill({path:file})
   return route.abort()
  })
  p.setDefaultTimeout(15000)
  await p.goto('https://bankruptdotexe.xyz/',{waitUntil:'domcontentloaded'})
  await p.waitForSelector('#bell')
  await p.evaluate(()=>document.fonts.ready)
  for(const width of [1556,1280,960,768,390,320]){
   await p.setViewportSize({width,height:900})
   const metrics=await p.evaluate(()=>{
    const box=s=>document.querySelector(s).getBoundingClientRect()
    const a=box('#address'),row=box('#contract')
    return {label:document.querySelector('#copyAddress').innerText.trim(),top:row.top,head:box('header').bottom,bottom:row.bottom,toolbar:box('#toolbar').top,
     clock:box('#clock').right,left:a.left,right:a.right,height:a.height,font:parseFloat(getComputedStyle(document.querySelector('#address')).fontSize),overflow:document.body.scrollWidth-innerWidth}
   })
   console.log(width,metrics.top,metrics.left,metrics.right,metrics.height,metrics.overflow)
   assert.equal(metrics.label,exact)
   assert.ok(Math.abs(metrics.top-metrics.head)<=1&&metrics.bottom<=metrics.toolbar+1)
   assert.ok(metrics.height<=metrics.font*1.7&&metrics.left>metrics.clock&&metrics.right<width&&metrics.overflow<=0)
   assert.equal(await p.locator('.caLabel,.caShort').count(),0)
   await p.evaluate(()=>window.copiedText=null)
   await p.click('#copyAddress')
   assert.equal(await p.evaluate(()=>window.copiedText),exact)
  }
  assert.deepEqual(errors,[])
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
