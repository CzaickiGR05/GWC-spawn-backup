import {roarBreak} from './principal'
import {move} from 'lib/motion/move'
import {raycast} from 'lib/ray'
import {foes,realmHit} from './realm'
import {sound,effort} from './heroMix'
import {damageShark,damageCrate} from './umRate'
import {scatter} from './fracture'
import {sweepVU} from './rideContact'
const {sin,cos,min,max,hypot,atan2,abs}=Math
const slash='cdn/sfx-metal-disc-fast-whoosh.mp3',clang='cdn/sfx-sharp-metallic-impact-ping-and-ring.mp3',slam='cdn/sfx-heavy-swing-whoosh-thud.mp3'
function cue(p,n,rate=1,gain=.61){sound(n,p,{rate,gain})}
function fx(p,r,kind,s,life,heat=false,y=0,z=0){let a=p.at,hand=p.loganRig?.cut===19&&kind!==4?p.loganRig.bits[6]:null;spawn({at:hand?[hand,-.06,-.34,0]:[a.space,a.x-sin(r)*z,a.y+y,a.z-cos(r)*z],rotation:[0,r,0],size:[s,s,s],rend:{kind,life,heat,single:!!hand},passable:true,ends:time.now+life})}
export function diveCut(p,r,land){const a=p.at,j=p.feral??={};j.blades=time.now+5
 if(!land){fx(p,r,3,.21,.14,false,-.36);return}
 j.land=time.now+.36;fx(p,r,4,4.4,.41,false,.11-p.size.y*.5);fx(p,r,3,1.4,.54,true,-.56);cue(p,clang,.8,.8)}
export function stowClaws(p){let j=p.feral;if(!j)return
 j.hot=j.surge=j.end=j.blades=j.leap=j.land=j.emEnd=j.idleEnd=j.grip=j.hit=j.queue=j.hold=j.run=j.recover=j.pounceCd=0;j.target=j.burn=j.lock=null}
