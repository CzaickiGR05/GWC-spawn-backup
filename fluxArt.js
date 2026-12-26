import {material,build} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,shader=material(),bounds=6
export function mesh(m,l,o){build(m,g=>{let k=o.fluxArt%8,h=o.fluxArt>>3,c=['','#38e8ff','#7ad7ff','#d92638','#a8c6e8'][h];g.color('#a4afce').metalness(.82).roughness(.24)
if(k===4){g.lathe([[0,0],[.25,.036],[.44,.16],[.49,.32],[.5,.56],[.5,3],[.47,3.3],[0,3.31]],64);for(let j=0;j<10;j++)g.color('#3b4361').lathe([[.501,1+j*.219],[.501,1.004+j*.219]],64);return}
if(!k)g.extrude([[-.08,-.33],[.09,-.29],[.051,.18],[0,.44],[-.072,.12]],.14,.012);if(k===1)g.box([-.17,-.17,-.17],[.17,.17,.17]);g.color(c||'#d27aff').emissive(c||'#aa22ff',h===4?.7:4);if(k===2)g.torus([0,0,0],[0,1,0],.5,.009,48);else if(k===3)g.cylinder([0,0,-.5],[0,0,.5],.013,.008,7);else for(let i=-1;i<2;i++)g.torus([0,i*.12,0],[0,1,0],.16,.008,20)})}
