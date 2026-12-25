import {equipped as radWear} from './outfits'
import {jack as radStar} from './jackProfile'
import {sound} from 'lib/sound'
const {sin,cos,exp,min,max,atan2}=Math
let wind,hum,alive=0
on('frame',()=>{if(hum&&time.now>alive){hum.stop(.2);wind.stop(.25);hum=wind=null}})
export function fly(p,m,j,dt,tap){let coat=radWear(p,radStar).slot,t=time.now,v=p.voyage,w=p.walk,r=mainCamera.rotation.y,k=mainCamera.eye.look.tilt,a=p.at
function flare(){sound('cdn/sfx-energy-swish.mp3',p);j.brake=t+.38;spawn({at:[a.space,a.x,a.y-.66,a.z],jackCut:4+10*(coat-1),passable:true,ends:t+.21});spawn({at:[a.space,a.x,a.y-.6,a.z],color:coat===2?[1,0,0]:[.88,.25,134],passable:true,'fx/emit':{glow:7,out:5,lasts:.24},ends:t+.25})}
if(tap&&!j.drop){if(t-(j.tap??-2)<.34){j.tap=-2;j.fly=!j.fly;j.launch=t+.32;j.toggle=false;j.vx=m.x;j.vz=m.z;j.up=j.fly?12:-2;flare()}else j.tap=t}
if(j.drop||m.swims||m.stands&&j.launch<t&&j.up<0){j.fly=false;j.toggle=false}
j.glide=!!j.fly
if(!j.fly){j.speed=j.bank=j.pitch=0;return}
if(w.slow.pressed&&!v.dash.held)j.toggle=!j.toggle
let f=w.move.forward,u=w.move.right,down=w.radDown.held;if(f<-.6||down){j.toggle=false;j.stop=true}if(!v.dash.held)j.stop=false
let boost=(j.toggle||v.dash.held&&!j.stop)&&f>-.6&&!down&&!(j.um>t);if(j.cruise&&!boost)flare();j.cruise=boost
let blend=(x,y,n)=>(x||0)+(y-(x||0))*(1-exp(-n*dt)),dr=atan2(sin(r-(j.yaw??r)),cos(r-(j.yaw??r)));j.yaw=r;j.speed=blend(j.speed,+boost,boost?4:7);j.bank=blend(j.bank,max(-.61,min(.61,dr/dt*.16-u*(boost?.53:.17))),7);j.pitch=blend(j.pitch,boost?k:0,7)
let h=boost?68*cos(k):f*13,b=u*(boost?26:13),gain=boost?5:10
j.vx=blend(j.vx,b*cos(r)-h*sin(r),gain);j.vz=blend(j.vz,-b*sin(r)-h*cos(r),gain);j.up=blend(j.up,min(max(0,(480-a.y)*2),boost?68*sin(k):down?-15:w.jump.held?16:0),j.launch>t?3:gain)
m.x=j.vx;m.z=j.vz;m.vy=j.up+.082;m.step=.16;p.rotation.y=r
alive=t+.14;if(!hum){hum=sound('cdn/sfx-deep-electric-reactor-hum-loop.mp3',null,{loop:true,gain:.15});wind=sound('cdn/sfx-high-tech-turbine-armored-rocket-hover-wind-loop.mp3',null,{loop:true,gain:.01})}hum.rate=.78+j.speed*.58;wind.gain=.03+.32*j.speed
}
