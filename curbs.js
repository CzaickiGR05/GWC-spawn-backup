import {hubs} from './crossings'
import {links,gap} from './lanes'
import {hill} from './falls'
export const schema='bool',local=true
export const lots=[[-633,218],[-390,-144],[-808,94],[-447,96],[558.5,-151],[641.5,-151]]
export function parking(x,z){return lots.some(([a,b])=>Math.abs(x-a)<12&&z>b-15&&z<b+24)}
export function mesh(m){for(let [x,z,u,v,l] of links){let n=Math.ceil(l/1.65);for(let side of [-1,1])for(let j=0;j<n;j++){let t=l*(j+.5)/n,X=x+t*u-side*9*v,Z=z+t*v+side*9*u;if(hubs.some(h=>(X-h.x)**2+(Z-h.z)**2<142)||Math.abs(X)<185||hill(X,Z)!==4||gap(X,Z)<8.58||parking(X,Z))continue;function p(a,d,h){return [x+u*a-side*v*d,h,z+v*a+side*u*d]}let a=t-l/(2*n)-.02,b=t+l/(2*n)+.02;for(let [d,e,h,k] of [[8,8,0,.132],[8,10.7,.132,.132],[10.7,10.7,.132,0]])for(let q of [p(a,d,h),p(b,d,h),p(b,e,k),p(a,d,h),p(b,e,k),p(a,e,k)])m.vertex(...q)}}}
export const shader=`fn fragment(c:VertexOutput)->Lit{let p=c.at.xz;let g=grained(p*12.).x;let seam=min(fract(p.x/2.4),fract(p.y/2.4));let a=vec3f(.34,.35,.36)*(.72+.37*g)*select(.53,1.,seam>.009);return Lit(a,c.at,c.normal,.8,0.,a*.03);}`
export function streets(add,box,detail){add(0,0,0,{curbs:true});for(let [x,z] of lots){box(x,.01,z,19.8,.082,26,[.34,.016,248],0,false);box(x,.011,z+17,6,.075,10,[.34,.016,248],0,false);for(let s of [-1,1]){for(let j=-4;j<=4;j++)box(x+s*7,.096,z+3*j,5.7,.012,.104,[.89,.06,89],0,false);for(let j=-4;j<4;j++){let Z=z+3*j+1.5;box(x+s*9.36,.095,Z,.24,.13,1.86,[.76,.03,87]);if(Math.sin(Z*9+x+s)> .49){detail(x+s*7,Z,j%2?5:6,s*1.57,false,.094);box(x+s*7,.1,Z,4.7,1.56,1.9,[.2,0,0],24)}}}}}
