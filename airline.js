import {sound} from 'lib/sound'
import {raycast} from 'lib/ray'
import {pavement} from './chassis'
const {min,max,abs,sin,cos}=Math
export function fly(p,t,dt,engine){let v=p.voyage,b=t.at,r=t.rotation,j=t.flight??={v:0,vy:0,slip:0},s=p.walk.move,f=s.forward,gas=v.rt.held?1:v.lt.held?-1:f,yaw=(v.umL.held||v.ultimate.held?1:0)-(v.umR.held||v.use.held?1:0),air=j.air,turn=s.right,old=j.v
if(air&&(v.trick.pressed||v.quick.pressed)){j.up=!j.up;sound('cdn/sfx-heavy-hydraulic-metal-clank.mp3',null,{rate:.71})}
t.fold=(t.fold||0)+max(-dt,min(dt,(j.up?1:0)-(t.fold||0)))
const clamp=(x,l,h)=>max(l,min(h,x)),blend=k=>1-Math.exp(-dt*k)
// W held from the takeoff roll stays at climb trim until released.
if(f<.12)j.rotate=false
let pitchInput=j.rotate?0:-f,feel=mainCamera.eye.flightResponse.value||1
let power=air?(v.lt.held?0:v.rt.held||j.rotate?1:.71):gas
j.power=(j.power??0)+(power-(j.power??0))*blend(power<0?6:2.3)
let drag=.0025*old*old+.57+(j.up?0:.55)+1.35*r.z*r.z
let accel=air?6.9*j.power-drag-9.81*sin(Math.atan2(j.vy,max(1,old)))-(v.lt.held||v.brake.held?6:0):j.power*(old>0&&j.power<0?10:6.8)-.004*old*abs(old)-Math.sign(old)*min(abs(old)*4,gas?.56:1.95)
j.v=clamp(old+dt*accel,air?5:-5,65)
let authority=clamp((j.v-7)/11,.1,1),stall=clamp((16-j.v)/6,0,1)
let roll=air?-turn*.82*authority:turn*j.v*.004
let pitch=air?.046+(j.rotate?.14:pitchInput*.43*authority)-stall*.46:clamp(accel*.003,-.032,.025)+.096*clamp((old-15)/4,0,1)
for(let [axis,target,k] of [['x',pitch,air?3.4*feel:6],['z',roll,air?3*feel:5]]){
 let rate=axis+'Rate';j[rate]=((j[rate]||0)+dt*k*k*(target-r[axis]))/(1+1.8*k*dt);r[axis]+=j[rate]*dt
}
let da=dt*(air?9.81*Math.tan(r.z)/max(14,j.v)+yaw*.21*authority:(yaw*.78-turn)*clamp(j.v*.24,-1,1)/(1+.003*old*old));r.y+=da;mainCamera.eye.look.turn+=da
let a=r.y;j.slip+=da*old*(air?.26:1)-j.slip*blend(air?2.2:5);let dx=-sin(a)*j.v+cos(a)*j.slip,dz=-cos(a)*j.v-sin(a)*j.slip
if(air){
 // Lift follows airspeed squared and incidence; banking tilts the lift vector.
 let incidence=r.x-Math.atan2(j.vy,j.v),q=j.v*j.v/400
 let lift=clamp(9.81+q*49*(incidence-.046),-6,15*q)*cos(r.z)
 j.vy+=dt*(lift-9.81-.09*j.vy)
}
let X=b.x+dt*dx,Z=b.z+dt*dz,Y=b.y+j.vy*dt
let floor=max(-1.18,pavement(X,Z,b.y)),height=Y-floor
let ignore=o=>o===p||o===t||o.at?.parent===t
let blocked=false,crash=false
// Sweep cockpit and tapered radome along the pitched fuselage, including terrain.
for(let [x,h,d] of [[0,1.02,5.44],[0,.81,5.14],[0,1.54,4.41],[-.44,1.24,4.53],[.44,1.24,4.53],[-2.17,1.83,2.46],[2.17,1.83,2.46],[-5.46,2.2,.78],[5.46,2.2,.78]]){
 let nose=abs(x)<1;x*=2;h*=2;d*=2
 let u=x*cos(r.z)-h*sin(r.z),v=(h*cos(r.z)+x*sin(r.z)),reach=d*cos(r.x)-v*sin(r.x),rise=d*sin(r.x)+v*cos(r.x)
 let endX=X+u*cos(a)-reach*sin(a),endZ=Z-u*sin(a)-reach*cos(a),endY=Y+rise
 let ox=b.x+x*cos(a),oz=b.z-x*sin(a),oy=b.y+h
 let line=[endX-ox,endY-oy,endZ-oz],hit=raycast([b.space,ox,oy,oz],line,Math.hypot(...line),ignore)
 let ground=nose&&endY<=max(-1.18,pavement(endX,endZ,Y))
 if((hit||ground)&&j.v>0){blocked=true;if(nose&&Math.hypot(j.v,j.vy)>8&&(ground||abs(hit.ny)<.76||r.x<-.095||j.vy< -5))crash=true}
}
if(crash){t.heat=130;t.harm=100;t.fuse=time.now-.01;t.originZ=-1;if(!t.damage)t.damage={};t.roadV=t.pace=j.v=j.vy=0;t.airWreck=true;page.moment('N821PK • Nose impact',4,3);return 'N821PK   /   IMPACT'}
if(blocked){j.v=air?j.v*.96:0;j.slip=0}else{b.x=X;b.z=Z}
if(!air&&j.v>=18.5){j.air=true;j.rotate=f>.12;j.vy=2.65;page.moment('BingBong takes flight',4,3)}
if(j.air){b.y+=dt*j.vy;if(b.y<=floor&&j.vy<=0){j.air=j.up=false;j.vy=0;b.y=floor;j.v*=.93;sound('cdn/sfx-car-tires-rolling-gravel-dirt-crunch-loop.mp3',null,{gain:.42,rate:2})?.stop(.34)}}else{j.vy+=dt*((floor-b.y)*132-j.vy*18);b.y+=dt*j.vy}
t.pace=abs(j.v);t.roadV=j.v;p.at=[t,0,2.81,-6.85];p.rotation.y=0;if(engine){engine.rate=.74+abs(j.v)*.034;engine.gain=.02}
return `${Math.round(abs(j.v)*3.6)} KM/H   •   ${j.air?Math.round(max(0,height))+' M   /   GEAR '+(j.up?'UP':'DOWN')+'   G':'TAXI   /   ROTATE 67 KM/H'}   •   Q E   RUDDER`}
let ac,drone
export function turbine(t){if(!t){if(drone){for(let o of drone.os)o.stop();drone=null}return}if(!ac)ac=new AudioContext();if(!drone){let vol=ac.createGain();vol.gain.value=.037;vol.connect(ac.destination);let os=[1,1.023,2,2.04,5,5.1].map((n,i)=>{let o=ac.createOscillator();o.type=i<2?'triangle':'sine';o.connect(vol);o.start();return o});drone={os}}
let rpm=42+abs(t.roadV||0)*.85+abs(t.flight?.power||0)*31;drone.os.forEach((o,i)=>o.frequency.setTargetAtTime(rpm*[1,1.023,2,2.04,5,5.1][i],ac.currentTime,.16))}
