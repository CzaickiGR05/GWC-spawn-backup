import {submerged} from 'lib/water'
export const local=true,schema='f32',pointerEvents='none',vertexCount=6,bounds=.25
export const pipeline={blend:'alpha',depthWriteEnabled:false}
export function bubbles(a,n=3,dy=0){for(let i=0;i<n;i++){
 let w=time.now*148+i*12.52,r=.016+.034*(.5+.5*Math.sin(i*8+w)),y=a.y+dy+.09*Math.sin(w)
 let depth=submerged(a.space,a.x,y,a.z);if(depth<.08)continue
 let life=Math.min(2.1,depth/1.3)
 spawn({pearl:w,at:[a.space,a.x+.09*Math.cos(w),y,a.z+.09*Math.sin(w*3)],size:[r,r,r],passable:true,ends:time.now+life})}}
export function step(dt){for(let t of having('pearl')){let a=t.at,k=t.pearl+time.now*6;a.y+=dt*(.78+.26*Math.sin(t.pearl));a.x+=dt*.18*Math.cos(k);a.z+=dt*.13*Math.sin(k);if(t.ends-time.now<.3)t.size=[t.size.x*Math.exp(-dt*8),t.size.y*Math.exp(-dt*8),t.size.z]}}
export const shader=`struct VertexOutput{at:vec3f,uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{let q=quad(v.vertexIndex)*2.-1.;return VertexOutput(toWorld(vec3f(0.),k)+(camera.right*q.x-camera.up*q.y*.91)*size_x(k),q);}
fn fragment(c:VertexOutput)->vec4f{let r=length(c.uv);let rim=smoothstep(.62,.9,r)*(1.-smoothstep(.9,1.,r));let glint=1.-smoothstep(.04,.29,distance(c.uv,vec2f(-.35,-.46)));return vec4f(vec3f(.34,.81,.95)+glint,.52*rim+.83*glint);}`
