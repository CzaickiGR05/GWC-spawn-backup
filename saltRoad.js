import {lots} from './curbs'
import {gap} from './lanes'
import {hubs} from './crossings'
import {routes} from './lanes'
export const schema='bool',local=true
export const attributes={stripe:'float32x4'}
export function mesh(m){
// Shared asphalt and UVs, with a flared throat that follows the near edge of the bend.
for(const [x,z] of lots){
 function patch(a,b,c,d){for(const [u,v] of [a,b,c,a,c,d])m.vertex(x+u,.011,z+v,0,0,x+u,z+v)}
 patch([-9.9,-13],[9.9,-13],[9.9,13],[-9.9,13]);
 function lip(u){let v=13.1;while(v<30&&gap(x+u,z+v)>6.85)v+=.1;return [u,v]}
 let last=lip(-5.8);for(let j=1;j<=40;j++){let u=j/20-1,end=lip(5.8*u);patch([(u-.05)*3.75,13],[u*3.75,13],end,last);last=end}
}
for(let r of routes){let dist=r[0][0]===-152?3:0;for(let i=1;i<r.length;i++){let [x,z]=r[i-1],[X,Z]=r[i],l=Math.hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l;function p(t,w){return [x+u*t-v*w,0,z+v*t+u*w,w,dist+t]}let pad=r[0][0]===-152?0:r.length===5?7:1.65;let a=p(-pad,-8),b=p(-pad,8),c=p(l+pad,8),d=p(l+pad,-8);let N=Math.ceil(l/7);for(let j=0;j<N;j++){let low=l*j/N,hi=l*(j+1)/N,q=p((low+hi)/2,0),best=1e10,A=0,B=0;for(let {x,z} of hubs){let D=(q[0]-x)**2+(q[2]-z)**2;if(D<best){A=x;B=z;best=D}}let a=p(low-(j?0:pad),-8),b=p(low-(j?0:pad),8),c=p(hi+(j===N-1?pad:0),8),d=p(hi+(j===N-1?pad:0),-8);for(let h of [a,b,c,a,c,d])m.vertex(...h,A,B)}dist+=l}}for(let {x,z} of hubs)for(let i=0;i<48;i++){for(let j of [-1,i,i+1]){let a=j*.130899694,r=j<0?0:11.65;m.vertex(x+r*Math.cos(a),.008,z+r*Math.sin(a),0,0,x,z)}}}
export const surfaces={kingTar:'cdn/texture-faded-old-cracked-asphalt-with-gravel.png.pbr.json'}
export const shader=`struct VertexOutput{at:vec3f, stripe:vec4f} fn vertex(v:VertexInput,t:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,t),v.stripe);} fn fragment(c:VertexOutput)->Lit{let a=surface(kingTar,c,4.);let u=abs(c.stripe.x);let n=grained(c.at.xz*2.).x;let w=1.-smoothstep(-190.,250.,c.at.x);let junc=smoothstep(11.7,15.8,distance(c.at.xz,c.stripe.zw));let pile=junc*smoothstep(4.7,7.9,u+n*.64);let color=mix(a.color*.64,vec3f(.73,.81,.93),w*(.07+.1*mix(1.,smoothstep(.07,.4,abs(abs(u-3.)-.86)),junc)+.78*pile));let mark=junc>.92&&abs(u-.14)<.061&&fract(c.stripe.y/7.)<.66;return Lit(select(select(color,vec3f(.81),abs(u-5.85)<.08&&junc>.94),vec3f(.98,.66,.12),mark),c.at,a.normal,.27+w*.32,0.,vec3f(0.));}`
