import {pavement} from './chassis'
import {raycast} from 'lib/ray'
import {mounts} from './fittings'
import {sculpt} from './motorArt'
import {sound} from './heroMix'
export {attributes,surfaces,textures,shader} from './motorArt'
export const schema='u8',local=true,bounds=4
export function mesh(m,l,t){sculpt(m,t.coach<6?0:1,true,t.coach,t.traffic)}
const {sin,cos,min,max,abs}=Math
function parts(t){if((t.motorArt===30||t.motorArt===26||t.motorArt===24||t.motorArt===8||t.motorArt===16))return [];if(!t.panels)t.panels=(t.motorArt===0?[0,1,2,3,4,5]:[6,7,8,9,10]).map(i=>{let a=mounts[i],p=spawn({coach:i,...(t.traffic?{traffic:t.traffic}:{}),at:[t,a[0]+a[3],a[1]+a[4],a[2]+a[5]],rotation:[0,0,0],passable:false});p.joint={i,q:0,w:0,load:0};return p});return t.panels}
export function stress(t,n,z,x,only){for(let p of parts(t)){let j=p.joint;if(!j||j.free)continue;let i=j.i,a=mounts[i];let force=only?(only===p?n:0):n*(i===6?(z>0?1:.16):i>=7?(z<0?1:.28):i<2?(x*a[0]>0?.82:.35):Math.sign(a[2])===Math.sign(z)?1:.11);j.load+=force;j.w+=force*3/a[6]}}
function release(t,p,j,a,blast){let b=t.at,r=t.rotation,h=r.y,c=cos(h),s=sin(h),x=p.at.x,z=p.at.z,y=p.at.y,i=j.i
 let f=(blast?10:3.4)*Math.sqrt(19/a[6]),u=f*(x*.75+sin(i*13)*.4),v=f*(z*.39+cos(i*4)*.28)-(t.roadV||0)
 p.at=[b.space,b.x+x*c+z*s,b.y+y*cos(r.x)-z*sin(r.x)+x*sin(r.z)+.09,b.z+z*c-x*s];p.rotation.y+=h;p.rotation.x+=r.x;p.rotation.z+=r.z
 j.flight={x:u*c+v*s,y:f*(blast?1.1:.55),z:v*c-u*s,spin:f*.76,yaw:sin(i+1)*f*.64,roll:cos(i+1)*f*.5,car:t};p.passable=true;p.ends=time.now+18;j.free=true
 if(!blast)sound('cdn/sfx-heavy-dull-vehicle-body-collision.mp3',p,{rate:1.38,gain:.5})}
export function step(dt){for(let p of having('coach'))if(p.joint?.free){if(p.joint.flight)flyPanel(p,dt);else destroy(p)}else if(!p.joint?.free&&p.at.parent?.motorArt===undefined)destroy(p)
 for(let t of having('motorArt')){if((t.motorArt===30||t.motorArt===26||t.motorArt===24||t.motorArt===8||t.motorArt===16)&&t.panels?.length){for(let panel of t.panels)if(panel?.at)destroy(panel);t.panels=[]}if(t.motorArt>1||!t.at)continue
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
// Detached panels use their own world transform. Support distance is the
// vertical projection of the rotated panel, not the original hinge height.
function flyPanel(p,dt){let f=p.joint.flight;if(f.rest||dt<=0)return
 let i=p.coach,b=p.at,r=p.rotation,[w,h,d]=i<2?[.068,.63,.594]:i===2?[.89,.057,.76]:i===3?[.91,.31,.066]:i<6?[1.01,.096,.097]:i===6?[.51,.86,.05]:[.32,.32,.49]
 let steps=Math.ceil(dt*100),q=dt/steps
 for(let n=0;n<steps;n++){
 let x=b.x+q*f.x,z=b.z+q*f.z,speed=Math.hypot(f.x,f.z)
 if(speed>.3&&raycast([b.space,b.x,b.y+.05,b.z],[f.x/speed,0,f.z/speed],speed*q+.055,t=>t===f.car||t?.coach!==undefined||t?.rolling!==undefined||t?.at?.parent===f.car||!!t?.player)){f.x*=-.26;f.z*=-.26;x=b.x;z=b.z}
 r.x+=f.spin*q;r.z+=f.roll*q;r.y+=f.yaw*q
 let floor=pavement(x,z),hit=raycast([b.space,x,b.y+.22,z],[0,-1,0],2.5,t=>t===f.car||t?.coach!==undefined||t?.rolling!==undefined||t?.at?.parent===f.car||!!t?.player||!!t?.pedestrian)
 if(hit&&hit.ny>.55)floor=max(floor,hit.y)
 let extent=abs(cos(r.x))*(abs(sin(r.z))*w+abs(cos(r.z))*h)+abs(sin(r.x))*d
 let water=floor< -1.4&&b.y< -1.3
 f.y-=q*(water?3:9.81);b.x=x;b.z=z;b.y+=f.y*q
 let drag=water?4:.17
 if(b.y<=floor+extent){b.y=floor+extent;let impact=-f.y
 if(impact>1.9&&!water)sound('cdn/sfx-heavy-old-car-door-latch-clunk.mp3',p,{rate:i===2?.77:1.23,gain:min(.7,impact*.081)})
 f.y=impact>1.15?impact*.24:0;drag=3.6
 let snap=1-Math.exp(-q*10),goal=h<=d&&h<=w?0:d<w?1.571:0,bank=w<h&&w<d?1.571:0
 r.x+=snap*(goal+Math.round((r.x-goal)/Math.PI)*Math.PI-r.x);r.z+=snap*(bank+Math.round((r.z-bank)/Math.PI)*Math.PI-r.z)
 if(speed<.022&&!f.y&&abs(f.roll)+abs(f.spin)<.02){f.rest=true;return}
 }
 let decay=Math.exp(-q*drag);f.x*=decay;f.z*=decay;f.spin*=decay;f.roll*=decay;f.yaw*=decay
 }}
