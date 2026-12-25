import {sound} from './heroMix'
import {raycast} from 'lib/ray'
import {realmHit,foes} from './realm'
import {damageCrate,damageShark} from './umRate'
import {landed} from './principal'
import {smash} from './fracture'
const {sin,cos,hypot,min,max,atan2}=Math
export function elasticMove(p,m,f){let j=p.elasticState||{},t=time.now,r=j.r??p.rotation.y;if(j.end>t||j.um>t||j.zip>t){p.rotation.y=r;let speed=j.zip>t?23:0;m.x=-sin(r)*speed;m.z=-cos(r)*speed}if(j.glide){m.vy=max(-2.4,m.vy);let f=min(1.04,13/max(.1,hypot(m.x,m.z)));m.x*=f;m.z*=f}if(j.drop)m.vy=-29;if(f>.4&&m.airborne){let a=p.at,D=[-sin(r),0,-cos(r)],hit=y=>raycast([a.space,a.x,a.y+y,a.z],D,.86,p);if(hit(-.28)&&!hit(.42)){m.vy=6;j.reach=t+.35}}}
export function stretchFight(p,dt,I,boxes,fish,remove){let t=time.now,j=p.elasticState??={},a=p.at,v=p.voyage,m=p.motion.move,s=a.space,r=mainCamera.rotation.y,c=mainCamera.at,k=mainCamera.rotation.x,dx=-sin(r),dz=-cos(r),ground=a.y-.87,at=(x,y,z)=>[s,x,y,z],part=(superCut,at,life)=>spawn({superCut,at,rotation:[0,r,0],passable:true,ends:t+life}),list=[...foes(),...boxes.map(o=>o.t),fish].filter(o=>o?.at&&o.at.space===s&&!o.valeDead),gain=n=>v.charge=min(100,v.charge+n),dust=(x,y,z,n)=>spawn({at:at(x,y,z),passable:true,'fx/emit':{dust:n,out:min(n,9),lasts:.39},ends:t+.13}),thud=()=>{
 if(j.nextThud>t)return
 j.nextThud=t+.095
 sound('cdn/value.f75b57e83e522ab5d0ea8e8f77c72c17bfa2a0a0addb811251e09389c0d91016.mp3',p,{gain:.8})
}
function strike(o,n,um=false){let b=boxes.find(b=>b.t===o),u=o.at;if(o===fish){damageShark(v,um?v.boss<=5?0:max(1,v.boss-15):max(0,v.boss-n/7),um);o.white.pain=1}else if(b){if(damageCrate(v,b,n,um)<=0){remove(o);b.t=null;b.resp=12}}else{realmHit(p,u.x,u.y+.7,u.z,2,n,true,um,false,o);o.silkStop=t+.66;if(o.at&&!o.valeDead&&o.jewel!==22){let X=dx+(j.combo===1?dz:0),Z=dz-(j.combo===1?dx:0);if(o.riot||o.jewel>=16){o.silkAir={start:t,span:.59,height:n>44?2.2:.28,floor:o.floorY??o.at.y};let dist=n>44?2.4:1;if(!raycast([s,o.at.x,o.at.y+.65,o.at.z],[X,0,Z],dist+.4,p)){o.at.x+=X*dist;o.at.z+=Z*dist}}}}if(!um)gain(8);landed(p);j.freeze=t+.045;j.kick=t+.12;thud()}
function area(x,z,R,n,um=false){for(let o of list)if(o.at&&hypot(o.at.x-x,o.at.z-z,o.at.y-a.y)<R)strike(o,n,um)}
function boom(x,z,R){dust(x,ground,z,36);j.ring=part(14,at(x,ground+.12,z),.39);j.radius=R;part(15,at(x,ground,z),3);thud();j.kick=t+.18}
if(j.ring?.at){let l=max(.02,j.radius*(1-(j.ring.ends-t)/.39));j.ring.size=[l,1,l]}
if(j.drop&&!m.airborne){j.drop=false;area(a.x,a.z,6,57);boom(a.x,a.z,6);gain(5);j.land=t+.45}
if(v.use.pressed)j.reach=t+.29
j.ready=list.some(o=>hypot(o.at.x-a.x,o.at.z-a.z)<6)
if(!m.airborne&&j.wasAir)j.land=t+.39;j.wasAir=m.airborne
j.glide=m.airborne&&(v.spDodge.held||I.trick||I.held)&&!j.drop&&!(j.zip>t)
const snap=()=>sound('cdn/value.9662719b514800d71feb3c4e04aab53e4c6da6ae43009e4fc002aac56109ceba.mp3',p,{gain:.67})
if(I.ultimate&&v.charge>=100){v.charge=0;p.umLeft=75;j.um=t+3;j.boom=false;j.r=r;j.car=spawn({stretch:10,at:at(a.x,a.y,a.z),rotation:[0,r,0],passable:true,ends:t+3});j.hit=new Set();j.flash=spawn({at:at(a.x,a.y+3,a.z),color:[.72,.28,329],'light/lamp':{intensity:460},passable:true,ends:t+3});sound('cdn/sfx-high-speed-train-metallic-rumble-and-skidding-sparks.mp3',p)}
if(j.um>t&&j.car?.at){let q=3-(j.um-t),d=j.distance=12-5*min(1,q)+max(0,q-1.97)*25,x=a.x-sin(j.r)*d,z=a.z-cos(j.r)*d;j.car.at=at(x,a.y+.32-.84*min(1,max(0,q-2)*3),z);j.car.rotation.y=j.r+.22*sin(q*12)*max(0,q-2);if(j.flash?.at)j.flash.at=at(x,a.y+3,z+1);if(!(j.spark>t)){j.spark=t+.06;spawn({at:at(x,a.y,z),color:[.9,.2,54],passable:true,'fx/emit':{glow:30,out:9,lasts:.38},ends:t+.13})}if(q>1.97){if(!j.boom){boom(x,z,8);j.boom=true}for(let o of list)if(!j.hit.has(o)&&hypot(o.at.x-x,o.at.z-z)<4.5){j.hit.add(o);strike(o,180,true)}}return}j.boom=false
if(I.trick&&!m.airborne&&!(j.zip>t)){j.r=r;j.zip=t+.44;m.vy=5.2;snap()}
if(I.fight&&m.airborne){j.drop=true;j.glide=false}
if(!(j.end>t)&&(I.fire||I.fight&&!m.airborne)){j.combo=I.fire?3:t-j.end<.72?(j.combo+1)%3:0;j.r=r;j.pitch=I.fire?Math.sin(k):0;j.len=[.38,.47,.54,.46][j.combo];j.end=t+j.len;j.fire=t+j.len*.47;j.range=I.fire?18:5;snap()}
if(j.fire&&t>=j.fire){j.fire=0;let X=-sin(j.r),Z=-cos(j.r);for(let o of list){let x=o.at.x-a.x,z=o.at.z-a.z,d=x*X+z*Z;if(d<-.2||d>j.range+1||absSide(x*Z-z*X)>(j.combo===3?.97:j.combo===1?4:2)||Math.abs(o.at.y-a.y-d*j.pitch)>2.3)continue;strike(o,[26,35,57,36][j.combo]);if(j.combo===3){j.range=d;break}}}
}
const absSide=Math.abs
