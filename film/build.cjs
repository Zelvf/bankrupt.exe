const fs=require('node:fs'),path=require('node:path'),out=path.resolve(process.argv[2])
fs.mkdirSync(out+'/flags',{recursive:true})
for(const f of ['screen.html','mark.svg','render.mjs','score.mjs','timing.mjs'])fs.copyFileSync('film/'+f,out+'/'+f)
for(const f of ['space.woff2','plex.woff2','night.jpg','earth.jpg','height.jpg'])fs.copyFileSync('public/'+f,out+'/'+f)
for(const {cca2,cca3} of require('world-countries')){
 const file='node_modules/world-countries/data/'+cca3.toLowerCase()+'.svg'
 if(fs.existsSync(file))fs.copyFileSync(file,out+'/flags/'+cca2+'.svg')
}
require('esbuild').buildSync({entryPoints:['film/main.js'],bundle:true,outfile:out+'/build.js',minify:true})
