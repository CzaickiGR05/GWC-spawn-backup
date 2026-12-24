import {byId} from './fleet'
import {raycast} from 'lib/ray'
export const schema={vehicle:'thing',strength:'f32',track:'f32',axle:'f32'},local=true,pointerEvents='none',vertexCount=6
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export const shader=`struct VertexOutput{at:vec3f,uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{let q=quad(v.vertexIndex);let car=undercar_vehicle(k);let ctr=toWorld(vec3f(0.),car);let a=rotation_y(car);let p=toWorld(vec3f(q.x,0.,q.y),k);let off=q*vec2f(size_x(k),size_z(k));let flat=ctr.xz+vec2f(cos(a)*off.x+sin(a)*off.y,cos(a)*off.y-sin(a)*off.x);return VertexOutput(vec3f(flat.x,p.y,flat.y),q*3.2);}
fn fragment(c:VertexOutput)->vec4f{let q=abs(c.uv);let k=c.thing;let d=length(max(q-vec2f(.53,.59),vec2f(0.)));let body=1.-smoothstep(.015,.61,d);let wheel=1.-smoothstep(.015,.32,length((q-vec2f(undercar_track(k),undercar_axle(k)))*vec2f(1.,2.1)));return vec4f(.0003,.0005,.0008,undercar_strength(k)*min(.93,.66*body+.48*wheel));}`
export function step(dt){if(!dt||!mainCamera?.at)return
 for(let o of having('undercar'))if(!o.car?.at)destroy(o)
 for(let t of having('motorArt','at')){
 let b=t.at,f=byId.get(t.motorArt),a=t.rotation.y,o=t.footprint
 if(!f||b.space!==mainCamera.at.space||Math.hypot(b.x-mainCamera.at.x,b.z-mainCamera.at.z)>110){if(o?.at)destroy(o);t.footprint=null;continue}
 if(o?.at&&o.undercar?.vehicle===t&&o.x===b.x&&o.z===b.z&&o.y===b.y&&o.a===a)continue
 let hit=raycast([b.space,b.x,b.y+.48,b.z],[0,-1,0],3.1,u=>u.undercar!==undefined||u===t||u.at?.parent===t||!!u.player||u.rolling!==undefined||u.coach!==undefined)
 if(!hit||hit.ny<.55){if(o?.at)destroy(o);t.footprint=null;continue}
 let c=Math.cos(a),s=Math.sin(a),id=t.motorArt,bike=id===24||id===26,w=bike?.43:f.w,l=f.l
 let track=bike?0:id===44?.222:id===40?.64:f.sea||id===42?100:.89,axle=id===26?.66:id===24?.74:id===44?.337:id===40?.72:1.53
 // Winter asphalt and junction caps sit above the collision deck.
 let y=hit.y+.012
 if(b.space===11&&hit.y>=3.985&&hit.y<=4.044)y=4.052
 if(!o?.at||!o.undercar?.vehicle){if(o?.at)destroy(o);t.footprint=o=spawn({undercar:{vehicle:t,track:track/w,axle:axle/l,strength:1},at:[b.space,b.x,y,b.z],size:[3.2*w,.01,3.2*l],passable:true,rotation:[0,a,0]});o.car=t}
 o.at=[b.space,b.x,y,b.z];o.rotation=[Math.atan2(hit.nz*c+hit.nx*s,hit.ny),a,-Math.asin(Math.max(-1,Math.min(1,hit.nx*c-hit.nz*s)))]
 if(o.undercar)o.undercar.strength=Math.exp(-Math.max(0,b.y-hit.y-.09)*1.7)
 if(o.undercar){o.x=b.x;o.y=b.y;o.z=b.z;o.a=a}
 }}
