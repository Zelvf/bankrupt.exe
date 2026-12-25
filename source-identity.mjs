// Only an author-specific X rule or a canonical X permalink from oEmbed
// can supply a byline. Mentions, display names and draft text cannot.
export const trustedHandles=['MarioNawfal','NBCNews','WatcherGuru']
export function handleOf(value){
 if(typeof value!=='string'||!/^[a-z0-9_]{1,15}$/i.test(value)||/^(?:bankruptexe|i|intent|home|search)$/i.test(value))return
 return value
}
export function verifiedSource(value){
 if(handleOf(value))return trustedHandles.find(name=>name.toLowerCase()===value.toLowerCase())
}
export function exactByline(tags){
 const names=trustedHandles.filter(name=>tags.includes('k2t.by.'+name))
 if(names.length===1)return names[0]
}
