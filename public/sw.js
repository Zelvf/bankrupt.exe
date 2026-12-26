const version='bankrupt-10'
const files=['/','/style.css','/community.css','/community-panel.css','/atlas.css','/money.css','/actions.css','/map-labels.css','/observatory.css','/profiles.css','/patterns.css','/context.css','/research.css','/app.js','/exports.js','/countries.json','/archive.json','/seed.json','/world.json','/height.jpg','/earth.jpg','/night.jpg','/mark.svg']
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url)
 if(url.origin!==location.origin||!files.includes(url.pathname))return
 e.respondWith((async()=>{
 const c=await caches.open(version)
 try{const result=await fetch(e.request);if(result.ok)await c.put(url.pathname,result.clone());return result}
 catch{return await c.match(url.pathname)||Response.error()}
 })())
})
