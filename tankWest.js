import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const shader=material(),schema='bool',bounds=20
export function mesh(m){build(m,g=>{for(let i=0;i<32;i++){let p=(j,h,r)=>[Math.cos(j*Math.PI/16)*r,h,Math.sin(j*Math.PI/16)*r];for(let [a,b,r,R] of [[0,2,1.36,1.62],[2,6,2,2],[6,7.31,2.26,.05],[2.3,2.43,2.04,2.04],[4,4.13,2.04,2.04],[5.72,5.86,2.04,2.04]]){g.color(b===6?.45+.024*(i%4):.296,b===6?.065:.018,b===6?55:235);g.quad(p(i,a,r),p(i+1,a,r),p(i+1,b,R),p(i,b,R))}}})}
