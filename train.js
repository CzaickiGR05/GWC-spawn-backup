import {sound} from './heroMix'
import {raycast} from 'lib/ray'
import {realmHit,foes} from './realm'
import {damageCrate,damageShark} from './umRate'
import {landed} from './principal'
import {smash} from './fracture'
const {sin,cos,hypot,min,max,atan2}=Math
export function driveBob(p,m,forward){let j=p.parr||{},t=time.now,r=j.r??p.rotation.y;if(j.ram>t||j.guard||j.um>t||j.end>t||j.rip>t){let n=j.ram>t?19:j.end>t?1.5:0;p.rotation.y=r;m.x=-n*sin(r);m.z=-n*cos(r)}if(j.drop)m.vy=j.tuck>t?1:-30
if(forward>.4&&m.airborne&&!j.drop&&m.vy>-4){let a=p.at,x=-sin(p.rotation.y),z=-cos(p.rotation.y),wall=h=>raycast([a.space,a.x,a.y+h,a.z],[x,0,z],.84,p);if(wall(-.32)&&!wall(.45)){m.vy=5;j.ledge=t+.35}}
}
export function parrFight(p,dt,I,boxes,fish,remove){let t=time.now,j=p.parr??={},a=p.at,v=p.voyage,m=p.motion.move,s=a.space,r=mainCamera.rotation.y,c=mainCamera.at,k=mainCamera.rotation.x,dx=-sin(r),dz=-cos(r),ground=a.y-.87,at=(x,y,z)=>[s,x,y,z],part=(superCut,at,life)=>spawn({superCut,at,rotation:[0,r,0],passable:true,ends:t+life}),list=[...foes(),...boxes.map(o=>o.t),fish].filter(o=>o?.at&&o.at.space===s&&!o.valeDead),gain=n=>v.charge=min(100,v.charge+n),dust=(x,y,z,n)=>spawn({at:at(x,y,z),passable:true,'fx/emit':{dust:n,out:min(n,9),lasts:.39},ends:t+.13}),thud=()=>{
 if(j.nextThud>t)return
 j.nextThud=t+.095
 sound('cdn/value.f75b57e83e522ab5d0ea8e8f77c72c17bfa2a0a0addb811251e09389c0d91016.mp3',p,{gain:.8})
}
function strike(o,n,um=false){let b=boxes.find(b=>b.t===o),u=o.at;if(o===fish){damageShark(v,um?v.boss<=5?0:max(1,v.boss-15):max(0,v.boss-n/7),um);o.white.pain=1}else if(b){if(damageCrate(v,b,n,um)<=0){remove(o);b.t=null;b.resp=12}}else{realmHit(p,u.x,u.y+.7,u.z,2,n,true,um,false,o);o.silkStop=t+.66;if(o.at&&!o.valeDead&&o.jewel!==22){let X=dx+(j.combo===1?dz:0),Z=dz-(j.combo===1?dx:0);if(o.riot||o.jewel>=16){o.silkAir={start:t,span:.59,height:n>44?2.2:.28,floor:o.floorY??o.at.y};let dist=n>44?2.4:1;if(!raycast([s,o.at.x,o.at.y+.65,o.at.z],[X,0,Z],dist+.4,p)){o.at.x+=X*dist;o.at.z+=Z*dist}}}}if(!um)gain(8);landed(p);j.freeze=t+.045;j.kick=t+.12;thud()}
function area(x,z,R,n,um=false){for(let o of list)if(o.at&&hypot(o.at.x-x,o.at.z-z,o.at.y-a.y)<R)strike(o,n,um)}
function boom(x,z,R){dust(x,ground,z,36);j.ring=part(14,at(x,ground+.12,z),.39);j.radius=R;part(15,at(x,ground,z),3);thud();j.kick=t+.18}
if(j.ring?.at){let l=max(.02,j.radius*(1-(j.ring.ends-t)/.39));j.ring.size=[l,1,l]}
if(m.airborne)j.fall=max(j.fall||0,-m.vy);else if(j.fall||j.drop){if(j.drop){boom(a.x,a.z,7);area(a.x,a.z,7,58);j.drop=false;gain(6)}else if(j.fall>11){dust(a.x,ground,a.z,9);thud();j.back=t+1}j.fall=0}
let speed=hypot(m.x,m.z);if(speed>5&&!m.airborne){if(!j.run)j.run=t;if(!(j.step>t)){dust(a.x,ground,a.z,2);j.step=t+.29}}else if(speed<1&&j.run){dust(a.x,ground,a.z,4);if(t-j.run>4)j.back=t+1;j.run=0}
if(I.ultimate&&v.charge>=100&&!(j.um>t)){j.slammed=false;j.yanked=false;sound('cdn/mr-incredible-becoming-uncanny-phase-one-dim920c5.mp3',null,{gain:1.22,group:'music'});p.umLeft=75;j.um=t+2.68;j.r=r;v.charge=0;j.guard=false;j.press=null;p.spSafe=j.um;j.cars=[];for(let i of [-1,1])j.cars.push([i,part(i<0?12:13,at(a.x,ground,a.z),2.44),part(11,at(a.x,ground,a.z),1.84)]);j.sun=spawn({at:at(a.x+dx*3,a.y+3,a.z+dz*3),color:[.85,.17,64],'light/lamp':{range:17,intensity:580,castShadow:false},passable:true,ends:t+2.52});sound('cdn/sfx-industrial-steel-cable-straining.mp3',p,{gain:.28})}
if(j.um>t&&j.cars){let q=2.68-j.um+t,D=1.47+9*(1-min(1,max(0,q-1.2)/.64)**4),x=a.x-sin(j.r)*5,z=a.z-cos(j.r)*5,f=min(1,q*6,max(.001,(2.44-q)*3));if(j.sun?.at)j.sun.light.lamp.intensity=570*f;for(let [i,o,b] of j.cars){if(!o.at)continue;o.at=at(x+i*D*cos(j.r),ground,z-i*D*sin(j.r));o.size=[f,f,f];o.rotation.y=j.r;if(b.at){let w=.98-.54*min(1,max(0,q-1.2)/.64);b.at=at(a.x+i*w*cos(j.r),a.y+.58,a.z-i*w*sin(j.r));b.rotation=[atan2(1.56,hypot(D-w,5)),j.r-i*atan2(D-w,5),0];b.size=[1,1,hypot(D-w,5,1.56)]}}
if(q+dt*.5>=1.2&&!j.yanked){j.yanked=t;j.kick=t+.09;thud()}
if(q+dt*.5>=1.84&&!j.slammed){j.slammed=t;boom(x,z,12);area(x,z,12,240,true);sound('cdn/sfx-massive-metal-train-crash-steel-crumpling.mp3',p,{gain:.58})}return}
if(I.trick)j.press=t;if(j.press!=null){j.guard=t-j.press>.22;j.r=r;if(!v.spDodge.held){if(!j.guard){j.ram=t+.42;j.victims=new Set();sound('cdn/value.9662719b514800d71feb3c4e04aab53e4c6da6ae43009e4fc002aac56109ceba.mp3',p,{gain:.54})}j.guard=false;j.press=null}}
if(j.ram>t){for(let o of list)if(o.at&&!j.victims.has(o)&&hypot(o.at.x-a.x,o.at.z-a.z,o.at.y-a.y)<2.35){strike(o,47);j.victims.add(o)}let wall=raycast([s,a.x,a.y,a.z],[dx,0,dz],1.4,p);if(wall?.thing)smash(wall.thing,70,dx,dz);return}
if(j.guard)return
if(I.fight&&m.airborne&&!j.drop){j.drop=true;j.tuck=t+.14}
if(I.fight&&!m.airborne&&!(j.end>t||j.rip>t)){j.combo=t-j.end<.76?(j.combo+1)%3:0;j.len=[.39,.42,.58][j.combo];j.end=t+j.len;j.strike=t+j.len*.52;j.r=r;sound('cdn/value.9662719b514800d71feb3c4e04aab53e4c6da6ae43009e4fc002aac56109ceba.mp3',p,{gain:.54})}
if(j.strike&&t>=j.strike){j.strike=0;let x=a.x-1.55*sin(j.r),z=a.z-1.55*cos(j.r);area(x,z,2.34,[23,32,56][j.combo]);if(j.combo===2)boom(x,z,3);gain(3)}
if((I.fire||v.umR.held)&&!(j.rip>t||j.end>t||j.drop)){j.r=r;j.rip=t+.8;j.cast=t+.46;dust(a.x,ground,a.z,6);sound('cdn/value.38fdf7f4af5a8cbca21fe8287a6f5023e6d451c6280e06745b476f096e872b5d.mp3',p,{gain:.59});if(p.parrRig?.handB)part(10,[p.parrRig.handB,0,-.2,0],.46)}
if(j.cast&&t>=j.cast){j.cast=0;let x=dx*cos(k),y=sin(k),z=dz*cos(k),L=raycast([s,c.x,c.y,c.z],[x,y,z],45,p)?.distance||45,O=part(10,at(a.x,a.y+.75,a.z),1.7),l=max(1,hypot(c.x+x*L-a.x,c.y+y*L-O.at.y,c.z+z*L-a.z));(j.shots??=[]).push({O,x:(c.x+x*L-a.x)*35/l,z:(c.z+z*L-a.z)*35/l,y:(c.y+y*L-O.at.y)*35/l+min(4,l*.19)});sound('cdn/value.9662719b514800d71feb3c4e04aab53e4c6da6ae43009e4fc002aac56109ceba.mp3',p,{gain:.54});gain(4)}
for(let q of j.shots||[]){let o=q.O,u=o.at;if(!u||q.done)continue;q.y-=15*dt;let l=hypot(q.x,q.y,q.z),w=raycast([s,u.x,u.y,u.z],[q.x/l,q.y/l,q.z/l],dt*l+.15,p);u.x+=dt*q.x;u.y+=dt*q.y;u.z+=dt*q.z;o.rotation.x+=dt*11;let b=list.find(b=>b.at&&hypot(b.at.x-u.x,b.at.z-u.z,(b.at.y+.69-u.y)*.6)<(b===fish?2:.99));if(b||w){if(b)strike(b,53);else if(w.thing)smash(w.thing,56,dx,dz);dust(u.x,u.y,u.z,12);thud();destroy(o);q.done=true}}if(j.shots)j.shots=j.shots.filter(q=>!q.done&&q.O.at)
}
