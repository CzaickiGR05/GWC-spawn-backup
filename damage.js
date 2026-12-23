import {earnUM,objectHit} from './umRate'
import {drop} from './gannoid'
import {stress} from './coach'
import {shock} from './trauma'
import {dent} from './puncture'
import {burstNear} from './blowout'
import {sound} from './heroMix'
import {byId} from './fleet'
export const schema={burn:'f32',wear:'f32'},local=true
export function wound(t,n,z,side=0,y=1,panel=null){if(!t?.at||t.motorArt===undefined||t.ruined)return
stress(t,n,z,side,panel);let boat=byId.get(t.motorArt).sea,critical=boat?z>.6&&y<2.3:z<-.75&&y<1.48||z>1.36&&y<1.18

t.harm=Math.min(100,(t.harm||0)+n*.48);t.heat=(t.heat||0)+(critical?n:n*.08);if(!t.damage)t.damage={wear:t.harm/100};else t.damage.wear=t.harm/100
if(t.heat>=95&&!t.fuse){t.fuse=time.now+1.65;t.originZ=Math.sign(z)||-1;t.originX=Math.sign(side)||1}}
export function hitRide(t,h,n){let part=t?.coach!==undefined?t:null;if(part)t=t.at.parent;if(t?.rolling!==undefined)t=t.at.parent;if(t?.motorArt===undefined)return false;if(part){let r=t.rotation,c=Math.cos(r.y),s=Math.sin(r.y),x=h.x-t.at.x,z=h.z-t.at.z;dent(part,{x:x*c-z*s,y:h.y-t.at.y,z:x*s+z*c,nx:h.nx*c-h.nz*s,ny:h.ny,nz:h.nx*s+h.nz*c})}else dent(t,h);let dx=h.x-t.at.x,dz=h.z-t.at.z,c=Math.cos(t.rotation.y),s=Math.sin(t.rotation.y);let prior=t.harm||0;wound(t,n,dx*s+dz*c,dx*c-dz*s,h.y-t.at.y,part);if(t.harm>prior)objectHit(t,t.harm-prior);return true}
function zone(t,i,boat){
 const u=(i%2?1:-1)*(boat?1.27:.73),v=(Math.floor(i/2)-1)*(boat?3.8:1.68),a=t.rotation.y,c=Math.cos(a),s=Math.sin(a)
 return [1,t.at.x+c*u+s*v,t.at.y+(boat?1.9:1.01)+u*Math.sin(t.rotation.z)-v*Math.sin(t.rotation.x),t.at.z-s*u+c*v]
}
function blast(t,boat){
 burstNear(t.at.x,t.at.y+1,t.at.z,5.5);t.ruined=true;t.damage.burn=1;t.blazing=time.now+11
 let b=t.at,r=t.rotation;drop([1,b.x,b.y+1,b.z],12)
 shock(b.x,b.y+1,b.z,11);t.kick={y:b.y,x:r.x,z:r.z,turn:r.y,vy:boat?3.25:6.45,age:0,bounces:0}
 const distance=Math.hypot(mainCamera.at.x-b.x,mainCamera.at.y-b.y,mainCamera.at.z-b.z)
 let level=Math.min(1,16/Math.max(1,distance))
 if(distance<120){
 t.kick.vol=level
 sound('cdn/sfx-cinematic-vehicle-detonation-sharp-crack-sub-bass-fireball-roar-metal-debris-raining-down-long-tail.mp3',null,{gain:level*.84})
 sound('cdn/sfx-massive-explosion-boom.mp3',null,{gain:level*.74,rate:1.24,group:'sfx'})
 sound('cdn/sfx-massive-explosion-boom.mp3',null,{gain:level*.77,rate:.48,group:'sfx'})
 sound('cdn/sfx-heavy-dull-vehicle-body-collision.mp3',[1,b.x,b.y+2,b.z],{gain:1.9,rate:1.25})}
 for(let p of having('voyage'))if(p.player===me&&distance<23)p.impactTime=time.now
 for(let i=0;i<96;i++){
 let a=i*2.4,r=3+Math.random()*8,at=zone(t,i%6,boat)
 spawn({passable:true,at,rotation:[a,a,0],color:i%3?[.87,.19,54]:[.26,.04,60],size:i%3?[.03,.04,.39]:[.24,.18,.13],strikeFX:{shape:i%3?1:5,life:1.4,speed:[Math.sin(a)*r,3+Math.random()*11,Math.cos(a)*r]},ends:time.now+1.4})}
 for(let j=0;j<6;j++){
 let at=zone(t,j,boat)
 spawn({damage:{},passable:true,at,color:[.89,.16,60],'light/lamp':{range:12,intensity:48},'fx/emit':{fire:6,smoke:3,glow:.45,out:6,push:[0,6,0],lasts:1.6},ends:time.now+.42})
 for(let k=0;k<4;k++){let a=j*4+k,sz=boat?4.6:3.35;spawn({damage:{},billow:{seed:a},passable:true,at:[1,at[1]+Math.cos(a),at[2]+k*.32,at[3]+Math.sin(a)],size:[sz,sz,sz],ends:time.now+.93})}}
}
function recoil(t,dt,boat){let k=t.kick;k.age+=dt;
 if(k.vol&&k.age>.18&&!k.shatter){k.shatter=true;sound('cdn/sfx-small-glass-crack-tinkling-shards.mp3',null,{gain:k.vol*.46,rate:.68})}
 if(k.vol&&k.age>.42&&!k.tail){k.tail=true;sound('cdn/sfx-sharp-metallic-impact-ping-and-ring.mp3',null,{gain:k.vol*.33,rate:.51})}
 let b=t.at,r=t.rotation;k.vy-=dt*9.81;b.y+=k.vy*dt
 if(b.y<=k.y){b.y=k.y;if(k.vy< -1){sound('cdn/sfx-heavy-dull-vehicle-body-collision.mp3',null,{gain:.45*(k.vol||0)/(1+k.bounces),rate:.85+k.bounces*.13});k.bounces++}k.vy=-k.vy*.32}
 let q=k.age,scale=boat?.4:1,fall=Math.exp(-Math.max(0,q-(boat?.6:1.23))*4)
 r.x=k.x-(t.originZ||1)*scale*.42*Math.sin(q*3.6)*fall
 r.z=k.z+(t.originX||1)*scale*.68*Math.sin(q*3.15)*fall
 r.y=k.turn+scale*.21*Math.min(1,q*1.1)*(t.originX||1)
 if(q>2.6){b.y=k.y;r.x=k.x;r.z=k.z;t.kick=null}}
