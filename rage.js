import {damageCrate,damageShark} from './umRate'
import {prisonRay} from './riot'
import {quake,exert,merged} from './gamma'
import {foes,realmHit} from './realm'
import {alarm,bystander} from './reactions'
import {raycast} from 'lib/ray'
import {scatter} from './fracture'
import {rebound,castRim} from './rebound'
import {sound} from './heroMix'
import {invoke} from './lunarGod'
import {gesture} from './lunarLines'
const {sin,cos,min,max,hypot,atan2,PI}=Math
function burst(at,n=1){spawn({at,crescent:6,rotation:[.14,time.now*3,0],size:[n,n,n],passable:true,ends:time.now+.088})}
function tone(name,p,gain=.54,rate=1){sound(name,p,{gain,rate})}
function reset(j){j.swing=j.em=j.drive=j.aim=j.vault=j.idle=j.dash=j.shot=j.release=j.contact=j.repeat=0;j.pending=j.queue=j.glide=false}
export function smash(p,dt,input,boxes,fish,remove){
 const v=p.voyage,a=p.at,m=p.motion.move,t=time.now,j=p.gamma||(p.gamma={}),r=p.strikeYaw??mainCamera.rotation.y,k=mainCamera.rotation.x
 if(p.fallState||v.seat){j.diving=false;j.smashLand=false;reset(j);return}
 let list=(a.space===4||a.space===7||a.space===21&&!p.voyage.story&&p.voyage.destination===10)?[...foes()]:a.space===1?boxes.map(b=>b.t).filter(Boolean):[]
 if(fish)list.push(fish)
 for(let u of near(p,95,'motorArt'))list.push(u)
 function hit(u,n,um=false){let b=boxes.find(o=>o.t===u),q=u.at;if(!q)return false
  let x=q.x-a.x,z=q.z-a.z,l=hypot(x,z)||1
  if(b){if(damageCrate(v,b,n,um)<=0){scatter(q.x,q.y,q.z,x/l,z/l,8);remove(u);b.t=null;b.resp=12}}
  else if(u===fish){damageShark(v,um?v.boss<=5?0:max(1,v.boss-15):max(0,v.boss-n/6),um);u.white.pain=1;if(um)u.silkStop=t+1.6}
  else if(u.jewel!==undefined){if(!realmHit(p,q.x,q.y,q.z,2,n,true,um,false,u))return false
   if(u.at&&!u.valeDead){u.valeWind=0;u.valeNext=t+(um?2.3:1.05);u.stung=t+(um?1.48:.3);if(u.jewel!==22&&!u.crimeAuto){let force=um?8:j.clap>t||j.combo===2?5:2;u.at.x+=force*x/l;u.at.z+=force*z/l;if(j.combo===2){let start=t,prev=0;(j.fx||=[]).push(now=>{let d=min(1,now-start),y=17*d*(1-d);if(!u.at)return false;u.at.y+=y-prev;prev=y;return d<1})}}}
  }else rebound(p,{thing:u,x:q.x,y:q.y+.69,z:q.z,nx:-x/l,ny:.1,nz:-z/l},[x/l,0,z/l],um)
  ;
  j.hit=t+.16;return true
 }
 function wave(d,n,front=false,um=false){for(let u of new Set(list)){let q=u.at;if(!q)continue;let x=q.x-a.x,z=q.z-a.z;if(hypot(x,q.y-a.y,z)<d&&(!front||-x*sin(r)-z*cos(r)>.33*hypot(x,z))){if(um&&j.done.has(u))continue;if(um)j.done.add(u);if(hit(u,n,um)){p.impactTime=t-.24;if(!(j.smashPose>t))tone('cdn/sfx-heavy-body-thud-on-dirt.mp3',p)}}}}
 if(j.shards)j.shards=j.shards.filter(({chip,d,now,pos})=>{let e=t-now;if(!chip.at||e>.52)return false;chip.at=[a.space,pos[0]+sin(d)*e*6,pos[1]+e*(3+sin(5*d)*2-11*e),pos[2]+cos(d)*e*6];chip.rotation.y=e*19;return true})
 if(j.smashLand){j.smashLand=false;j.landed=false;wave(12,130);p.impactTime=t;;;tone('cdn/sfx-heavy-metal-ground-slam.mp3',p,.86,.72);page.moment('HULK SMASH!',{after:2})}
 if(j.diving)return
 if(j.landed){j.landed=false;wave(8,55)}
 if(input.ultimate&&v.charge>=100&&!(j.ult>t)){reset(j);exert(p,2);j.done=new Set();j.ult=t+2.1;j.beat=t+.35;j.count=0;v.charge=0;p.umLeft=75;p.spSafe=j.ult;if(!merged(p))tone('cdn/sfx-deep-guttural-monster-roar.mp3',p,1);return}
 if(j.ult>t){if(t>=j.beat&&j.count<3){j.beat+=.7;let d=14+11*j.count++;quake(p,d);wave(d,220,false,true)}return}
 if(input.fight&&m.airborne&&!m.swims){
  j.diving=true;j.dropStart=t;j.cling=j.em=j.swing=j.contact=j.clap=j.boom=j.aim=j.load=0;j.wind=null;j.pending=j.queue=j.hard=false;j.combo=0
  p.closeLink=null;m.x*=.1;m.z*=.1;m.vy=3;exert(p,2);tone('cdn/sfx-metal-disc-fast-whoosh.mp3',p,.8,.53);return
 }
 if(input.fight||input.fire||input.trick)j.em=0
 if((input.trick||v.spDodge.pressed)&&!(j.cd>t)){exert(p,1);j.clap=t+.7;j.boom=t+.35;j.cd=t+2;p.spSafe=t+.8}
 if(j.boom&&t>=j.boom){j.boom=0;quake(p,16,true);wave(17,81,true);;;for(let i=-3;i<=3;i++){let f=[-sin(r+i*.2),0,-cos(r+i*.2)],h=raycast(a,f,14,p);if(h)rebound(p,h,f,true)}}
 if(j.clap>t)return
 if(input.fight)j.queue=true
 if(j.queue&&!(j.swing>t)&&!j.pending){j.queue=false;j.combo=j.swing>t-.9?(j.combo+1)%3:0;exert(p,j.combo);j.duration=[.58,.74,.92][j.combo];j.swing=t+j.duration;j.contact=t+j.duration*.51;;;tone('cdn/sfx-metal-disc-fast-whoosh.mp3',p,.67,.65)}
 if(j.contact&&t>=j.contact){j.contact=0;wave([4,5,9][j.combo],65+40*j.combo,!j.combo);if(j.combo)quake(p,j.combo*4)}
 if(input.fire&&!(j.aim>t)&&!(j.swing>t)){exert(p,0);j.pending=true;j.aim=t+.91;j.release=t+.53;tone('cdn/sfx-rock-crumble.mp3',p)}
 if(j.pending&&t>=j.release){j.pending=false;;;let from=[a.space,a.x+.7*cos(r),a.y+1,a.z-.7*sin(r)],dir=[-sin(r)*cos(k),sin(k),-cos(r)*cos(k)],wall=raycast(mainCamera.at,dir,140,p),h=prisonRay(mainCamera.at,dir,wall?.distance||140)||wall,dest=dir.map((d,i)=>[mainCamera.at.x,mainCamera.at.y,mainCamera.at.z][i]+d*(h?.distance||140)),dur=hypot(...dest.map((d,i)=>d-from[i+1]))/78,rock=spawn({at:from,gammaBody:12,passable:true,ends:t+dur+.1});(j.fx||=[]).push(now=>{if(!rock.at)return false;let q=min(1,(now-t)/dur),pos=dest.map((d,i)=>from[i+1]*(1-q)+d*q);rock.at=[from[0],...pos];rock.rotation=[q*11,q*6,0];if(q<1)return true;if(h&&!h.thing?.riot)rebound(p,h,dir,true);rock.size=[.001,.001,.001];for(let i=0;i<14;i++){let d=i*2.4,l=.09+.09*cos(i*4)**2,chip=spawn({at:[from[0],...pos],gammaBody:12,size:[l,l,l],passable:true,rotation:[d,d,0],ends:now+.53});(j.shards||=[]).push({chip,d,now,pos})}for(let u of list)if(u.at&&hypot(u.at.x-pos[0],u.at.y-pos[1],u.at.z-pos[2])<4)hit(u,105);spawn({at:[from[0],...pos],passable:true,ends:now+.15,'fx/emit':{dust:18,out:5,lasts:.41},color:[.6,.04,60]});tone('cdn/sfx-rock-crumble.mp3',rock);return false})}
}
