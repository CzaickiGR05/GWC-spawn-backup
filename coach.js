import {mounts} from './fittings'
import {sculpt} from './motorArt'
import {sound} from 'lib/sound'
export {attributes,surfaces,textures,shader} from './motorArt'
export const schema='u8',local=true,bounds=4
export function mesh(m,l,t){sculpt(m,t.coach<6?0:1,true,t.coach)}
const {sin,cos,min,max,abs}=Math
function parts(t){if(!t.panels)t.panels=(t.motorArt===0?[0,1,2,3,4,5]:[6,7,8,9,10]).map(i=>{let a=mounts[i],p=spawn({coach:i,at:[t,a[0]+a[3],a[1]+a[4],a[2]+a[5]],rotation:[0,0,0],passable:false});p.joint={i,q:0,w:0,load:0};return p});return t.panels}
export function stress(t,n,z,x,only){for(let p of parts(t)){let j=p.joint;if(!j||j.free)continue;let i=j.i,a=mounts[i];let force=only?(only===p?n:0):n*(i===6?(z>0?1:.16):i>=7?(z<0?1:.28):i<2?(x*a[0]>0?.82:.35):Math.sign(a[2])===Math.sign(z)?1:.11);j.load+=force;j.w+=force*3/a[6]}}
function release(t,p,j,a,blast){let b=t.at,r=t.rotation,h=r.y,c=cos(h),s=sin(h),x=p.at.x,z=p.at.z,y=p.at.y,i=j.i
 let f=(blast?10:3.4)*Math.sqrt(19/a[6]),u=f*(x*.75+sin(i*13)*.4),v=f*(z*.39+cos(i*4)*.28)-(t.roadV||0)
 p.at=[1,b.x+x*c+z*s,b.y+y*cos(r.x)-z*sin(r.x)+x*sin(r.z)+.09,b.z+z*c-x*s];p.rotation.y+=h;p.rotation.x+=r.x;p.rotation.z+=r.z
 p.velocity=[u*c+v*s,f*(blast?1.1:.55),v*c-u*s];p.physics.body={mass:a[6],friction:i>6?.45:.69,restitution:i>=7?.38:.18,angularDamping:.19,layer:23,mask:2147483647,parts:7,afloat:i>=7};p.physics.awake={angularVelocity:[f*.76,sin(i+1)*f*.64,cos(i+1)*f*.5]};p.ends=time.now+18;j.free=true
 if(!blast)sound('cdn/sfx-heavy-dull-vehicle-body-collision.mp3',p,{rate:1.38,gain:.5})}
export function step(dt){for(let p of having('coach'))if(!p.joint?.free&&p.at.parent?.motorArt===undefined)destroy(p)
 for(let t of having('motorArt')){if(t.motorArt>1||!t.at)continue
 let list=parts(t),v=t.roadV||0,acc=max(-16,min(16,(v-(t.lastRoad||0))/max(dt,.001)));t.lastRoad=v
 for(let p of list){let j=p.joint;if(!j||j.free||!p.at)continue;let i=j.i,a=mounts[i],door=i<2||i===6,sign=i===0||i===6?-1:1,open=i===6&&!!t.visit||i===0&&(t.boarding||t.bailDoor>time.now),limit=i===2?1.15:i===3?1.59:i>=4&&i<=5?.9:1.32
 if(t.ruined||j.load>=a[8]){release(t,p,j,a,t.ruined);continue}
 let loose=j.load>=a[7],drive=open?1.22:0
 if(i===0&&p.passable&&!open&&j.q<.05)p.passable=false; if(!loose&&!open&&!j.q&&!j.w)continue
 let steps=Math.ceil(dt*120),d=dt/steps
 for(let k=0;k<steps;k++){
 let torque=door?sign*((t.corner||0)+9.8*sin(t.rotation.z))*cos(j.q)-acc*sin(j.q):i===2?.044*v*v-9*cos(j.q)+acc*sin(j.q):i===3?11*sin(j.q+.09)+acc:14*cos(j.q)
 j.w+=d*(loose&&!open?torque*1.43-j.w*(door?1.6:2.8):(drive-j.q)*210-j.w*22);j.q+=j.w*d
 if(j.q<0||j.q>limit){if(abs(j.w)>2.2)sound('cdn/sfx-heavy-old-car-door-latch-clunk.mp3',t,{gain:.32,rate:1.21-i*.055});j.q=max(0,min(limit,j.q));j.w*=-.23}}
 if(i===0&&p.passable&&!open&&j.q<.05)p.passable=false; if(!loose&&!open&&j.q<.003){j.w=j.q=0}
 let q=j.q*(door?sign:i===5?-1:1),C=cos(q),S=sin(q),[x,y,z,u,h,w]=a
 p.rotation=door?[0,q,0]:[q,0,0];p.at=door?[t,x+u*C+w*S,y+h,z+w*C-u*S]:[t,x+u,y+h*C-w*S,z+w*C+h*S]
 }} }
