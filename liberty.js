import {hasRead} from './readActive'
import {inNY,namesNY} from './cityVoice'
import {delivery as saluteRate} from './delivery'
import {damageCrate,damageShark} from './umRate'
import {equipped} from "./outfits"
import {steve} from "./rogers"
import {rebound,castRim} from "./rebound"
import {wings} from "./feathers"
import {strap} from "./strap"
import {pose} from 'lib/motion'
import {raycast} from 'lib/ray'
import {sound} from './heroMix'
import {foes,realmHit} from './realm'
import {smash,scatter} from './fracture'
import {drop} from './gannoid'
import {suit} from './iron'
import {soldier} from './ssr'
import {feel} from "./shieldFeel"
const {sin,cos,hypot,min,max,PI}=Math
function state(p){return p.liberty||(p.liberty={last:-5,roll:0,team:0,crash:0})}
function pt(a,r,x,y,z){return {space:a.space,x:a.x+x*cos(r)-z*sin(r),y:a.y+y,z:a.z-z*cos(r)-x*sin(r)}}
function loc(a){return [a.space,a.x,a.y,a.z]}
function dist(a,b){return hypot(a.x-b.x,a.y-b.y,a.z-b.z)}
function dir(a,b){let l=dist(a,b)||1;return [(b.x-a.x)/l,(b.y-a.y)/l,(b.z-a.z)/l]}
function plus(a,d,l){return {space:a.space,x:a.x+d[0]*l,y:a.y+d[1]*l,z:a.z+d[2]*l}}
function ping(p,rate=1){sound('cdn/sfx-sharp-metallic-impact-ping-and-ring.mp3',p,{rate})}
function flash(a,n=1){spawn({portraitVoice:true,passable:true,at:loc(a),color:[.81,.16,n>2?49:212],'fx/emit':{glow:6*n,fire:n>2?25:0,smoke:n>2?20:0,dust:9*n,out:6*n,lasts:.5},ends:time.now+.15})}
function beam(a,b,w,h){let d=dir(a,b),l=dist(a,b);spawn({rally:true,at:loc(plus(a,d,l*.5)),rotation:[-Math.asin(d[1]),Math.atan2(d[0],d[2]),0],color:[.72,.21,h%360],size:[w,w,l],passable:true,ends:time.now+.09})}
function wave(a,r){for(let i=0;i<48;i++)beam(pt(a,i*PI/24,0,0,r),pt(a,(i+1)*PI/24,0,0,r),.12,192+i)}
export function rush(p,m,dt,x,z,jump,r){let j=state(p),t=time.now,v=p.voyage,a=p.at,held=v.dash.held||v.trick.held||p.touchDash
if(held&&!j.held){j.start=t;j.parry=t+.21;j.blocked=false}if(!held&&j.held&&t-j.start<.23&&!j.blocked&&hypot(x,z)>.3&&t-j.last>1&&!m.airborne){j.roll=t+.39;j.rx=x;j.rz=z;p.spSafe=t+.36;sound('cdn/sfx-baton-air-swoosh-whack.mp3',p)}j.held=held;j.guard=held&&!j.fly;j.ram=j.guard&&z>.45&&t-j.start>.18
let speed=j.crash>t||j.team>t?0:j.roll>t?14:j.ram?16:j.guard?3:j.draw!=null?5:12;if(j.roll>t){x=j.rx;z=j.rz}m.x=(x*cos(r)-z*sin(r))*speed;m.z=(-x*sin(r)-z*cos(r))*speed;m.step=.64
if(!m.airborne){if(jump)m.vy=10.6}else{m.vy=j.slam?-33:m.vy-16*dt;if(z>.38&&!j.slam&&m.vy>-8){let b=pt(a,r,0,1.55,.78),q=raycast(loc(b),[0,-1,0],2,p);if(q&&q.ny>.74&&q.y>a.y-.5&&!raycast(loc(b),[0,1,0],1.6,p)){m.vy=max(6,m.vy);j.vault=t+.26}}}j.low=j.slam||m.vy< -12}
export function dropIn(p,f){let j=state(p);if(j.team>time.now||j.crash>time.now)p.rotation.y=j.r;else if(j.guard||j.draw!=null||p.shoulder)p.rotation.y=mainCamera.rotation.y;if(!p.motion.move.airborne&&(f>12||j.slam)){let a=pt(p.at,0,0,-.76,0);ping(p,.69);wave(a,j.slam?5:2);flash(a);j.land=time.now+.32;j.wave=j.slam;j.slam=j.low=false}}
export function defend(p,n,cause,x,z){let j=state(p),t=time.now,r=p.rotation.y;if(p.voyage.seat)return false;if(j.crash>t||j.team>t)return true;if(j.fly||!j.guard&&!(j.parry>t)||x*sin(r)+z*cos(r)<0)return false;j.blocked=true;let a=pt(p.at,r,0,.33,.6);flash(a);wave(a,.7);ping(p,j.parry>t?1.45:1);if(j.parry>t){j.reflect=max(n,38);j.parry=0}return true}
export function salute(p,k,tell){let j=state(p);j.e=k+1;j.until=time.now+2.6;if(hasRead(p)||k===3&&!inNY(p))return;tell(['At ease, soldier. Good to have you on the line.','I can do this all day.',"Language. And that's not how we handle things.",'Heh. Just like back in Brooklyn.'][k],3.6);p.bark?.stop(.1);p.bark=sound(['cdn/value.10f8ed2b06b3a80447a4158ef8aecb3c9fa217196c34ad8d746e71e2e3ca5434.mp3','cdn/value.b770c55ea3e187c7626898da6d742ee5188c8f3dfa3e7d074b9f0beae72055e2.mp3','cdn/value.429b9e4102264af8089b74a3d27c04bd4786f7af846ae3c565b343f1072aec03.mp3','cdn/value.18c5cf23e40302d50bd76f3db01eebf400f68b12fa626afef302196ec1a32b5f.mp3'][k],p,{rate:saluteRate(7),group:'voice'})}
export function shieldFu(p,dt,input,boxes,fish,remove){let j=state(p),t=time.now,a=p.at,v=p.voyage,r=p.strikeYaw??mainCamera.rotation.y,k=mainCamera.rotation.x,d=[-sin(r)*cos(k),sin(k),-cos(r)*cos(k)],cap=v.hero===7,call=v.partner.pressed||input.ultimate&&(v.trick.held||p.touchDash)
if(!cap&&!(j.team>t)&&!(call&&v.charge>=100))return false
let list=(a.space===4||a.space===7||a.space===21&&!p.voyage.story&&p.voyage.destination===10)?[...foes()]:boxes.map(b=>b.t).filter(Boolean);if(fish)list.push(fish);for(let u of near(p,85,'motorArt'))list.push(u)
function hit(u,n,um=false){let q=u.at,x=dir(a,q),b=boxes.find(o=>o.t===u);if(b){if(damageCrate(v,b,n,um)<=0){scatter(q.x,q.y,q.z,x[0],x[2],8);drop(loc(q),3);remove(u);b.t=null;b.resp=12}}else if(u===fish){damageShark(v,um?v.boss<=5?0:max(1,v.boss-15):max(0,v.boss-n/6),um);u.white.pain=1}else if(u.jewel!==undefined){realmHit(p,q.x,q.y,q.z,2,n,true,um,false,u);if(u.at&&u.jewel!==22&&!u.crimeAuto){q.x+=x[0]*n*.035;q.z+=x[2]*n*.035;u.valeWind=0;u.valeNext=t+1.7}}else if(u.motorArt!==undefined){let dx=q.x-a.x,dz=q.z-a.z,L=hypot(dx,dz)||1;rebound(p,{thing:u,x:q.x-dx/L*.86,y:q.y+.63,z:q.z-dz/L*.86,nx:-dx/L,ny:.12,nz:-dz/L},x,n>64)}else if(u.velocity){u.velocity.x+=x[0]*n*.11;u.velocity.z+=x[2]*n*.11};}
function area(o,l,n,um=false){for(let u of list)if(u.at&&dist(o,u.at)<l){flash(u.at);hit(u,n,um)}}
if((call||input.ultimate)&&v.charge>=100){j.fly=null;v.charge=0;p.umLeft=75;j.draw=null;j.snap=null;j.fired=false;j.r=r;if(call){j.team=t+3;j.begin=t;sound('cdn/sfx-rising-electric-whine-then-three-second-energy-laser.mp3',p)}else{j.crash=t+2.75;let o=pt(a,r,0,0,18),ground=raycast(loc(pt(o,r,0,4,0)),[0,-1,0],10,p);if(ground)o.y=ground.y;j.zone=o;sound('cdn/sfx-diving-world-war-two-bomber-engine-roar.mp3',p)}}
if(j.team>t){let u=t-j.begin,b=pt(a,j.r,0,-.02,.59),iron=pt(a,j.r,2,1.68,3.4);if(!cap){iron=pt(a,j.r,0,.39,.22);b=pt(a,j.r,1.65,-.26,3)}j.star=b;j.tank=iron;if(u>.65){beam(iron,b,.35,199);if(!j.spark||t>j.spark){flash(b,.25);j.spark=t+.24}if(u>1.35){if(!j.fired){j.fired=true;area(b,28,500,true);ping(p,.6)}for(let i=0;i<6;i++)beam(b,pt(b,u*6+i*PI/3,0,sin(i*3+u),30),.48,60*i+u*30);if(!j.ring||j.ring<t){wave(b,((u-1.35)*24)%30);j.ring=t+.09}}}return true}
if(j.crash>t){let l=j.crash-t-1;if(l>0){let b=pt(j.zone,j.r,0,l*24,-l*20);if(!j.plane?.at)j.plane=spawn({valkyrie:true,passable:true,at:loc(b),rotation:[-.78,j.r,.11],ends:t+l});j.plane.at=loc(b);for(let s of [-5,5])spawn({at:loc(pt(b,j.r,s,1,-1)),portraitVoice:true,passable:true,'fx/emit':{smoke:6,fire:4,out:4,lasts:1},ends:t+.06})}else if(!j.fired){j.fired=true;area(j.zone,19,500,true);sound('cdn/sfx-massive-bass-heavy-explosion-and-falling-debris.mp3',loc(j.zone));for(let i=0;i<9;i++){let b=pt(j.zone,i*2.4,0,1,i);flash(b,4);scatter(b.x,b.y,b.z,sin(i),cos(i),14)}wave(j.zone,16)}return true}
if(j.wave){rebound(p,castRim(p,a,[0,-1,0],2),[0,-1,0],true);area(a,5,95);j.wave=false}if(j.reflect){let u=list.filter(u=>u.at&&dist(a,u.at)<45&&dir(a,u.at)[0]*d[0]+dir(a,u.at)[2]*d[2]>.35).sort((x,y)=>dist(a,x.at)-dist(a,y.at))[0];if(u){beam(a,u.at,.13,215);hit(u,j.reflect)}j.reflect=0}
if(j.ram&&!(j.next>t)){j.next=t+.22;area(pt(a,r,0,0,1.3),2.1,70);let h=raycast(loc(a),d,2,p);if(h&&h.thing?.motorArt===undefined)rebound(p,h,d,true)}
if(input.fight||input.fire)p.faceAimUntil=t+.42;if(input.fight&&t-j.last>(j.fly?.18:.34)){j.combo=t-j.last<1?(j.combo+1)%3:0;j.last=t;j.until=0;if(p.motion.move.airborne)j.slam=true;else{area(pt(a,r,0,0,1),j.combo===2?3:1.9,j.fly?28:[38,56,90][j.combo]);if(j.combo&&!j.fly){let wall=castRim(p,a,d,2.1);if(wall&&wall.thing?.motorArt===undefined)rebound(p,wall,d,j.combo===2)}if(j.combo&&!j.fly)ping(p,.87);else sound('cdn/sfx-baton-air-swoosh-whack.mp3',p)}}
if(!j.fly&&!j.guard&&j.snap==null&&input.fire){if(j.draw==null){j.draw=t;j.until=0}}
else if(j.draw!=null&&j.snap==null){j.power=t-j.draw>=.4;j.snap=max(t,j.draw+.072);j.release=j.snap+.085}
if(j.snap!=null&&t>=j.release){j.snap=null;let power=j.power,o=pt(a,r,-.36,.43,.62),aim=raycast(loc(mainCamera.at),d,90,p)||plus(mainCamera.at,d,90);j.fly={o,d:dir(o,aim),power,left:power?4:3,len:power?74:42,seen:new Set()};j.draw=null;j.until=0;j.throw=t;;;sound('cdn/sfx-metal-disc-fast-whoosh.mp3',p)}
let f=j.fly;if(f){let l=dt*(f.power?57:39),hand=pt(a,p.rotation.y,-.4,.38,.48);let prev=f.o;if(f.back){if(dist(f.o,hand)<l+.22){j.fly=null;j.catch=t;ping(p);sound("cdn/sfx-leather-glove-ball-catch-thump.mp3",p,{gain:.55})}else f.o=plus(f.o,dir(f.o,hand),l)}else if(f.submerged){f.o=plus(f.o,f.d,l*.27);if(t>=f.recall)f.back=true}else{let h=castRim(p,f.o,f.d,l+.08),u=list.find(u=>u.at&&!f.seen.has(u)&&dist(u.at,plus(f.o,f.d,l*.5))<(u===fish?4:1.2)+l*.5);f.len-=l;f.o=plus(f.o,f.d,h?max(0,h.distance-.07):l);if(h&&(h.wet||h.thing?.water?.body||h.thing?.water?.sheet)){rebound(p,{...h,wet:true,thing:null},f.d,f.power);f.o=plus(f.o,f.d,.12);f.submerged=true;f.recall=t+.16}else if(u||h){ping(p,1.2);flash(f.o);if(u){f.seen.add(u);hit(u,f.power?109:56)}else rebound(p,h,f.d,f.power);let next=list.filter(b=>b.at&&!f.seen.has(b)&&dist(f.o,b.at)<17).sort((x,y)=>dist(f.o,x.at)-dist(f.o,y.at))[0];if(h&&!u){let sign=f.d[0]*h.nx+f.d[1]*h.ny+f.d[2]*h.nz>0?-1:1;f.o=plus({space:a.space,x:h.x,y:h.y,z:h.z},[h.nx,h.ny,h.nz],sign*.14)}if(--f.left<=0)f.back=true;else if(next)f.d=dir(f.o,next.at);else if(h){let n=[h.nx,h.ny,h.nz],v=n.reduce((s,x,i)=>s+x*f.d[i],0);f.d=n.map((x,i)=>f.d[i]-2*v*x);if(n[1]>.7&&f.d[1]<.24)f.d[1]=.24}else f.back=true}if(f.len<=0)f.back=true}
if(j.fly&&dist(prev,f.o)>.025){beam(prev,f.o,f.power?.048:.024,f.back?200:352);if(f.power)beam(pt(prev,r,0,.075,0),pt(f.o,r,0,.075,0),.017,202)}}return true}
const easeIn=x=>{x=min(1,max(0,x));return x*x*(3-2*x)}
function delivery(b,j,t,h){
 let strength=feel.shieldFeel.shieldMotion.value, age=t-(j.throw??-10),caught=t-(j.catch??-10),drawing=j.draw!=null
 let snap=j.snap==null?0:easeIn((t-j.snap)/.085), wind=drawing?easeIn((t-j.draw)/.083)*(1-snap):0
 let charge=drawing?easeIn((t-j.draw)/.4):0,reach=j.fly?.back?1-easeIn((dist(j.fly.o,b.at)-1)/11):0
 let follow=drawing?snap:j.fly?1-easeIn((age-.06)/.44):0
 let take=drawing?0:1-easeIn(caught/.39), recoil=sin(PI*min(1,caught/.34))*take
 let thrust=follow*(j.power?1.13:1),load=wind*(.8+.36*charge),stretch=max(reach,take)-recoil*.74
 let weight=max(wind,follow,reach,take,snap),swing=(load*.96-thrust*.92+recoil*.64)*strength
 let dip=(load*.071+thrust*.105+recoil*.09)*strength
 b.at.y-=dip;b.rotation.y+=swing*.37
 pose(b,'chest',-.25*h-.30*thrust+.1*load-.15*recoil,swing*.63,-.14*swing,1)
 pose(b,'head',.12*thrust,-swing*.85,.07*swing,1)
 for(let i of [-1,1]){let side=i<0?'left':'right',disc=i<0
 let arm=disc?1.07*load+1.49*follow+1.37*stretch:.95*load-.68*thrust+.56*take
 let yaw=disc?-1.18*wind+.46*thrust:.24*load-.56*thrust
 pose(b,side+'UpperArm',arm-i*.66*h*cos(t*14)*(1-weight),yaw,-i*(.68-.34*load-.49*thrust-.17*stretch),1)
 pose(b,side+'LowerArm',disc?.52+.84*wind-.42*follow-.35*stretch+.93*recoil:.67+.46*weight,disc?-.49*wind:0,0,1)
 let plant=(1-h)*weight,step=i*(load-thrust)*.35*(1-h),bend=dip*4.7
 pose(b,side+'UpperLeg',i*sin(t*14)*h*.81+step+bend,-i*.18*plant,i*(.1+.18*plant),1)
 pose(b,side+'LowerLeg',-.14-bend*1.55-max(0,i*cos(t*14))*h*1.25,0,0,1)
 }
}
function stance(b,j,t,h){let e=j.until>t?j.e:0,roll=j.roll>t,low=j.team>t||j.land>t||j.low||roll,guard=j.guard||j.team>t||j.crash>t||e===2,atk=t-j.last<.36,beat=sin(t*14)*h,f=atk?sin((t-j.last)*8.72):0,kick=atk&&!j.combo&&!j.fly
if(!guard&&!roll&&!low&&!atk&&!e&&(j.draw!=null||j.fly&&(t-j.throw<.51||j.fly.back&&dist(j.fly.o,b.at)<12)||t-j.catch<.39))return delivery(b,j,t,h)
if(low)b.at.y-=.29;if(roll)b.rotation.x=(j.roll-t)*16;if(kick)b.rotation.y+=easeIn((t-j.last)/.36)*2*PI
else if(atk&&!j.fly){b.rotation.y+=f*(j.combo===1?-.77:.32);if(j.combo===2)b.at.y+=.22*f}
if(j.ram)b.rotation.x=-.28
pose(b,'head',e===1?.19*sin(t*5):.05,e===3?.36*sin(t*6):0,e===4?.15:0,1);pose(b,'chest',low?-.42:-h*.21,e===4?.24:f*.56,.03*beat,1)
for(let s of [-1,1]){let id=s>0?'right':'left',lift=max(0,s*cos(14*t))*h,shield=s<0&&guard,up=s>0&&(e===1||j.crash-t>2),cross=e===3||e===4,jab=atk&&(j.fly?s===(j.combo===1?-1:1):s<0)
pose(b,id+'UpperLeg',low?s>0?1.65:.45:kick&&s>0?f*1.7:s*beat*.81+lift*.34,0,s*.1,1);pose(b,id+'LowerLeg',low?-1.55:-.14-lift*1.25,0,0,1)
pose(b,id+'UpperArm',up?1.37:shield||cross?.94:jab?f*(j.combo===2?2.6:1.5):s<0&&t-j.throw<.36?1.5:-s*beat*.74,shield||cross?s*.7:0,-s*(up?.47:.77),1);pose(b,id+'LowerArm',up?1.48:shield||cross?1.32:jab?.2:.48+h*.74,0,0,1)}}
import {perform as restingCast} from './habits'
export function step(dt){baseCastStep(dt);restingCast([7])}
function baseCastStep(dt){for(let p of having('player','voyage')){let t=time.now,v=p.voyage,cap=v.hero===7&&v.inGame,j=state(p),team=j.team>t&&v.inGame&&j.star&&(cap||v.hero===4),b=p.performer
if(!team&&j.ally){for(let bit of j.ally.bits||[])destroy(bit);destroy(j.ally);j.ally=null}
if(!team&&!cap){j.fly=null;j.guard=false;j.draw=null;j.snap=null;if(j.disc){destroy(j.disc);j.disc=null}continue}
let a=p.at,r=p.rotation.y,h=min(1,hypot(p.motion.move.x,p.motion.move.z)/10),seat=v.seat
if(team){if(cap){let q=loc(j.tank);q[3]+=cos(j.r)*.2;q[2]-=.37;q[2]+=max(0,.6-t+j.begin)*5;if(!j.ally)j.ally=suit(q,j.r+PI-.61,0);j.ally.at=q;j.ally.rotation.x=-.31;for(let l of j.ally.links){l.arm.rotation.z=l.s*.52;l.leg.rotation.x=l.s*.26}}else{r=j.r+PI-.48;a=pt(j.star,r,0,.02,-.56);if(!j.ally)j.ally=spawn({at:loc(a),rotation:[0,r,0],printRun:edition(equipped(p,steve)),avatar:{person:serviceOf(p),grounded:true},size:[.64,1.88,.64],fitting:true,passable:true});b=j.ally;b.at=loc(a);b.at.y=a.y;h=0}}
let cut=equipped(p,steve).visualOverride;if((cap||team)&&b?.avatar&&!cut.service)wings(b);if(b?.avatar&&!seat&&!p.fallState)stance(b,j,t,h)
let arm=j.guard||team||j.crash>t||j.until>t&&j.e!==1,back=seat||h>.75&&!(t-j.catch<.65)&&!arm&&t-j.last>1&&j.draw==null,low=j.low||j.land>t,slam=t-j.last<.37&&j.combo===2,fly=j.fly&&!seat
let q=fly?j.fly.o:team?j.star:seat?null:low?pt(a,r,0,-.79,.12):back?pt(a,r,0,.43,-.23):arm?pt(a,r,-.05,.35,.55):pt(a,r,-.32,.24+(slam?.54:0),.19+(t-j.last<.32?.35:0))
let at=seat&&b?.at?[b,0,.56,.155]:loc(q||a),rot=seat?[0,PI,0]:fly?[1.32+.22*sin(t*13),r+.42*sin(t*9),t*(j.fly.power?46:32)]:low?[PI/2,r,0]:[team?.35:0,r+(back?PI:arm?0:.77),0]
if(back&&!seat&&b?.at){at=[b,0,.35,.22];rot=[0,PI,0]}let variant=1+(cut.shield||0);if(j.disc?.at&&j.disc.buckler!==variant){destroy(j.disc);j.disc=null}if(!j.disc?.at)j.disc=spawn({buckler:variant,passable:true,at,rotation:rot});if(!fly&&!team&&!low&&!seat&&!j.guard&&!(j.crash>t)&&strap(j.disc,b,back))continue;if(j.disc.bone!==undefined)delete j.disc.bone;j.disc.at=at;j.disc.rotation=rot
}}

import {service} from "./service"
function serviceOf(p){let n=equipped(p,steve).visualOverride.service;return n?service(n):soldier.person}
import {edition} from "./printRun"
