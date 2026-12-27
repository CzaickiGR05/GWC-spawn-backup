import {hasRead} from './readActive'
import {depthCharge} from './depthCharge'
import {pressure as vuBlast,hitRide as vuHit} from './damage'
import {delivery} from './delivery'
import {damageCrate,damageShark} from './umRate'
import {prisonRay} from './riot'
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
export function siege(p,dt,input,boxes,fish,remove){
 const v=p.voyage,a=p.at,m=p.motion.move,t=time.now,j=p.steel||(p.steel={}),r=p.strikeYaw??mainCamera.rotation.y,k=mainCamera.rotation.x
 if(p.fallState||v.seat){reset(j);return}
 let list=(a.space===4||a.space===7||a.space===21&&!p.voyage.story&&p.voyage.destination===10)?[...foes()]:a.space===1?boxes.map(b=>b.t).filter(Boolean):[]
 if(fish)list.push(fish)
 for(let u of near(p,95,'motorArt'))list.push(u)
 function hit(u,n,um=false){let b=boxes.find(o=>o.t===u),q=u.at;if(!q)return false
  let x=q.x-a.x,z=q.z-a.z,l=hypot(x,z)||1
  if(b){if(damageCrate(v,b,n,um)<=0){scatter(q.x,q.y,q.z,x/l,z/l,8);remove(u);b.t=null;b.resp=12}}
  else if(u===fish){damageShark(v,um?v.boss<=5?0:max(1,v.boss-15):max(0,v.boss-n/6),um);u.white.pain=1;if(um)u.silkStop=t+1.6}
  else if(u.jewel!==undefined){if(!realmHit(p,q.x,q.y,q.z,2,n,true,um,false,u))return false
   if(u.at&&!u.valeDead){u.valeWind=0;u.valeNext=t+(um?2.3:1.05);u.stung=t+(um?1.48:.3);if(u.jewel!==22&&!u.crimeAuto){let force=um?8:j.dash>t||j.combo===2?5:2;u.at.x+=force*x/l;u.at.z+=force*z/l}}
  }else rebound(p,{thing:u,x:q.x,y:q.y+.69,z:q.z,nx:-x/l,ny:.1,nz:-z/l},[x/l,0,z/l],um)
  ;
  j.hit=t+.16;return true
 }
 const at=(y=0)=>[a.space,a.x,a.y+y,a.z]
 if(input.ultimate&&v.charge>=100&&!(j.ult>t)){
  reset(j);j.flights=[];p.shoulder=p.touchAim=false;v.charge=0;p.umLeft=75;j.yaw=p.rotation.y=r;j.ult=t+2.85;j.strike=t+1.45;p.spSafe=j.ult
  tone('cdn/sfx-rising-electric-reactor-charge.mp3',p,.89);return
 }
 if(j.ult>t||j.strike){if(j.strike&&t>=j.strike){j.strike=0;vuBlast(a.space,a.x,a.y,a.z,24,260);for(let i=0;i<16;i++){let a=i*PI/8;spawn({flux:true,passable:true,at:at(-1.4),rotation:[0,a,0],ends:t+.6,'light/lamp':{intensity:2,range:14,castShadow:false},color:[.94,.11,228]})}p.impactTime=t;tone('cdn/sfx-heavy-metal-ground-slam.mp3',p,1,.64);tone('cdn/sfx-thunder-rolling-through-a-stone-temple.mp3',p,.72,1.1)
   for(let u of new Set(list)){let q=u.at;if(q&&hypot(q.x-a.x,q.y-a.y,q.z-a.z)<34)hit(u,165,true)}
  }return}
 if(input.fire||input.fight||hypot(m.x,m.z)>.6)j.em=0
 if((v.spDodge.pressed||input.trick)&&!(j.cd>t)){
  reset(j);j.pressed=null;p.shoulder=p.touchAim=false;j.dash=t+.46;j.yaw=p.rotation.y=r;j.cd=t+2.4;p.spSafe=t+.58;j.guards=new Set();j.contact=0
  tone('cdn/sfx-heavy-jet-ignition-roar.mp3',p,.8);burst(at(),.92)
 }
 function radial(n,range,spin,guard){const f=[-sin(j.yaw),0,-cos(j.yaw)];let landed=false
  for(let u of list){let q=u.at;if(!q||guard&&j.guards.has(u))continue;let x=q.x-a.x,z=q.z-a.z,y=q.y-a.y,l=hypot(x,y,z);if(l>range||!spin&&x*f[0]+z*f[2]<-.35)continue
   const stop=l>.46&&raycast(a,[x/l,y/l,z/l],l-.4,p)?.thing
   if(stop&&stop!==u&&stop.at?.parent!==u)continue
   if(hit(u,n)){landed=true;if(guard)j.guards.add(u)}
  }
  if(landed){p.impactTime=t-.29;burst([a.space,a.x+f[0],a.y+.25,a.z+f[2]],1.48);tone('cdn/sfx-heavy-body-thud-on-dirt.mp3',p,.89,.86);tone('cdn/sfx-metallic-impact-snap.mp3',p,.55,1.1);j.stop=t+.036}
  else if(!guard){let h=raycast(at(.13),f,1.88,p);if(h)rebound(p,h,f,j.combo===2)}
 }
 if(j.dash>t){let front=raycast(at(.03),[-sin(j.yaw),0,-cos(j.yaw)],1.5,p);if(front)rebound(p,front,[-sin(j.yaw),0,-cos(j.yaw)],true);radial(68,1.96,false,true);if(input.fight)j.queue=true;return}
 if(input.fight&&j.swing>t)j.queue=true
 if((input.fight||j.queue)&&!(j.swing>t)){
  let combo=j.swing>t-.65?(j.combo+1)%3:0;reset(j);p.shoulder=p.touchAim=false;j.yaw=p.rotation.y=r;j.combo=combo;j.duration=[.71,.94,1.12][combo];j.swing=t+j.duration;j.contact=t+[.32,.51,.64][combo];j.repeat=0;j.drive=t+(combo===2?.15:.091);;
  tone('cdn/sfx-metal-disc-fast-whoosh.mp3',p,.65,1.27-combo*.195)
 }
 if(j.contact&&t>=j.contact||j.repeat&&t>=j.repeat){let second=!j.contact;if(second){j.repeat=0;tone('cdn/sfx-metal-disc-fast-whoosh.mp3',p,.48,1.5)}else j.contact=0
  let c=j.combo;radial([56,88,126][c],c===2?7:4,c===2,false)
  if(c===2){spawn({castSteel:13,at:at(-1.49),passable:true,ends:t+6});p.impactTime=t-.17;burst([a.space,a.x-sin(j.yaw)*1.18,a.y-1.36,a.z-cos(j.yaw)*1.18],2);tone('cdn/sfx-heavy-metal-ground-slam.mp3',p,.56,1.32)}
 }
 if(j.swing>t)return
 if(p.shoulder||j.aim>t)j.pitch=k
 if(input.fire&&!(j.aim>t)){j.wind=t;j.next=t+.18;j.pending=true;tone('cdn/sfx-minigun-barrels-spinning-up.mp3',p)}
 if(input.fire)j.aim=t+.36
 if(j.aim>t||j.pending){p.rotation.y=r;j.pitch=k}
 if(!j.pending&&!input.fire||j.next>t)return
 let rocket=!input.fire||((j.count||0)+1)%10===0;j.pending=false;j.count=(j.count||0)+1;j.next=t+.075;j.side=rocket?-1:1;j.aim=t+.29;;
 tone(rocket?'cdn/sfx-rocket-launch.mp3':'cdn/sfx-heavy-machine-gun-single-shot.mp3',p,.48)
 const o=mainCamera.at,d=[-sin(r)*cos(k),sin(k),-cos(r)*cos(k)],wall=castRim(p,o,d,114),h=prisonRay(o,d,wall?.distance||114)||wall,surface=h?{...h}:null
 let dist=h?h.distance:114,target
 for(let u of list){let q=u.at;if(!q)continue
  let x=q.x-o.x,y=q.y-o.y+(u.jewel===22?1.63:u.jewel!==undefined?.81:0),z=q.z-o.z,l=x*d[0]+y*d[1]+z*d[2],radius=u===fish?2.3:u.jewel===22?1.62:u.jewel!==undefined?.88:.62
  if(surface?.thing===u||surface?.thing?.at?.parent===u){target=u;break}
  if(u.motorArt===undefined&&l>.2&&l<dist&&hypot(x-l*d[0],y-l*d[1],z-l*d[2])<radius){target=u;dist=l}
 }
 if(a.space===1){alarm(a.x,a.z,false);let person=bystander(p,o,d,dist);if(person){dist=hypot(person.x-o.x,person.y-o.y,person.z-o.z);j.hit=t+.18;target=null}}
 // Solve in shoulder space, including lateral offset of each bore.
 let s=j.side,dx=o.x+d[0]*dist-a.x,dz=o.z+d[2]*dist-a.z,dy=o.y+d[1]*dist-a.y-.716
 let side=dx*cos(r)-dz*sin(r)-s*.716,forward=-dx*sin(r)-dz*cos(r),reach=max(.2,hypot(side,forward)),offset=s*(rocket?.184:.187)
 let turn=atan2(-side,forward)+Math.asin(offset/reach),pitch=atan2(dy,Math.sqrt(reach*reach-offset*offset)),yaw=r+turn,len=rocket?.886:1.148
 j['turn'+s]=turn;j['elev'+s]=pitch;j.flash=t+.036
 const x=a.x+s*.716*cos(r)+offset*cos(yaw)-len*sin(yaw)*cos(pitch),y=a.y+.716+len*sin(pitch),z=a.z-s*.716*sin(r)-offset*sin(yaw)-len*cos(yaw)*cos(pitch),X=o.x+d[0]*dist-x,Y=o.y+d[1]*dist-y,Z=o.z+d[2]*dist-z,L=hypot(X,Y,Z)||1
 let rot=[atan2(Y,hypot(X,Z)),atan2(-X,-Z),.24*j.side],dur=min(.48,max(.038,L/(rocket?86:340))),at0=[a.space,x,y,z]
 if(!rocket){let shell=spawn({castSteel:11,at:at0,passable:true,rotation:rot,ends:t+.54});shell.boreUntil=t+.04;j.shells=j.shells||[];j.shells.push({shell,t,x,y,z,r})}let blade=spawn({castSteel:rocket?10:12,at:at0,passable:true,size:[.81,.81,.81],rotation:rot,ends:t+dur}),wake=spawn({crescent:5,at:at0,rotation:rot,passable:true,ends:t+dur})
 j.flights=j.flights||[];const flight={start:t,dur};j.flights.push(flight)
 const ax=a.x,ay=a.y,az=a.z;flight.fly=(q)=>{if(!blade.at||!wake.at)return;let carry=rocket?0:1-q,bx=(a.x-ax)*carry,by=(a.y-ay)*carry,bz=(a.z-az)*carry,point=[a.space,x+q*X+bx,y+q*Y+by,z+q*Z+bz];blade.at=point;blade.size.z=min(.81,q*L);blade.rotation.z=q*L*1.54;wake.at=point;wake.size=[1,1,min(rocket?3.35:9,L*q)]}
 // The reticle selects on release; damage lands with the leading edge.
 flight.land=()=>{if(a.space!==at0[0])return;if(target?.at&&list.includes(target)&&!(target===fish&&!v.boss))hit(target,rocket?62:14);else if(surface&&dist===surface.distance)rebound(p,surface,d);if(rocket){vuBlast(a.space,x+X,y+Y,z+Z,6);for(let u of list)if(u!==target&&u.at&&hypot(u.at.x-x-X,u.at.y-y-Y,u.at.z-z-Z)<5)hit(u,47);if(depthCharge(a.space,x+X,y+Y,z+Z))return;tone('cdn/sfx-heavy-explosion.mp3',[a.space,x+X,y+Y,z+Z],1.6);burst([a.space,x+X,y+Y,z+Z],3)}if(target||surface)burst([a.space,x+X,y+Y,z+Z],.58)}
}
const voices=['cdn/value.b71485298f440d78db18448b0e3f146c7ddb2a98a94cb5b286dc62e5f65a2c8a.mp3', 'cdn/value.c9544c2ddfad77074ebba6371c906bf8bfc73ce962f28602e67efabec7a74d12.mp3', 'cdn/value.bd78204a3f5f9d0b2954499c99ca2eb2b2897825a641665b82b2f558ca941424.mp3', 'cdn/value.7915ef995f17a6a2d0900956d7b2ea51d4805d8ca4c058b69e2569768cbad3f1.mp3']
export function taunt(p,k){let j=p.steel||(p.steel={});j.em=time.now+[5,3.6,4,5][k];j.sign=k;p.radio?.stop(.08);if(!hasRead(p))p.radio=sound((p.forge?.cut===6?cleanStane:voices)[k],p,{rate:delivery(11),group:'voice'});if(p.forge?.cut!==6&&(k===1||k===2))sound(k===1?'cdn/sfx-heavy-hydraulic-metal-clank.mp3':'cdn/sfx-pressure-steam-hiss.mp3',p)}
const cleanStane=['cdn/value.6ffa0234e128966852f5529ae719f33400a8a72aeb1ca44f0dadd7f2bfcdb243.mp3','cdn/value.e06b3a606f6f2e233ec54b5976fb52c2c96eecb9e4087b5a734943e97b6a8d6c.mp3','cdn/value.59753bfcf158c2ff5cc7facb1b7c605edca1c1445fdfccc81ce64a77dc556b1f.mp3','cdn/value.0e5c9faae8f2c886800c63f38fad3b57e89b0b938d328215548cc3bc46e97ecd.mp3']
