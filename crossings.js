import {routes} from './lanes'
const nodes=new Map()
for(let r of routes)for(let i=0;i<r.length;i++){let [x,z]=r[i],key=x+','+z;if(!nodes.has(key))nodes.set(key,{x,z,n:0});nodes.get(key).n+=(i===0||i===r.length-1)?1:2}
export const hubs=[...nodes.values()].filter(o=>o.n>=3)
for(let x of [300,420,540,660,780,900,1020])for(let z of [-240,-120,0,120,240])hubs.push({x,z})
hubs.push({x:-640,z:0})
