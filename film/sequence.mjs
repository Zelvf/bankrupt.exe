// Only fixed visual directions go to the camera planner. These are illustrations,
// never assertions about an incident's cause, impact, or present status.
export const props={
 switch:'a layered chip with moving signals',
 fields:'four sliding fact panels',
 payment:'a phone beside a rotating bank seal',
 vault:'a bank vault turning its wheel',
 cards:'contactless cards fanning apart',
 servers:'illuminated server trays extending in sequence',
 files:'a folder opening to reveal records',
 routes:'packets moving between two network endpoints',
 lock:'a segmented padlock assembling',
 lens:'a magnifier sweeping a statement'
}
export const classic=['switch','fields','payment']
const preferred={
 'Service update':['payment','routes','servers'],
 'Service disruption':['servers','routes','switch'],
 'Ransomware report':['lock','servers','vault'],
 'Payment update':['cards','routes','payment'],
 'Data security':['files','servers','lens'],
 'Bank security':['vault','lock','switch']
}
const choices=[
 ['vault','servers','switch','routes','cards','files','lock','payment','lens'],
 ['fields','files','lens','routes','servers','cards','switch'],
 ['lock','payment','lens','vault','cards','files','routes']
]
export function sequence(category,identity,last=classic,prior=[]){
 let seed=2166136261
 for(const c of identity)seed=Math.imul(seed^c.charCodeAt(0),16777619)
 const chosen=[]
 for(const [i,pool] of choices.entries()){
  const available=pool.filter(k=>!last.includes(k)&&!chosen.includes(k))
  const fresh=available.filter(k=>!prior.includes(k))
  const primary=i?[]:available.filter(k=>preferred[category]?.includes(k))
  const options=primary.length?primary:fresh.length?fresh:available
  seed=(Math.imul(1664525,seed)+1013904223)>>>0
  chosen.push(options[seed%options.length])
 }
 return chosen
}
