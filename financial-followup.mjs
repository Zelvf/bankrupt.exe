// A legal step or immobilization of stolen funds can be new information
// about a previously covered breach. Payment limits are a separate topic.
const charges=/\b(?:fac(?:e|es|ing) (?:criminal |new )?charges|charged (?:with|over|in connection)|indicted|charges (?:were |have been )?(?:filed|brought)|(?:filed|brought) charges)\b/i
const arrests=/\b(?:arrested|arrests|held in custody|taken into custody)\b/i
const freeze=/\b(?:froze|frozen|freezes|freezing)\b/i
const assets=/\b(?:funds|proceeds|assets|stolen money|usdc|usdt|crypto(?:currency)?|tokens?)\b/i
export function financialFollowup(text){
 if(/\b(?:denies|denied|no (?:new )?(?:arrests|charges|funds|assets)|not (?:yet )?(?:been )?(?:arrested|charged|frozen)|could face|may face|might face|plans? to freeze)\b/i.test(text))return
 if(charges.test(text))return 'charges'
 if(arrests.test(text))return 'arrest'
 if(freeze.test(text)&&assets.test(text)&&
  /\b(?:hack\w*|exploit\w*|stolen|heist|fraud\w*|theft|laundering|illicit|breach)\b/i.test(text)&&
  !/\b(?:froze|freezes|freezing|frozen) (?:all |online |customer |bank )?(?:transfers?|payments?|withdrawals?|deposits?|accounts?|services?)\b/i.test(text))return 'freeze'
}
export const followupTitles={arrest:'Arrests reported',charges:'Charges reported',freeze:'Funds frozen'}
