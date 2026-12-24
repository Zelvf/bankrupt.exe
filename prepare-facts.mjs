import {writeFileSync} from 'node:fs'
import {isBank,bankTarget} from './bank-targets.mjs'
import data from './public/archive.json' with {type:'json'}
const banks=data.map(r=>({...r,coverage:'Archive'})).filter(isBank).map(bankTarget)
writeFileSync('archive-facts.json',JSON.stringify(banks.map(({links,...r})=>r)))
