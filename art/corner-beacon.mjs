// Original SVG beacon render. Profile coordinates are relative to the lamp axis.
const stops=a=>a.map(([k,c,o=1])=>`<stop offset="${k}" stop-color="${c}" stop-opacity="${o}"/>`).join('')
const radial=(id,a)=>`<radialGradient id="${id}" cx=".5" cy=".5" r=".5">${stops(a)}</radialGradient>`
const grad=(id,a,x=1,y=0)=>`<linearGradient id="${id}" x2="${x}" y2="${y}">${stops(a)}</linearGradient>`
const oval=(x,y,rx,ry,c,o=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}"/>`
const path=(d,c,o=1)=>`<path d="${d}" fill="${c}" opacity="${o}"/>`
const edge=(d,c,w=1,o=1)=>`<path d="${d}" stroke="${c}" stroke-linecap="round" stroke-width="${w}" fill="none" opacity="${o}"/>`
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const bell='M-62 34L-57 -22Q-52 -70 0 -70Q52 -70 57 -22L62 34Q-1 53 -62 34Z'
const lampDefs=`<defs>
${radial('redGlow',[[0,'#ff2013',1],[.18,'#ff140c',.74],[.43,'#ff1009',.36],[.74,'#ff1607',.092],[1,'#ff1100',0]])}
${radial('hot',[[0,'#ffffff'],[.12,'#fff7c8'],[.22,'#ffbaa0',.97],[.38,'#ff4731',.96],[.65,'#ff0500',.41],[1,'#f30017',0]])}
${radial('fresnel',[[0,'#fffcc8'],[.28,'#ff7b36'],[.56,'#fc140a'],[.81,'#d80011'],[1,'#8c000c']])}
${grad('lens',[[0,'#5a020c'],[.025,'#ff393b'],[.08,'#f2020b'],[.19,'#ff6f5d'],[.24,'#ff1c17'],[.48,'#fa311d'],[.64,'#f30a0e'],[.8,'#980210'],[.92,'#f41720'],[.978,'#9b0512'],[1,'#ff5444']])}
${grad('clear',[[0,'#ffaf94',.91],[.06,'#ff2f1c',.94],[.22,'#79050b',.13],[.48,'#ff3e26',.01],[.84,'#97030b',.34],[1,'#3c0007',.86]],0,1)}
${grad('base',[[0,'#1a1213'],[.05,'#a79090'],[.09,'#242323'],[.21,'#282427'],[.29,'#6c5354'],[.38,'#242327'],[.66,'#0e1017'],[.8,'#242025'],[.91,'#0b090e'],[1,'#74372f']])}
${grad('alloy',[[0,'#441011'],[.07,'#be4540'],[.24,'#ffd9ca'],[.38,'#963130'],[.63,'#540a0a'],[.87,'#ea4334'],[1,'#350e16']])}
${grad('ray',[[0,'#ff2f18',0],[.4,'#ff2015',.4],[.78,'#ff1000',.88],[1,'#ffdac1',1]])}
<clipPath id="brim"><path d="${bell}"/></clipPath>
<filter id="soft" x="-50%" y="-80%" width="200%" height="260%"><feGaussianBlur stdDeviation="5"/></filter>
</defs>`
const beam=(a,len,thick,opacity)=>`<g transform="rotate(${a})" opacity="${opacity}"><path d="M-${len} -${thick} L0 -4 L0 4 L-${len} ${thick}Z" fill="url(#ray)"/></g>`
function ring(y,w,h,f){
 return path(`M-${w} ${y}q${w} 18 ${2*w} 0v${h}q-${w} 18 -${2*w} 0Z`,f)+edge(`M-${w} ${y}q${w} 18 ${w*2} 0`,'#ffb39a',.84,.9)
}
function pedestal(y=34){
 return oval(0,y+23,73,11,'#030108',.95)+ring(y+15,74,9,'url(#base)')+ring(y+17,74,3,'url(#alloy)')+
 oval(0,y+14,74,10,'#2a1519')+ring(y+1,67,14,'url(#base)')+ring(y+12,67,2,'#060405')+
 oval(0,y+1,67,8,'#6a0312')+ring(y-4,65,5,'url(#alloy)')+
 [-48,22,54].map(x=>oval(x,y+15-9*(x/68)**2,2.6,2.6,'#000')+oval(x-.35,y+14.3-9*(x/68)**2,1.7,1.5,'#d28b7b')).join('')
}
function lens(){
 const core=oval(-8,-8,48,41,'#72000b')+oval(-8,-9,46,41,'url(#fresnel)')+oval(-8,-8,40,35,'url(#hot)')
 return path(bell,'url(#lens)')+
 `<g clip-path="url(#brim)">${path(bell,'url(#clear)')}${core}
 ${many(27,i=>{const y=-55+i*3.45;return edge(`M-63 ${y}Q0 ${y+15} 63 ${y}`,'#65010a',1,.38)+edge(`M-63 ${y+.85}Q0 ${y+15.85} 63 ${y+.85}`,'#ffb08f',.9,.58)})}
 ${many(27,i=>{const x=-59+i*4.54;return edge(`M${x*.79} -63L${x} 38`,'#ffc4a1',.6,.27)})}
 ${oval(-14,-6,56,57,'url(#hot)',.84)}
 ${path('M-50 -29Q-45 -63 6 -66Q-19 -57 -24 -26Z','#fff8ed',.45)}
 ${path('M-27 -39Q-7 -60 37 -47Q16 -60 2 -58Z','#fff8df',.64)}
 ${edge('M-53 17L-50 -18Q-45 -49 -31 -53','#fff4ce',3.5,.8)}
 ${edge('M52 25L47 -20Q43 -51 22 -57','#ff7860',2,.86)}
 ${edge('M-52 -34Q-34 -65 14 -64','#ffe6d0',1.9,.9)}
 ${edge('M-57 24Q3 42 57 24','#ff4c2c',4,.93)}
 ${edge('M-61 28Q-5 46 61 28','#ffc69e',1.5)}
 </g>`+edge(bell,'#ff9180',1.4)+oval(-11,-8,56,48,'url(#hot)')+pedestal()
}

