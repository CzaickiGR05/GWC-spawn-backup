import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,shader=material()
export function mesh(m,l,t){build(m,g=>{let i=t.chaparral;g.flat();for(let j=0;j<7;j++){let x=.51*Math.sin(j*2.4),z=.52*Math.cos(j*2.4);g.color(i===2?(j%2?'#ac7851':'#91654b'):i===1?(j%2?'#787038':'#645e34'):(j%2?'#566044':'#484e30'));g.sphere([x,.3+j%3*.14,z],[.56,.52+.14*Math.cos(j),.47],6)}})}
