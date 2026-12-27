import assert from 'node:assert/strict'
import {bankPost,countryCodes,publicationPlaces} from './x-flags.mjs'
for(const [name,cc,label] of [
 ['DNB Finans','NO','🇳🇴 Norway'],
 ['UP Gramin Bank','IN','🇮🇳 India'],
 ['Uttar Pradesh Gramin Bank','IN','🇮🇳 India'],
 ['U.P. Gramin Bank','IN','🇮🇳 India']
]){
 const text=name+' reportedly faced a cyberattack.'
 assert.deepEqual(countryCodes(text),[cc])
 assert.deepEqual(publicationPlaces(text),[cc])
 assert.equal(bankPost(text),label+' · '+text)
}
assert.deepEqual(publicationPlaces('DNB Finans reported a breach in Sweden.'),['SE'])
assert.deepEqual(countryCodes('DNB Finans reported a breach.','DK'),['DK'])
assert.deepEqual(countryCodes('DNB and an unnamed Gramin Bank reported issues.'),[])
assert.deepEqual(countryCodes('A bank reported a breach. https://example.org/UP-Gramin-Bank'),[])
console.log('Institution flags, explicit markets and ambiguous names passed.')