const arcs=[0,1].map(i=>[-1,1].map(s=>{
 const arc=`M${78+i*17} 5q3 -34 -13 -56`
 return `<g transform="scale(${s} 1)">${edge(arc,'#ff2d22',6-i,.95)}${edge(arc,'#ffac96',1,.8)}</g>`
}).join('')).join('')
const lamp=`
 ${oval(0,-7,260,213,'url(#redGlow)',.98)+oval(-6,-8,154,114,'url(#redGlow)')}
 <g filter="url(#soft)">${beam(-15,445,69,.55)+beam(184,130,38,.5)}</g>
 ${arcs}${lens()}
 <g transform="translate(-11 -7)">
 ${oval(0,0,350,10,'url(#redGlow)',.84)+oval(0,0,308,2.5,'url(#hot)',.86)}
 ${oval(0,0,70,50,'url(#hot)',.95)}
 ${oval(0,0,50,4,'url(#hot)',.95)+oval(0,0,3,45,'url(#hot)',.93)+oval(0,0,16,12,'#fff',.85)}
 </g>`

// Render this layer behind the headline, and beaconFront above it with the same anchor.
export function beaconBehind(x,y,scale=.89){
 return lampDefs+`<g transform="translate(${x} ${y}) scale(${scale})">${lamp}</g>`
}

const frontDefs=`<defs>
${radial("bloomFront",[[0,"#ffeed8",1],[.055,"#ffb893",.98],[.14,"#ff3b25",.95],[.29,"#ff0e00",.76],[.48,"#ff1000",.37],[.72,"#ff0b00",.1],[1,"#ff0700",0]])}
${radial("redEdge",[[0,'#ff1600',.92],[.23,'#ff0b03',.73],[.63,'#ff2715',.42],[1,'#ff1109',0]])}
${radial("lineFront",[[0,"#ffffff"],[.06,"#fff8dc",1],[.21,"#ffb597",.97],[.34,"#ff5f42",.96],[.56,"#ff1903",.81],[.8,"#ff0b00",.56],[1,"#ff0300",0]])}
${radial("glassFront",[[0,"#ffffff",1],[.28,"#fffdf2",.96],[.57,"#ffd0b2",.66],[.86,"#ff4516",.21],[1,"#ff2000",0]])}
</defs>`
const spin=(x,y,deg,body)=>`<g transform="translate(${x} ${y}) rotate(${deg})">${body}</g>`
const fog=(x,y,rx,ry,id,alpha=1)=>oval(x,y,rx,ry,'url(#'+id+')',alpha)
function flash(x,y,k){
 const w=241*k,soften=.92
 // Broad red penumbra, a thin warm highlight and a pinpoint on the bevel.
 const shape=fog(-w*.175,0,w*.87,39*k,'redEdge',.26)+
 fog(-w*.19,0,w*.93,(13+11*soften)*k,'redEdge',.48)+
 fog(0,0,105*k,53*k,'bloomFront',.84)+
 fog(0,0,68*k,19*k,'bloomFront',.95)+
 fog(-w*.085,0,w,(4.1+6*soften)*k,'lineFront',.96-.45*soften)+
 fog(0,0,w*.78,2.1*k,'lineFront',1-.85*soften)+
 fog(0,0,48*k,5*k,'glassFront')+
 fog(0,0,4.5*k,46*k*.8,'lineFront',.77)+
 fog(0,0,16*k,9*k,'glassFront')+
 oval(0,0,7*k,3.15*k,'#fffcf4',.98)
 return spin(x,y,-5.5,`<g opacity=".95">${shape}</g>`)
}
function reflectedBeam(x,y,toX,toY,r){
 const density=.61
 const dist=Math.hypot(toX-x,toY-y)
 const rot=Math.atan2(toY-y,toX-x)*180/Math.PI
 return spin(x,y,rot,
 fog(dist*.72,0,dist*1.08,r*1.75,'redEdge',density*.61)+
 fog(dist*.68,0,dist*.89,r*.65,'redEdge',density*.81)+
 fog(dist*.46,0,dist*.64,r*.22,'bloomFront',density*.48))
}

// The approved .89-scale beacon reflects 34 px left and 65 px below its axis.
export function beaconFront(x,y,scale=.89){
 const factor=scale/.89
 const lampX=x-11*scale,lampY=y-7*scale
 const hitX=x-34*factor,hitY=y+65*factor
 return frontDefs+reflectedBeam(lampX,lampY,hitX,hitY,57*scale)+
  flash(hitX,hitY,factor)+fog(lampX,lampY,37*scale,23*scale,'glassFront',.88)
}
