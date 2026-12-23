import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='bool',shader=material()
export function mesh(m){build(m,g=>{
 function disc(z,r,l){g.color(l,.018,233);g.roughness(.28);g.metalness(.68);g.cylinder([0,0,z],[0,0,z+.012],r,r,28)}
 disc(-.021,.096,.18);disc(-.009,.085,.86);disc(.003,.067,.28);disc(.015,.054,.69)
 g.color(.28,.018,220);g.box([-.035,-.009,.027],[.035,.009,.032],.002)
 g.color(.92,.034,94);for(let i=0;i<6;i++)g.sphere([.075*Math.cos(i*1.047),.075*Math.sin(i*1.047),.005],.006,6)
})}
