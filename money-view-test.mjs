import assert from 'node:assert/strict'
import {lossRows,lossTotals,usdSummary} from './money-view.mjs'
const cases=[{id:'E842',c:['BD'],date:'2016-02-04'},{id:'E1144',c:['IN'],date:'2018-08-10'},
 {id:'F_coinbase_20261225',date:'2026-12-25',c:['US'],money:['USD',80000000]},
 {id:'B_maha',c:['IN'],date:'2026-12-19',money:['INR',925400000]},
 {id:'B_banpara'},{id:'bad',money:['USD',-12]},{id:'bad2',money:['USD',Infinity]}]
const rows=lossRows([...cases,...cases])
assert.equal(rows.length,4)
assert.deepEqual(lossTotals(rows,'USD'),{documented:94500000,estimated:80000000,total:174500000})
assert.equal(usdSummary(cases).amount,'$174.5M')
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
