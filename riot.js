import {collapse,tumble} from "./yardFalls"
import {yardSound} from "./yardSound"
import {earnUM} from './umRate'
import {sound} from './heroMix'
import {hurt} from './trauma'
import {raycast} from 'lib/ray'
export const schema='bool',local=true
const {hypot,sin,cos,min,max}=Math, gang=[],taunts=['cdn/value.cc1b55fd99e349bf5ccefe08624a4c499d089adde39e028eb0eac55fb3af811f.mp3','cdn/value.8a9192478e74612900f226609e71094dd5cc48beb4559bf36f902e5c756ed9af.mp3','cdn/value.13e5468021cd7a1d53f4554f5cf14c8d8e67e84e0b84ac127723c2f890393654.mp3'],pain=['cdn/sfx-man-short-punched-in-stomach-grunt.mp3','cdn/sfx-male-rough-pain-yelp.mp3','cdn/sfx-male-knockout-low-groan.mp3','cdn/sfx-man-heavy-last-breath-collapse.mp3']
let yardBark
export function mob(){return gang.filter(o=>o.at&&!o.valeDead)}
function remove(o){for(let b of o.parts)destroy(b);if(o.at)destroy(o);gang.splice(gang.indexOf(o),1)}
function enter(p,i){const c=mainCamera,a=p.at
if(!c?.eye||c.at.space!==7||a.space!==7||p.voyage.destination!==3)return
// Place the whole body behind the camera plane, even on ultrawide displays.
const yaw=c.rotation.y,fx=-sin(yaw),fz=-cos(yaw)
let r,x,z,hit
for(let k=0;k<12;k++){
 r=yaw+Math.PI+1.14*sin(i*2.4+k*1.74+time.now*.8)
 let D=14+(i*7+k*3)%23
 x=a.x-sin(r)*D;z=a.z-cos(r)*D
 if((x-c.at.x)*fx+(z-c.at.z)*fz> -2.8||gang.some(g=>g.at&&hypot(g.at.x-x,g.at.z-z)<1.03))continue
 let floor=raycast([mainCamera.at.space,x,110,z],[0,-1,0],110,p)
 if(!floor||Math.abs(floor.y-.31)>.13)continue
 const floorY=floor.y
 let wall=raycast([mainCamera.at.space,a.x,a.y+.2,a.z],[-sin(r),0,-cos(r)],D,p)
 if(wall&&wall.distance<D-.1)continue
 hit={y:floorY};break
}
if(!hit)return
let o=spawn({at:[mainCamera.at.space,x,hit.y+.01,z],rotation:[0,r+Math.PI,0],size:[1,1,1],passable:true,jewel:20,riot:true});gang.push(o);o.floorY=o.at.y;o.groundVerified=true;o.parts=[];o.valeHP=64;o.valeNext=time.now+1;o.phase=i;o.slot=i;o.valeWind=0
function part(k,t,x,y){let b=spawn({convict:k+i%3*5,at:[t,x,y,0],passable:true,rotation:[0,0,0]});o.parts.push(b);return b}
part(0,o,0,0);for(let s of [-1,1]){part(2,part(1,o,s*.291,1.404),0,-.335);part(4,part(3,o,s*.13,.89),0,-.424)}}
// Keep one readout per victim, even across overlapping explosions.
let labels=[]
function showHit(p,o,n,dead,t){
 const a=o.at,dist=g=>hypot(g.at.x-p.at.x,g.at.y+.9-p.at.y,g.at.z-p.at.z)
 labels=labels.filter(e=>{if(e.until<=t)return false;if(e.o===o||!e.o.at){destroy(e.tag);return false}return true})
 if(labels.length>=3){labels.sort((l,r)=>dist(l.o)-dist(r.o));if(dist(o)>=dist(labels[2].o))return;destroy(labels.pop().tag)}
 const tag=spawn({at:[mainCamera.at.space,a.x,a.y+2,a.z],ends:t+.53,text:dead?(n>45?'DOWN':'KO'):'−'+Math.round(n),style:'font:900 30px Arial;color:#fff2bf;text-shadow:0 2px 4px #000;'})
 labels.push({o,tag,until:t+.53})
}
export function wound(p,X,Y,Z,R,N,strong,um,only){let hit=false,t=time.now;const reach=R+.32;for(let o of gang){if(o.valeDead||!o.at)continue;let a=o.at;if(only){if(only!==o)continue}else{let dx=a.x-X;if(dx>reach||dx< -reach)continue;let dz=a.z-Z,d2=dx*dx+dz*dz;if(d2>reach*reach)continue;let dy=max(0,Math.abs(a.y+.91-Y)-.76);if(d2+dy*dy>reach*reach)continue;}if(!(N>0))continue;hit=true;let n=Math.max(1,N);o.valeHP-=n;o.hitAt=t;o.valeWind=0;o.valeNext=t+.66;o.punch=0;let dead=o.valeHP<=0;if(dead){o.valeDead=true;o.fall=t;p.riotCount=(p.riotCount||0)+1;if(p.riotCount===10)page.moment('Ten down at Ryker’s',8,2)}
p.enemyHitAt=time.now;p.riotDamage=(p.riotDamage||0)+n;if(!um)earnUM(p.voyage,min(6,n*.19));if(dead||!(o.grunt>t)){if(dead){o.airStart=o.at.y-o.floorY;collapse(o,n>45)}else sound(pain[(n>45||Math.random()>.55?1:0)],o,{gain:.83,rate:.83+Math.random()*.34});o.grunt=t+.33;showHit(p,o,n,dead,t)}}
return hit}
export function aimMob(p){let c=mainCamera,a=c.at,r=c.rotation.y,k=c.rotation.x,best=Infinity,out;for(let o of mob()){let x=o.at.x-a.x,y=o.at.y+1-a.y,z=o.at.z-a.z,l=hypot(x,y,z),dot=(y*sin(k)-(x*sin(r)+z*cos(r))*cos(k))/l,d=l*(1-dot);if(l<85&&dot>.92&&d<best){best=d;out=o}}return out}
export function step(dt){for(let p of having('player','voyage'))if(p.player===me){let v=p.voyage,a=p.at,t=time.now;const cap=250
const onIsland=v.inGame&&v.destination===3&&a.space===7&&Math.abs(a.x+2280)<=272&&Math.abs(a.z+930)<=201&&v.hp>0
if(!onIsland){
 yardBark?.stop(.025);yardBark=null;yardSound(p,false,dt)
 while(gang.length)remove(gang[0]);p.riotActive=false;continue
}
yardSound(p,true,dt);if(v.mode!==3||p.fittingRoom||v.seat||p.fallState)return
if(p.walk.move.forward||p.walk.move.right||v.fire.held||v.fight.held||v.ultimate.pressed||v.umR.held)p.riotActive=true
if(gang.length<cap&&!(p.nextCon>t)){for(let j=0;j<4&&gang.length<cap;j++)enter(p,(p.conId=(p.conId||0)+1)%250);p.nextCon=t+.095}
let live=mob().filter(o=>!(o.silkStop>t||o.baggedUntil>t||o.hitAt>t-.35)),dist=o=>hypot(o.at.x-a.x,o.at.z-a.z);live.sort((a,b)=>dist(a)-dist(b));let active=live.filter(o=>o.valeWind>0||o.punch>t)
for(let o of live)if(active.length<2&&!active.includes(o)&&!(o.valeNext>t)&&!(p.riotRest>t))active.push(o)
if(mainCamera.at.space===7&&live.length&&p.riotActive&&!(p.barkAt>t)){let i=p.riotVoice=(1+(p.riotVoice||0))%3;yardBark=sound(taunts[i],live[0],{group:'voice',gain:1.1});p.barkAt=t+5+Math.random()*4}
const cells=new Map(),cell=(x,z)=>Math.floor(x/1.1)*8192+Math.floor(z/1.1)
for(let o of live){const id=cell(o.at.x,o.at.z);let list=cells.get(id);if(!list)cells.set(id,list=[]);list.push(o);o.inMob=t}
const offsets=[-8193,-8192,-8191,-1,0,1,8191,8192,8193]
for(let o of [...gang]){let b=o.at;if(!b||dist(o)>85||(!o.silkAir&&!o.valeDead&&o.floorY>1.5)||o.fall<t-2.1){remove(o);continue}let D=dist(o)||.01,r=Math.atan2(b.x-a.x,b.z-a.z),ready=active.includes(o),down=o.valeDead,stun=o.inMob!==t,walk=0
let tin=p.scav?.decoy;if(tin?.until>t&&hypot(b.x-tin.x,b.z-tin.z)<10){r=Math.atan2(b.x-tin.x,b.z-tin.z);D=hypot(b.x-tin.x,b.z-tin.z);ready=false;o.valeWind=0;o.punch=0}if(o.qBlind>t)stun=true;if(stun){o.valeWind=0;o.punch=0;}if(!down){o.rotation.y=r;if(o.silkAir){let q=o.silkAir,u=(t-q.start)/q.span;b.y=o.floorY+q.height*sin(Math.PI*min(1,u));if(u>=1)o.silkAir=null}
if(!o.silkAir&&!o.baggedUntil&&!o.groundVerified){
 const ground=raycast([mainCamera.at.space,b.x,b.y+.45,b.z],[0,-1,0],5,p)
 if(ground){b.y=o.floorY=ground.y+.01;o.groundVerified=true}
}
if(!stun&&p.riotActive){let gap=ready?1.21:2.95+Math.sqrt(o.slot/250)*6.9,step=min(4.7,max(-2,(D-gap)*4)),side=ready?0:1.28*sin(t*.66+o.slot);let dx=-sin(r)*step+cos(r)*side,dz=-cos(r)*step-sin(r)*side;const bin=cell(b.x,b.z);for(let offset of offsets){let around=cells.get(bin+offset);if(!around)continue;for(let u of around)if(u!==o){let x=b.x-u.at.x,z=b.z-u.at.z,L=hypot(x,z)||.001;if(L<.94){dx+=x/L*(.94-L)*8;dz+=z/L*(.94-L)*8}}}
walk=min(1,hypot(dx,dz)*.48);if(walk>.02&&!o.valeWind&&!o.silkAir){let x=b.x+dx*dt,z=b.z+dz*dt
 if(!(o.floorCheck>t)){let f=raycast([mainCamera.at.space,x,b.y+.55,z],[0,-1,0],1.25,p);o.floorCheck=t+.085+.012*(o.slot%6);o.canStep=!!f&&Math.abs(f.y-.31)<.16;if(o.canStep)b.y=o.floorY=f.y+.01}
 if(o.canStep){b.x=x;b.z=z}}
if(!ready||Math.abs(b.y+.9-a.y)>=1.24)o.valeWind=0;else if(o.valeWind&&t>=o.valeWind){let heavy=o.heavy
 o.punch=t+(heavy?.49:.21);o.valeWind=0;o.valeNext=t+(heavy?3.1:1.6);p.riotRest=t+(heavy?1.4:.85)
 if(D<(heavy?2.32:1.94)&&Math.abs(b.y+.9-a.y)<1.24){
 hurt(p,heavy?11:4,heavy?'HEAVY BLOW':'QUICK JAB',-sin(r),-cos(r),heavy?.34:.14)
 sound(heavy?'cdn/sfx-heavy-armor-ground-impact.mp3':'cdn/sfx-heavy-swing-whoosh-thud.mp3',p,{rate:heavy?.82:1.33,gain:.9})}
 else sound('cdn/sfx-heavy-swing-whoosh-thud.mp3',o,{gain:.18,rate:1.25})
 }else if(!o.valeWind&&D<1.85&&t>o.valeNext){
 o.heavy=Math.random()<.37;o.lead=Math.random()<.5?0:1;o.valeWind=t+(o.heavy?.98:.31)
 if(o.heavy)sound(pain[1],o,{gain:.44,rate:.69})
 }}
}else{tumble(o,t);continue}
let hit=max(0,1-(t-(o.hitAt??-5))*4);o.phase+=dt*10;if(!ready&&!down&&!hit&&o.poseNext>t)continue;o.poseNext=t+1/30;let swing=sin(o.phase)*walk,punch=max(0,(o.punch||0)-t)/(o.heavy?.49:.21)
 let wind=o.valeWind?min(1,1-(o.valeWind-t)/(o.heavy?.98:.31)):0,raise=min(1,wind*2.5),strike=min(1,punch*2),slam=o.heavy&&!down
 o.parts[0].rotation.x=.22*hit+.08*(!down)+(slam?-.26*raise+.44*strike:.13*strike)
 o.parts[0].rotation.y=slam?0:(o.lead?1:-1)*(.36*raise-.32*strike)
 for(let i=0;i<2;i++){let j=1+4*i,k=i?1:-1,s=k*swing,lead=i===o.lead
 let angle=.66+.34*s,elbow=1.25
 if(slam){angle+=1.96*raise+.42*strike;elbow-=.86*strike+.33*raise}
 else if(lead){angle+=.93*strike-.47*raise;elbow-=1.19*strike}
 o.parts[j].rotation.x=down?.22:angle;o.parts[j].rotation.z=k*(.2+.24*hit);o.parts[j+1].rotation.x=down?.14:elbow;o.parts[j+2].rotation.x=.66*s+.12;o.parts[j+3].rotation.x=-.16-.69*max(0,-s)}}}}
export function prisonRay(a,d,limit){let best=null;for(let u of mob()){let x=u.at.x-a.x,y=u.at.y+1.06-a.y,z=u.at.z-a.z,l=x*d[0]+y*d[1]+z*d[2];if(l>1&&l<limit&&hypot(x-l*d[0],max(0,Math.abs(y-l*d[1])-.68),z-l*d[2])<.84){best={distance:l,thing:u,nx:-d[0],ny:-d[1],nz:-d[2],x:a.x+d[0]*l,y:a.y+d[1]*l,z:a.z+d[2]*l};limit=l}}return best}
