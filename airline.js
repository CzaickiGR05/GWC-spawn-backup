import {sound} from 'lib/sound'
import {raycast} from 'lib/ray'
import {pavement} from './chassis'
const {min,max,abs,sin,cos}=Math
export function fly(p,t,dt,engine){let v=p.voyage,b=t.at,r=t.rotation,j=t.flight??={v:0,vy:0,slip:0},s=p.walk.move,f=s.forward,gas=v.rt.held?1:v.lt.held?-1:f,yaw=(v.umL.held||v.ultimate.held?1:0)-(v.umR.held||v.use.held?1:0),air=j.air,turn=s.right,old=j.v
if(air&&(v.trick.pressed||v.quick.pressed)){j.up=!j.up;sound('cdn/sfx-heavy-hydraulic-metal-clank.mp3',null,{rate:.71})}
t.fold=(t.fold||0)+max(-dt,min(dt,(j.up?1:0)-(t.fold||0)))
j.v=max(air?9:-5,min(57,j.v+dt*(gas*(gas<0&&old>0?12:7.4)-(air?.006:.011)*old*abs(old)-(gas?0:Math.sign(old)*min(abs(old)*4,1.35)))))
let roll=air?-turn*.61:turn*j.v*.004,pitch=air?.079+f*.215+max(-.43,min(0,(j.v-19)*.041)):gas*.018
r.z+=(roll-r.z)*dt*3;r.x+=(pitch-r.x)*dt*3;let da=dt*(air?r.z*.79+yaw*.38:(yaw*.78-turn)*max(-1,min(1,j.v*.24)));r.y+=da;mainCamera.eye.look.turn+=da
let a=r.y;j.slip+=(da*old*2-j.slip*dt*5);let dx=-sin(a)*j.v+cos(a)*j.slip,dz=-cos(a)*j.v-sin(a)*j.slip
let stop=false;for(let x of [-5.45,-2.17,0,2.17,5.45]){let d=x?abs(x)>3?.8:2.48:5.44,h=raycast([b.space,b.x+x*cos(a),b.y+(x?1.94:1.39),b.z-x*sin(a)],[-sin(a),0,-cos(a)],d+max(0,j.v*dt),t);if(h?.thing&&h.thing!==p&&old>0)stop=true}
if(stop){j.v=0;j.slip=0}else{b.x+=dx*dt;b.z+=dz*dt}
let floor=max(-1.18,pavement(b.x,b.z,b.y)),height=b.y-floor
if(!air&&j.v>=18.5){j.air=true;j.vy=3.6;page.moment('BingBong takes flight',4,3)}
if(j.air){j.vy+=(j.v*sin(r.x)-j.vy)*dt*2;b.y+=dt*j.vy;if(b.y<=floor&&j.vy<=0){j.air=j.up=false;j.vy=0;b.y=floor;sound('cdn/sfx-car-tires-rolling-gravel-dirt-crunch-loop.mp3',null,{gain:.42,rate:2})?.stop(.34)}}else{j.vy+=dt*((floor-b.y)*132-j.vy*18);b.y+=dt*j.vy}
t.pace=abs(j.v);t.roadV=j.v;p.at=[t,0,1.28,-3.26];p.rotation.y=0;if(engine){engine.rate=.74+abs(j.v)*.034;engine.gain=.02}
return `${Math.round(abs(j.v)*3.6)} KM/H   •   ${j.air?Math.round(max(0,height))+' M   /   GEAR '+(j.up?'UP':'DOWN')+'   G':'TAXI   /   ROTATE 67 KM/H'}   •   Q E   RUDDER`}
let ac,drone
export function turbine(t){if(!t){if(drone){for(let o of drone.os)o.stop();drone=null}return}if(!ac)ac=new AudioContext();if(!drone){let vol=ac.createGain();vol.gain.value=.037;vol.connect(ac.destination);let os=[1,1.023,2,2.04,5,5.1].map((n,i)=>{let o=ac.createOscillator();o.type=i<2?'triangle':'sine';o.connect(vol);o.start();return o});drone={os}}
let rpm=42+abs(t.roadV||0)*1.42;drone.os.forEach((o,i)=>o.frequency.setTargetAtTime(rpm*[1,1.023,2,2.04,5,5.1][i],ac.currentTime,.16))}
