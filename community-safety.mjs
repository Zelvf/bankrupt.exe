// Reject likely identifiers before storage, including spaced-out phone/card
// numbers. A source URL has a separate, stricter policy in the report handler.
export function clean(value,max=500){
 if(typeof value!=='string'||value.length>max*2)return ''
 const text=value.normalize('NFKC').trim().replace(/\s+/gu,' ')
 if(!text||text.length>max||/[\p{Cc}\p{Cf}<>@]/u.test(text))return ''
 if(/(?:\d[ ()+.\/-]*){7}|\b(?:otp|pin|cvv|cvc|pass(?:word|code)|security code|routing number|account (?:number|no\.?))\s*(?::|=|is)?\s*\S*\d|\b(?:seed phrase|private key|recovery phrase)\b/i.test(text))return ''
 if(/(?:https?:|www\.|[\p{L}\d-]+\.[\p{L}]{2,}\b|(?:t|wa)\.me\/)/iu.test(text))return ''
 return text
}
