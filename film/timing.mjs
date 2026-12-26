// The producer, score, animated globe and upload check share this clock.
export function editionClock(count){
 if(!Number.isInteger(count)||count<1)throw Error('Empty edition')
 const duration=Math.min(120,19+7*(count-1))
 const intro=4,outro=duration-5,span=(outro-intro)/count
 const markers=[0,...Array.from({length:count},(_,i)=>intro+i*span),outro,duration]
 return {duration,intro,outro,span,markers}
}
export const expectedFrames=art=>art.adaptive?editionClock(art.cards.length).duration*24:art.daily?1728:570
