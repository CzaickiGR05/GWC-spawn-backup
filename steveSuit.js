import {cuts} from './steveCuts'
import {build,material} from 'lib/mesh'
import {face} from './steveFace'
import {tailor} from './steveTailor'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true
export const surfaces={hide:'cdn/texture-leather.png.pbr.json',cotton:'cdn/texture-fabric.png.pbr.json',wool:'cdn/texture-denim.png.pbr.json',knit:'cdn/texture-canvas.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:Object.keys(surfaces),normalScale:.24})
export function mesh(m,l,o){build(m,g=>{let i=o.steveSuit;if(i>=32)cuts(g,1+(i>>5),i%32);else if(i>=20)face(g,i);else tailor(g,i)})}
