import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema={vx:'f32',vy:'f32',vz:'f32'},shader=material(),pointerEvents='none'
export function mesh(m,l){build(m,g=>{g.color(.96,.014,88);g.roughness(1);g.emissive(.96,.014,84,.32);for(let i=0;i<7;i++)g.sphere([.26*Math.sin(i*3),.14*Math.cos(i*5),.18*Math.cos(i*2)],[.26,.23,.21],8)}, {},{},l)}
let next=0
export function puff(h){if(!h||!h.thing?.bunny)return false
 if(next>time.now)return true;next=time.now+.055
 let {x,y,z,nx,ny,nz}=h
 for(let i=0;i<18;i++){let a=i*2.4+time.now,r=.04+.12*(i%7)/6,s=1.5+i%5*.85
 spawn({stuffing:{vx:s*nx+Math.sin(a)*2.3,vy:s*ny+1.4+Math.sin(a*3)*2,vz:s*nz+Math.cos(a)*2.3},passable:true,at:[7,x+.06*nx,y+.06*ny,z+.06*nz],size:[r,r,r],rotation:[a,a,0],ends:time.now+1.3+(i%5)*.22})}return true}
export function step(t,dt){let a=t.at,f=t.stuffing,d=Math.exp(-dt*4.4);f.vx*=d;f.vy=(f.vy+.78)*d-.78;f.vz*=d;let q=time.now*5+t.rotation.y;a.x+=(f.vx+.28*Math.sin(q))*dt;a.y=Math.max(35.39,a.y+f.vy*dt);a.z+=(f.vz+.28*Math.cos(q))*dt;t.rotation.z+=dt*2.7;if(t.ends-time.now<.4)t.size.x=t.size.y=t.size.z=t.size.x*Math.exp(-dt*8)}
