import {sculpt} from './motorArt'
export {surfaces,textures} from "./motorArt"
export {attributes} from 'lib/mesh'
export const local=true,schema='u16',bounds=24,pointerEvents='none',pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export function mesh(m,l,t){sculpt(m,t.hologram)}
export const shader=`fn fragment(c:VertexOutput)->vec4f{return vec4f(tint(c.thing)*(.6+abs(c.normal.y)*.8),.29);}`
