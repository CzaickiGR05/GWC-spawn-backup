import {hubs} from './crossings'
import {routes,links,gap} from './lanes'
import {hill} from './falls'
export const schema='bool',local=true
export const lots=[[-633,218],[-390,-144],[-808,94],[-447,96],[558.5,-151],[641.5,-151]]
export function parking(x,z){return lots.some(([a,b])=>Math.abs(x-a)<12&&z>b-15&&z<b+24)}
export function mesh(m){
for(let r of routes)for(let side of [-1,1]){
 function normal(i){let a=r[i-1],b=r[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [(a[1]-b[1])/l*side,(b[0]-a[0])/l*side]}
 let offsets=r.map((p,i)=>{let a=normal(Math.max(i,1)),b=normal(Math.min(i+1,r.length-1)),q=1+a[0]*b[0]+a[1]*b[1];return [(a[0]+b[0])/q,(a[1]+b[1])/q]})
 for(let i=1;i<r.length;i++){let A=r[i-1],B=r[i],a=offsets[i-1],b=offsets[i],n=Math.ceil(Math.hypot(B[0]-A[0],B[1]-A[1])/.9)
 function p(j,d,h){let f=j/n;return [(A[0]+a[0]*d)*(1-f)+(B[0]+b[0]*d)*f,h,(A[1]+a[1]*d)*(1-f)+(B[1]+b[1]*d)*f]}
 for(let j=0;j<n;j++){let [x,y,z]=p(j+.5,9.2,0);if(Math.abs(x)<185||hill(x,z)!==4||parking(x,z)||gap(x,z)<7.95||hubs.some(o=>(x-o.x)**2+(z-o.z)**2<129))continue
 for(let [d,e,h,k] of [[8,8,0,.132],[8,10.7,.132,.132],[10.7,10.7,.132,0]])for(let q of [p(j,d,h),p(j+1,d,h),p(j+1,e,k),p(j,d,h),p(j+1,e,k),p(j,e,k)])m.vertex(...q)
 }}}
for(let {x,z} of hubs)for(let i=0;i<80;i++){let t=i*Math.PI/40,u=t+Math.PI/40;function arc(a,r){return [x+Math.cos(a)*r,.131,z+Math.sin(a)*r]}let [X,Y,Z]=arc((t+u)/2,12.1);if(gap(X,Z)<8.15)continue;let a=arc(t,11.62),b=arc(u,11.62),c=arc(u,14.32),d=arc(t,14.32);for(let q of [a,b,c,a,c,d])m.vertex(...q)}
}
export const shader=`fn fragment(c:VertexOutput)->Lit{let p=c.at.xz;let g=grained(p*12.).x;let seam=min(fract(p.x/2.4),fract(p.y/2.4));let a=vec3f(.34,.35,.36)*(.72+.37*g)*select(.53,1.,seam>.009);return Lit(a,c.at,c.normal,.8,0.,a*.03);}`
export function streets(add,box,detail){add(0,0,0,{curbs:true});for(let [x,z] of lots){box(x,.01,z,19.8,.082,26,[.34,.016,248],0,false);box(x,.011,z+17,6,.075,10,[.34,.016,248],0,false);for(let s of [-1,1]){for(let j=-4;j<=4;j++)box(x+s*7,.096,z+3*j,5.7,.012,.104,[.89,.06,89],0,false);for(let j=-4;j<4;j++){let Z=z+3*j+1.5;box(x+s*9.36,.095,Z,.24,.13,1.86,[.76,.03,87]);if(Math.sin(Z*9+x+s)> .49){detail(x+s*7,Z,j%2?5:6,s*1.57,false,.094);box(x+s*7,.1,Z,4.7,1.56,1.9,[.2,0,0],24)}}}}}
