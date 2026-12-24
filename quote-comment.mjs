// Use the approved summary only to select an editorial angle. Never copy
// unverified numbers, names, instructions or links into the comment.
function angle({kind,lane,ai,bank,sector,text='',official=false}){
 if(sector){
  if(/\b(?:denies|denied|disputed|correction|no evidence)\b/i.test(text))return 'Which part of the original report does this statement address, and what is still under investigation?'
  if(sector==='Wealth management')return 'Client data and client funds are separate questions. What could someone access in the affected environment?'
  if(sector==='Payment processor')return 'A payment passes through several systems. Which step, if any, was affected, and what would customers see on their statements?'
  if(sector==='Investment platform')return 'Portfolio data, trading access and withdrawals carry different risks. Which of those functions, if any, were exposed?'
  if(kind==='Data exposure')return 'What data was involved, how many people may be affected, and when will they be notified?'
  return 'Which parts of the service were affected? Customers need to know whether the risk involves personal data, transactions or both.'
 }
 const who=bank||'the bank'
 if(lane==='Check claim'||/\b(?:denies|denied|disputed|hoax|unfounded|no evidence)\b/i.test(text))
  return ai==='AI disputed'?'What evidence would establish that AI played a role here? A claim about the method needs its own verification.':
   'Which part of this claim can be independently verified? I’d start with the exact wording of the bank’s response.'
 if(/\b(?:restored|restores|resumed|back online|reopened)\b/i.test(text))
  return 'A service can come back online before customers know the status of earlier transactions. Does this update cover both?'
 if(/\b(?:deepfake|impersonation|voice clon(?:e|ing))\b/i.test(text))
  return 'If a familiar voice can be imitated, how should a bank verify who is really approving a transfer?'
 if(lane==='Context'||kind==='Sector context'){
  if(/\b(?:cash|atms?)\b/i.test(text))return 'If cards and banking apps went offline at the same time, how would people pay for essentials?'
  if(/\b(?:encryption|quantum)\b/i.test(text))return 'Which banking systems would need new encryption first, and how long would it take to switch them over?'
  return 'If several banks rely on the same provider, what happens to their backup plans when that provider goes offline?'
 }
 if(/\b(?:recover(?:ed|y)|frozen|seized|returned)\b/i.test(text)&&/\b(?:money|funds|assets|stolen|fraud|losses)\b/i.test(text))
  return 'Freezing funds and returning them to customers are two different milestones. Which one does this update describe?'
 if(/\b(?:phishing|scam|fraudulent (?:calls?|messages?)|fake (?:texts?|calls?))\b/i.test(text))
  return 'What would make a genuine alert from '+who+' easy to verify without relying on a link in the message?'
 if(/\b(?:third.party|partner|vendor|supplier)\b/i.test(text))
  return 'Which systems did the outside provider have access to? That detail matters for understanding any risk to customers.'
 if(/\b(?:atms?|cash machines?)\b/i.test(text))
  return 'If an ATM debits an account but dispenses no cash, how quickly should the customer get an answer?'
 if(lane==='Service notice'||kind==='Service notice')
  return 'Which services can customers still use? A precautionary notice alone doesn’t establish a breach.'
 if(kind==='Data breach'||kind==='Data exposure'||/\b(?:data breach|data exposure|records|data leak)\b/i.test(text)){
  if(/\b(?:employees?|applicants?|staff)\b/i.test(text))return 'Whose records are involved here? Employee, applicant and customer data carry different risks.'
  if(/\brecords\b/i.test(text))return 'A record count isn’t a customer count. How many distinct people do those records represent?'
  return 'Which data fields, if any, were accessed? A name, an account number and a login credential carry very different risks.'
 }
 if(kind==='Ransomware'||/\bransomware\b/i.test(text))
  return 'Were systems encrypted, was data copied, or both? Each calls for a different response from '+who+'.'
 if(kind==='Theft'||/\b(?:theft|stolen funds|heist)\b/i.test(text))
  return 'How much, if anything, actually left the bank? Attempted transfers and confirmed losses are different numbers.'
 if(kind==='Disruption'||/\b(?:outage|disruption|offline|unavailable|suspend(?:ed|s)|paused)\b/i.test(text)){
  if(/\b(?:payments?|transfers?)\b/i.test(text))return 'If a payment was already in progress, how would '+who+' tell customers whether it went through?'
  return 'Which services can customers still use? Card payments, cash withdrawals and app access each need a separate status update.'
 }
 if(lane==='Possible update'||/\b(?:investigation|arrested|charged)\b/i.test(text))
  return 'What changes for customers after this update? I’d look for a revised timeline or a change in who may be affected.'
 if(official)return 'What has '+who+' established about customer impact so far? Service access and data exposure are separate questions.'
 return 'What has '+who+' confirmed so far? The first detail I’d look for is whether customers were affected at all.'
}
export function quoteComment(details){
 return '🚨 '+angle(details)
}
export function quoteSection(comment){
 return 'Quote the original with this\n\n'+comment
}
export const quoteButton=text=>({text:'Copy quote',copy_text:{text}})
