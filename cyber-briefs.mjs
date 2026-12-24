// An explicit change of national alert level can be a Telegram story in
// its own right. Never infer the location from the outlet or its audience.
import countries from './public/countries.json' with {type:'json'}
const names=new Map(Object.entries(countries).map(([cc,[name]])=>[name.toLowerCase(),cc]))
names.set('uk','GB')
names.set('us','US')
names.set('usa','US')
export function flag(cc){
 if(!/^[A-Z]{2}$/.test(cc)||!countries[cc])return ''
 return String.fromCodePoint(...[...cc].map(c=>127397+c.charCodeAt(0)))
}
const pattern=/^(?:the )?(.{2,48}?) (?:raises|has raised|raised|lifts|has lifted|elevates|has elevated|heightens) (?:its )?(?:national )?cyber[ -]?(?:security |threat )?(?:alert(?: level)?|threat level)(?=$|[.,:]| (?:amid|after|following|over|as|to|due to|in response to) )/i
export function nationalAlert(title){
 if(typeof title!=='string'||title.length>180||/[?@<>\n\r{}]|\b(?:drill|exercise|simulation|fiction|rumou?r|false|hoax|denies|denied|correction|reportedly|plans|may|could|might|last year|retracted|reversed|cancelled|lowered|downgraded|not)\b/i.test(title))return
 const match=pattern.exec(title)
 if(!match)return
 const cc=names.get(match[1].toLowerCase())
 if(!cc||!flag(cc))return
 return {cc,subject:countries[cc][0]}
}
// Use existing English results only. Never schedule additional searches.
export function queueAlert(world,item){
 if(item?.lang==='en'&&!item.search&&nationalAlert(item.title)){
  (world.headlines??=[]).push(item)
  return true
 }
 return false
}
