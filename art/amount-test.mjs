import assert from 'node:assert/strict'
import {figureAlert,expanded} from '../x-figures.mjs'
import {cardAmount} from './amount.mjs'
import type from './type.json' with {type:'json'}
const france=`🚨 BREAKING: FRENCH POLICE ESTIMATE NEARLY €100 MILLION IN LOSSES FROM BANK CYBERATTACK 🚨

🇫🇷 HACKERS TARGETED THE BANK'S OWN ACCOUNTS.

Police reported multiple intrusions between July and December. Crédit Mutuel Arkéa says customer funds were unaffected.`
for(const [text,amount,qualifier,value,currency] of [
 [france,'€100M','NEARLY',1e8,'EUR'],
 ['Police estimate £12.504 billion in losses.','£12.504B','ESTIMATED',12504000000,'GBP'],
 ['Losses reached at least $34,500.52.','$34,500.52','AT LEAST',34500.52,'$'],
 ['FRAUD COST UP TO INR 13.96 CRORE','INR 13.96 CRORE','UP TO',139600000,'INR'],
 ['Officials said over €92M was missing.','€92M','OVER',92e6,'EUR'],
 ['Reported losses total EUR 123,400.','€123,400','REPORTED',123400,'EUR'],
 ['Bank lost almost US$3.00m.','$3.00M','ALMOST',3e6,'USD'],
 ['Police estimate nearly 100 million euros. No customer accounts were affected.','€100M','NEARLY',1e8,'EUR'],
 ['Reported losses total USD 86,000,000.','$86M','REPORTED',86e6,'USD'],
 ['USD 86,000,000. Investigators estimate US$86 million.','$86M','ESTIMATED',86e6,'USD'],
 ['Fraud reached ₹13.96 crore.','INR 13.96 CRORE','',139600000,'INR'],
 ['₦1500000 in stolen funds.','NGN 1.5M','',1500000,'NGN'],
 ['CAD 123,456,789 in transfers.','CAD 123,456,789','',123456789,'CAD'],
 ['Recovered 100,000 EUR.','€100K','',1e5,'EUR']
]){
 assert.deepEqual(cardAmount(text),{amount,qualifier,value,currency},text)
 for(const c of amount)assert(Object.hasOwn(type.Space.width,c),c)
}
for(const text of [
 'A €100M figure is disputed.', 'The bank did not lose $12M.', 'Reports of £18 million denied.',
 'The police estimate €100M and a blog claims €220M.', '€100M or €220M.', '€100-120M.',
 'Between $3 and 5 billion.', 'As much as $2 to 3 million.', 'Unverified loss of $45K.',
 'No evidence of €3M in losses.', 'The bank prevented a £3,250 transfer.', 'The €18,4M figure.',
 'The loss was €12M. UPDATE: The figure was wrong.', 'A loss of 120 million.', 'EUR 1.3 trn.',
 'Between 10 and 15 million euros.', '€100 million. The figure is not confirmed.',
 'Bank data breach affecting 100 million customers. https://example.test/€87m', '€1 000 000',
 '€100M after a breach. The figure could not be verified.', 'Less than $10M, over $10M.', "CHF 12'000",
 '€1000 vs $1000', '£10–20 million', 'The loss was $1.5M. The bank denied it.', '£0 in losses.'
])assert.deepEqual(cardAmount(text),{amount:'',qualifier:''},text)
assert.equal(cardAmount(france,{unconfirmed:true}).amount,'')
assert.equal(cardAmount(france,{phase:'correction'}).amount,'')

// An independently unverified value can be reported with its source.
// The card must retain bounds and must never select one of conflicting amounts.
const source={source:'post:12345',kind:'social',phase:'incident',stamp:1000000}
for(const [plain,qualifier] of [
 ['A bank reported an unverified loss of €12 million.','REPORTED'],
 ['A bank claims losses of €12 million.','REPORTED'],
 ['Police estimate €12 million in losses. Independent verification is pending.','ESTIMATED'],
 ['Police estimate up to €12 million in alleged losses.','UP TO'],
 ['A bank lost €12 million. The figure has not been independently verified.','REPORTED'],
 ['The alleged loss totals €12 million.','REPORTED']
]){
 assert.equal(figureAlert({...source,plain},source.stamp+1000),true,plain)
 const card=cardAmount(plain,source)
 assert.equal(card.amount,'€12M',plain)
 assert.equal(card.qualifier,qualifier,plain)
}
assert.equal(cardAmount(france,{...source,unconfirmed:true}).qualifier,'NEARLY')
assert.equal(cardAmount('Police estimate €10 million but a bank claims €12 million.',source).amount,'')
for(const plain of ['Claims of a €12M loss are false.','A fabricated claim alleges €12M in losses.','A bank denied a €12M loss.','A seller offers records for €12M.','Record dump for sale at €12M.','A bank did not lose €12M.']){
 assert.equal(figureAlert({...source,plain},source.stamp+1000),false,plain)
 assert.equal(cardAmount(plain,source).amount,'',plain)
}

for(const verb of ['confirmed','confirms','estimates','estimated']){
 const reviewed='Example Bank '+verb+' losses of €12 million following the incident.'
 assert.equal(expanded({org:'Example Bank',reviewed},'Short template.'),reviewed)
}
console.log('News card amounts and attributed single-source figure alerts passed')
