// HatScripts circle-flags, MIT. See Flag-MIT.txt and build-flags.mjs.
import flags from './flags.json' with {type:'json'}

// The pin supplies the 32px circular clip centered at (0,0). Each flag
// reuses its own square artboard, with no shared SVG IDs or remote images.
export function countryFlag(cc){
 if(typeof cc!=='string'||!Object.hasOwn(flags,cc))return ''
 return '<g transform="translate(-32 -32) scale(.125)">'+flags[cc]+'</g>'
}
