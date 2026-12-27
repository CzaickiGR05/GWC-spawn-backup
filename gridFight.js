import {hasRead} from './readActive'
import {delivery} from './delivery'
import {damageCrate,damageShark} from './umRate'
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
function reset(j){j.swing=j.em=j.drive=j.aim=j.vault=j.idle=j.dash=j.shot=j.release=j.contact=j.repeat=0;j.queue=j.glide=false}
export function linebacker(p,dt,input,boxes,fish,remove){
 const v=p.voyage,a=p.at,m=p.motion.move,t=time.now,j=p.grid||(p.grid={}),r=p.strikeYaw??mainCamera.rotation.y,k=mainCamera.rotation.x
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
  tone('cdn/sfx-piercing-referee-whistle.mp3',p,.89);return
 }
 if(j.ult>t||j.strike){if(j.strike&&j.strike-t<.44){let w=max(0,(j.strike-t)/.44);spawn({gridPad:9,at:[a.space,a.x-1.1*sin(r),a.y-.72+w*1.91,a.z-1.1*cos(r)],rotation:[1.4,r,w*4],passable:true,ends:t+.04})}if(j.strike&&t>=j.strike){j.strike=0;for(let i=0;i<16;i++){let a=i*PI/8;spawn({penalty:true,passable:true,at:at(-.85),rotation:[0,a,0],ends:t+.6,'light/lamp':{intensity:2,range:14,castShadow:false},color:[.92,.12,96]})}p.impactTime=t;tone('cdn/sfx-heavy-metal-ground-slam.mp3',p,1,.64);tone('cdn/sfx-thunder-rolling-through-a-stone-temple.mp3',p,.72,1.1)
   for(let u of new Set(list)){let q=u.at;if(q&&hypot(q.x-a.x,q.y-a.y,q.z-a.z)<34)hit(u,165,true)}
  }return}
 let moving=hypot(m.x,m.z)>.28||m.airborne||m.swims
 if(moving||p.shoulder||input.fire||input.fight||j.swing>t||j.dash>t||j.aim>t){j.idle=j.em=0}else if(!(j.em>t)){j.idle=(j.idle||0)+dt;if(j.idle>=12)shout(p,4)}
 if(v.spDodge.pressed)j.pressed=t
 const tap=v.spDodge.released&&j.pressed!=null&&t-j.pressed<.23
 if(v.spDodge.released)j.pressed=null
 if((tap||input.trick||v.spDodge.pressed&&!moving&&hypot(p.walk.move.right,p.walk.move.forward)<.1)&&!(j.cd>t)){
  reset(j);j.pressed=null;p.shoulder=p.touchAim=false;j.dash=t+.46;j.yaw=p.rotation.y=r;j.cd=t+2.4;p.spSafe=t+.58;j.guards=new Set();j.contact=0
  tone('cdn/sfx-low-swirling-whoosh-quick-fabric-snap.mp3',p,.8);burst(at(),.92)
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
  let combo=j.swing>t-.65?(j.combo+1)%3:0;reset(j);p.shoulder=p.touchAim=false;j.yaw=p.rotation.y=r;j.combo=combo;j.duration=[.48,.57,.68][combo];j.swing=t+j.duration;j.contact=t+[.163,.29,.389][combo];j.repeat=0;j.drive=t+(combo===2?.15:.091);;
  tone('cdn/sfx-metal-disc-fast-whoosh.mp3',p,.65,1.27-combo*.195)
 }
 if(j.contact&&t>=j.contact||j.repeat&&t>=j.repeat){let second=!j.contact;if(second){j.repeat=0;tone('cdn/sfx-metal-disc-fast-whoosh.mp3',p,.48,1.5)}else j.contact=0
  let c=j.combo;radial([24,48,86][c],c===1?3.48:3.17,c===1,false)
  if(c===2){burst([a.space,a.x-sin(j.yaw)*1.18,a.y-.72,a.z-cos(j.yaw)*1.18],2);tone('cdn/sfx-heavy-metal-ground-slam.mp3',p,.56,1.32)}
 }
 if(j.swing>t)return
 if(p.shoulder||j.aim>t)j.pitch=k
 if(input.fire&&!(j.next>t)){j.next=t+.44;j.aim=t+.57;j.pitch=k;j.side=1;j.shot=t;j.release=t+.088;p.rotation.y=r;j.em=j.idle=0;;}
 if(!j.release||t<j.release)return
 j.release=0;tone('cdn/sfx-fast-blade-throw-whistle.mp3',p,.59,1.27+j.side*.09)
 const o=mainCamera.at,d=[-sin(r)*cos(k),sin(k),-cos(r)*cos(k)],h=castRim(p,o,d,114),surface=h?{...h}:null
 let dist=h?h.distance:114,target
 for(let u of list){let q=u.at;if(!q)continue
  let x=q.x-o.x,y=q.y-o.y+(u.jewel===22?1.63:u.jewel!==undefined?.81:0),z=q.z-o.z,l=x*d[0]+y*d[1]+z*d[2],radius=u===fish?2.3:u.jewel===22?1.62:u.jewel!==undefined?.88:.62
  if(surface?.thing===u||surface?.thing?.at?.parent===u){target=u;break}
  if(u.motorArt===undefined&&l>.2&&l<dist&&hypot(x-l*d[0],y-l*d[1],z-l*d[2])<radius){target=u;dist=l}
 }
 if(a.space===1){alarm(a.x,a.z,false);let person=bystander(p,o,d,dist);if(person){dist=hypot(person.x-o.x,person.y-o.y,person.z-o.z);j.hit=t+.18;target=null}}
 const x=a.x-.39*sin(r)+.17*j.side*cos(r),y=a.y+.38,z=a.z-.39*cos(r)-.17*j.side*sin(r),X=o.x+d[0]*dist-x,Y=o.y+d[1]*dist-y,Z=o.z+d[2]*dist-z,L=hypot(X,Y,Z)||1
 let rot=[atan2(Y,hypot(X,Z)),atan2(-X,-Z),.24*j.side],dur=min(.48,max(.038,L/106)),at0=[a.space,x,y,z]
 let blade=spawn({gridPad:8,at:at0,passable:true,size:[.81,.81,.81],rotation:rot,ends:t+dur}),wake=spawn({crescent:5,at:at0,rotation:rot,passable:true,ends:t+dur})
 j.flights=j.flights||[];const flight={start:t,dur};j.flights.push(flight)
 flight.fly=(q)=>{if(!blade.at||!wake.at)return;let point=[a.space,x+q*X,y+q*Y,z+q*Z];blade.at=point;blade.rotation.z=q*L*1.54;wake.at=point;wake.size=[1,1,min(3.35,L*q)]}
 // The reticle selects on release; damage lands with the leading edge.
 flight.land=()=>{if(a.space!==at0[0])return;if(target?.at&&list.includes(target)&&!(target===fish&&!v.boss))hit(target,39);else if(surface&&dist===surface.distance)rebound(p,surface,d);if(target||surface)burst([a.space,x+X,y+Y,z+Z],.58)}
}
const voices=['cdn/value.18a2c529ee9b6629fc3eef5321cdf83388e4fae6168cdc33de16e141fd12f4d3.mp3', 'cdn/value.13c7ecd8afa895ce8aa8c9364a8e2304dedb8e70d08fd0128582275442adb118.mp3', 'cdn/value.9e2c6aadbc3de38ed393c414fc975acff2d5bfa9983e7193d6b8b4a645477ca2.mp3', 'cdn/value.e69eef26d2a97be4eb2c47c26fb84ceec643f282e473c4658c2c7485e9b4d6a8.mp3']
export function shout(p,k){let j=p.grid||(p.grid={});j.em=time.now+(k===4?2:2.6);j.spoke=time.now;j.sign=k;j.idle=0;if(k<4&&!hasRead(p)){p.gridVoice?.stop(.08);p.gridVoice=sound(voices[k],p,{rate:delivery(10),group:'voice'})}}
