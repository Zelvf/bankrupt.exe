import backfill from './backfill.json' with {type:'json'}
import assert from 'node:assert/strict'
import {lossRows,lossTotals,lossOverview,lossChart} from './money-view.mjs'
const cases=[{id:'E842',c:['BD'],date:'2016-02-04'},{id:'E1144',c:['IN'],date:'2018-08-10'},
 {id:'F_coinbase_20261225',date:'2026-12-25',c:['US'],money:['USD',86000000]},
 {id:'B_maha',c:['IN'],date:'2026-12-19',money:['INR',925400000]},
 {id:'B_banpara'},{id:'bad',money:['USD',-12]},{id:'bad2',money:['USD',Infinity]}]
const rows=lossRows([...cases,...cases])
assert.equal(rows.length,4)
assert.deepEqual(lossTotals(rows,'USD'),{documented:94500000,estimated:86000000,total:180500000})
assert.equal(lossOverview(cases.slice(0,3)).amount,'$180.5M')
assert.equal(lossTotals(rows,'INR').total,925400000)
assert.equal(rows[0].country,'US')
assert.equal(rows[0].date,'2026-12-25')
const revision={...cases[2],amount:{stolen:['USD',35000000]},c:['US','CA']}
for(const list of [[revision,...cases],[...cases,revision]]){
 const updated=lossRows(list)
 assert.equal(updated[0].country,'multi')
 assert.deepEqual(lossTotals(updated,'USD'),{documented:129500000,estimated:0,total:129500000})
}
console.log('Loss totals, country and date, estimate replacement, duplicate and currency isolation passed.')
const arkea=backfill.find(r=>r.id==='B_arkea')
const multi=[arkea,...cases,arkea]
assert.equal(lossOverview(multi).amount,'$180.5M · €100M')
assert.equal(lossOverview(multi).note,'$94.5M documented · $86M est. · €100M estimated')
assert.equal(lossOverview([arkea]).amount,'€100M')
assert.deepEqual(lossTotals(lossRows(multi),'EUR'),{total:100000000,estimated:100000000,documented:0})
const helpers={geo:c=>c==='FR'?'France':c,esc:String,btn:(id,b)=>id+b,icon:()=>''}
const home=lossChart(multi,helpers)
assert.match(home,/data-currency="EUR" aria-pressed="false"><small>EUR<\/small><b>€100M<\/b><em>Estimated/)
const euro=lossChart(multi,helpers,{currency:'EUR',mode:'estimated'})
assert.match(euro,/data-currency="EUR" aria-pressed="true"/)
assert.match(euro,/data-pick="FR"/)
assert.match(euro,/Crédit Mutuel Arkéa.*France · Reported.*€100,000,000/)
assert.doesNotMatch(euro,/detail:F_coinbase/)
assert.doesNotMatch(lossChart(multi,helpers,{currency:'EUR',mode:'documented'}),/€100M|detail:B_arkea/)
console.log('Separate dashboard totals and EUR estimate filtering passed.')
