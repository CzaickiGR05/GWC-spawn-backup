import {jack} from "./jackLines"
let reply,alternates=[0,0],dialog
function line(i){let [who,text,url]=jack[i];dialog?.stop(.1);dialog=sound(url,null,{group:"voice"});spawn({text:(who==="B"?"BRODY":who==="Q"?"QUINT":"DRIVER")+"   /   "+text,style:"position:absolute;bottom:18%;left:50%;transform:translateX(-50%);font:bold 16px Arial;color:#ffedc9;background:#051727db;padding:8px 14px;max-width:70%;",ends:time.now+(i>3?2:3.5)})}
import {loop} from './geography'
import {settle,pavement} from './chassis'
import {sound} from 'lib/sound'
import {people} from './locals'
import {act} from 'lib/avatar/acts'
export const schema='u8',local=true
let lanes=[],length=0,active=false
for(let i=1;i<loop.length;i++){let [x,z]=loop[i-1],[u,v]=loop[i],l=Math.hypot(u-x,v-z);lanes.push({x,z,l,d:length,a:(u-x)/l,b:(v-z)/l});length+=l}
function point(d){d=(d%length+length)%length;for(let q of lanes)if(d<q.d+q.l)return [q.x+(d-q.d)*q.a,q.z+(d-q.d)*q.b];return loop[0]}
function route(d,dir,offset){let [x,z]=point(d),[a,b]=point(d-5*dir),[u,v]=point(d+5*dir),r=Math.atan2(a-u,b-v);return [(x*2+a+u)/4+Math.cos(r)*offset,(z*2+b+v)/4-Math.sin(r)*offset,r]}
function driver(t,i){let o=spawn({at:[t,-.45,1.14,.09],size:[.49,1.59,.49],rotation:[0,0,0],passable:true,exhibit:0,avatar:{person:people[i%6],grounded:true}});t.driverNo=i;t.driver=o}
export function take(t,p){let o=t.driver;if(!o)return;line(t.driverNo%2?5:4);let h=p.voyage.hero;reply={at:time.now+2.1,i:h*2+alternates[h]};alternates[h]^=1;p.nextCue=time.now+6;t.stolen=true;t.pace=t.roadV=0;t.engine?.stop(.2);t.engine=null;t.driver=null;let a=t.rotation.y,x=t.at.x-1.64*Math.cos(a),z=t.at.z+1.64*Math.sin(a);o.at=[1,x,pavement(x,z)+.8,z];o.rotation.y=a-1.57;o.ends=time.now+4;act(o,'0 hands stop, lean back|1 hands wide, shake head x3',{here:true});sound('cdn/sfx-heavy-old-car-door-latch-clunk.mp3',t)}
export function step(dt){if(reply&&time.now>reply.at){line(reply.i);reply=null}let p;for(let o of having('player','voyage'))if(o.player===me)p=o
let car=p?.voyage.seat,at=car?.at||p?.at,ok=p?.voyage.inGame&&at?.space===1&&!p.crossing
if(!ok){if(active)for(let t of having('traffic','motorArt')){t.engine?.stop(.1);if(t.driver)destroy(t.driver);destroy(t)}active=false;return}
if(!active){active=true;for(let i=0;i<20;i++){let d=(i+.26)*length/20,dir=i%2?-1:1,[x,z,r]=route(d,dir,1.95),t=spawn({traffic:i%3+1,motorArt:0,passable:false,at:[1,x,pavement(x,z),z],rotation:[0,r,0]});t.routeD=d;t.dir=dir;t.offset=1.95;t.cruise=8+i%5;t.roadV=5;driver(t,i)}return}
for(let t of having('traffic','motorArt')){if(t.stolen||!t.dir)continue;let a=t.at,r=t.rotation.y,dist=Math.hypot(at.x-a.x,at.z-a.z),old=t.roadV||0
if(dist<42&&!t.engine&&!t.ruined)t.engine=sound('cdn/sfx-vintage-v8-truck-engine-idle-low-growl-loop.mp3',t,{loop:true,gain:.19});if(t.engine){t.engine.rate=.72+old*.045;if(dist>48||t.ruined){t.engine.stop(.3);t.engine=null}}
if(t.ruined){t.roadV=0;continue}
if(t.driver&&!t.driver.seated&&t.driver.motion?.body){act(t.driver,'sit',{here:true});t.driver.seated=true}
let yieldTo=car?.policeCall&&dist<62;if(yieldTo)t.yieldUntil=time.now+2
let pull=time.now<t.yieldUntil,goal=pull?3.55:1.95,rate=Math.min(1,dt*2);t.offset+=(goal-t.offset)*rate
let target=pull?(t.offset>3.39?0:3.8):t.cruise
function avoid(q,span,front){let x=q.x-a.x,z=q.z-a.z,f=-x*Math.sin(r)-z*Math.cos(r);if(f>0&&Math.abs(x*Math.cos(r)-z*Math.sin(r))<span)target=Math.min(target,Math.max(0,(f-front)*1.5))}
if(dist<18)avoid(at,car?2.12:1.48,car?6:3.3)
for(let o of near(t,15,'motorArt'))if(o!==t)avoid(o.at,2.06,5.9)
for(let o of near(t,11,'locals'))avoid(o.at,1.45,3.1)
let speed=Math.max(old-dt*10,Math.min(target,old+dt*3));if(speed<.08)speed=0;t.routeD+=speed*t.dir*dt
let [x,z,yaw]=route(t.routeD,t.dir,t.offset),dif=Math.atan2(Math.sin(yaw-r),Math.cos(yaw-r));a.x=x;a.z=z;t.rotation.y=yaw;t.turnInput=Math.min(1,Math.max(-1,-dif/Math.max(.001,dt)));t.pace=t.roadV=speed
if(dist<55)settle(t,dt,speed,old,dif/dt||0);else{a.y=pavement(x,z);t.spin=(t.spin||0)-speed*dt/.416;t.parked=false}
}}
