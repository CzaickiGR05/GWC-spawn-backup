import {drive} from './pursuit'
import {followRoad} from './crimeRoute'
import {bail} from './caseScene'
import {intervene,inflict} from './crimeTargets'
import {sound} from './heroMix'
import {pose} from './caseRig'
import {tracer,impact} from './incidentArt'
const {hypot:H,min,max,sin,cos,abs}=Math
// Treat a crossing pedestrian differently from a deliberate roadblock. No collisions until opt-in.
function pit(p,e,dt){let seat=p.voyage.seat,m=e.car,o=e.engine,a=seat?.at||p.at,b=m.root.at,r=m.root.rotation.y
 if(abs(a.y-b.y)>3.2||o.valeDead)return
 let x=a.x-b.x,z=a.z-b.z,L=H(x,z),along=-x*sin(r)-z*cos(r),side=abs(x*cos(r)-z*sin(r)),v=abs(seat?.roadV||0)
 if(seat&&L<5.2&&side<2.37&&abs(along)<4.88&&v>3&&!(e.pitAgain>e.age)){
  e.pitAgain=e.age+.52;let slam=v>13||v>8&&side>1.28;m.slide=side>1?4:0;m.flip=v>21&&side>1.06
  inflict(p,o,slam?154:57,true,false);m.speed*=.29;seat.roadV*=.82;sound('cdn/sfx-massive-metal-train-crash-sub-bass-impact.mp3',m.root,{gain:.44});return
 }
 let blocking=along>1.3&&along<17&&side<(seat?2.2:1.16)&&a.y<8.3&&(seat?v<3:H(p.motion.move.x,p.motion.move.z)<.9)
 if(e.rolling||e.escaping){e.block=blocking?(e.block||0)+dt:0;if(e.block>.31&&along<7.2){inflict(p,o,200,true,false);m.speed=0}}
}
export function convoy(p,e,dt){let m=e.car;if(!m)return
 pit(p,e,dt);let o=e.engine,b=m.root.at,r=m.root.rotation.y,a=p.voyage.seat?.at||p.at
 if(e.rolling||e.escaping){
  let brake=o.valeDead||m.flip,cap=m.slowUntil>time.now?6:e.block>.1?3:e.tier===3?16:e.engaged?19:23
  followRoad(m,e.route,drive,dt,cap,brake)
  if(e.rolling)for(let i=1;i<3;i++){let q=e.motors[i],front=e.motors[i-1].root.at,d=H(front.x-q.root.at.x,front.z-q.root.at.z);followRoad(q,e.route,drive,dt,min(26,max(0,m.speed+1.6*(d-10))),brake)}
  if(brake&&(m.speed<1.45||m.flip)){
   if(e.rolling)bail(e);else{e.escaping=false;m.bail=true;for(let j of e.crew)if(j.o.inCab){j.o.inCab=false;let s=j.i%2?1:-1;j.o.at=[21,b.x+s*1.97*cos(r),6.06,b.z-s*1.97*sin(r)];j.o.next=e.age+.86}}
  }
 }else drive(m,dt,b.x,b.z,0,o.valeDead)
 if(!e.rolling)for(let q of e.motors.slice(1))drive(q,dt,0,0,0,true)
 o.at=[21,b.x,b.y,b.z];o.rotation.y=r;e.motorHP=max(0,o.valeHP/o.maxCrime)
 if(e.rolling){let j=e.crew[0];j.o.at=[21,b.x+cos(r)*.91,b.y+.02,b.z-sin(r)*.91];j.o.rotation.y=r+Math.PI+.59
 pose(j.h,'lean',e.age,0,dt);let to=e.engaged&&H(a.x-b.x,a.z-b.z)<35?a:e.motors[1].root.at
 if(e.age>2&&!(e.salvo>e.age)){let q={x:b.x+cos(r),y:b.y+1.54,z:b.z-sin(r)};tracer(q,{x:to.x,y:to.y+.97,z:to.z},7);impact([21,q.x,q.y,q.z],true,false);sound('cdn/sfx-single-submachine-gun-shot-metallic-clack.mp3',j.o,{gain:.49});e.salvo=e.age+(Math.sin(e.age*3)>.4?.17:1.64)}}
 if(e.rolling||e.escaping||e.tier===2){e.x=b.x;e.y=b.y;e.z=b.z}
 if(e.escaping)for(let j of e.crew)if(j.o.inCab)j.o.at=[21,b.x,-120,b.z]
 if(o.valeDead&&e.distance<65&&!(e.smoke>e.age)){e.smoke=e.age+.3;spawn({at:[21,b.x-1.54*sin(r),b.y+.94,b.z-1.54*cos(r)],earthLife:true,passable:true,ends:time.now+.34,'fx/emit':{smoke:.8,push:[0,1.8,0],out:.45,lasts:1.4}})}
}
export function ramming(p,e){let v=p.voyage.seat;if(!v||abs(v.roadV||0)<3)return;let a=v.at
 for(let {o} of e.crew){if(o.valeDead||o.inCab||o.lastRam>e.age)continue;let b=o.at,x=b.x-a.x,z=b.z-a.z,r=v.rotation.y;if(abs(a.y-b.y)<1.9&&abs(x*cos(r)-z*sin(r))<1.48&&abs(z*cos(r)+x*sin(r))<2.76){o.lastRam=e.age+.84;inflict(p,o,min(140,abs(v.roadV)*6.4),true,false)}}}
