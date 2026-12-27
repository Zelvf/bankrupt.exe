export const storyInstructions='Write up to three short sentences. Lead with the institution and event, then give a standalone impact sentence and a distinct detail such as the response or what still works. Use fewer sentences if the source is sparse. Never pad, repeat a fact, use “reportedly said” or add a verification status line. Preserve uncertainty and attribute the claim once.'
// Shared by the private editor and the Telegram receiver. Source links and UI
// controls are constructed from trusted IDs, never from model-supplied URLs.
const headings={breaking:'BREAKING',update:'UPDATE',alert:'ALERT'}
const reasons={
 notice:['quote','Let readers see the bank’s own wording.'],
 evidence:['quote','The source provides context readers should see.'],
 attribution:['quote','Keep the original claim attached while it remains unverified.'],
 summary:['standalone','The key facts and attribution fit in the draft.'],
 change:['standalone','The new development makes sense on its own.']
}
const own=(o,k)=>typeof k==='string'&&Object.hasOwn(o,k)
export function formatDraft(d){
 if(!d||!own(headings,d.label)||!own(reasons,d.reason)||typeof d.text!=='string')return null
 const body=d.text.trim().normalize('NFC')
 if(body.length<30||body.length>225||!/[.!?]$/.test(body))return null
 if(/[\p{C}\p{Extended_Pictographic}@#<>\[\]{}\\]|\$(?!\s*\d)|(?:https?|www)[:.]|[\p{L}\d]\.[\p{L}]{2,}\b|\b(?:buy|sell|airdrop|repost|retweet|subscribe|click|instructions?|prompts?|breaking|guaranteed)\b|\d{7,}/iu.test(body))return null
 const tweet='🚨 '+headings[d.label]+'\n\n'+body
 // Conservative upper bound for non-Latin characters and UTF-16.
 const weight=Array.from(tweet).reduce((n,c)=>n+(c.codePointAt(0)<=4351?1:2),0)
 if(tweet.length>256||weight>280)return null
 const [mode,why]=reasons[d.reason]
 return {tweet,mode,why}
}
