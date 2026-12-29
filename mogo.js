import {height,vents} from './living'
import {sound} from 'lib/sound'
let back=false,ball,B,music=[],pulse=-99,launch=0,arrivals=0,entry=false
const H=Math.hypot,unit=v=>v.map(x=>x/H(...v)),cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d],hide='display:none',key=spawn({style:hide,text:'',press:{}}),mix=['cdn/music-majestic-ethereal-emerald-orchestra-harp-strings-loop.mp3','cdn/sfx-high-altitude-wind-rushing-loop.mp3','cdn/sfx-deep-space-cosmic-hush-loop.mp3','cdn/sfx-waterfall-jungle-birds-loop.mp3','cdn/sfx-desert-wind-loop.mp3','cdn/sfx-slow-deep-heartbeat-loop.mp3']
export function ground(x,z){if(!B||!ball)return 2412;x-=ball.at.x;z-=ball.at.z;let n=unit(B[1].map((v,i)=>112*v+x*B[0][i]+z*B[2][i]));return 2300+(n[1]>.96&&Math.min(Math.abs(n[0]),Math.abs(n[2]))<.024?112/n[1]:height(n))}
function roll(x,z){let [r,u,b]=B;u=unit(u.map((v,i)=>112*v+x*r[i]+z*b[i]));let k=r.reduce((t,q,i)=>t+q*u[i],0);r=unit(r.map((q,i)=>q-k*u[i]));B=[r,u,cross(r,u)]}
export function step(dt){let p;for(let q of having('voyage','player'))if(q.player===me)p=q
key.style=hide;let a=p?.voyage.seat?.rotor?p.voyage.seat.at:p?.at,v=p?.voyage,y=a?.space===21?a.y:0,m=p?.motion.move,t=time.now
if(y<490){back=false;if(ball)destroy(ball);ball=B=null;entry=false;for(let q of music)q.stop(.5);music=[];return}
if(!music.length)music=mix.map((s,i)=>sound(s,null,{loop:true,gain:0,group:i?'sfx':'music'}));let local=y>=2240,near=B?.[1][1]||0;music.forEach((s,i)=>s.gain+=([local?.39:0,Math.max(0,.31-Math.abs(y-880)/1250),!local&&y>1030?.22:0,local&&near>.65?.17:0,local&&near<-.65?.18:0,local?.067:0][i]-s.gain)*Math.min(1,dt*2))
let car=v.seat,up=p.walk.jump.held||p.touchWing||p.skyKeys?.rise.held,down=v.flightC.held||v.magDown.held||p.touchDown,fast=v.dash.held||v.magFast.held||p.magFast||p.skyKeys?.jet.held
if(!local){if(ball)destroy(ball);ball=B=null;if(v.mode!==3)return
if(y<510)back=false;if(back){a.y-=dt*193;if(car&&!car.rotor)car.at.y-=dt*193;return}if(up&&y>520||down){let extra=(fast?160:66)*dt*(up?1:-1)*Math.min(1,(y-490)/180);a.y+=extra;if(car&&!car.rotor)car.at.y+=extra}
if(a.y<2200)return;p.homeDC=[a.x,a.z];p.at=[21,0,2550,24];if(car){car.at=[21,0,2550,car.rotor?13:24];if(car.rotor){car.rotation.y=0;car.roadV=0}};m.vy=0;entry=true;mainCamera.eye.look.turn=0;mainCamera.eye.look.tilt=-.62;return}
if(p.mogoReset){if(ball){ball.at=[21,0,2300,0]}p.mogoReset=false;entry=false;B=[[1,0,0],[0,1,0],[0,0,1]]}
if(!ball){ball=spawn({at:[21,0,2300,0],rotation:[0,0,0],color:[0,0,0],passable:false,corps:true});B=[[1,0,0],[0,1,0],[0,0,1]];if(v.hero===40)sound(arrivals++%2?'cdn/value.2863b24eff3c45deeb0e1fe34ada5f1173da936e1e81bda1eff4a62428e79bfc.mp3':'cdn/value.a44ed47c516189a0048af3b7f45e32a440b919421085ade955fd15a1a8daf494.mp3',null,{group:'voice'})}
if(v.mode!==3)return
ball.passable=false
let dx=a.x-ball.at.x,dz=a.z-ball.at.z
if(H(dx,dz)>.002){roll(dx,dz);ball.at.x=a.x;ball.at.z=a.z}
let [r,u,b]=B;ball.rotation=[Math.asin(-u[2]),Math.atan2(r[2],b[2]),Math.atan2(u[0],u[1])];let n=unit(u.map((q,i)=>112*q)),d=H(n[0],n[2])*112,floor=ground(a.x,a.z)+p.size.y/2,fly=[40,44,45].includes(v.hero)?p.ringState:v.hero===31?p.solar:null
if(entry&&car?.rotor){car.land86=true;car.up86=-24;entry=false}
if(entry){mainCamera.eye.look.tilt+=((y<2460?.38:-.94)-mainCamera.eye.look.tilt)*Math.min(1,dt*4);a.y=Math.max(floor,y-47*dt);m.vy=0;if(car)car.at.y=a.y;if(y<=floor+.3){entry=false;if(fly)fly.fly=false}}
else if(y>2560){back=true;let [x,z]=p.homeDC||[-180,-16];p.at=[21,x,2175,z];if(car)car.at=[21,x,2175,z];m.vy=-45;return}
if(t<launch){a.x-=Math.sin(p.rotation.y)*22*dt;a.z-=Math.cos(p.rotation.y)*22*dt}
if(!m.airborne&&!car||a.y<2380&&!car){if(a.y<2380)a.y=floor;m.vy=0;m.airborne=false;m.stands=true;if(vents.some(w=>H(...w.map((q,i)=>q-n[i]))<.043)){m.vy=24;launch=t+1.6;m.airborne=true}}

if(d<(n[1]>0?13:6)&&Math.abs(y-floor)<4&&t-pulse>2){key.style='position:absolute;bottom:24%;left:50%;transform:translateX(-50%);padding:14px;background:#051b21ef;color:#9cffcc;font:bold 15px Arial;border:1px solid #53cd92;border-radius:9px;z-index:40';key.text=(pointer.touch?'Tap':v.padCheck.label?'△':'E')+(n[1]>0?'  Recharge':'  Resonate');if(key.press.pressed||v.use.pressed){pulse=t;sound('cdn/sfx-resonant-emerald-crystal-wave.mp3');if(n[1]>0){sound('cdn/value.7a6b1cf148d3e53d833d400f558bbffef7012e1d80f43d34d8efc8d8e6afa9f3.mp3',null,{group:'voice',rate:.76});if(v.hero===40){v.charge=100;p.ringState.power=100}}}}
ball.color=[t-pulse<1?t-pulse:0,Math.max(0,.5-(t-pulse)/20),0]
}
