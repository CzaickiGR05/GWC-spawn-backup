import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',bounds=9,shader=material()
export function mesh(m){build(m,g=>{
function section(x,w,points){let a=points.map(([y,z])=>[x-w/2,y,z]),b=points.map(([y,z])=>[x+w/2,y,z]);for(let j=0;j<a.length;j++){let k=(j+1)%a.length;g.quad(a[j],a[k],b[k],b[j]);if(j>0&&k){g.tri(a[0],a[j],a[k]);g.tri(b[0],b[j],b[k])}}}
g.color(.62,.016,83);section(0,3.99,[[-.27,-.36],[.22,-.36],[.29,-.29],[.29,.29],[.22,.36],[-.27,.36]])
g.color(.33,.035,212);g.metalness(.52);g.roughness(.37)
for(let x of [-1.9,0,1.9])section(x,.13,[[.28,-.09],[1.04,-.09],[1.04,.09],[.28,.09]])
for(let y of [.57,1.02])section(0,4,Array.from({length:12},(_,i)=>[y+.073*Math.sin(i*Math.PI/6),.078*Math.cos(i*Math.PI/6)]))
g.color(.87,.16,80);for(let side of [-1,1])section(0,.13,[[.71,.09*side],[.91,.09*side],[.91,.103*side],[.71,.103*side]])
})}
