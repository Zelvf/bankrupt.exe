// Preserve the original choice for existing images that predate layout metadata.
export function layoutFor(d){
 if([0,1,2].includes(d.layout))return d.layout
 return d.label==='Hourly coverage'||d.label==='Banking analysis'?2:
  d.label==='Service watch'||d.codes?.length>1?1:0
}

// Walk the three designs, avoiding both the picture replied to and the last
// alternative even when the user keeps replying to the same message.
export function nextLayout(design,latest,caption){
 const legacy=/^([123])\s*\/\s*3\s*·/.exec(caption||'')
 const original=legacy?Number(legacy[1])-1:layoutFor(design)
 const last=latest?layoutFor(latest):original
 const next=(last+1)%3
 return next===original?(next+1)%3:next
}
