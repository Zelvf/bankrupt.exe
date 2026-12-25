import * as T from 'three'
import {feature} from 'topojson-client'
import {geoPath,geoEquirectangular} from 'd3-geo'
import world from '../public/world.json'
export async function planet(){
const scene=new T.Scene(),cam=new T.Camera(),r=new T.WebGLRenderer({preserveDrawingBuffer:true,antialias:false})
r.setSize(1080,1350)
const maps=document.createElement('canvas');maps.width=6144;maps.height=3072
const m=maps.getContext('2d'),path=geoPath(geoEquirectangular().scale(6144/(2*Math.PI)).translate([3072,1536]),m)
m.fillStyle='#000';m.fillRect(0,0,6144,3072)
for(const f of feature(world,world.objects.countries).features){
 m.beginPath();path(f);m.fillStyle=Number(f.id)===Number(window.INPUT.numeric)?'#ff00ff':'#f00';m.fill();m.lineWidth=.94;m.strokeStyle='#ffae00';m.stroke()
}
const loader=new T.TextureLoader(),[earth,night,height]=await Promise.all(['earth','night','height'].map(name=>loader.loadAsync(''+name+'.jpg')))
const rad=Math.PI/180
const u={earth:{value:earth},night:{value:night},h:{value:height},bounds:{value:new T.CanvasTexture(maps)},v:{value:new T.Vector3()},a:{value:new T.Vector2()},f:{value:1}}
const mat=new T.ShaderMaterial({uniforms:u,vertexShader:`void main(){gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
uniform vec3 v;
uniform float f;
uniform vec2 a;
uniform sampler2D earth,night,h,bounds;
void main(){
vec2 p=(vec2(gl_FragCoord.x-540.,gl_FragCoord.y-1350.)-v.xy)/v.z;
float radius=length(p);
float ds=(radius-1.)*v.z;
float glow=max(0.,dot(normalize(p),vec2(-.48,.88)));
float gl=pow(glow,12.);
vec3 mint=vec3(.12,1.,.63);
vec3 atmos=vec3(.004,.021,.025)+mint*((.095+.27*gl)*exp(-abs(ds)/92.)+(.23+.5*gl)*exp(-abs(ds)/19.)+.7*exp(-abs(ds)/3.));
if(ds>0.){gl_FragColor=vec4(atmos,1.);return;}
float z=sqrt(max(.0,1.-dot(p,p)));
float lat=asin(p.y*cos(a.y)+z*sin(a.y)),lon=atan(p.x,z*cos(a.y)-p.y*sin(a.y))+a.x;
vec2 uv=vec2(fract(.5+lon/6.2831853),lat/3.141593+.5);
vec3 b=texture2D(bounds,uv).rgb;
float lum=dot(texture2D(earth,uv).rgb,vec3(.24,.65,.11));
float city=dot(texture2D(night,uv).rgb,vec3(.27,.64,.09));
float val=texture2D(h,uv).r;
float relief=clamp(4.*(val-texture2D(h,uv+vec2(.00049,-.00066)).r),-.27,.27);
vec3 base=vec3(.003,.035,.056);
base=mix(base,vec3(.023,.127,.114)+(.16*lum+.13*val+relief*.23)*vec3(.5,1.,.9),b.r);
base+=vec3(.03,.38,.285)*b.b*f;
float lights=smoothstep(.115,.74,city);
base+=vec3(.88,1.15,.84)*lights;
base+=b.g*vec3(.11,.57,.39);
vec2 lines=uv*vec2(36.,18.);
vec2 q=abs(fract(lines+.5)-.5)/max(fwidth(lines),vec2(.00001));
base+=vec3(.018,.08,.064)*(1.-smoothstep(.2,1.25,min(q.x,q.y)));
float edge=1.-z;
base+=mint*pow(edge,2.)*(.56+.68*gl)+vec3(.63,.96,.9)*pow(edge,12.)+.3*mint*gl*pow(edge,.55);
gl_FragColor=vec4(mix(base,atmos,smoothstep(-2.,0.,ds)),1.);
}`})
scene.add(new T.Mesh(new T.PlaneGeometry(2,2),mat))
return (y,size,lon,lat,hilite)=>{
 u.v.value.set(0,-y,size);u.a.value.set(lon*rad,lat*rad);u.f.value=hilite
 r.render(scene,cam)
 return {img:r.domElement,point:(x,b,scale=1)=>{
 const th=(x-lon)*rad,ph=b*rad,ah=lat*rad,X=Math.sin(th)*Math.cos(ph),Z=Math.cos(th)*Math.cos(ph),Y=Math.sin(ph)
 return [540+X*size*scale,y-(Y*Math.cos(ah)-Z*Math.sin(ah))*size*scale,Z*Math.cos(ah)+Y*Math.sin(ah)]
 }}
}
}
