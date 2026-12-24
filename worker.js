import {DurableObject} from 'cloudflare:workers'
// Never infer withdrawal from an item rolling out of RSS.
const withdrawn=new Set([])
import {collect} from './collect.mjs'
import {snapshot} from './pipeline.js'
export class Desk extends DurableObject{
 sql=this.ctx.storage.sql
 constructor(ctx,env){super(ctx,env)
 this.sql.exec('CREATE TABLE IF NOT EXISTS intelligence(id INTEGER PRIMARY KEY,body TEXT);CREATE TABLE IF NOT EXISTS reports(url TEXT PRIMARY KEY,data TEXT,seen TEXT);CREATE TABLE IF NOT EXISTS revisions(url TEXT,data TEXT,seen TEXT);CREATE TABLE IF NOT EXISTS runs(at TEXT PRIMARY KEY,info TEXT)')}
 async refresh(slot){
 const {rows,errors,posts}=await collect(slot,(await this.ctx.storage.get('nextSearch')||0)>Date.now())
 if(posts)await this.ctx.storage.put('social',posts)
 if(errors.includes('Bank search'))await this.ctx.storage.put('nextSearch',Date.now()+15*60000)
 const at=new Date().toISOString()
 let added=0,count=0,changed=false
 this.ctx.storage.transactionSync(()=>{
 for(const row of rows){
 count++
 const data=JSON.stringify(row),old=this.sql.exec('select * from reports where url=?',row.link).toArray()[0]
 if(old?.data===data)continue
 changed=true
 if(old)this.sql.exec('insert into revisions values(?,?,?)',row.link,old.data,old.seen)
 else added++
 this.sql.exec('insert or replace into reports values(?,?,?)',row.link,data,at)
 }
 if(changed||new Date(slot).getUTCMinutes()===0||!this.sql.exec('select id from intelligence where id=4').toArray().length){
 const intel=snapshot(this.reports(),[...withdrawn])
 const body=JSON.stringify(intel)
 this.sql.exec('delete from intelligence')
 for(let i=0;i<body.length;){
 let end=Math.min(i+200000,body.length)
 if(end<body.length&&/[\uD800-\uDBFF]/.test(body[end-1]))end--
 this.sql.exec('insert into intelligence values(?,?)',4+i,body.slice(i,end))
 i=end
 }
 this.cache=null
 }
 this.sql.exec('insert or replace into runs values(?,?)',at,JSON.stringify({slot,at,errors,count,added,total:this.sql.exec('select count(*) n from reports').one().n}))
 })}
 reports(){return this.sql.exec('select * from reports order by seen desc limit 5000').toArray().filter(r=>!withdrawn.has(r.url)).map(r=>({...JSON.parse(r.data),seen:r.seen}))}
 async read(compact=false,previous=''){
 const intel=this.cache??=JSON.parse(this.sql.exec('select body from intelligence order by id').toArray().map(x=>x.body).join('')||'null')
 if(compact&&intel?.created===previous)return null
 return {posts:(await this.ctx.storage.get('social')||[]).filter(p=>!withdrawn.has(p.link)),withdrawn:[...withdrawn],runs:compact?[]:this.sql.exec('select info from runs order by at desc limit 24').toArray().map(r=>JSON.parse(r.info)),rows:compact&&intel?[]:this.reports(),intel}
 }}
const desk=e=>e.DB.getByName('news')
export default {async scheduled(c,e){await desk(e).refresh(new Date(c.scheduledTime).toISOString())},async fetch(r,e){
 const url=new URL(r.url)
 if(url.pathname==='/api'){
 const data=await desk(e).read(r.headers.has('X-Intel'),r.headers.get('X-Intel'))
 return Response.json(data,{headers:{'Cache-Control':'no-store'}})
 }
 return e.ASSETS.fetch(r)}}
