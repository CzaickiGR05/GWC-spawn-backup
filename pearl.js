import {lake} from './cunningham'
import {submerged} from 'lib/water'
export const local=true,schema='f32',pointerEvents='none',vertexCount=6,bounds=.25
export const pipeline={depthWriteEnabled:true}
export function bubbles(a,n=3,dy=0){
 for(let i=0;i<n;i++){
 let w=time.now*17+i*2.4,r=.016+.034*(.5+.5*Math.sin(i*8+w)),y=a.y+dy+.13*Math.sin(w*4)
 let radius=dy<0?.33+.29*Math.cos(w)**2:dy>0?.24:.1
 let x=a.x+radius*Math.cos(w),z=a.z+radius*Math.sin(w)
 let depth=submerged(a.space,x,y,z);if(depth<.08)continue
 spawn({pearl:w,at:[a.space,x,y,z],size:[r,r,r],passable:true,ends:time.now+Math.min(5,depth/1.1)})}}
let vent=0
export function step(dt){
 const p=mainCamera?.eye?.own,a=p?.at
 if(a?.space===9&&a.y< -3&&p.motion?.move?.swims&&dt>0&&time.now>=vent){
 vent=time.now+.49
 // Fixed seep sites, never attached to the player or camera.
 const bx=Math.round(a.x/4),bz=Math.round(a.z/4)
 for(let i=bx-2;i<=bx+2;i++)for(let j=bz-2;j<=bz+2;j++){
 const seed=i*117+j*49,x=i*4+Math.sin(seed)*1.2,z=j*4+Math.cos(seed)*1.2
 if(Math.sin(seed+time.now*1.37)<.29)continue
 const floor=lake(x,z)
 if(Math.abs(floor-a.y)<6)bubbles({space:9,x,y:floor+.23,z},2)
 }
 }
 for(let t of having('pearl')){let a=t.at,k=t.pearl+time.now*4;a.y+=dt*(.79+.28*Math.sin(t.pearl));a.x+=dt*(.13+.21*Math.cos(k));a.z+=dt*.18*Math.sin(k);if(t.ends-time.now<.3)t.size=[t.size.x*Math.exp(-dt*8),t.size.y*Math.exp(-dt*8),t.size.z]}}
export const shader=`struct VertexOutput{at:vec3f,uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{let q=quad(v.vertexIndex)*2.-1.;return VertexOutput(toWorld(vec3f(0.),k)+(camera.right*q.x-camera.up*q.y*.91)*size_x(k),q);}
fn fragment(c:VertexOutput)->vec4f{let r=length(c.uv);let rim=smoothstep(.48,.88,r)*(1.-smoothstep(.9,1.,r));let glint=1.-smoothstep(.04,.29,distance(c.uv,vec2f(-.35,-.46)));if(rim<.38&&glint<.2){discard;}return vec4f(vec3f(.047,.18,.25)*rim+vec3f(.4,.76,.83)*glint,1.);}`
