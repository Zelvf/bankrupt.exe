import {historical} from './history.mjs'
import {writeFileSync} from 'node:fs'
import {isBank,bankTarget} from './bank-targets.mjs'
import data from './public/archive.json' with {type:'json'}
const banks=[...data,...historical].map(r=>({...r,coverage:'Archive'})).filter(isBank).map(bankTarget)
writeFileSync('archive-facts.json',JSON.stringify(banks))
