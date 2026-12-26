const base='https://server.arcgisonline.com/ArcGIS/rest/services/'
const service=layer=>base+layer+'/MapServer'

// The default tile endpoint returns a grey "Map data not yet available"
// picture with HTTP 200. Ask for a load error instead, even if coverage
// metadata is unavailable or out of date.
export const tileUrl=({layer,level,x,y})=>service(layer)+'/tile/'+level+'/'+y+'/'+x+'?blankTile=false'

export function parentTile({layer,level,x,y},target){
 // Keep reference overlays at their intended scale. Enlarging a second
 // set of labels on top of finer tiles would duplicate street names.
 if(layer.startsWith('Reference')||level<=Math.max(2,target-5))return null
 level--
 x=Math.floor(x/2);y=Math.floor(y/2)
 return {layer,level,x,y,key:[layer,level,x,y].join('/')}
}

// Adjacent street-level tiles share one small coverage grid. This avoids
// dozens of failed image requests where a whole zoom level is missing.
export function tileCoverage(request=fetch){
 const grids=new Map(),size=32
 async function read(url){
  try{
   const response=await request(url,{signal:AbortSignal.timeout(2500)})
   if(!response.ok)return
   const {data,location,valid}=await response.json()
   if(valid!==false&&location&&Array.isArray(data)&&data.length===location.width*location.height)return {data,location}
  }catch{
   // The tile endpoint can still serve images if the coverage API fails.
  }
 }
 return async ({layer,level,x,y})=>{
  if(level<17)return true
  const row=y-y%size,col=x-x%size
  const url=service(layer)+'/tilemap/'+[level,row,col,size,size].join('/')+'?f=json'
  let grid=grids.get(url)
  if(!grid){
   if(grids.size>=64)grids.delete(grids.keys().next().value)
   grid=read(url)
   grids.set(url,grid)
  }
  const result=await grid
  if(!result)return true
  // ArcGIS may trim the grid at a cache boundary.
  const {left,top,width,height}=result.location
  if(x<left||y<top||x>=left+width||y>=top+height)return true
  return result.data[(y-top)*width+x-left]!==0
 }
}
