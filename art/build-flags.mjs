// Rebuild only when updating the pinned source or the country's code list.
//   npm pack --ignore-scripts --pack-destination /tmp circle-flags@2.8.3
//   node art/build-flags.mjs /tmp/circle-flags-2.8.3.tgz
// Upstream https://github.com/HatScripts/circle-flags, MIT (Flag-MIT.txt).
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {mkdtempSync,readFileSync,writeFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import countries from '../public/countries.json' with {type:'json'}

const archive=readFileSync(process.argv[2]||'circle-flags-2.8.3.tgz')
const integrity='62gm4tY7evXzNdLP+nFOzxEtCagbY4nSnrPNn/yOWFAvApvOWCAvyqL+NeLN+nfhGOGc4L+oSgEheqM3XE5w7g=='
if(createHash('sha512').update(archive).digest('base64')!==integrity)throw Error('Expected circle-flags@2.8.3')
const dir=mkdtempSync(join(tmpdir(),'country-flags-'))
try{
 const codes=Object.keys(countries).sort()
 const file=cc=>'package/flags/'+cc.toLowerCase()+'.svg'
 execFileSync('tar',['-xzf','-','-C',dir,'package/LICENSE.md',...codes.map(file)],{input:archive})
 const prefix='<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><mask id="a"><circle cx="256" cy="256" r="256" fill="#fff"/></mask><g mask="url(#a)">'
 const end='</g></svg>'
 // Strip the repeated mask and allow only self-contained vector primitives.
 // No IDs, links, style rules, fonts or remote assets enter the renderer.
 const shape=/<(?:path|rect|circle)(?: (?:fill="#[\da-fA-F]{3,6}"|(?:cx|cy|x|y|height|width|r|rx|ry)="[\d.-]+"|d="[\d,. \-MmLlHhVvCcSsQqTtAaZzEe]+"))+\/>/g
 const data={}
 for(const cc of codes){
  const svg=readFileSync(join(dir,file(cc)),'utf8').trim()
  const body=svg.slice(prefix.length,-end.length)
  if(!svg.startsWith(prefix)||!svg.endsWith(end)||!body||body.replace(shape,''))throw Error('Unsupported flag artwork for '+cc)
  data[cc]=body
 }
 writeFileSync(new URL('Flag-MIT.txt',import.meta.url),readFileSync(join(dir,'package/LICENSE.md')))
 writeFileSync(new URL('flags.json',import.meta.url),JSON.stringify(data,null,1)+'\n')
 console.log('Wrote '+codes.length+' country flag vectors.')
}finally{rmSync(dir,{recursive:true,force:true})}
