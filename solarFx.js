import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='u8',shader=material(),bounds=3
export function mesh(m,l,o){build(m,g=>{let i=o.solarFx;if(i===1){g.color('#ff2308').emissive('#ff1600',8).cylinder([0,0,0],[0,0,-1],.016,.034,10);return}if(i===3){g.color('#7cdafa').flat().sphere([0,.55,0],[.62,1.19,.63],7);return}if(i===5){for(let n=0;n<12;n++){g.rotate(0,2.4,0).color('#392a25').tube([[0,0,0],[.18,0,.05],[.22,0,0],[.45,0,.13]],[.012,.009,.006,.001],4)}return}g.color('#caefff').emissive('#9aeaff',1.4);if(i===2)g.torus([0,0,0],[0,0,1],.5,.009,42);else for(let n=0;n<12;n++){g.rotate(0,0,2.4).tube(Array.from({length:23},(_,j)=>[Math.sin(j*.23)*(.015+j*.02),Math.cos(j*.23)*(.015+j*.02),-j/22]),.002+n%3*.001,5)}})}
