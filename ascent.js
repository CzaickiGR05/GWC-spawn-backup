import {squeak} from './cackle'
import {raycast} from 'lib/ray'
import {sound} from './heroMix'
import {foes,realmHit} from './realm'
import {damageCrate,damageShark} from './umRate'
import {rebound} from './rebound'
import {pit} from './sandbank'
const {sin,cos,max,min,hypot}=Math,ping='cdn/sfx-sharp-metallic-impact-ping-and-ring.mp3',swish='cdn/sfx-metal-disc-fast-whoosh.mp3',slam='cdn/sfx-heavy-swing-whoosh-thud.mp3',hiss='cdn/sfx-rocket-flare-hiss.mp3'
function cue(p,name,rate=1,gain=.5){sound(name,p,{rate,gain})}
// Four seconds on a full bar; the same two seconds to recover as the old grip stat.
function latch(p,j,x,z){
 const a=p.at
 if(j.exhausted||j.grip<=.2||j.vault>time.now||j.detach>time.now)return false
 for(const dy of [.18,-.32,.55]){
  const h=raycast([a.space,a.x,a.y+dy,a.z],[x,0,z],1.08,p)
  if(!h||Math.abs(h.ny)>.45||h.thing?.player||h.thing?.motorArt!==undefined)continue
  const len=hypot(h.nx,h.nz),sign=h.nx*x+h.nz*z<0?-1:1
  if(len<.5)continue
  j.dx=h.nx*sign/len;j.dz=h.nz*sign/len;j.wall=true;j.catchUntil=0;j.emEnd=0;j.grip??=4
  p.rotation.y=Math.atan2(-j.dx,-j.dz);cue(p,ping,1.22,.37);return true
 }
 return false
}
export function scramble(p,m,dt,right,forward,jump){let j=p.peak,a=p.at;if(!j)return
 if(j.cook>time.now){m.x=m.z=0;return}
 if(j.vault>time.now){m.x=j.dx*4;m.z=j.dz*4;m.vy=4;return}
 if(!j.wall)return
 if(m.swims||jump||p.plunge){j.wall=false;j.detach=time.now+.28;m.vy=jump?7:0;return}
 const x=j.dx,z=j.dz;p.rotation.y=Math.atan2(-x,-z);j.grip=max(0,(j.grip??4)-dt)
 if(!j.grip){
  j.wall=false;j.exhausted=true;j.catchUntil=j.vault=0
  m.x=-x*2.1;m.z=-z*2.1;m.vy=-2.3
  cue(p,'cdn/sfx-gritty-boot-slip-gravel-skitter-short.mp3',1,.62);return
 }
 const low=raycast([a.space,a.x,a.y-.62,a.z],[x,0,z],1.13,p)?.distance
 const mid=raycast([a.space,a.x,a.y+.12,a.z],[x,0,z],1.13,p)?.distance
 if(low==null&&mid==null){
  j.wall=false;j.detach=time.now+.32
  const floor=raycast([a.space,a.x+x*.68,a.y+.25,a.z+z*.68],[0,-1,0],1.65,p)
  if(floor&&floor.ny>.45){j.vault=time.now+.29;m.vy=4;m.x=x*4;m.z=z*4}
  else m.vy=0
  return
 }
 const press=min(5,max(.3,((mid??low)-.32)*16))
 m.x=x*press-z*right*2;m.z=z*press+x*right*2;m.vy=forward<-.25?-2.7:4.3
 if(j.grip<=1&&j.grip+dt>1)cue(p,ping,1.72,.18)
}
export function trail(p,dt,input,boxes,fish,remove){let v=p.voyage,j=p.peak??={},m=p.motion.move,a=p.at,t=time.now,r=p.strikeYaw??mainCamera.rotation.y,k=mainCamera.rotation.x,x=-sin(r),z=-cos(r),list=[...foes()].filter(o=>o.at?.space===a.space&&!o.valeDead&&o.jewel!==18&&o.jewel!==19&&o.jewel<=22),particles=j.parts??=[],shots=j.shots??=[]
if(a.space===1){for(let b of boxes)if(b.t?.at)list.push(b.t);if(fish)list.push(fish)}
function dist(o,b){return hypot(o.at.x-b.x,o.at.y+(o.jewel!==undefined?.86:0)-b.y,o.at.z-b.z)}
function burst(b,n,um=false){for(let i=0;i<n;i++){let h=i*2.4,d=um?13+i%10:2+i%4;particles.push({u:spawn({summitPart:um?14+i%2:16,passable:true,at:[a.space,b.x,b.y-.42,b.z],ends:t+(um?.74:.39)}),x:sin(h)*d,y:2+i%7,z:cos(h)*d})}}
function strike(b,d,n,um=false,heavy=false){for(let o of [...list,...near([a.space,b.x,b.y,b.z],d,'motorArt')]){if(!o.at||dist(o,b)>d)continue;let box=boxes.find(q=>q.t===o),u=o.at,dx=u.x-a.x,dz=u.z-a.z,l=hypot(dx,dz)||1
if(box){if(damageCrate(v,box,n,um)<=0){remove(o);box.t=null;box.resp=12}}else if(o===fish){damageShark(v,max(0,v.boss-(um?v.boss<=5?v.boss:min(15,v.boss-1):n/10)),um);o.white.pain=1}else if(o.jewel!==undefined){if((heavy||um)&&o.jewel!==22){if(um){o.silkAir={start:t,span:.68,height:2.15};(j.sizzle??=[]).push({o,next:t+.41,left:3})}let D=um?4:.85;if(!raycast([a.space,u.x,u.y+.65,u.z],[dx/l,0,dz/l],D,p)){u.x+=D*dx/l;u.z+=D*dz/l}}realmHit(p,u.x,u.y,u.z,3,n,true,um,false,o)}else rebound(p,{thing:o,x:b.x,y:b.y,z:b.z,nx:-x,ny:0,nz:-z},[x,0,z],um);p.impactTime=t-.17;cue(p,slam);if(!um)burst(b,5)}}
j.parts=particles.filter(w=>{let b=w.u.at;if(!b||w.u.ends<=t)return false;b.x+=dt*w.x;b.y+=dt*(w.y-=dt*14);b.z+=dt*w.z;return true});particles=j.parts
if(j.sizzle)j.sizzle=j.sizzle.filter(w=>{let o=w.o,b=o.at;if(!b||o.valeDead||b.space!==a.space)return false;if(t>=w.next){realmHit(p,b.x,b.y,b.z,1,8,false,true,false,o);w.left--;w.next=t+.38}return w.left>0})
if(j.chips){burst(a,19);j.chips=false}
j.grip??=4
if(p.plunge){j.wall=false;j.catchUntil=j.vault=0}
if(!j.wall&&m.stands&&!m.airborne&&!m.swims&&j.grip<4){
 j.grip=min(4,j.grip+dt*2);j.exhausted=false
 if(j.grip===4)j.fullUntil=t+.42
}
j.pitch=k
if(input.ultimate&&v.charge>=100&&!j.cook){j.cook=t+4;j.wall=false;j.hit=j.end=j.emEnd=0;v.charge=0;p.umLeft=75;j.stage=0;squeak(0);j.orient=mainCamera.rotation.y;cue(p,swish,2.4);cue(p,'cdn/sfx-metal-walkway-rattles.mp3',2.1,.3)}
if(j.cook){let u=4+t-j.cook,h=j.orient-1.22*min(1,u*3,(4-u)*3),b={x:a.x-.71*sin(h),y:a.y-.48,z:a.z-.71*cos(h)},clank='cdn/sfx-heavy-hydraulic-metal-clank.mp3'
p.rotation.y=j.orient;function vapor(y,size,life=.45){spawn({at:[a.space,b.x,b.y+y,b.z],passable:true,color:[.72,.29,315],'fx/emit':{mist:5*size,glow:size*1.4,out:size,push:[0,2,0],lasts:life},ends:t+.16})}
if(u>.26&&!j.stage){j.stage=1;cue(p,clank,1.4)}
if(u>=.8&&j.stage===1){j.stage=2;cue(p,'cdn/sfx-sharp-single-small-plunk-splash.mp3',.78);cue(p,hiss,.87);cue(p,'cdn/sfx-underwater-bubbles.mp3',1.62);cue(p,'cdn/sfx-metal-walkway-rattles.mp3',1.6);vapor(.12,1)}
if(u>.8&&u<2.2&&!(j.burn>t)){j.burn=t+.067;for(let i of [-1,1]){let w=spawn({summitPart:22,at:[a.space,b.x+.09*i,b.y-.29,b.z],size:[1,3,1],passable:true,ends:t+.16});particles.push({u:w,x:sin(t*33),y:2.2,z:cos(t*39)})}}
if(u>1.63&&j.stage===2){j.stage=3;cue(p,'cdn/sfx-thunder-rolling-through-a-stone-temple.mp3',1.65,.41)}
if(u>=.8&&u<2.2&&!(j.tick>t)){cue(p,ping,.7+u*.61,.16);j.tick=t+.123;vapor(.05,.37);let w=spawn({summitPart:12,at:[a.space,b.x+.13*sin(t*16),b.y,b.z],size:[.15,.15,.15],passable:true,ends:t+.51});particles.push({u:w,x:sin(t*14),y:5,z:cos(t*14)})}
if(u>=2.2&&j.stage===3){j.stage=4;squeak(1);burst(b,95,true);strike(b,6,150,true);cue(p,'cdn/sfx-heavy-explosion.mp3',.86);cue(p,swish,.48);for(let i=0;i<12;i++){let h=i*2.4;spawn({at:[a.space,b.x+sin(h)*1.4,b.y,b.z+cos(h)*1.4],passable:true,color:[.78,.25,i%2?331:290],'fx/emit':{mist:18,smoke:4,glow:3,out:4,push:[sin(h)*7,4,cos(h)*7],lasts:.84},ends:t+.36})}page.moment('Cooking a Cursed Skull',4,2)}
if(u>=3.2&&j.stage===4){j.stage=5;squeak(2);cue(p,hiss,1.88,.25);vapor(.1,.7);cue(p,clank,2.1,.28)}if(u>=4){j.cook=0;j.packed=true}}
else if(!p.plunge){if(input.trick&&!m.swims){
 if(j.wall){j.wall=false;j.detach=t+.24;j.catchUntil=0;m.vy=0}
 else if(!j.exhausted&&!latch(p,j,x,z)&&j.grip>.2){
  j.catchUntil=t+.62
  if(!m.airborne){m.vy=13;cue(p,ping,1.7);burst(a,8);spawn({summitPart:8,at:[a.space,a.x,a.y-.63,a.z],passable:true,ends:t+.42})}
 }
}else if(!j.wall&&!m.swims&&(v.spDodge.held||p.touchDash)&&j.catchUntil>t)latch(p,j,x,z)
if(input.fight)j.buffer=t+.32
if(j.buffer>t&&!(j.end>t)){j.combo=j.end>t-.68?(j.combo+1)%3:0;j.len=[.29,.38,.59][j.combo];j.end=t+j.len;j.hit=t+j.len*.52;j.buffer=j.emEnd=0;p.rotation.y=j.yaw=r;cue(p,swish,1.53-.35*j.combo)}
if(j.hit&&t>=j.hit){j.hit=0;strike({x:a.x-sin(j.yaw)*1.28,y:a.y,z:a.z-cos(j.yaw)*1.28},j.combo===1?2.42:1.81,[23,32,59][j.combo],false,j.combo===2)}
if((input.fire||v.umR.held)&&!v.umL.held&&!(j.cast>t-.48)&&!(j.end>t)){p.rotation.y=r;j.cast=t+.26;j.aim=t+.72;let D=[x*cos(k),sin(k),z*cos(k)],c=mainCamera.at,h=raycast(c,D,62,p),d=h?.distance||62,u=spawn({summitPart:10,at:[a.space,a.x-z*.32+x*.46,a.y+.18,a.z+x*.32+z*.46],rotation:[k,r,0],passable:true,color:[.79,.21,34],'fx/emit':{fire:3,smoke:1,glow:2,out:.16,lasts:.4},ends:t+3}),b=u.at,X=c.x+D[0]*d-b.x,Y=c.y+D[1]*d-b.y,Z=c.z+D[2]*d-b.z,s=33/max(.1,hypot(X,Y,Z));shots.push({u,x:X*s,y:Y*s+5/s,z:Z*s});cue(p,hiss,1.5)}}
j.shots=shots.filter(w=>{let b=w.u.at;if(!b||b.space!==a.space||w.u.ends<=t)return false;w.y-=dt*10;let l=hypot(w.x,w.y,w.z),D=[w.x/l,w.y/l,w.z/l],h=raycast([a.space,b.x,b.y,b.z],D,l*dt,p),d=h?.distance??l*dt;b.x+=D[0]*d;b.y+=D[1]*d;b.z+=D[2]*d;if(h||list.some(o=>o.at&&dist(o,b)<1)){if(h)pit(h,.18,a.space);strike(b,1.65,44);cue(p,ping,.81);w.u.ends=t+.14;return false}return true})}
