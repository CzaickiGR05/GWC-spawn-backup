import {sound} from 'lib/sound'
import {raycast} from 'lib/ray'
import {submit,landed} from './principal'
import {L} from './wishVoice'
import {damageCrate,damageShark} from './umRate'
import {realmHit,foes} from './realm'
import {smash} from './fracture'
const {min,max,sin,cos,hypot,atan2}=Math
export function devotion(p,dt,input,boxes,fish,remove){let v=p.voyage,a=p.at,m=p.motion.move,j=p.wish??={},t=time.now,r=mainCamera.rotation.y,k=mainCamera.rotation.x,s=a.space,c=mainCamera.at,dx=-sin(r)*cos(k),dy=sin(k),dz=-cos(r)*cos(k),dist=b=>hypot(b.at.x-a.x,b.at.y-a.y,b.at.z-a.z),list=[...foes(),...boxes.map(b=>b.t),fish].filter(b=>b?.at&&b.at.space===s&&!b.valeDead).sort((a,b)=>dist(a)-dist(b))
function cue(n){sound(['cdn/sfx-heavy-swing-whoosh-thud.mp3','cdn/sfx-heavy-brick-cracking-and-stone-shattering.mp3','cdn/sfx-dark-ghostly-string-pluck.mp3','cdn/sfx-fast-whoosh.mp3'][n],p,{gain:.66})}
function gain(n){v.charge=min(100,v.charge+n)}
function hit(b,n,um=false){if(!b?.at)return;let o=boxes.find(x=>x.t===b),u=b.at;if(b===fish){damageShark(v,um?v.boss<=5?0:max(1,v.boss-15):max(0,v.boss-n/8),um);b.white.pain=1}else if(o){if(damageCrate(v,o,n,um)<=0){remove(b);o.t=null;o.resp=12}}else realmHit(p,u.x,u.y+.65,u.z,2,n,true,um,false,b);landed(p);if(!um)gain(10);if(b===j.target&&(!b.at||b.valeDead||b.valeHP<=0||o&&!o.t||b.guardBroken)){v.hp=min(100,v.hp+20);j.until=0}}
function ring(R){j.ring=spawn({nightCut:15,at:[s,a.x,a.y-.78,a.z],passable:true,ends:t+.31});j.R=R}
if(j.ring?.at){let x=j.R*(1-(j.ring.ends-t)/.31);j.ring.size=[x,1,x]}
let lock,best=2,far=raycast([s,c.x,c.y,c.z],[dx,dy,dz],62,p)?.distance||62
for(let b of list){let x=b.at.x-c.x,y=b.at.y+.88-c.y,z=b.at.z-c.z,d=x*dx+y*dy+z*dz,miss=hypot(x-d*dx,y-d*dy,z-d*dz);if(d>0&&d<=far+1&&miss/d<best){best=miss/d;lock=b}}
if(input.trick&&!(j.cd>t)&&lock&&best<.38){j.target=lock;j.until=t+8;j.cd=t+12;j.snap=t+.45;v.hp-=min(6,max(0,v.hp-10));gain(22);cue(2)}
v.cool=max(0,(j.cd||0)-t)
if(j.until>t&&j.target?.at&&j.target.at.space===s){let b=j.target.at,x=b.x-a.x,y=b.y+.55-a.y,z=b.z-a.z,d=hypot(x,y,z);if(m.x*x+m.z*z>1&&hypot(m.x,m.z)<8){m.x+=x*dt*21/d;m.z+=z*dt*21/d}if(!(j.beam>t)){j.beam=t+.034;spawn({nightCut:14,at:[s,a.x,a.y+.3,a.z],rotation:[atan2(y-.3,hypot(x,z)),atan2(-x,-z),0],size:[1,1,d],passable:true,ends:t+.06})}}else j.until=0
if(input.ultimate&&v.charge>=100&&!(j.um>t)){j.um=t+1.72;j.count=0;v.charge=0;j.grab=list.find(b=>b.riot&&dist(b)<5);j.angle=j.grab?atan2(a.x-j.grab.at.x,a.z-j.grab.at.z):r;p.spSafe=j.um;submit(p,23,'emote','brick',[L[16]])}
if(j.um>t){let f=j.um-t,b=j.grab,x=-sin(j.angle),z=-cos(j.angle);p.rotation.y=j.angle;let drive=f>1.32&&(!b?.at||dist(b)>1.25)?10:0;m.x=x*drive;m.z=z*drive
if(b?.at&&f<1.32&&f>.24){let l=.97-.35*Math.pow(max(0,cos((f-.24)*15.708)),3);b.silkStop=t+.5;b.valeNext=t+1;b.at.x=a.x+x*l;b.at.z=a.z+z*l;b.rotation.x=-(1-l)*1.13;b.rotation.y=j.angle+3.14}
if(f<=1.04-.4*j.count&&j.count<3){j.count++;let final=j.count===3;cue(final?1:0);j.punch=t+.135;p.shotAt=t;ring(final?4:1.6);if(b?.at)b.rotation.x=0
for(let u of list)if(dist(u)<(final?4:2.6)){u.silkStop=t+.48;u.valeNext=t+.7;if(final)hit(u,155,true);else if(u.riot)hit(u,9,true)}
for(let i=0;i<2;i++)spawn({at:[s,a.x+(i?1:-1),a.y+1,a.z],color:i?[.8,.17,55]:[.8,.16,186],passable:true,'fx/emit':{glow:9,smoke:.23,lasts:.3},ends:t+.16})
if(final){if(b?.at&&b.riot){b.at.x+=x*1.35;b.at.z+=z*1.35}j.chips=Array.from({length:22},(_,i)=>spawn({at:[s,a.x+x*.65,a.y+.54,a.z+z*.65],nightCut:13,size:[.31,.23,.39],rotation:[i,i,0],passable:true,ends:t+.57}));j.burst=t}}
return}
for(let [i,u] of (j.chips||[]).entries())if(u.at){u.at.x+=dt*4*cos(i);u.at.z+=dt*4*sin(i);u.at.y+=dt*(i%6-19*(t-j.burst));u.rotation.x+=12*dt}
if(j.drop&&!m.airborne){j.drop=false;ring(3);cue(0);for(let b of list)if(dist(b)<3)hit(b,42)}
if(input.fight&&m.airborne){j.drop=true;m.vy=-24}else if(input.fight&&!(j.end>t)){j.combo=t-j.end<.7?(j.combo+1)%3:0;j.len=[.32,.37,.49][j.combo];j.end=t+j.len;j.strike=t+j.len*.46;cue(3);let b=list[0];if(b&&dist(b)<3)p.rotation.y=atan2(a.x-b.at.x,a.z-b.at.z);m.x=-sin(p.rotation.y)*6;m.z=-cos(p.rotation.y)*6}
if(j.strike&&j.strike<t){j.strike=0;let b=list[0];if(b&&dist(b)<2.55){let mark=j.target===b&&j.until>t;hit(b,[18,23,36][j.combo]*(mark?1.25:1));cue(0);if(j.combo===2)j.punch=t+.095;if(b.at)b.silkStop=t+(mark?.63:.5)}for(let o of near(p,2,'cape'))smash(o,45,-sin(r),-cos(r))}
if(input.fire&&!(j.next>t)){
 j.cast=t+.34;j.next=t+.39;j.throw=t-j.last<1.4?j.throw+1:1;j.last=t;let big=j.throw%3===0;cue(3);p.rotation.y=r
 let end=best<.09?lock?.at:null,X=a.x+.26*cos(r),Y=a.y+.45,Z=a.z-.26*sin(r),x=(end?.x??c.x+dx*far)-X,y=(end?end.y+.84:c.y+dy*far)-Y,z=(end?.z??c.z+dz*far)-Z
 let speed=big?30:42,d=max(.1,hypot(x,y,z)),flight=min(.55,d/speed),o=spawn({nightCut:big?13:12,at:[s,X,Y,Z],passable:true,rotation:[0,r,0],ends:t+3.5})
 ;(j.projectiles??=[]).push({o,big,x:speed*x/d,y:speed*y/d+4.9*flight,z:speed*z/d,bounces:0,spin:big?13:39})
}
for(let shot of j.projectiles||[]){let {o,big}=shot;if(!o.at||o.at.space!==s||shot.rest)continue
 let u=o.at,radius=big?.082:.036
 shot.y-=9.81*dt
 let speed=max(.001,hypot(shot.x,shot.y,shot.z)),x=shot.x/speed,y=shot.y/speed,z=shot.z/speed,travel=speed*dt
 let wall=raycast([s,u.x,u.y,u.z],[x,y,z],travel+radius,p),length=wall?max(0,wall.distance-radius):travel,victim
 if(!shot.spent)for(let b of list){let X=b.at.x-u.x,Y=b.at.y+(b===fish?0:.84)-u.y,Z=b.at.z-u.z,f=max(0,min(length,X*x+Y*y+Z*z));if(hypot(X-f*x,(Y-f*y)*.51,Z-f*z)<(b===fish?2:.46)){victim=b;length=f;break}}
 u.x+=x*length;u.y+=y*length;u.z+=z*length;o.rotation.x+=shot.spin*dt;o.rotation.z+=shot.spin*.42*dt
 if(victim){victim.silkStop=t+(big?1:.33);hit(victim,big?38:20);shot.spent=true;shot.y=2;shot.x*=-.12;shot.z*=-.12;cue(0);continue}
 if(!wall)continue
 let {nx,ny,nz,thing}=wall,dot=shot.x*nx+shot.y*ny+shot.z*nz,bounce=big?.23:.48,drag=big?.56:.75
 shot.x=drag*shot.x-(bounce+drag)*dot*nx;shot.y=drag*shot.y-(bounce+drag)*dot*ny;shot.z=drag*shot.z-(bounce+drag)*dot*nz;shot.spin*=-.64
 u.x+=nx*.012;u.y+=ny*.012;u.z+=nz*.012
 if(shot.bounces++===0&&thing)smash(thing,big?48:19,x,z)
 if(speed>3)sound(big?'cdn/sfx-heavy-brick-cracking-and-stone-shattering.mp3':'cdn/sfx-small-hard-plastic-clack.mp3',o,{gain:min(.48,speed*.012),rate:big?1.2:1.5})
 if(ny>.6&&(speed<2.5||shot.bounces>4)){shot.rest=true;o.rotation.x=big?0:1.57;o.rotation.z=0;o.ends=t+.65}
}
if(j.projectiles)j.projectiles=j.projectiles.filter(q=>q.o.at&&q.o.ends>t)
}
