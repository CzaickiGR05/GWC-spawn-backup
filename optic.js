import {hasRead} from './readActive'
import {fuses} from "./sandbank"
import {sweepVU,contactVU} from './rideContact'
import {pressure as vuBlast,hitRide as vuHit} from './damage'
import {delivery} from './delivery'
import {damageCrate,damageShark} from './umRate'
import {trail} from './scorch'
import {pose,motion,play,stop} from 'lib/motion'
import {bodies} from 'lib/bodies'
import {hand} from 'lib/hands'
import {finish} from "./pulseHit"
import {strikeAt} from "./impacts"
import {level} from "lib/water"
import {shockWind} from "./breeze"
import {crater} from "./sandbank"
import {raycast} from 'lib/ray'
import {sound} from './heroMix'
import {foes,realmHit} from './realm'
import {scatter,smash} from './fracture'
import {drop} from './gannoid'
import {hurt} from './trauma'
const {sin,cos,min,max,hypot}=Math
function state(p){return p.optic||(p.optic={next:0,bank:0,last:-3,slide:0,um:0})}
function add(a,d,l){return {x:a.x+d[0]*l,y:a.y+d[1]*l,z:a.z+d[2]*l}}
function dir(a,b){let x=b.x-a.x,y=b.y-a.y,z=b.z-a.z,l=hypot(x,y,z)||1;return [x/l,y/l,z/l]}
function dist(a,b){return hypot(a.x-b.x,a.y-b.y,a.z-b.z)}
function line(a,b,w=.08,d=.11){let x=b.x-a.x,y=b.y-a.y,z=b.z-a.z;spawn({ruby:true,passable:true,at:[mainCamera.at.space,a.x+x/2,a.y+y/2,a.z+z/2],rotation:[-Math.atan2(y,hypot(x,z)),Math.atan2(x,z),0],size:[w,w,hypot(x,y,z)],ends:time.now+d})}
function ring(a,r,d=[0,1,0]){let q=Math.atan2(d[0],d[2]),last;for(let i=0;i<=22;i++){let k=i*Math.PI/11,x=cos(k)*r,y=sin(k)*r,b={x:a.x+x*cos(q)-y*d[1]*sin(q),y:a.y+y*hypot(d[0],d[2]),z:a.z-x*sin(q)-y*d[1]*cos(q)};if(last)line(last,b,.047,.13);last=b}}
function pop(a){for(let i=0;i<10;i++)line(a,add(a,[sin(i*7),cos(i*4),sin(i*5)],.49),.029);spawn({passable:true,at:[mainCamera.at.space,a.x,a.y,a.z],color:[.68,.25,22],'fx/emit':{dust:3,out:5,glow:4,lasts:.26},ends:time.now+.12})}
function zap(p,rate=1){sound('cdn/sfx-punchy-sci-fi-energy-cannon-blast-sharp-crack-low-thump.mp3',p,{rate,gain:.7})}
export function steps(p,m,dt,x,z,jump,r){let j=state(p),t=time.now,a=p.at,h=sin(r),c=cos(r),air=m.airborne,hold=p.walk.jump.held||p.touchWing
let speed=j.um>t?0:j.draw!=null?3:p.voyage.dash.held?11:7.8,f=speed*z,l=speed*x
if(j.slide>t){l=j.lr*17;f=j.lr?-4:-17;let q={x:a.x,y:a.y-.81,z:a.z};line(q,add(q,[h*f-c*l,0,c*f+h*l],.065),.068,.16)}else if(j.um>t)f=-.83
m.x=l*c-h*f;m.z=-l*h-c*f;m.step=.51
if(!air){if(jump){m.vy=8.8;j.take=t}j.hop=false}else{m.vy-=14*dt;if(jump&&!j.hop&&!j.slam){m.vy=max(m.vy,4);j.hop=true;j.brake=t+.32;zap(p,1.36)}if(!j.slam&&(j.brake>t||hold&&m.vy<0)){m.vy=max(-3,m.vy);j.cushion=true;j.tap=t+.15;let b={x:a.x-h*.39,y:a.y+.63,z:a.z-c*.39};line(b,raycast([a.space,b.x,b.y,b.z],[0,-1,0],18,p)||add(b,[0,-1,0],18),.12,.04)}
if(z>.4&&hold&&!j.slam){let q=raycast([a.space,a.x,a.y+1.65,a.z],[ -h*.48,-1,-c*.48],2,p);if(q&&q.ny>.72&&q.y>a.y-.55){m.vy=6;j.vault=t+.29}}
if(j.slam)m.vy=-26}
}
export function landed(p,f){let j=state(p),m=p.motion.move;if(j.tap>time.now||j.draw!=null||j.lock!=null||j.um>time.now||j.slide>time.now||j.last>time.now-.39||hypot(m.x,m.z)>.15)p.rotation.y=mainCamera.rotation.y;if(m.airborne)return;if(j.cushion||j.slam){let q=add(p.at,[0,-1,0],.8);ring(q,2);pop(q);zap(p,.73);j.wave=j.slam;j.land=time.now+.27;j.slam=j.cushion=false}else if(f>11&&!m.swims)hurt(p,min(100,(f-10)*6),'HARD FALL',1,-2,-3)}
export function optic(p,dt,input,boxes,fish,remove){let v=p.voyage,t=time.now,j=state(p),a=p.at,c=mainCamera,r=p.strikeYaw??c.rotation.y,k=c.rotation.x,d=[-sin(r)*cos(k),sin(k),-cos(r)*cos(k)],o=add(a,d,p.motion.move.swims?.28:.16);o.y+=(p.motion.move.swims?.263:p.performer?.opticLens?.808:.776)-(j.um>t?.066:0)-d[1]*(p.motion.move.swims?.28:.16)
let list=(a.space===4||a.space===7||a.space===21&&!p.voyage.story&&p.voyage.destination===10)?[...foes()]:boxes.filter(b=>b.t?.at).map(b=>b.t);if(fish)list.push(fish);for(let u of near(p,80,'motorArt'))list.push(u)
function ray(b,u,l){return raycast([a.space,b.x,b.y,b.z],u,l,p)}
function hit(u,n,um=false){if(!u?.at||um&&j.done.has(u))return;if(um)j.done.add(u);let b=boxes.find(e=>e.t===u),q=u.at;if(b){if(damageCrate(v,b,n,um)<=0){scatter(q.x,q.y,q.z,d[0],d[2],7);drop([1,q.x,q.y,q.z],3);remove(u);b.t=null;b.resp=12}}else if(u===fish){damageShark(v,um?v.boss<=5?0:max(1,v.boss-15):max(0,v.boss-n/6),um);u.white.pain=1}else if(u.jewel!==undefined){realmHit(p,q.x,q.y,q.z,2,n,true,um,false,u);if(u.jewel!==22&&u.at&&!u.crimeAuto){q.x+=d[0]*n*.042;q.z+=d[2]*n*.042}}else if(u.velocity){u.velocity.x+=d[0]*n*.12;u.velocity.z+=d[2]*n*.12};}
function sustain(start,end,h,w,um){
 const x=end.x-start.x,y=end.y-start.y,z=end.z-start.z
 const at=[a.space,start.x+x*.5,start.y+y*.5,start.z+z*.5],size=[w,w,hypot(x,y,z)],rotation=[-Math.atan2(y,hypot(x,z)),Math.atan2(x,z),0]
 if(!j.rayBody?.at)j.rayBody=spawn({ruby:true,passable:true,at,size,rotation,ends:t+.06})
 else {j.rayBody.at=at;j.rayBody.size=size;j.rayBody.rotation=rotation;j.rayBody.ends=t+.06}
 if(!h){j.contact=false;return}
 const spot=[a.space,h.x+h.nx*.15,h.y+h.ny*.15,h.z+h.nz*.15],gain=um?120:46+210*(w-.094)
 if(!j.glint?.at)j.glint=spawn({at:spot,passable:true,portraitVoice:true,color:[.63,.25,24],'light/lamp':{intensity:gain,range:um?8:5,castShadow:false},ends:t+.07})
 else {j.glint.at=spot;j.glint.light.lamp.intensity=gain;j.glint.ends=t+.07}
 if(!j.contact){percussion(p,j,h,u,um,w>.12,true);j.contact=true}
}
function path(b,u,count,w,preview,bank,um){let seen=new Set();for(let i=0;i<count;i++){let wall=ray(b,u,100),h=wall?{...wall,x:wall.x,y:wall.y,z:wall.z,distance:wall.distance,nx:wall.nx,ny:wall.ny,nz:wall.nz,thing:wall.thing}:null;if(a.space===1&&a.x> -1500&&u[1]<-.01){let l=(-1.35-b.y)/u[1];if(l>0&&l<100){let q=add(b,u,l),top=level(1,q.x,q.z);if(top<0&&top> -2){l=(top-b.y)/u[1];if(l>0&&l<(h?.distance??100))h={...add(b,u,l),wet:true,nx:0,ny:1,nz:0}}}}let e=h||add(b,u,100),target=null,L=dist(b,e);for(let obj of list){if(!bank&&obj.jewel!==undefined)continue;if(!obj.at||seen.has(obj))continue;let q=obj.at,l=dist(q,b);if(l>L+2)continue;let off=dist(add(b,u,l),q);if(off<(obj===fish?4:um?2:bank?max(1,l*.42):1)&&(!bank||!ray(b,dir(b,q),max(.01,l-1.6)))){target=obj;e=q;L=l}}

e={x:e.x,y:e.y,z:e.z};L=dist(b,e)
// Sweep each drawn segment against feet-to-head capsules. Resolve damage only on pulses.
if(!preview){
 const axis=dir(b,e),damage=um?500:count>1?90:36
 let flashes=0
 for(const enemy of list){
  if(!enemy.at||enemy.jewel===undefined||seen.has(enemy)||enemy.valeDead||um&&j.done.has(enemy))continue
  const q=enemy.at,x=q.x-b.x,z=q.z-b.z,y=q.y-b.y,flat=axis[0]*axis[0]+axis[2]*axis[2]
  const projection=x*axis[0]+z*axis[2],along=flat>.00001?projection/flat:0
  const low=y+.26,high=y+(enemy.riot?1.64:1.86),height=max(low,min(high,axis[1]*along))
  const l=max(0,min(L,projection+height*axis[1])),vY=l*axis[1]
  if(hypot(x-l*axis[0],max(0,low-vY,vY-high),z-l*axis[2])>(um?2:.39+w*.5))continue
  seen.add(enemy);hit(enemy,damage,um)
  if(flashes++<3&&!um&&count>1)pop(add(b,axis,l))
 }
 if(target&&!seen.has(target))hit(target,damage,um)
}
if(target)seen.add(target);
const held=count===1&&!preview
if(held){sustain(b,h||add(b,u,100),h,w,um);if(h)trail(p,j,h,0,um?.83:w+.044,finish(h))}
if(!preview&&h&&(!target||target.motorArt!==undefined&&dist(h,e)<3)){if(!held)trail(p,j,h,i,w+.044,finish(h));percussion(p,j,h,u,um,count>1||w>.12,false,held)}
if(!held)line(b,e,w,preview?.048:.15);if(um){let z=(t*32)%7;for(;z<L;z+=7)ring(add(b,u,z),.72+min(1,z*.04),u)}else if(!held&&!preview&&target)pop(e);if(preview)ring(e,.34,u)
if(i+1===count||h?.wet)break;if(!target&&h){let n=[h.nx,h.ny,h.nz],dot=n.reduce((s,x,k)=>s+x*u[k],0);u=u.map((x,k)=>x-2*n[k]*dot)}else if(bank)u=[u[2],-.27,-u[0]];else break;b=add(e,u,.08)}}
let aim=ray(c.at,d,100)||add(c.at,d,100),u=dir(o,aim)
if(input.ultimate&&v.charge>=100&&t>=j.um){j.contact=false;j.um=t+2.5;j.done=new Set();j.lock=j.draw=null;p.umLeft=75;v.charge=0;sound('cdn/sfx-rising-electric-whine-then-three-second-energy-laser.mp3',p)}
if(j.um>t){path(o,u,1,1.13,false,false,true);return}
if(j.wave){j.wave=false;sweepVU(p,a,6,60);for(let z of list)if(z.at&&dist(z.at,a)<6)hit(z,86)}
if(input.fight&&t-j.last>.26){j.combo=t-j.last<1?(j.combo+1)%3:0;j.last=t;zap(p,1.3);if(p.motion.move.airborne){j.slam=true;line(o,add(o,[0,-1,0],7),.22)}else{sweepVU(p,{x:a.x-sin(r),y:a.y,z:a.z-cos(r)},j.combo===2?5:1.13,15+j.combo*13);for(let z of list)if(z.at&&dist(z.at,a)<(j.combo===2?6:2.6))hit(z,[32,46,78][j.combo]);if(j.combo===2)for(let i=-6;i<=6;i++)line(o,add(o,[-sin(r+i*.14),0,-cos(r+i*.14)],5))}}
let hold=v.trick.held||p.touchDash;if((hold||input.trick)&&j.lock==null&&j.draw==null)j.lock=t
if(j.lock!=null){let long=t-j.lock>.29;if(long&&t>=j.bank)path(o,u,3,hold?.023:.18,hold,true,false);if(!hold){if(!long&&t>=j.slide+.42){j.slide=t+.32;j.lr=Math.sign(p.walk.move.right);p.spSafe=t+.39;line(o,add(o,[-sin(r),-.65,-cos(r)],2.6),.14);zap(p)}else if(long&&t>=j.bank){j.bank=t+4;zap(p,.78);;}j.lock=null}return}
if(input.fire){if(j.draw==null){j.contact=false;j.draw=t;j.pulse=0;j.burn0=null;zap(p,.94)}
 let focus=t-j.draw>=.4,w=.094+.076*max(0,min(1,(t-j.draw-.32)/.16))
 if(t>=j.pulse){j.pulse=t+.24;;;path(o,u,1,w,false,false,false)}else{let h=ray(o,u,100);sustain(o,h||add(o,u,100),h,w,false);if(h)trail(p,j,h,0,w+.044,finish(h))}
}else if(j.draw!=null){let focus=t-j.draw>=.4;j.draw=null;j.tap=t+.27;j.next=t;;}}
export function command(p,k,tell){let j=state(p);j.em=k+1;j.until=time.now+3;if(hasRead(p))return;tell(['To me, my X-Men. Stay sharp.','Textbook execution. Just like we drilled in the Danger Room.',"That wasn't the plan. Improvising gets people hurt.","Heh. Looks like we didn't even need Plan B."][k],4);p.bark?.stop(.1);p.bark=sound(['cdn/value.59e5ffd00dd1cadbb7ae986346da9ee3430ddedaf9e67ffccd4682ff1c16cc51.mp3','cdn/value.feb12189e732603aeedf7d59529151f81c4bbb04dc0eca68aeb478ccf97959e3.mp3','cdn/value.b613c63906f36fb291e35892b04e511d45e0eb98637a2cf23f64ad2fc1ec62d6.mp3','cdn/value.61689caa607ccf439b5ff107bc4753ae10f3273715ac210b5eed48a0a418a260.mp3'][k],p,{rate:delivery(6),group:'voice'})}
export function stance(p,b,dt){let j=state(p),m=p.motion.move,t=time.now,h=min(1,hypot(m.x,m.z)/7),w=sin(t*13)*h,um=j.um>t,e=j.until>t?j.em:0,tap=j.tap>t||j.lock!=null||j.draw!=null||e===1||e===3,slide=j.slide>t,kick=j.slam||j.vault>t||j.combo===1&&t-j.last<.36,low=slide||j.land>t
let rig=bodies.rest(b)?.rig;if(!rig)return
let reach=um?2:tap?1:0
let wet=m.swims;if(reach!==b.reaching||wet!==b.wetTemple){b.wetTemple=wet;if(b.touchClip)stop(b,b.touchClip,.09);b.reaching=reach
 if(reach){b.touchClip=motion(rig,'optic temple4 '+reach+(wet?' swim':''),1,c=>{for(let s of reach===2?[-1,1]:[1]){let id=s===1?'rightHand':'leftHand';c.ik(id,s*.082,wet?.064:.408,wet?-.11:-.084);c.pole(id,s*.23,wet?-.025:.2,-.15)}},{loop:true,keys:2});play(b,b.touchClip,{fade:.065,here:true})}
 for(let side of ['left','right'])hand(b,side,reach&&(side==='right'||um)?{index:[0,0],middle:[0,0],ring:[1,1],little:[1,1]}:null)}
if(low||um)b.at.y-=low?.22:.066
b.rotation.y+=kick&&!j.slam&&!(j.vault>t)?(t-j.last)*17.45:0
if(m.swims||p.fallState)return
let speed=hypot(m.x,m.z),air=m.airborne,run=min(1,speed/11),a=1-Math.exp(-dt*15)
b.stride=(b.stride||0)+(air||slide?0:dt*(6+speed*.72))
b.pace=(b.pace||0)+(h-(b.pace||0))*a
let pace=b.pace,beat=sin(b.stride),breath=sin(t*2.35),turn=beat*pace,free=!tap&&!um&&!low&&!kick
if(!air&&free)b.at.y+=.036*pace*(.3-cos(2*b.stride))+.004*breath*(1-pace)
pose(b,'head',j.cushion?-.74:e===2?.16*sin(t*6):.024*breath+.09*run,e===3?.33*sin(t*7):free?.11*sin(t*.93)*(1-pace)+.09*turn:0,e===4?.16:0,1)
pose(b,'chest',slide?.41:um?-.17:-.195*run+.035*breath,free?-.17*turn:0,.048*turn,1)
for(let s of [-1,1]){let side=s===1?'right':'left',jab=j.combo===0&&t-j.last<.2&&s>0,active=low||um||kick
let swing=beat*s*pace,fold=max(0,s*cos(b.stride))*pace,reachArm=um||tap&&s>0
pose(b,side+'UpperLeg',active?(kick&&s>0?1.62:low?1.12:.36):air?.55+s*.44:.06+swing*(.52+.37*run)+.34*fold,0,s*(um?.46:active?.28:.105),1)
pose(b,side+'LowerLeg',active?(low?-1.63:um?-.62:-.11):air?-1.02+s*.26:-.115-fold*(.68+.87*run),0,0,1)
pose(b,side+'UpperArm',jab?1.55:e===2?.89:air?.35-s*.43:-.09-.71*swing+.04*breath,0,-s*(air?.31:.685),reachArm?0:1)
pose(b,side+'LowerArm',jab?.05:e===2?1.56:.24+pace*.94-.22*swing,0,0,reachArm?0:1)}}
function percussion(p,j,h,u,um,heavy,opening=false,silent=false){
 let t=time.now;if(!opening){if(um&&j.thump>t)return;j.thump=t+.105}
 let {x,y,z,nx,ny,nz,thing}=h,space=p.at.space,mat=finish(h),wet=mat==='water',hard=mat==='metal'||mat==='glass',power=um?2:heavy?1.35:1
 let fresh=!j.scar||dist(h,j.scar)>.49||t>j.scar.expire
 if(fresh)j.scar={x,y,z,expire:t+1.8}
 if(!opening&&thing&&!vuHit(thing,h,um?120:heavy?19:13))smash(thing,um?148:heavy?96:54,u[0],u[2]);if(space===1&&x> -1500&&fresh){shockWind(x,y,z);if(mat==='sand'&&ny>.68&&!fuses(h,space))crater(x,y,z)}

 if(silent)return
 strikeAt(mat,{x,y,z,nx,ny,nz,thing,space,visor:true,forceScale:6*power,quiet:j.crack>t},false);if(!(j.crack>t))j.crack=t+.22
 if(!opening)spawn({at:[space,x+nx*.17,y+ny*.17,z+nz*.17],passable:true,portraitVoice:true,color:[.63,.25,24],'light/lamp':{intensity:88*power,range:5*power,castShadow:false},'fx/emit':{dust:wet||hard?0:9*power,mist:wet?18:0,push:[nx*4,ny*4+2,nz*4],out:4*power,lasts:.56},ends:t+.12})
 if(space===7&&x< -1500)spawn({at:[space,x,y,z],passable:true,portraitVoice:true,paneWave:true,ends:t+.48})
}
