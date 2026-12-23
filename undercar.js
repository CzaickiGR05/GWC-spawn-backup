import {byId} from './fleet'
import {raycast} from 'lib/ray'
export const schema={strength:'f32',track:'f32',axle:'f32'},local=true,pointerEvents='none',vertexCount=6
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export const shader=`struct VertexOutput{at:vec3f,uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{let q=quad(v.vertexIndex);return VertexOutput(toWorld(vec3f(q.x,0.,q.y),k),q*3.2);}
fn fragment(c:VertexOutput)->vec4f{let q=abs(c.uv);let k=c.thing;let d=length(max(q-vec2f(.53,.59),vec2f(0.)));let body=1.-smoothstep(.04,.88,d);let wheel=1.-smoothstep(.04,.41,length((q-vec2f(undercar_track(k),undercar_axle(k)))*vec2f(1.,1.65)));return vec4f(.0003,.0005,.0008,undercar_strength(k)*min(.93,.66*body+.48*wheel));}`
export function step(dt){if(!dt||!mainCamera?.at)return
 for(let o of having('undercar'))if(!o.car?.at)destroy(o)
 for(let t of having('motorArt','at')){
 let b=t.at,f=byId.get(t.motorArt),a=t.rotation.y,o=t.footprint
 if(!f||b.space!==mainCamera.at.space||Math.hypot(b.x-mainCamera.at.x,b.z-mainCamera.at.z)>110){if(o?.at)destroy(o);t.footprint=null;continue}
 if(o?.at&&o.x===b.x&&o.z===b.z&&o.y===b.y&&o.a===a)continue
 let hit=raycast([b.space,b.x,b.y+.48,b.z],[0,-1,0],3.1,u=>u===t||u.at?.parent===t||!!u.player||u.rolling!==undefined||u.coach!==undefined)
 if(!hit||hit.ny<.55){if(o?.at)destroy(o);t.footprint=null;continue}
 let c=Math.cos(a),s=Math.sin(a),bike=f.w<.6,w=bike?.43:f.w,l=f.l
 if(!o?.at){t.footprint=o=spawn({undercar:{track:bike?0:f.sea?5:.89/w,axle:(bike?t.motorArt===26?.66:.74:1.53)/l},at:[b.space,b.x,hit.y+.019,b.z],size:[3.2*w,.01,3.2*l],passable:true,rotation:[0,a,0]});o.car=t}
 o.at=[b.space,b.x,hit.y+.019,b.z];o.rotation=[Math.atan2(hit.nz*c+hit.nx*s,hit.ny),a,-Math.asin(Math.max(-1,Math.min(1,hit.nx*c-hit.nz*s)))]
 if(o.undercar)o.undercar.strength=Math.exp(-Math.max(0,b.y-hit.y-.09)*1.7)
 if(o.undercar){o.x=b.x;o.y=b.y;o.z=b.z;o.a=a}
 }}