export function ferocity(p,dt,input,boxes,fish,remove){
 const j=p.feral??={},a=p.at,m=p.motion.move,v=p.voyage,t=time.now,c=mainCamera,r=c.rotation.y,k=c.rotation.x
 const held=input.fire||v.umR.held
 if(j.burn)j.burn=j.burn.filter(w=>{let o=w.o,b=o.at;if(!b||o.valeDead||b.space!==a.space||t>w.next+1)return false;if(t>=w.next){realmHit(p,b.x,b.y+1,b.z,2,9,true,true,true,o);w.next=t+.36;w.left--}return w.left>0})
 if(input.trick&&v.cool<=0){j.surge=t+7;v.cool=20;j.blades=t+9;j.idleEnd=j.emEnd=0;cue(p,'cdn/sfx-heavy-swing-whoosh-thud.mp3',.62);fx(p,r,3,.7,.45,true)}
 let rage=j.surge>t
 if(j.run&&t>j.leap)j.run=0
 if(p.plunge||j.grip>t){j.hold=0;return}
 let hot=j.hot>t
 if(input.ultimate&&v.charge>=100&&!hot){v.charge=0;j.hot=p.spSafe=t+3;j.blades=t+7;j.emEnd=j.idleEnd=j.queue=j.run=j.leap=j.end=j.hit=j.hold=0;j.pulse=0;j.next=t+.51;j.heading=r;j.bossDone=false;hot=true;p.umLeft=75;cue(p,clang,.67);roarBreak(p);effort('cdn/sfx-gravelly-adult-man-long-furious-berserker-battle-roar.mp3',p,{gain:1});cue(p,'cdn/sfx-rocket-flare-hiss.mp3',.72,.5)}
 const release=j.hold&&!held&&!hot&&t-j.hold<60
 if(hot&&held)j.blockFire=true;else if(!held)j.blockFire=false
 j.hold=!hot&&held&&!j.blockFire?(j.hold||t):0;j.target=null
 if(input.fight&&!hot)j.queue=t+.34
 if(!hot&&!release&&!held&&!p.shoulder&&!(j.queue>t||j.end>t||j.run||j.hit))return
 let list=a.space===1?boxes.map(x=>x.t).filter(Boolean):[...foes()];if(fish)list.push(fish)
 const lift=o=>o.jewel===22?1.55:o.jewel!==undefined?.83:0
 function visible(o){let b=o.at,x=b.x-a.x,y=b.y+lift(o)-a.y,z=b.z-a.z,d=hypot(x,y,z)||1,h=raycast([a.space,a.x,a.y,a.z],[x/d,y/d,z/d],max(.01,d-(o===fish?2:.29)),p);return !h||h.thing===o}
 function pick(aim){let best=Infinity,result=null
 for(let o of list){let b=o.at;if(!b||a.space!==b.space||o.valeDead)continue
 let x=b.x-a.x,y=b.y+lift(o)-a.y,z=b.z-a.z,d=hypot(x,z);if(abs(y)>(aim?3.1:1.9)||d>(aim?18:3.8))continue
 let score=d+1.2*(1+(sin(r)*x+cos(r)*z)/(d||1))
 if(aim){x=b.x-c.at.x;y=b.y+lift(o)-c.at.y;z=b.z-c.at.z;let dot=(y*sin(k)-(x*sin(r)+z*cos(r))*cos(k))/hypot(x,y,z);if(dot<(o===fish?.95:.985))continue;score=1-dot+d*.00015}
 if(score<best&&visible(o)){result=o;best=score}}
 return result}
 function face(o){return atan2(a.x-o.at.x,a.z-o.at.z)}
 // Temporary movement wish, clipped by the same collision motor as foot travel.
 function dash(h,n){if(dt<=0||n<=0||a.parent)return;let x=m.x,z=m.z,y=m.vy;m.x=-sin(h)*n/dt;m.z=-cos(h)*n/dt;m.vy=0;move(p,dt);m.x=x;m.z=z;m.vy=y}
 function cut(h,type,power,range,finish=false){let huge=type===5,heavy=type>=2,fire=hot,hit=false,dx=-sin(h),dz=-cos(h),n=power*(rage&&!hot?1.35:1)
 fx(p,h,type,huge?4.8:hot?2.17:heavy?1.49:1.29,huge?.61:heavy?.25:.18,fire||rage,huge?.36:.07)
 cue(p,slash,huge?.53:heavy?.87:type?1.57:1.28,hot&&!huge?.37:.63)
 sweepVU(p,{x:a.x+dx*.98,y:a.y,z:a.z+dz*.98},range-.6,n)
 for(let o of list){let b=o.at;if(!b||o.valeDead||b.space!==a.space)continue
 let x=b.x-a.x,z=b.z-a.z,d=hypot(x,z)||.01,y=b.y+lift(o)-a.y
 if(d>range+(o===fish?1.8:0)||abs(y)>(huge?4:2.1)||(!hot&&d>.83&&x*dx+z*dz<-.16*d)||!visible(o))continue
 const box=boxes.find(w=>w.t===o),boss=o===fish||o.jewel===22
 if(hot&&boss){if(j.bossDone)continue;j.bossDone=true}
 if(box){if(damageCrate(v,box,n,hot)<=0){scatter(b.x,b.y,b.z,x/d,z/d,8);remove(o);box.t=null;box.resp=12}}
 else if(o===fish){damageShark(v,hot?v.boss<=5?0:max(1,v.boss-15):max(0,v.boss-n/8),hot);o.white.pain=1}
 else {if(hot&&!boss&&!(o.burningClaw>t)){o.burningClaw=t+3.8;(j.burn??=[]).push({o,next:t+.32,left:3});spawn({at:[o,0,.88,0],passable:true,'fx/emit':{fire:5,smoke:.4,glow:2,out:.65,lasts:.34},ends:t+1.28})}
 realmHit(p,b.x,b.y+lift(o),b.z,2,hot&&boss?75:n,true,hot,fire,o)}
 hit=true}
 if(hit||huge){p.impactTime=t-(heavy?.08:.18);fx(p,h,3,huge?2:heavy?.84:.46,.43,true,.1,1);cue(p,slam,heavy?.81:1.3,hot&&!huge?.32:.81);if(heavy)cue(p,clang,.91);if(finish){j.stop=t+.082;j.recover=j.end+.082}}
 }
 if(hot){p.rotation.y=j.heading
 if(!(j.mist>t)){j.mist=t+.091;let h=j.heading+.55*sin(t*21);fx(p,h,3,.23,.32,true,.23,.7);spawn({at:p.loganRig?.cut===19?[p.loganRig.bits[6],-.06,-.34,0]:[a.space,a.x-.6*sin(h),a.y+.23,a.z-.6*cos(h)],passable:true,furnaceVeil:true,ends:t+.108})}
 if(t>=j.next&&j.pulse<11){let i=j.pulse++,last=i===10;j.next+=i===9?.37:.19;cut(j.heading,last?5:i%2,last?118:17,last?8:3.4);if(last)cue(p,'cdn/sfx-heavy-metal-ground-slam.mp3',.79,.97)}return}
 if(held||release||p.shoulder){let aim=pick(true);j.target=aim?.at||null
 if(release&&!(j.pounceCd>t)){let d=aim?max(0,hypot(a.x-aim.at.x,a.z-aim.at.z)-1.13):8.3;j.heading=aim?face(aim):r;j.travel=d;j.run=max(.17,d/35);j.leap=t+j.run+.19;j.pounceCd=j.leap+.27;j.blades=t+5;j.end=j.queue=j.hit=j.idleEnd=j.emEnd=0;cue(p,slash,.69);if(!m.swims&&!m.airborne)m.vy=3.1}}
 if(j.run){let n=min(j.travel,dt*35);p.rotation.y=j.heading;dash(j.heading,n);j.travel-=n;j.run-=dt;if(j.run<=0||j.travel<=.01){j.run=0;cut(j.heading,2,67,2.95)}return}
 if(j.leap>t)return
 if(j.queue>t&&!(j.end>t||j.recover>t||j.land>t||j.hit)){let o=pick(false);j.lock=o;j.heading=o?face(o):p.strikeYaw??r;j.combo=j.end>t-.6?(j.combo+1)%3:0;j.len=[.32,.34,.5][j.combo]*(rage?.71:1);j.end=t+j.len;j.hit=t+j.len*.41;j.blades=max(j.blades||0,t+5);j.queue=j.emEnd=j.idleEnd=0}
 if(j.end>t||j.hit){let o=j.lock;if(o?.at&&!o.valeDead&&j.hit&&o.at.space===a.space){j.heading=face(o);dash(j.heading,min(dt*12,max(0,hypot(a.x-o.at.x,a.z-o.at.z)-1.25)))}p.rotation.y=j.heading
 if(j.hit&&j.hit<=t){j.hit=0;cut(j.heading,j.combo,[25,32,59][j.combo],j.combo===2?2.68:2.25,j.combo===2)}
 if(j.stop>t)j.end+=dt}
}
