import {hasRead} from './readActive'
import {pit} from "./sandbank"
import {level as lakeTop} from 'lib/water'
import {depthCharge} from './depthCharge'
import {pressure as vuBlast,hitRide as vuHit} from './damage'
import './pumpkinBurst'
import {damageCrate,damageShark} from './umRate'
import {sound} from './heroMix'
import {raycast} from 'lib/ray'
import {mock,mount} from './osborn'
import {foes,realmHit} from './realm'
import {scatter} from './fracture'
import {rebound} from './rebound'
const {sin,cos,min,max,hypot}=Math
export function terror(p,dt,input,boxes,fish,remove){let v=p.voyage,a=p.at,t=time.now,j=p.gob||(p.gob={}),r=p.strikeYaw??mainCamera.rotation.y,k=mainCamera.rotation.x,s=sin(r),c=cos(r),m=p.motion.move;if(p.fallState||v.seat)return
let list=(a.space===4||a.space===7||a.space===21&&!p.voyage.story&&p.voyage.destination===10)?[...foes()]:a.space===1?boxes.map(b=>b.t).filter(Boolean):[];if(fish)list.push(fish)
function hit(o,d,n,gold=false){for(let u of [...list,...near([a.space,o.x,o.y,o.z],d,'motorArt')]){let q=u.at;if(u.motorArt!==undefined&&d>=6)continue;if(!q||hypot(q.x-o.x,q.y-o.y,q.z-o.z)>d||gold&&j.done.has(u))continue;if(gold)j.done.add(u);let b=boxes.find(b=>b.t===u),x=q.x-o.x,z=q.z-o.z,l=hypot(x,z)||1;if(b){if(damageCrate(v,b,n,gold)<=0){scatter(q.x,q.y,q.z,x/l,z/l,8);remove(u);b.t=null;b.resp=12}}else if(u===fish){damageShark(v,v.boss-(v.boss<=5?v.boss:min(15,n/7,v.boss-1)),gold);u.white.pain=1}else if(u.jewel!==undefined){if(gold&&u.jewel!==22)spawn({at:[a.space,q.x,q.y+.8,q.z],oscorp:18,passable:true,ends:t+.33,'fx/emit':{dust:5,push:[0,3,0],lasts:.6},color:[.93,.21,145]});realmHit(p,q.x,q.y,q.z,2,n,true,gold,false,u);if(u.at&&!u.valeDead&&u.jewel!==22&&!u.crimeAuto){u.at.x+=5*x/l;u.at.z+=5*z/l;u.valeNext=t+1}}else rebound(p,{thing:u,x:q.x,y:q.y+.7,z:q.z,nx:-x/l,ny:.1,nz:-z/l},[x/l,0,z/l],gold);;;p.impactTime=t-.24}}
function blast(o,g){
 pit(o,g?1.18:.92,a.space)
 vuBlast(a.space,o.x,o.y,o.z,g?12:6,g?282:177)
 hit(o,g?16:6,g?999:61,g)
 const at=[a.space,o.x,o.y+.18,o.z],scale=g?1.45:1,dist=hypot(o.x-a.x,o.y-a.y,o.z-a.z),kick=max(0,1-dist/(32*scale))
 if(kick)p.impactTime=max(p.impactTime??-10,t-.49+.38*kick)
 if(depthCharge(a.space,o.x,o.y,o.z,scale))return
 sound('cdn/sfx-heavy-explosion.mp3',at,{gain:g?.89:1.55,rate:.94+Math.random()*.1})
 sound('cdn/sfx-massive-bass-heavy-explosion-and-falling-debris.mp3',at,{gain:g?.76:1.18,rate:g?.79:.94})
 for(let i=0;i<8;i++){
  let angle=2.4*i+t,r=i?(.48+Math.random()*.82)*scale:0,w=scale*(i?.82+Math.random()*.76:2.28)
  let puff=spawn({at:[a.space,o.x+cos(angle)*r,o.y+.27+(i?Math.random()*1.2:.17),o.z+sin(angle)*r],passable:true,size:[w,w,w],pumpkinBurst:{age:0,green:g?1:0,seed:Math.random()*30},color:g?[.91,.19,134]:[.9,.14,65],ends:t+1.65})
  if(!i){puff['light/lamp']={intensity:68,range:10*scale,castShadow:false};puff['fx/emit']={fire:g?0:4,smoke:4,out:7,push:[0,4,0],glow:3,lasts:.19}}
 }
 for(let i=0;i<42;i++){
  let angle=i*2.4+t,vel=(5+Math.random()*19)*scale,life=.22+Math.random()*.58,hot=i%4!==0
  spawn({at,passable:true,rotation:[0,angle,0],color:hot?[.88,.16,60]:[.32,.052,44],size:hot?[.023,.023,.14+Math.random()*.23]:[.082,.055,.097],strikeFX:{shape:hot?1:0,life,speed:[vel*sin(angle),1+Math.random()*12,vel*cos(angle)]},ends:t+life})
 }
}
let shots=j.shots||(j.shots=[])
function launch(type,i=0){let gun=type===15,g=type===13,b=type===12,speed=g?19:b?36:94,side=gun?i*.27:.35,at=[a.space,a.x+c*side-s*.65,a.y+(gun?-.84:.31),a.z-s*side-c*.65],o=spawn({at,rotation:[k,r,0],passable:true,oscorp:type,ends:t+3}),aim=mainCamera.at,dir=[-s*cos(k),sin(k),-c*cos(k)],target=raycast(aim,dir,68,p),dist=max(6,target?.distance||46),x=aim.x+dir[0]*dist-at[1],y=aim.y+dir[1]*dist-at[2],z=aim.z+dir[2]*dist-at[3],l=hypot(x,y,z);shots.push({o,g,b,gun,x:g?i*14*c-11*s:x/l*speed,y:g?-29:y/l*speed+(b?min(9,l*.26):0),z:g?-i*14*s-11*c:z/l*speed,end:t+(g?1.35:2.6)})}
if(input.ultimate&&v.charge>=100){v.charge=0;j.done=new Set();p.umLeft=75;mount(p,j);j.raise=t+.58;m.vy=18;j.drop=t+.64;mock(p,4)}
if(j.drop&&t>=j.drop){j.drop=0;for(let i of [-1,0,1])launch(13,i)}
if((input.trick||v.spDodge.pressed)&&!(j.cd>t)){j.cd=t+1.32;j.dash=t+.39;j.dx=Math.sign(p.walk.move.right)||1;j.dz=p.walk.move.forward||0;if(j.dz&&!p.walk.move.right)j.dx=0;sound('cdn/sfx-metal-disc-fast-whoosh.mp3',p);if(j.fly){for(let i of [-1,1])launch(15,i);sound('cdn/sfx-machine-gun-short-burst.mp3',p)}}
if(input.fight)j.queue=true;if(j.queue&&!(j.swing>t)){j.queue=false;j.combo=j.swing>t-.74?(j.combo+1)%3:0;j.duration=[.38,.41,.59][j.combo];j.swing=t+j.duration;j.hit=t+j.duration*.56;if(j.combo===2&&!j.fly)m.vy=5;sound('cdn/sfx-heavy-swing-whoosh-thud.mp3',p)}if(j.hit&&j.hit<=t){j.hit=0;hit(a,j.combo===2?6:3.7,43+j.combo*22);;}
if(input.fire&&(!(j.next>t)||v.fire.pressed)){let bat=v.fire.pressed&&j.last>t-.45;j.last=t;j.next=t+.55;j.aim=t+1.5;j.release=t+.39;launch(bat?14:12);if(!hasRead(p)&&!bat&&!(j.laugh>t)&&!(j.em>t)){j.laugh=t+5.5;sound('cdn/value.2ca929d6cb1242f0001648cd7c281852671067a63849b79b6e38da4e650ed640.mp3',p,{group:'voice',gain:.43,rate:1.08+.09*sin(t)})}sound(bat?'cdn/sfx-whistling-throwing-knife.mp3':'cdn/sfx-metal-disc-fast-whoosh.mp3',p);;}
for(let i=shots.length-1;i>=0;i--){let b=shots[i],o=b.o.at;if(!o||o.space!==a.space){shots.splice(i,1);continue}if(b.b||b.g)b.y-=dt*21;let l=hypot(b.x,b.y,b.z)||1,f=[b.x/l,b.y/l,b.z/l],h=raycast(o,f,l*dt+.09,p),step=h?max(0,h.distance-.1):l*dt;if(h&&!b.b&&!b.g)pit(h,.2,a.space);o.x+=step*f[0];o.y+=step*f[1];o.z+=step*f[2];if(!b.gun)b.o.rotation.z+=dt*13;if((b.b||b.g)&&b.y<0){let top=lakeTop(a.space,o.x,o.z);if(Number.isFinite(top)&&top>-100&&o.y<=top+.17){o.y=Math.min(o.y,top-.38);blast(o,b.g);destroy(b.o);shots.splice(i,1);continue}}if(h&&b.b&&!b.bounced){let dot=b.x*h.nx+b.y*h.ny+b.z*h.nz;b.x=(b.x-2*dot*h.nx)*.32;b.z=(b.z-2*dot*h.nz)*.32;b.y=max(3,(b.y-2*dot*h.ny)*.24);b.bounced=true;b.end=t+.32;sound('cdn/sfx-sharp-metallic-impact-ping-and-ring.mp3',b.o);continue}if(h||t>b.end||list.some(u=>u.at&&hypot(u.at.x-o.x,u.at.y-o.y,u.at.z-o.z)<1.4)){if(b.b||b.g)blast(o,b.g);else hit(o,2.7,36);destroy(b.o);shots.splice(i,1)}}}
