import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,pointerEvents='none',shader=material({}, {},0)
export function mesh(m,lod,o){build(m,g=>{
 g.scale(.001,.001,.001).color('#303641').metalness(.73).roughness(.4)
 const B=(x,y,z,w,h,d)=>g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],2)
 if(o.sterling===1){for(let i=0;i<11;i++){let x=-10-i*17;B(x,0,i*i*.18,20,26,41)}g.color('#11141a');for(let i of [0,1])B(-93,0,i*22-8,165,28,3);return}
 g.cylinder([0,0,174],[0,0,-352],21,20,30);B(0,-44,-3,31,118,43);B(-35,0,-116,64,37,49);B(0,23,-319,9,25,16);B(0,23,97,16,18,30);B(0,-47,-46,8,6,57);B(0,-29,-72,8,39,5)
 for(let i of [170,125,-158,-323,-348])g.torus([0,0,i],[0,0,1],21,3,24)
 g.color('#08090c');g.cylinder([0,0,-351],[0,0,-367],10,9,18);for(let j=0;j<8;j++)for(let i=0;i<7;i++)g.sphere([20*Math.sin(j*.785),20*Math.cos(j*.785),-177-i*21], [6,6,7],8)
})}
