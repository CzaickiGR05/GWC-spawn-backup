import {build,material} from 'lib/mesh'
import {tree,leaves} from 'lib/mesh/trees'
export {attributes} from 'lib/mesh'
export const textures=leaves,schema='bool',local=true,shader=material({},textures,.46)
export function mesh(m){build(m,g=>{for(let i=0;i<3;i++){g.save();g.color('#534337');g.translate((i-1)*1.95,i===1?5.6:4.98,i===1?0:.5);tree(g,{trunk:.16,crown:[[.5,1],[2.48,2.35],[2.3,3.6],[.54,4.65]],leaf:[.43,.085,131],seed:47+i});g.restore()}})}
