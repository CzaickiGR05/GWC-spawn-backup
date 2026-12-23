import {airWash} from "./wash"
import {level} from 'lib/water'
import {raycast} from 'lib/ray'
const {sin,cos,min,max,hypot,abs}=Math
function ripple(space,x,y,z,power,quiet=false){
 if(!Number.isFinite(y)||power<.025)return
 spawn({at:[space,x,y,z],size:[1,1,1],passable:true,'water/wake':{wide:min(5,.29+power*1.64)},waterEntry:{power,quiet},ends:time.now+1.95})
}
function surface(p,x,z,reach,power,quiet=false){
 let a=p.at,y=level(a.space,x,z);if(!Number.isFinite(y)||abs(y-a.y)>reach)return
 if(a.y>y+.3){let hit=raycast([a.space,x,a.y,z],[0,-1,0],a.y-y,p);if(hit&&hit.y>y+.09)return}
 ripple(a.space,x,y,z,power,quiet)
}
export function currents(p,input){
 let a=p.at,v=p.voyage,m=p.motion.move,t=time.now,h=v.hero,s=a.space
 if(!m||v.mode!==3||v.seat||p.deck||a.parent||!mainCamera||!time.scale)return
 let r=p.strikeYaw??p.rotation.y,x=-sin(r),z=-cos(r),speed=hypot(m.x,m.z),mass=Math.sqrt(p.size.x*p.size.y/1.08),jet=v.hover||v.jet>0||v.gobFly||p.walk.jump.held&&m.airborne&&[4,5,11,13].includes(h)
 if((m.airborne||jet)&&!m.swims&&(jet||speed>7||p.steel?.jet||h===13)&&t>=(p.airTrace??0)){
 p.airTrace=t+.045;let y=level(s,a.x,a.z),gap=a.y-y-p.size.y*.39,drive=jet||h===11&&p.steel?.jet||h===13&&Math.abs(m.vy)<3,limit=drive?7:4;
 if(gap>-.25&&gap<limit){let block=raycast([s,a.x,a.y,a.z],[0,-1,0],a.y-y,p);if(!block||block.y<=y+.12){
 let u=speed>1?m.x/speed:x,w=speed>1?m.z/speed:z,fast=min(1,speed/23),push=min(1.6,mass*((drive?.64:0)+fast*.71+max(0,-m.vy)*.018))*Math.pow(1-max(0,gap)/limit,1.7);
 if(push>.035){let span=.4*mass+.18*max(0,gap),offset=min(1.2,.045*speed),X=a.x-u*offset,Z=a.z-w*offset;airWash(s,X,Z,u,w,fast,push,span);
 if(t>=(p.sprayTick??0)){p.sprayTick=t+.13;for(let side of [-1,1]){let b=side*span*(.72+fast*.48);spawn({at:[s,X+w*b,y,Z-u*b],passable:true,ends:t+.32,"water/wake":{wide:span*(.62+push)},"fx/emit":{mist:push*.36,out:push*1.9,push:[w*b*4-u*fast*5,push*1.5,-u*b*4-w*fast*5],lasts:.24}})}}
 }}}}
 if(t>=(p.waterTick??0)){
 p.waterTick=t+.17;let y=level(s,a.x,a.z),alt=a.y-y
 if(Number.isFinite(y)){
 if(alt<p.size.y*.52&&alt> -1.6){
 if(speed>.48){let w=p.size.x*.52;for(let side of [-1,1]){let k=side*w/speed;ripple(s,a.x+k*m.z-m.x*.058,y,a.z-k*m.x-m.z*.058,min(.44,.042*speed*mass),true)}}
 if(m.vy>1.4&&t>(p.liftWake??0)){p.liftWake=t+.47;ripple(s,a.x,y,a.z,min(1.4,mass*m.vy*.057))}
 }
 }}
 if(input.fight&&t>=(p.wetSwing??0)){p.wetSwing=t+.23;let side=p.slashSide=-(p.slashSide||1);for(let k of [-1,0,1]){let angle=r+side*k*.52;surface(p,a.x-sin(angle)*mass, a.z-cos(angle)*mass,p.size.y*.64,.49*mass*(1+k*.21),k!==0)}}
 if(input.trick)surface(p,a.x+x*.6,a.z+z*.6,p.size.y*.68,.67*mass)
 if(input.ultimate&&v.charge>=100)surface(p,a.x,a.z,2.8,2.2*mass)
 if(p.impactTime&&p.wetImpact!==p.impactTime){p.wetImpact=p.impactTime;if(t-p.impactTime<.46&&t>(p.nextSplash??0))surface(p,a.x+x*.55,a.z+z*.55,1.8,mass*(t-p.impactTime<.15?1.5:.53))}
 if(!input.fire||input.reload||t<(p.nextJet??0))return
 let beam=[2,4,5,6,11].includes(h),pistol=h===0||h===8
 p.nextJet=t+(beam?.12:pistol?.16:.31)
 let c=mainCamera,o=c.at,k=c.rotation.x,yaw=c.rotation.y,d=[-sin(yaw)*cos(k),sin(k),-cos(yaw)*cos(k)]
 if(d[1]>=-.003)return
 let length=h===2?9:148,hit=raycast([s,o.x,o.y,o.z],d,length,p),end=hit?min(length,hit.distance+.12):length
 let y=level(s,o.x,o.z);if(!Number.isFinite(y))y=level(s,o.x+d[0]*end,o.z+d[2]*end)
 if(!Number.isFinite(y))return
 let u=0,X,Z
 for(let i=0;i<3;i++){u=(y-o.y)/d[1];if(u<0||u>end+1)return;X=o.x+d[0]*u;Z=o.z+d[2]*u;y=level(s,X,Z);if(!Number.isFinite(y))return}
 if(u>end||abs(o.y+d[1]*u-y)>.38)return
 ripple(s,X,y,Z,pistol?.34:beam?.78:h===13||h===12?1.25:.46,t<(p.waterShotNoise??0));if(t>=(p.waterShotNoise??0))p.waterShotNoise=t+.43
}
