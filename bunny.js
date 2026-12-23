import {build,material} from 'lib/mesh'
import {pepperGift} from './pepperGift'
export {attributes} from 'lib/mesh'
export const schema='bool',shader=material(),bounds=12
export function mesh(m,l){build(m,pepperGift,{}, {},l)}
export function step(){for(let c of having('california'))if(c.california===1&&!c.present?.at)c.present=spawn({ny:true,bunny:true,at:[7,-6423,35.355,731],rotation:[0,-1.03,0],passable:false,'physics/body':{kinematic:true,shape:'mesh'}})}
