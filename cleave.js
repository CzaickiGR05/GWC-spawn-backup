import {pit} from "./sandbank"
import {bubbles} from './pearl'
import {damageCrate,damageShark} from './umRate'
import {sound} from './heroMix'
import {raycast} from 'lib/ray'
import {foes,realmHit} from './realm'
import {sting} from './friday'
import {rebound} from './rebound'
const {min,max,sin,cos,hypot}=Math
export function cleave(p,dt,input,boxes,fish,remove){let v=p.voyage,t=time.now,a=p.at,j=p.slash||(p.slash={}),r=p.strikeYaw??mainCamera.rotation.y,x=-sin(r),z=-cos(r),list=(a.space===4||a.space===7||a.space===21&&!p.voyage.story&&p.voyage.destination===10)?[...foes()].filter(u=>u.at&&!u.valeDead&&u.jewel!==18&&u.jewel!==19&&u.jewel<=22):a.space===1?boxes.map(b=>b.t).filter(Boolean):[];if(fish)list.push(fish)
const wet=p.motion.move.swims,drag=wet?mainCamera.eye.waterDrag.value:1
if(wet&&!(j.air>t)){j.air=t+.45+.33*sin(t*3);bubbles(a,4,.78)}
function dist(u,q=a){return hypot(u.at.x-q.x,u.at.y-q.y,u.at.z-q.z)}
function strike(q,d,n,force,um=false){for(let u of [...list,...near([a.space,q.x,q.y,q.z],d,'motorArt')]){if(!u.at||dist(u,q)>d)continue;let b=boxes.find(b=>b.t===u);if(b){if(damageCrate(v,b,n,um)<=0){remove(u);b.t=null;b.resp=12}}else if(u===fish){damageShark(v,v.boss-(um?v.boss<=5?v.boss:min(15,v.boss-1):min(v.boss,n/10)),um);u.white.pain=1}else if(u.jewel!==undefined){let l=u.at;realmHit(p,l.x,l.y,l.z,3,n,true,um,false,u);if(u.at&&!u.valeDead&&u.jewel!==22&&!u.crimeAuto){u.silkStop=t+(force>3?1.4:.47);u.valeWind=0;u.at.x+=force*x;u.at.z+=force*z;if(force>3)u.rotation.x=1.45}}else rebound(p,{thing:u,x:q.x,y:q.y,z:q.z,nx:-x,ny:0,nz:-z},[x,0,z],um);;;p.impactTime=t-.17;sound('cdn/sfx-heavy-swing-whoosh-thud.mp3',p)}}
function jump(d){let u=list.filter(o=>dist(o)<d+1&&(o.at.x-a.x)*x+(o.at.z-a.z)*z>dist(o)*.77).sort((b,c)=>dist(b)-dist(c))[0];if(u){let dx=u.at.x-a.x,dz=u.at.z-a.z,l=hypot(dx,dz)||1;x=dx/l;z=dz/l;d=max(0,l-1.35);r=Math.atan2(-x,-z)}p.rotation.y=r;j.dest=[a.x+x*d,a.z+z*d]}
if(input.ultimate&&v.charge>=100&&!(v.jBag>t)){jump(3);v.charge=0;p.umLeft=75;v.jBag=t+1.98;j.slam=0;p.spSafe=t+2.2;j.yaw=r;sound('cdn/sfx-heavy-cloth-flap.mp3',p)}
if(j.slam!=null){p.rotation.y=j.yaw;x=-sin(j.yaw);z=-cos(j.yaw);let age=1.98-v.jBag+t;for(let u of list)if(u.jewel!==undefined&&u.jewel!==22&&!u.crimeAuto&&dist(u)<3&&!u.baggedUntil){u.baggedUntil=v.jBag;u.at.x=a.x+x;u.at.z=a.z+z;u.savedScale=u.size.x;u.size=[.001,.001,.001]}if(age>1.59&&j.slam===2)for(let u of list)if(u.savedScale){let s=u.savedScale;u.size=[s,s,s];u.savedScale=u.baggedUntil=0}if(age>=.24&&a.space===4&&!(j.pine>t)){j.pine=t+2;spawn({hockey:11,passable:true,ends:t+2,at:[4,a.x-2.18*sin(j.yaw),a.y-.95,a.z-2.18*cos(j.yaw)]})}if(age<.24){a.x+=(j.dest[0]-a.x)*min(1,dt*19);a.z+=(j.dest[1]-a.z)*min(1,dt*19)}if(age>.28+.66*j.slam){j.slam++;p.impactTime=t;sound('cdn/sfx-heavy-ground-slam.mp3',p);for(let i=1;i<7;i++)spawn({oscorp:17,passable:true,at:[a.space,a.x+x,a.y-.79,a.z+z],size:[i*2,i*2,i*2],ends:t+i*.056});if(j.slam===3){strike(a,9,999,10,true);j.slam=null}}return}
function surge(count){for(let i=0;i<count;i++){let h=i*2.4,d=.15+.7*((i*17)%31)/31;bubbles({space:a.space,x:a.x+d*cos(h),y:a.y-.62+1.6*((i*13)%29)/29,z:a.z+d*sin(h)},3)}}
if(j.foam&&v.jMorph<=t){if(wet)surge(32);j.foam=null}if(input.trick&&!(j.cd>t)){jump(11);j.foam=wet?{x:a.x,z:a.z}:null;if(wet)surge(24);v.jMorph=t+.28;j.cd=t+1.65;p.spSafe=t+.88;sound(sting,p)}if(v.jMorph>t){let f=min(1,dt/max(.01,v.jMorph-t));a.x+=(j.dest[0]-a.x)*f;a.z+=(j.dest[1]-a.z)*f;if(j.foam){let b=j.foam,dx=a.x-b.x,dz=a.z-b.z,len=hypot(dx,dz);while(len>.28){b.x+=.28*dx/len;b.z+=.28*dz/len;len-=.28;for(let i=0;i<2;i++)bubbles({space:a.space,x:b.x+.32*sin(b.z*5+i*3),y:a.y+.63*cos(b.x*7+b.z*6+i*3),z:b.z+.32*cos(b.x*4+i*3)},3)}if(f===1){surge(32);j.foam=null}}else for(let i=0;i<3;i++)spawn({hockey:10,passable:true,at:[a.space,a.x+.2*sin(t*62+i),a.y+i*.48-.55,a.z],ends:t+.095,'fx/emit':{smoke:3,out:2,lasts:.5}});return}
if(p.shoulder)p.rotation.y=r;if(input.fight)j.queue=true;if(j.queue&&v.jSwing<=t){j.queue=false;v.jCombo=v.jSwing>t-.8?(v.jCombo+1)%3:0;p.swingDrag=drag;v.jSwing=t+.65*drag;j.hit=t+.33*drag;p.rotation.y=r;v.jUntil=0;sound('cdn/sfx-metal-disc-fast-whoosh.mp3',p,{gain:wet?.45:1,rate:1/drag})}if(j.hit&&j.hit<=t){if(wet)bubbles({space:a.space,x:a.x+x,y:a.y,z:a.z+z},9);strike({x:a.x+x,y:a.y,z:a.z+z},2.55,[22,26,72][v.jCombo],[0,.66,5][v.jCombo]);;;j.hit=0}
if(input.fire&&v.jThrow<=t&&v.jSwing<=t){p.throwDrag=drag;v.jThrow=t+.48*drag;v.jUntil=0;p.rotation.y=r;j.release=t+.18*drag;sound('cdn/sfx-metal-disc-fast-whoosh.mp3',p,{gain:wet?.45:1,rate:1/drag})}if(j.release&&t>=j.release){j.release=0;let k=mainCamera.rotation.x,h=raycast(mainCamera.at,[x*cos(k),sin(k),z*cos(k)],62,p),d=h?.distance||62,b=mainCamera.at;if(wet){
 let q=spawn({hockey:7,passable:true,at:[a.space,a.x+x*.62,a.y+.55,a.z+z*.62],rotation:[k,r,0],size:[.57,.57,.57],ends:t+2.1})
 ;(j.darts??=[]).push({q,dx:x*cos(k)*23,dy:sin(k)*23,dz:z*cos(k)*23,next:0});bubbles(q.at,7)
 }else{if(h)pit(h,.18,a.space);j.knife=spawn({hockey:7,passable:true,at:[a.space,a.x+x,a.y+.62,a.z+z],rotation:[k,r,0],size:[.57,.57,.57],ends:t+1});j.goal=[b.x+x*cos(k)*d,b.y+sin(k)*d,b.z+z*cos(k)*d];}}
 if(j.darts)j.darts=j.darts.filter(u=>{
 const b=u.q.at;if(!b||b.space!==a.space)return false
 let slow=Math.exp(-dt*drag*.94);u.dx*=slow;u.dy=u.dy*slow-dt*5;u.dz*=slow
 let speed=hypot(u.dx,u.dy,u.dz),dir=[u.dx/speed,u.dy/speed,u.dz/speed],hit=raycast([b.space,b.x,b.y,b.z],dir,speed*dt,p),d=hit?.distance??speed*dt
 b.x+=dir[0]*d;b.y+=dir[1]*d;b.z+=dir[2]*d;u.q.rotation.x=Math.atan2(u.dy,hypot(u.dx,u.dz))
 if(t>u.next){u.next=t+.046;bubbles(b,2)}
 if(hit||list.some(o=>o.at&&dist(o,b)<1.4)){strike(b,2,32,4);bubbles(b,6);u.q.ends=t+.32;return false}return true})
 let b=j.knife?.at;if(b){let [X,Y,Z]=j.goal,f=min(1,dt*81/(hypot(X-b.x,Y-b.y,Z-b.z)||1));b.x+=(X-b.x)*f;b.y+=(Y-b.y)*f;b.z+=(Z-b.z)*f;if(f===1||list.some(u=>u.at&&dist(u,b)<1.62)){strike(b,2,32,4);j.knife.ends=t+.34;j.knife=null}}}
