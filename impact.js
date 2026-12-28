import {sound} from 'lib/sound'
const {sin,cos,min,max}=Math
export function intercept(s){
 s.stage='impact';s.age=0;s.web=0;s.dodge=0;s.cd=0;s.fx(6);s.crumple=false
 s.panels=Array.from({length:12},(_,i)=>s.add(31,0,.25+i*.5,-2620.4));s.chips=[]
 for(let o of s.rings)o.at.y=-50
 for(let i=0;i<s.city.length;i++)s.city[i].at.z=-2620+60*(i-4)
}
export function driveIn(p,s,cam){let a=s.age,t=max(0,a-3),z=-2583-11.7*min(a,3)-10*(1-Math.exp(-t*1.3)),x=1.42*sin(a*2.1)*max(0,1-a/3),jolt=sin(t*44)*Math.exp(-5*t)
 let car=s.cars[0];car.at=[42,x,0,z];car.rotation=[jolt*.09,.19*sin(a*3)*(1-min(1,a/3))+.13*t,0]
 for(let i of [1,2])s.cars[i].at=[42,4*i-6,0,z+13+i*6]
 if(t&&!s.crumple){s.crumple=true;s.fx(0);s.fx(4);sound('cdn/sfx-car-crash-heavy-metal-garage-door-crumple.mp3',null,{gain:.64});page.moment('Through the loading bay',10,8);for(let i=0;i<38*detail;i++)s.chips.push(s.add(32))}
 for(let [i,o] of s.panels.entries()){let u=max(0,t-i*.008);o.at=[42,2*sin(i*6.7)*u,.25+.5*i+u*(3+i*.48)-5*u*u,-2620.4-(4+i%4)*u];o.rotation=[u*(i%3+1),u*cos(i),u*sin(i)*1.6]}
 for(let [i,o] of s.chips.entries()){o.at=[42,sin(i*35)*(1+6*t),1+t*(3+i%9)-10*t*t,-2620+cos(i*8)*t*6];o.rotation=[t*i,i,t*4]}
 let drop=max(0,1-a/.69);s.x=x-2*drop;s.y=1.63+drop*drop*6+.1*jolt;s.z=z+drop*3
 p.rotation.y=car.rotation.y;p.voyage.spPose=drop?8:25;p.voyage.spPhase=drop?1-drop:1
 if(a<1.86)cam(p,s,x+4.6,3.3+drop*4,z-5,x,1.6+drop*5,z,.91)
 else if(a<2.94)cam(p,s,x-2.6,3.2,z+5.8,0,1.7,z-3,1.02)
 else cam(p,s,4.7,2.36+.23*jolt,-2630,0,1.63,z,1.06)
}
export function rise(p,s,cam){let a=s.age,u=min(1,a/1.72),z=32-5*(1-Math.exp(-2*a));s.wreck.at=[23,0,0,z];s.wreck.rotation.y=.19+.27*u;s.x=0;s.z=32-5*u;s.y=1.63+4.57*u+2.2*sin(u*3.14159);s.air=true;p.voyage.spPose=u<.93?5:25;p.voyage.spPhase=u;s.end={x:0,y:13,z:24};s.web=u<.82?.1:0;cam(p,s,4*(1-u),s.y+2+2*u,34,0,s.y-.85,s.z-2,1.23)}
