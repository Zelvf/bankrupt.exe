import {assemble} from './stories.js'
import seed from './public/seed.json'
import C from './public/countries.json'
import {isBank,bankAlerts} from './bank-targets.mjs'
import {trends,warnings} from './signals.mjs'
export function snapshot(rows,withdrawn=[]){
 const {all,news}=assemble([],seed,rows,withdrawn,C)
 const banks=all.filter(isBank)
 return {version:2,created:new Date().toISOString(),warnings:warnings(banks,C),trends:trends(banks),latest:bankAlerts(banks).map(r=>r.id),
 history:all.filter(r=>r.coverage==='Archive'),events:all.filter(r=>r.coverage==='Feed').map(({reports,...r})=>r),
 articles:news.map(({item,...p})=>p)}
}
