import {equipped as radWear} from './outfits'
import {jack as radStar} from './jackProfile'
import {sound} from './heroMix'
import {raycast} from 'lib/ray'
import {realmHit,foes} from './realm'
import {damageCrate,damageShark} from './umRate'
import {landed} from './principal'
import {smash} from './fracture'
const {sin,cos,hypot,min,max,atan2}=Math
export function radFight(p,dt,I,boxes,fish,remove){let coat=radWear(p,radStar).slot,t=time.now,j=p.rad??={},a=p.at,v=p.voyage,m=p.motion.move,s=a.space,r=mainCamera.rotation.y,c=mainCamera.at,k=mainCamera.rotation.x,dx=-sin(r),dz=-cos(r),ground=a.y-.87,at=(x,y,z)=>[s,x,y,z],part=(superCut,at,life)=>spawn({superCut,at,rotation:[0,r,0],passable:true,ends:t+life}),list=[...foes(),...boxes.map(o=>o.t),fish].filter(o=>o?.at&&o.at.space===s&&!o.valeDead),gain=n=>v.charge=min(100,v.charge+n),dust=(x,y,z,n)=>spawn({at:at(x,y,z),passable:true,'fx/emit':{dust:n,out:min(n,9),lasts:.39},ends:t+.13}),thud=()=>{
 if(j.nextThud>t)return
 j.nextThud=t+.095
 sound('cdn/value.f75b57e83e522ab5d0ea8e8f77c72c17bfa2a0a0addb811251e09389c0d91016.mp3',p,{gain:.8})
}
function strike(o,n,um=false){let b=boxes.find(b=>b.t===o),u=o.at;if(o===fish){damageShark(v,um?v.boss<=5?0:max(1,v.boss-15):max(0,v.boss-n/7),um);o.white.pain=1}else if(b){if(damageCrate(v,b,n,um)<=0){remove(o);b.t=null;b.resp=12}}else{realmHit(p,u.x,u.y+.7,u.z,2,n,true,um,false,o);o.silkStop=t+.66;if(o.at&&!o.valeDead&&o.jewel!==22){let X=dx+(j.combo===1?dz:0),Z=dz-(j.combo===1?dx:0);if(o.riot||o.jewel>=16){o.silkAir={start:t,span:.59,height:n>44?2.2:.28,floor:o.floorY??o.at.y};let dist=n>44?2.4:1;if(!raycast([s,o.at.x,o.at.y+.65,o.at.z],[X,0,Z],dist+.4,p)){o.at.x+=X*dist;o.at.z+=Z*dist}}}}if(!um)gain(8);landed(p);j.freeze=t+.045;j.kick=t+.12;thud()}
function area(x,z,R,n,um=false){for(let o of list)if(o.at&&hypot(o.at.x-x,o.at.z-z,o.at.y-a.y)<R)strike(o,n,um)}
function spark(x,y,z,l=.2){if(coat===3)spawn({jackCut:32,at:at(x,y,z),passable:true,ends:t+.39});spawn({at:at(x,y,z),passable:true,color:coat===2?[1,0,0]:[.9,.28,129],'fx/emit':{glow:9,out:5,lasts:l},ends:t+.09})}
function pulse(R,n,um=false){area(a.x,a.z,R,n,um);spark(a.x,a.y,a.z);if(coat===3)for(let b=0;b<22;b++)spawn({jackCut:32,at:at(a.x+R*.7*sin(b*2.4),ground+.14,a.z+R*.7*cos(b*2.4)),passable:true,ends:t+.51});j.radius=R;j.ring=spawn({at:at(a.x,ground+.1,a.z),jackCut:4+10*(coat-1),passable:true,size:[1,1,1],ends:t+.55});thud()}
if(j.ring?.at){let w=max(.1,j.radius*(1-(j.ring.ends-t)/.55));j.ring.size=[w,1,w]}
if(v.trick.pressed)j.shortCircle=t+.2;j.rad??=1;j.heat??=0
if(I.ultimate&&v.charge>=100){v.charge=0;j.um=t+2;j.pop=true;spawn({at:at(a.x,a.y+1,a.z),passable:true,color:coat===2?[1,0,0]:[.92,.24,133],"light/lamp":{range:13,intensity:180,castShadow:false},ends:t+1.68});j.drop=false;j.on=false;p.umLeft=75;sound('cdn/sfx-rising-electric-reactor-charge.mp3',p)}
if(j.um>t){if(j.pop&&j.um-t<.65){j.pop=false;pulse(24,500,true);sound('cdn/sfx-thunder-explosion.mp3',p)}else if(j.pop&&!(j.arc>t)){j.arc=t+.05;for(let e=0;e<5;e++){let w=t*6+e*1.257,l=1.3*(j.um-t);spawn({jackCut:5+10*(coat-1),at:at(a.x+l*sin(w),a.y+1.45+.24*cos(w*3),a.z+l*cos(w)),size:[.32,.32,l*18],rotation:[.14*cos(w*3),w,.1],passable:true,ends:t+.07});spark(a.x+2*l*sin(w),a.y+1.5,a.z+2*l*cos(w))}};return}
if(!m.airborne&&j.air){if(j.drop)pulse(7,62);j.drop=false;j.land=t+.19}j.air=m.airborne
if(I.fight&&m.airborne){j.drop=true;j.pause=t+.14}
j.glide=j.fly&&!j.drop
if((!m.airborne||j.fly&&!v.dash.held)&&I.trick&&!p.walk.radDown.held||j.fly&&p.walk.radDown.released&&v.trick.released&&j.shortCircle>t){if(j.on){pulse(5,28);j.rad=0;j.on=false}else if(j.rad>.18)j.on=true}
j.rad=min(1,max(0,j.rad+dt*(j.on?-.16:.095)));if(!j.rad)j.on=false
if(j.on&&!(j.tick>t)){j.tick=t+.32;area(a.x,a.z,4,10);spark(a.x,a.y,a.z);if([...near(p,10,'motorArt')].length)sound('cdn/sfx-geiger-click.mp3',p)}
if(I.fight&&!m.airborne&&!(j.end>t)){j.combo=t-j.end<.74?(j.combo+1)%3:0;j.end=t+.39;p.rotation.y=r;let n=[25,34,58][j.combo]*(j.on?1.5:1);if(j.combo===2)pulse(4,n);else area(a.x+dx*1.4,a.z+dz*1.4,2.6,n);spark(a.x+dx,a.y+.4,a.z+dz);sound('cdn/sfx-energy-swish.mp3',p)}
if(!I.fire||j.cool>t){j.heat=max(0,j.heat-dt*.8);j.hold=0}else{j.hold=(j.hold||0)+dt;j.heat+=dt*.4;if(j.heat>=1)j.cool=t+1.26;j.aim=t+.14;p.rotation.y=r
if(!(j.next>t)){j.next=t+.1;let D=[dx*cos(k),sin(k),dz*cos(k)],hit=raycast([s,c.x,c.y,c.z],D,85,p),dist=hit?.at?hypot(hit.at.x-c.x,hit.at.y-c.y,hit.at.z-c.z):85,target;for(let o of list){let X=o.at.x-c.x,Y=o.at.y+.65-c.y,Z=o.at.z-c.z,u=X*D[0]+Y*D[1]+Z*D[2];if(u>0&&u<dist+1&&hypot(X-u*D[0],Y-u*D[1],Z-u*D[2])<1.15){dist=u;target=o}}
if(!target&&hit?.thing)smash(hit.thing,38,dx,dz);if(target){strike(target,(j.hold<.12?29:10)*(j.on?1.45:1));j.burn=target;j.until=t+.77}
let X=c.x+D[0]*dist,Y=c.y+D[1]*dist,Z=c.z+D[2]*dist;let x=a.x-.23*dz+dx*.67,y=a.y+.47,z=a.z+.23*dx+dz*.67,L=hypot(X-x,Y-y,Z-z);spawn({jackCut:5+10*(coat-1),at:at((X+x)/2,(Y+y)/2,(Z+z)/2),size:[1,1,L/.104],rotation:[atan2(Y-y,hypot(X-x,Z-z)),atan2(x-X,z-Z),0],passable:true,ends:t+.113});spark(X,Y,Z);if(!(j.snd>t)){sound('cdn/sfx-laser-zap.mp3',p);j.snd=t+.31}}}
if(j.until>t&&list.includes(j.burn)&&!(j.btick>t)){j.btick=t+.31;strike(j.burn,3)}
if(s===14&&!speeding(m)&&t%12<1&&[...near(p,12,'boulevard')].some(o=>o.boulevard===2))j.wave=t+.6
}
function speeding(m){return hypot(m.x,m.z)>.3}
const meter=spawn({style:'display:none'})
on('frame',()=>{meter.style='display:none';for(let p of having('player','voyage'))if(p.player===me&&p.voyage.hero===26&&p.voyage.mode===3&&!p.voyage.seat&&p.rad){let j=p.rad;meter.style='position:absolute;bottom:15%;left:50%;transform:translateX(-50%);padding:6px 12px;background:#041929cc;color:#bdff65;font:700 11px Arial;letter-spacing:1px;border-radius:5px;pointer-events:none';meter.text='RAD  '+Math.round(j.rad*100)+'%    /    HEAT  '+Math.min(100,Math.round(j.heat*100))+'%'}})
