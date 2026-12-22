import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const shader=material(),schema='bool',local=true,bounds=80
export function mesh(m){build(m,g=>{g.color(.96,.15,98);g.emissive(.96,.15,98,6);let p=[];for(let i=0;i<32;i++)p.push([Math.sin(i*13)*i*.04,.2+Math.abs(Math.sin(i*6))*.37,-i]);g.tube(p,.053,5);g.tube([[0,0,-13],[1,4,-12],[-1,7,-12],[2,13,-14],[1,18,-12]],.09,5)})}
