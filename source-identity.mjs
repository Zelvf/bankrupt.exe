// Only an author-specific X rule or a canonical X permalink from oEmbed
// can supply a byline. Mentions, display names and draft text cannot.
export const trustedHandles=['MarioNawfal','NBCNews','WatcherGuru','BSCNews']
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

// X can include other users with a post. Only the matching author ID can
// authenticate an organization. A personal badge, mention or display name cannot.
export const institutional=type=>type==='government'||type==='business'
export function authorOf({data,includes}){
 if(typeof data?.author_id!=='string'||!/^\d+$/.test(data.author_id))return
 const user=includes?.users?.find(u=>u.id===data.author_id)
 const name=handleOf(user?.username)
 if(name&&user.verified!==false&&institutional(user.verified_type))return {name,type:user.verified_type}
}
