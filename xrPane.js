export {pipeline} from './dbGlass'
export const schema='f32',local=true,pointerEvents='none'
export function mesh(m){for(let i of [0,1,2,0,2,3]){let [u,v]=[[0,0],[1,0],[1,1],[0,1]][i];m.vertex((2*u-1)*(.84-.16*v),.93+.47*v,-.61+.434*v,u,v)}}
export const attributes={st:'float32x2'}
export const shader=`struct VertexOutput{at:vec3f,st:vec2f} fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.st);}fn fragment(c:VertexOutput)->vec4f{let p=c.st-vec2f(.69,.37);let a=atan2(p.x,p.y);let r=length(p);let crack=abs(sin(a*6.+sin(r*55.)*.25));return vec4f(.32,.48,.56,.24+select(0.,.62,crack<.031&&r<xrPane(c.thing)));}`
