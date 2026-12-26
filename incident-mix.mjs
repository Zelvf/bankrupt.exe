// Each event has one primary category. The final slice retains the cases
// behind the smaller categories, so opening any slice gives exactly its count.
export function incidentMix(rows){
 const categories=new Map()
 for(const row of rows){
  const key=row.cat?.trim()||'Unclassified'
  if(!categories.has(key))categories.set(key,[])
  categories.get(key).push(row)
 }
 const groups=Array.from(categories,([name,items])=>({name,items}))
  .sort((a,b)=>b.items.length-a.items.length||a.name.localeCompare(b.name))
 if(groups.length>5)groups.push({name:'Other types',items:groups.splice(4).flatMap(g=>g.items)})
 return groups
}
const palette=['#67ffae','#45dfde','#a89aff','#ffbd72','#749a91']
export function mixChart(groups,total,esc,btn){
 if(!total)return '<p class="obEmpty">No incidents in this period.</p>'
 let sum=0
 const arcs=groups.map(({items},i)=>{
  const start=sum/total*100
  sum+=items.length
  const end=sum/total*100
  const gap=groups.length===1?0:Math.min(.42,(end-start)*.08)
  return palette[i]+' '+start+'% '+(end-gap)+'%,transparent '+(end-gap)+'% '+end+'%'
 })
 const legend=groups.map(({name,items},i)=>{
  const pct=(100*items.length/total).toLocaleString('en-US',{maximumFractionDigits:1})+'%'
  return btn('observe:kinds-'+i,'<i style="background:'+palette[i]+'"></i><span>'+esc(name)+'</span><b>'+items.length+'</b><small>'+pct+'</small>','mixKey',name+' · '+items.length+' incidents · '+pct)
 }).join('')
 return '<div class="mixBody"><div class="mixRing" aria-hidden="true"><i style="background:conic-gradient('+arcs.join(',')+')"></i><b>'+total+'</b><small>Cases</small></div><div class="mixLegend">'+legend+'</div></div>'
}
