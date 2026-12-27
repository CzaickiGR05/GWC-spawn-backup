import {hubs} from './crossings'
import {parking} from "./curbs"
import {hill} from './falls'
import {links} from './lanes'
import {sheltered} from './shelter'
export const schema='bool',local=true,pointerEvents='none'
const N=432,S=12,field=new Float32Array(N*N),base=new Float32Array(192*192+2),roads=new Map(),marks=new Map(),old=new WeakMap()
export const buffers={driftCut:field,driftBase:base}
for(let a of links){let [x,z,u,v,l]=a;for(let i=Math.floor((Math.min(x,x+u*l)-16)/16);i<=Math.floor((Math.max(x,x+u*l)+16)/16);i++)for(let j=Math.floor((Math.min(z,z+v*l)-16)/16);j<=Math.floor((Math.max(z,z+v*l)+16)/16);j++){let k=i*4096+j;if(!roads.has(k))roads.set(k,[]);roads.get(k).push(a)}}
function height(x,z){if(Math.abs(x+840)<2&&z>=-14&&z<=-8)return 3.93;if(parking(x,z)||sheltered(x,5,z)||x> -176)return -2;if(Math.abs(x+600)<=35&&Math.abs(z)<=31&&(Math.abs(z)<=2.4||Math.abs(x+600)<=2.4))return 3.93;
if(hubs.some(o=>(x-o.x)**2+(z-o.z)**2<246))return 3.93;
let d=225;for(let [a,b,u,v,l] of roads.get(Math.floor(x/16)*4096+Math.floor(z/16))||[]){let t=Math.max(0,Math.min(l,(x-a)*u+(z-b)*v));d=Math.min(d,(x-a-u*t)**2+(z-b-v*t)**2)}let w=Math.min(1,Math.max(0,(Math.sqrt(d)-11.85)/2.45));return hill(x,z)-.04+w*(.222+.051*Math.sin(x*1.18+z*.52)+.037*Math.cos(z*1.33-x*.4)+.092*Math.max(0,Math.sin(z*.36+x*.24)))}
// 4 m scrolling cache; the same 1 m height lattice under both meshes.
let cx=null,cz=null,dirty=false,refresh=0
// My pick: 4 seconds crisp, 12 more to fill in.
function strength(q){let f=Math.max(0,Math.min(1,(time.now-q.t-4)/12));return q.b*(1-f*f*(3-2*f))}
function cache(x,z){
 for(let j=z-96;j<z+96;j++)for(let i=x-96;i<x+96;i++){
 if(cx!==null&&i>=cx-96&&i<cx+96&&j>=cz-96&&j<cz+96)continue
 base[((i%192+192)%192)+192*((j%192+192)%192)]=height(i,j)
 }
 cx=x;cz=z;base[36864]=x;base[36865]=z;gpu.writeBuffer(base);dirty=true
}
function stamp(x,z,a,w,h){let c=Math.cos(a),s=Math.sin(a),r=Math.ceil(Math.max(w,h)*S*1.42);for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){let X=Math.round(x*S)+i,Z=Math.round(z*S)+j,u=X/S-x,v=Z/S-z,f=((u*c-v*s)/w)**2+((u*s+v*c)/h)**2;if(f>1.8)continue;let k=X*65536+Z,prev=marks.get(k),q=prev?strength(prev):0;if(f>=1&&q>0)continue;let b=f<1?Math.max(q,Math.min(1,2-2*f)):-.14*(1.8-f);if(prev)marks.delete(k);marks.set(k,{X,Z,b,t:time.now});dirty=true}}
function track(o,vu){let a=o.at;if(a?.space!==11||a.x> -175)return;let x=a.x,z=a.z,q=old.get(o),id=o.motorArt,ang=o.rotation.y;if(!q||Math.hypot(q.x-x,q.z-z)>6){old.set(o,{x,z,side:1});return}let d=Math.hypot(q.x-x,q.z-z),tiny=o.size.y<1;if(d<(vu?.045:tiny?.29:.63))return
if(Math.abs(a.y-hill(x,z)-(vu?0:o.size.y*.5))<(vu?1.25:.2)&&!o.voyage?.hover){if(vu){let w=id===44?.22:id===40?.64:id===24||id===26?0:id===42?3.6:.89,r=id===44?.094:w?.208:.13;for(let i=0;i<d;i+=.065)for(let side of w?[-1,1]:[1])stamp(x+(q.x-x)*i/d+side*w*Math.cos(ang),z+(q.z-z)*i/d-side*w*Math.sin(ang),ang,r,r*1.22)}else{let k=tiny?.72:1;stamp(x+.128*k*q.side*Math.cos(ang),z-.128*k*q.side*Math.sin(ang),ang,.139*k,.235*k);q.side*=-1}}
q.x=x;q.z=z}
export function step(){let a=mainCamera?.at;if(a?.space!==11)return
 let x=Math.round(a.x/4)*4,z=Math.round(a.z/4)*4
 if(x> -76){for(let t of having('powder'))t.at=[11,-600,4,0];return}
 if(x!==cx||z!==cz)cache(x,z)
 for(let t of having('powder'))t.at=[11,x,4,z]
 for(let p of having('player','voyage'))if(!p.voyage.seat)track(p,false)
 for(let t of having('motorArt','rotation','at'))if(t.motorArt!==1)track(t,true)
 if(dirty||(marks.size&&time.now>=refresh)){
 field.fill(0);for(let [key,q] of marks){if(time.now-q.t>=16||marks.size>180000){marks.delete(key);continue}
 let u=q.X-x*S+216,v=q.Z-z*S+216;if(u>=0&&v>=0&&u<N&&v<N)field[u+v*N]=strength(q)}
 gpu.writeBuffer(field);dirty=false;refresh=time.now+.125}
}
export const bounds=[200,110,200]
export const vertexCount=6,instances=(detail)=>detail<.7?216*216+190*190:432*432+190*190
export const shader=`var<storage,read> driftCut:array<f32>;var<storage,read> driftBase:array<f32>;
struct VertexOutput{at:vec3f,packSnow:f32}
fn driftH(p:vec2f)->f32{let a=vec2u(vec2i(floor(p))+vec2i(19200))%192u;return driftBase[a.x+192u*a.y];}
fn inFrame_powder(point:vec3f,radius:f32)->bool{
 let rel=point-camera.at;
 let z=dot(rel,camera.forward);
 let slope=tan(camera.fov*.5)*vec2f(camera.resolution.x/camera.resolution.y,1.);
 let offset=abs(vec2f(dot(rel,camera.right),dot(rel,camera.up)));
 return camera.fov<=0. || (z>=-radius && all(offset<=z*slope+radius*sqrt(1.+slope*slope)));
}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{
 let stepD=select(1u,2u,camera.detail<.7);let n=432u/stepD;
 let center=vec2f(driftBase[36864],driftBase[36865]);let q=quad(v.vertexIndex);var p=vec2f(0.);var d=0.;var h=0.;
 if(i>=n*n){let l=i-n*n;let a=vec2f(f32(l%190u),f32(l/190u))-95.;
 if(all(a>=vec2f(-18.))&&all(a<vec2f(18.))){return VertexOutput(vec3f(0.,-80.,0.),0.);}
 if(!inFrame_powder(vec3f(center.x+a.x+.5,driftH(center+a),center.y+a.y+.5),3.)){return VertexOutput(camera.at-camera.forward,0.);}
 p=center+a+q;h=driftH(p);
 }else{let basePt=center+(vec2f(f32(i%n),f32(i/n))*f32(stepD)-216.)/12.;
 if(!inFrame_powder(vec3f(basePt.x,driftH(basePt),basePt.y),2.)){return VertexOutput(camera.at-camera.forward,0.);}
 let a=(vec2u(i%n,i/n)+vec2u(q))*stepD;p=center+(vec2f(a)-216.)/12.;let f=fract(p);
 h=mix(mix(driftH(p),driftH(p+vec2f(1,0)),f.x),mix(driftH(p+vec2f(0,1)),driftH(p+1.),f.x),f.y);
 d=driftCut[min(a.x+a.y*432u,186623u)]*(1.-smoothstep(10.,15.,length(p-camera.at.xz)));}
 let y=h-d*clamp(h-4.012,.012,.24)-.48*smoothstep(46.,90.,length(p-camera.at.xz));return VertexOutput(vec3f(p.x,y,p.y),d);}
fn fragment(c:VertexOutput)->Lit{let p=c.at.xz;let g=grained(p*4.).x;let col=mix(vec3f(.75,.84,.96),vec3f(.105,.15,.22),max(0.,c.packSnow))*(.78+.23*grained(p*.4).x+.15*g);return Lit(col,c.at,c.normal,.84,0.,vec3f(0.));}`
