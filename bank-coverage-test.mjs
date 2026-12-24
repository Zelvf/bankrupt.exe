import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {bankRules} from './bank-coverage.mjs'
import {initAlerts,queueAlerts} from './research-alerts.mjs'

// Check the actual AND groups and OR phrases we send to X, using synthetic
// samples. Provider language detection and delivery are external to this test.
function match([,rule],user,text,lang){
 const groups=rule.match(/\([^()]+\)|lang:en/g)
 assert.equal(groups.join(' '),rule)
 const words=' '+text.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()+' '
 return groups.every(g=>g==='lang:en'?lang==='en':g.slice(1,-1).split(' OR ').some(term=>
  term.startsWith('from:')?term.slice(5).toLowerCase()===user.toLowerCase():
   words.includes(' '+term.toLowerCase().replaceAll('"','').replaceAll('-',' ')+' ')))
}
const tags=(source,text,lang='en')=>bankRules.filter(q=>match(q,source,text,lang)).map(q=>q[0])
const boi='An attempted cyberattack was reported. Bank of India suspended online money transfers.'
const csb='Cyberattacks reported at CSB Bank and BOI. The report mentions suspected unauthorised transactions.'
for(const [source,text] of [['BSCNews',boi],['AimInvestments',csb]]){
 assert.deepEqual(tags(source,text),['bankwire','incident','transfers'])
 assert.deepEqual(tags('different_source',text),['incident','transfers'])
 assert.deepEqual(tags(source,text,'und'),['bankwire'])
}
for(const text of ['A credit union reports a data breach','Banks report cyber attacks','HSBC ransomware incident','Cyberattack disrupted online banking']){
 assert.ok(tags('another',text).includes('incident'))
}
for(const text of ['A bank suspended transfers','Banks investigate unauthorized transactions','A credit union reports unauthorised transfers']){
 assert.ok(tags('another',text).includes('transfers'))
}
for(const text of ['Bank of India holiday hours','Factory suffered cyberattack','Suspended transfers','A restaurant reports a data breach']){
 assert.deepEqual(tags('another',text),[])
}
assert.deepEqual(tags('BSCNews','Markets close higher'),[])
assert.deepEqual(tags('AimInvestments','New earnings calendar'),[])
assert.ok(bankRules.every(([,q])=>q.length+' -is:retweet -is:reply'.length<=1024&&!/place:|point_radius:|place_country:/.test(q)))
const db=new DatabaseSync(':memory:')
const sql={exec(q,...args){const r=db.prepare(q).all(...args);return {toArray:()=>r}}}
initAlerts(sql)
const now=Date.now()
queueAlerts(sql,[{gid:'102',post:'102',bank:'CSB Bank',kind:'Investigation',lane:'Bank lead',seen:now}],now)
assert.match(db.prepare('SELECT note FROM research_alerts').get().note,/Unverified X lead · CSB Bank/)
console.log('Bank source coverage, worldwide English attack and transfer phrases, exclusions and unverified bank labels passed.')