export function step(dt){for(let d of having('puncture'))if(!d.at.parent?.at)destroy(d);for(let t of having('motorArt','damage')){if(!t.heat||t.depth>.7)continue
 let boat=byId.get(t.motorArt).sea
 if(t.fuse&&!t.ruined&&time.now>t.fuse)blast(t,boat)
 if(t.kick)recoil(t,dt,boat)
 if((t.heat>32||t.harm>55)&&(!t.ruined||t.blazing>time.now)&&time.now>(t.puff||0)){
 t.puff=time.now+.23
 for(let i=0;i<6;i++){
 if(!t.ruined&&Math.floor(i/2)!==(t.originZ>0?2:0))continue
 let at=zone(t,i,boat),power=t.ruined?Math.min(1,t.blazing-time.now):.6
 spawn({damage:{},passable:true,at,color:[.79,.19,48],'fx/emit':{fire:t.fuse?3.2*power:0,smoke:.89,out:1.1,push:[.65,3+Math.random()*2,0],lasts:2},ends:time.now+.24})
 if(t.fuse){let w=(boat?2.4:1.6)*power;spawn({damage:{},passable:true,at,billow:{seed:i+time.now},size:[w,w*1.65,w],ends:time.now+.68})}
 }}}
for(let o of having('billow','damage')){o.billow.phase=1-(o.ends-time.now)/.93;o.at.y+=dt*3}}
