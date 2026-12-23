import {bodies} from 'lib/bodies'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=material({},{})
export function mesh(m){build(m,g=>{g.color(.736,.016,85);g.roughness(.51)
for(let s of [-1,1])for(let i=0;i<3;i++){
let pt=(y,z)=>[s*(.115-.00018*y),.106+y*.001,.009+z*.001]
let z=-29+i*4,y=18-i*10
let p=[[y,z+5],[y,22-i*6],[y-7,18-i*6],[y-7,z+6],[y-17+i*3,z+1],[y-6,z-4]].map(a=>pt(...a));g.quad(p[0],p[1],p[2],p[3]);g.quad(p[0],p[3],p[4],p[5])
}}, {},{})}
export function wings(b){if(b?.heroForge===701){if(b.feather?.at)destroy(b.feather);return}if(!b?.avatar||b.feather?.at)return;let R=bodies.rest(b);if(!R)return;let i=R.rig.bones.head;b.feather=spawn({feathers:true,passable:true,at:[b,0,0,0],bone:i})}
