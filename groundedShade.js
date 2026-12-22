import {raycast} from 'lib/ray'
export const schema='f32',local=true,pointerEvents='none',vertexCount=6
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export const shader=`struct VertexOutput{at:vec3f,uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{let q=quad(v.vertexIndex);return VertexOutput(toWorld(vec3f(q.x,0.,q.y),k),q*2.);}
fn fragment(c:VertexOutput)->vec4f{let q=c.uv;let d=length(q);let a=1.-smoothstep(.04,1.,d);let soles=1.-smoothstep(.02,.43,length(vec2f((abs(q.x)-.22)*1.56,q.y+.05)));return vec4f(.012,.009,.008,groundedShade(c.thing)*(.34*a*a+.22*soles));}`
export function step(){for(let p of having('voyage','player')){let m=p.motion.move,v=p.voyage,a=p.at,visible=v.mode===3&&!v.seat&&!m.swims&&(a.space===7||a.space===1||a.space===4)&&!p.fallState
 let h=visible&&raycast([a.x >950?4:1,a.x,a.y-.28,a.z],[0,-1,0],1.68,p)
 if(!h||h.ny<.55){if(p.soleShadow){destroy(p.soleShadow);p.soleShadow=null}continue}
 let r=p.rotation.y,u=Math.cos(r),s=Math.sin(r),x=h.nx*u-h.nz*s,z=h.nz*u+h.nx*s
 let t=p.soleShadow;if(!t)t=p.soleShadow=spawn({groundedShade:1,at:[a.x >950?4:1,a.x,h.y+.016,a.z],passable:true,size:[1.24,.03,1.04],rotation:[0,0,0]})
 t.groundedShade=Math.max(0,1-Math.max(0,a.y-h.y-.92)*1.35);t.at=[a.x >950?4:1,a.x,h.y+.016,a.z];t.rotation=[Math.atan2(z,h.ny),r,-Math.asin(Math.max(-1,Math.min(1,x)))]
 } }
