import {hubs} from './crossings'
import {parking} from "./curbs"
import {hill} from './falls'
import {links} from './lanes'
import {sheltered} from './shelter'
export const schema='bool',local=true,pointerEvents='none'
const N=448,S=12,field=new Float32Array(N*N),base=new Float32Array(48*48+2),roads=new Map(),cuts=new Map(),old=new WeakMap()
export const buffers={driftCut:field,driftBase:base}
for(let a of links){let [x,z,u,v,l]=a;for(let i=Math.floor((Math.min(x,x+u*l)-16)/16);i<=Math.floor((Math.max(x,x+u*l)+16)/16);i++)for(let j=Math.floor((Math.min(z,z+v*l)-16)/16);j<=Math.floor((Math.max(z,z+v*l)+16)/16);j++){let k=i*4096+j;if(!roads.has(k))roads.set(k,[]);roads.get(k).push(a)}}
function height(x,z){if(parking(x,z)||sheltered(x,5,z)||x> -176)return -2;if(Math.abs(x+600)<=35&&Math.abs(z)<=31&&(Math.abs(z)<=2.4||Math.abs(x+600)<=2.4))return 3.93;
if(hubs.some(o=>(x-o.x)**2+(z-o.z)**2<246))return 3.93;
let d=225;for(let [a,b,u,v,l] of roads.get(Math.floor(x/16)*4096+Math.floor(z/16))||[]){let t=Math.max(0,Math.min(l,(x-a)*u+(z-b)*v));d=Math.min(d,(x-a-u*t)**2+(z-b-v*t)**2)}let w=Math.min(1,Math.max(0,(Math.sqrt(d)-11.85)/2.45));return hill(x,z)-.04+w*(.222+.051*Math.sin(x*1.18+z*.52)+.037*Math.cos(z*1.33-x*.4)+.092*Math.max(0,Math.sin(z*.36+x*.24)))}
let ox=null,oz=null,dirty=false
function stamp(x,z,a,w,h){let c=Math.cos(a),s=Math.sin(a),r=Math.ceil(Math.max(w,h)*S*1.42);for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){let X=Math.round(x*S)+i,Z=Math.round(z*S)+j,u=X/S-x,v=Z/S-z,f=((u*c-v*s)/w)**2+((u*s+v*c)/h)**2;if(f>1.8)continue;let k=X*65536+Z,q=cuts.get(k)||0,b=f<1?Math.max(q,Math.min(1,2-2*f)):q>0?q:-.14*(1.8-f);cuts.set(k,b);let I=X-ox*S+N/2,J=Z-oz*S+N/2;if(I>=0&&I<N&&J>=0&&J<N){field[I+J*N]=b;dirty=true}}while(cuts.size>180000)cuts.delete(cuts.keys().next().value)}
function track(o,vu){let a=o.at;if(a?.space!==11||a.x> -175)return;let x=a.x,z=a.z,q=old.get(o),id=o.motorArt,ang=o.rotation.y;if(!q||Math.hypot(q.x-x,q.z-z)>6){old.set(o,{x,z,side:1});return}let d=Math.hypot(q.x-x,q.z-z),tiny=o.size.y<1;if(d<(vu?.045:tiny?.29:.63))return
if(Math.abs(a.y-hill(x,z)-(vu?0:o.size.y*.5))<(vu?1.25:.2)&&!o.voyage?.hover){if(vu){let w=id===44?.22:id===40?.64:id===24||id===26?0:id===42?3.6:.89,r=id===44?.094:w?.208:.13;for(let i=0;i<d;i+=.065)for(let side of w?[-1,1]:[1])stamp(x+(q.x-x)*i/d+side*w*Math.cos(ang),z+(q.z-z)*i/d-side*w*Math.sin(ang),ang,r,r*1.22)}else{let k=tiny?.72:1;stamp(x+.128*k*q.side*Math.cos(ang),z-.128*k*q.side*Math.sin(ang),ang,.139*k,.235*k);q.side*=-1}}
q.x=x;q.z=z}
export function step(){let a=mainCamera?.at;if(a?.space!==11||a.x> -150)return;let x=Math.round(a.x),z=Math.round(a.z);for(let t of having('powder'))t.at=[11,x,4,z];if(x!==ox||z!==oz){ox=x;oz=z;base[2304]=x;base[2305]=z;for(let j=0;j<48;j++)for(let i=0;i<48;i++)base[i+48*j]=height(x+i-24,z+j-24);gpu.writeBuffer(base);for(let j=0;j<N;j++)for(let i=0;i<N;i++)field[i+N*j]=cuts.get((x*S+i-N/2)*65536+z*S+j-N/2)||0;dirty=true}
for(let p of having('player','voyage'))if(!p.voyage.seat)track(p,false);for(let t of having('motorArt','rotation','at'))if(t.motorArt!==1)track(t,true);if(dirty){gpu.writeBuffer(field);dirty=false}}
export const vertexCount=6,instances=(detail)=>detail<.7?223*223:447*447
export const shader=`var<storage,read> driftCut:array<f32>;var<storage,read> driftBase:array<f32>;
struct VertexOutput{at:vec3f,packSnow:f32}
fn vertex(v:VertexInput,k:Thing,i:u32)->VertexOutput{let stepD=select(1u,2u,camera.detail<.7);let n=447u/stepD;let a=(vec2u(i%n,i/n)+vec2u(quad(v.vertexIndex)))*stepD;let p=(vec2f(a)-224.)/12.;let b=p+24.;let f=fract(b);let j=u32(b.x)+48u*u32(b.y);let h=mix(mix(driftBase[j],driftBase[j+1u],f.x),mix(driftBase[j+48u],driftBase[j+49u],f.x),f.y);let d=driftCut[a.x+a.y*448u];let y=h-d*clamp(h-4.012,.012,.24)-.44*smoothstep(14.,18.,length(vec2f(driftBase[2304],driftBase[2305])+p-camera.at.xz));return VertexOutput(vec3f(driftBase[2304]+p.x,y,driftBase[2305]+p.y),d);}
fn fragment(c:VertexOutput)->Lit{let g=grained(c.at.xz*13.).x;let col=mix(vec3f(.53,.62,.73),vec3f(.065,.11,.18),max(0.,c.packSnow))*(.86+.24*g);return Lit(col,c.at,c.normal,.86,0.,col*.025);}`
