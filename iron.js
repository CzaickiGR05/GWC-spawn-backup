import {equipped} from './outfits'
import {iron as profile} from './ironProfile'
import {sound} from 'lib/sound'
import {foes,realmHit} from './realm'
import {scatter} from './fracture'
import {drop} from './gannoid'
import {pulseHit} from './pulseHit'
const {sin,cos,min,max,hypot}=Math
export function suit(at,r,mark=0){let bits=[];function bit(i,p,x,y,z){let b=spawn({alloy:i+10*mark,at:p?[p,x,y,z]:at,rotation:[0,0,0],passable:true});bits.push(b);return b}
let b=bit(0);b.mark=mark;b.rotation.y=r;b.bits=bits.slice(1);b.head=bit(1,b,0,.77,0);b.links=[];for(let s of [-1,1]){let split=(mark===117||mark===120)&&s>0,arm=bit(split?(mark===120?9:8):2,b,s*.3,.506,0),hand=bit(split&&mark===117?9:3,arm,0,-.312,0),leg=bit(4,b,s*.119,0,0),foot=bit(5,leg,0,-.416,0),wing=bit(6,b,s*.109,.402,.235);arm.rotation.z=s*.136;hand.rotation.x=.19;let flap=null;if(mark===107){wing.at=[b,s*.125,.42,.155];flap=bit(9,foot,0,-.19,.104)}if(mark===5)foot.fin=bit(9,foot,0,-.24,.101);b.links.push({s,arm,hand,leg,foot,wing,flap})}b.bits=bits.slice(1);return b}
export const schema={flightResponse:'range',walkFlex:'range'}
export const starts={walkFlex:{value:1,min:.35,max:1.55},flightResponse:{value:13,min:5,max:28}}
export const local=true
function ease(o,x,y,z,k){let r=o.rotation;r.x+=(x-r.x)*k;r.y+=(y-r.y)*k;r.z+=(z-r.z)*k}
function clear(p){let b=p.starkRig;if(b){for(let o of b.bits)destroy(o);if(b.axis)destroy(b.axis);destroy(b);p.starkRig=null}if(p.jetSound){p.jetSound.stop(.2);p.jetSound=null}p.armor=null}
export function step(dt){for(let p of having('player','voyage')){let v=p.voyage;if(v.hero!==4||!v.inGame||p.crossing){if(p.starkRig||p.armor){clear(p);if(p.player===me){v.hover=false;v.jet=0}}continue}
let mark=equipped(p,profile)?.visualOverride?.mark||0
if(p.starkRig&&p.starkRig.mark!==mark){let old=p.starkRig;for(let o of old.bits)destroy(o);if(old.axis)destroy(old.axis);destroy(old);p.starkRig=null}
let t=time.now,a=p.at,m=p.motion.move,b=p.starkRig||(p.starkRig=suit([a.space,a.x,a.y,a.z],0,mark)),j=p.armor||{},seat=v.seat,jet=seat?0:v.jet,land=max(0,((j.land||0)-t)*2),e=j.until>t?j.emote:0,blast=j.beam>t
// Keep the suit on the same moving anchor the chase camera follows, even between ticks.
if(!b.axis)b.axis=spawn({iron:{},passable:true,rotation:[0,0,0],at:[p,0,0,0]})
let axis=b.axis,k=1-Math.exp(-dt*axis.iron.flightResponse.value),q=p.rotation.y,h=hypot(m.x,m.z),speed=hypot(h,m.vy)
let remain=(j.land||0)-t
if(remain>0&&(seat||m.vy>5&&remain<1.02||v.hover||j.shot>t||blast||h>1.2&&remain<1.04)){remain=min(remain,.28);j.land=t+remain}
let fall=max(0,min(1,remain/.48)),sink=max(0,min(1,(1.24-remain)/.085));land=fall*fall*(3-2*fall)*sink
if(land>0){jet=0;e=0;k=1}
let walking=!land&&!seat&&!v.hover&&!m.airborne&&!m.swims&&v.hp>0
let gait=b.gait=walking?(b.gait||0)+(min(1,h/3.6)-(b.gait||0))*(1-Math.exp(-dt*10)):0
let phase=b.phase=((b.phase||0)+dt*(4.8+min(h,6)*1.32)*min(1,gait*5))%6.283185
let stride=gait*sin(phase),flex=gait*axis.iron.walkFlex.value,weight=cos(phase)*flex,twist=-sin(phase-.27)*flex*.135,tilt=-.13*gait,bob=(.039*cos(phase*2)-.062)*flex
let stepK=walking?1-Math.exp(-dt*26):k
let u=min(1,max(0,(jet-.035)/.73)),fly=u*u*(3-2*u),yaw=h>.05?Math.atan2(-m.x,-m.z):q,pitch=Math.atan2(m.vy,h)
let diff=Math.atan2(sin(yaw-q),cos(yaw-q)),turn=b.prevYaw==null?0:Math.atan2(sin(yaw-b.prevYaw),cos(yaw-b.prevYaw))/max(.001,dt);b.prevYaw=yaw
let bank=max(-.82,min(.82,turn*.27+(j.bank||0)*.55)),brake=max(0,min(1,((j.brake||0)-t)*3)),lean=v.hover&&!seat?(1-fly)*min(1,h/14):0
b.roll=(b.roll||0)+(bank*fly-(b.roll||0))*k
// The pitch axis points local +Y down the velocity vector. Roll about +Y, never across it.
let ford=seat?.motorArt===16,nyCar=seat?.taxi!==undefined,buggy=seat?.motorArt===8,boat=seat?.motorArt===1
if(seat){k=1;e=0;brake=0;blast=false;b.roll=0}
if(dt>0)hydraulics(p,b,j,t,phase,walking?h:0,remain,fly,brake,e,blast)
axis.at=seat?[seat,boat?0:ford?-.347:nyCar?-.315:buggy?-.42:-.39,boat?4.26:ford?.844:nyCar?([2,4].includes(seat.taxi)?.65:.46):buggy?.77:.81,boat?1.79:nyCar?.17:.095]:[p,-.042*weight,.013-.431*land+bob,0];axis.rotation=seat?[nyCar?.12:.045,0,0]:[fly*(pitch-Math.PI/2)-.98*land-.16*lean*cos(diff)+.14*brake*(1-fly),v.hp<=0?-q:diff*fly,v.hp<=0?1.52:.18*lean*sin(diff)]
b.at=[axis,0,0,0];b.rotation=[tilt,b.roll+twist+.34*land,.034*weight-.11*land];ease(b.head,land*(.69+.42*min(1,max(0,(1.06-remain)*4)))+fly*1.06+(e===1?.16:0)-tilt*.82,-.32*land-.14*b.roll-twist*.94,e===3?.3:-.027*weight,k)
for(let {s,arm,hand,leg,foot,wing,flap} of b.links){let shot=!seat&&j.shot>t&&(j.side===s||!j.side),up=e===1&&s>0,reach=shot?1.56+(j.pitch||0)+fly*(1.57-pitch):up?1.05:e===3||e===4?1:seat?.87:blast?.25:-s*sin(phase-.21)*gait*.57-.16*flex-fly*.12+land*(s>0?.78:-1.06)+s*b.roll*.15+.26*brake
let lift=max(0,s*cos(phase+.4)),knee=flex*(.14+1.05*lift*lift+.16*max(0,-s*sin(phase))),swing=s*stride*.635
let tuck=v.hover?(1-fly)*(.2+s*.09+.19*brake):0
 if(mark>=110){arm.at.x=s*(seat&&(ford||buggy)?.249:.3);let fit=seat&&(ford||buggy)?.83:1;arm.size=[fit,fit,fit];hand.size=[fit,fit,fit];let tucked=seat&&(ford||buggy);foot.size=tucked?[.92,.73,.86]:[1,1,1]}
 ease(arm,ford?.54-s*.23*(seat.turnInput||0):seat?.8-s*.13*(seat.turnInput||0):reach,0,seat?-s*.14:s*(e===2?1.35:e===3?-.51:up?.68:blast?.67:v.hover?.33-.21*fly+.34*brake+s*b.roll*.08:.14+.052*flex+land*(s>0?-.34:.87)),shot?1-(1-k)**2:k)
 ease(hand,up?1.64:ford?1.28+s*.31*(seat.turnInput||0):seat?.68:shot?0:.19+land*(s>0?.19:1.27)-.08*fly+flex*(.27-.18*s*sin(phase-.55)),e===4||e===3?s*1.15:0,0,k)
 ease(leg,seat?1.55:swing+.51*knee-tilt+land*(s>0?.66:2.61)+tuck+s*b.roll*.08,-twist*1.32+land*(s>0?-.25:.69),s*.045*fly-.033*weight,stepK)
 ease(foot,seat?nyCar?-.82:-1.25:-knee-land*(s>0?1.12:1.96)-tuck*1.42,0,0,stepK)
 if(land>0){
  leg.at=[p,s*.119,.013-.431*land,0];leg.rotation=[land*(s>0?-.43:1.53),land*(s>0?-.35:.82),0];foot.rotation=[land*(s>0?-1.04:-2.01),0,0];leg.plant=true
 }else if(leg.plant){leg.at=[b,s*.119,0,0];leg.plant=false}
 if(flap){let spread=!seat&&v.hover?.46+.32*fly+.48*brake:0;ease(flap,-spread*.65,0,0,k);ease(wing,spread,0,-s*spread*.52,k)}else{if(foot.fin)ease(foot.fin,-.43*brake,0,0,k)
 ease(wing,.06+.96*brake+max(0,s*b.roll)*.53,0,0,k)}
for(let o of [foot,hand]){let k=!seat&&(v.hover||e===2||j.dash>t||j.hop>t)&&!(o===hand&&shot)?jet>.5?8:7:0;if(k){if(!o.flare?.at)o.flare=spawn({alloy:k,passable:true,at:[o,0,o===foot?-.49:-.45,0]});o.flare.alloy=k+(mark>=110&&mark!==117&&mark!==120?mark*10:0);o.flare.ends=t+.1}}}
if(p.player===me){if(v.hover&&!p.jetSound)p.jetSound=sound('cdn/sfx-high-tech-turbine-armored-rocket-hover-wind-loop.mp3',null,{loop:true,gain:.24});if(p.jetSound){p.jetSound.rate=.9+jet*.64;if(!v.hover){p.jetSound.stop(.2);p.jetSound=null}}}
}}
function state(p){return p.armor||(p.armor={heat:0,last:-5,chain:0,shots:[],next:0,side:1})}
export function thrust(p,m,d,x,z,jump,r){let j=state(p),t=time.now,v=p.voyage,h=p.walk.jump,air=m.airborne,k=mainCamera.rotation.x;j.pitch=k;j.bank=-x*.56
if(jump){if(t-j.last<.39&&air){v.hover=!v.hover;j.last=-5;m.vy=0;sound('cdn/sfx-jet-ignition-booming-whoosh.mp3',p)}else{j.last=t;if(!air||m.swims){m.vy=8.6;j.hop=t+.3;sound('cdn/sfx-short-pneumatic-thruster.mp3',p)}}}
let boost=v.hover&&z>.28&&(v.rt.held||v.dash.held)&&!v.lt.held&&!v.ultimate.held&&!(j.beam>t);if(!boost&&v.jet>.6)j.brake=t+.55;v.jet+=((boost?1:0)-v.jet)*(1-Math.exp(-d*(boost?4:9)));j.burn=boost?min(1,(j.burn||0)+d*.43):0;let top=88+254*j.burn**3,speed=v.hover?12:5.4,f=z*speed+v.jet*top*cos(k),l=x*speed,g=1-Math.exp(-d*9)
if(v.jet>.62&&!(j.streak>t)){j.streak=t+.038;let a=p.at,u=t*117,b={x:a.x+cos(r)*cos(u)*3-sin(r)*7,y:a.y+sin(u)*2.25+sin(k)*7,z:a.z-sin(r)*cos(u)*3-cos(r)*7};line(b,{x:b.x+sin(r)*4,y:b.y-sin(k)*4,z:b.z+cos(r)*4},.011,.047)}
if(j.dash>t){f=j.f;l=j.l}if(j.beam>t)f=l=0
m.x+=(l*cos(r)-f*sin(r)-m.x)*g;m.z+=(-l*sin(r)-f*cos(r)-m.z)*g
if(v.hover){let y=(h.held||p.touchWing?16:v.downJet.held?-16:0)+v.jet*top*sin(k);m.vy+=((j.beam>t?0:y)-m.vy)*g+9.81*d;if(!air&&y<=0)v.hover=false}else if(air)m.vy-=10*d
if(j.slam)m.vy=-55
if(v.hover||j.shot>t||j.beam>t)p.rotation.y=r
}
const actuator={
 knee:'cdn/value.d9d2cb1435f8797dd1a77db1e0a64e93cb2b24c757341aafa7698f4ca3abc3b4.mp3',
 wrist:'cdn/value.6fdb289dfbc8cf5af860b3608473a897e40404742ccb6b5dffa951d80aa64b17.mp3',
 brace:'cdn/value.ca33fa5b5a7d30bb131e20d1e6576162ea9aabd1ef1be9e8813b7f86ad49a27e.mp3',
 vent:'cdn/value.8f2aac528e233dda6dc4a982e94ba38a0297812776f4287c2656f7b14414fe30.mp3',
 extend:'cdn/value.c53fddc788a9cc92fc3f4824fb6466cbe679d835897bf9eaf23ca66123a50bb6.mp3'
}
// One stroke per moving joint cycle, never a bed under idle or the fitting studio.
function hydraulics(p,b,j,t,phase,h,remain,fly,brake,e,blast){
 let v=p.voyage,old=b.valves
 if(v.hp<=0||v.mode!==3||v.seat||p.crossing||p.relay||p.showroom||p.fittingRoom){b.valves=null;return}
 let lift=cos(phase+1.15)>0,heel=sin(phase-1.38)>0,shot=j.shot>t?j.shot:0
 b.valves={lift,heel,remain,fly,brake,e,blast,shot,hover:v.hover,dash:j.dash}
 if(!old)return
 function stroke(name,gain,rate=1){sound(actuator[name],p,{gain,rate})}
 if(remain>0){
  if(old.remain<=0)stroke('vent',.49,.87)
  else if(old.remain>.48&&remain<=.48)stroke('extend',.39,.91)
  return
 }
 if(h>.7){
  let pace=min(1,h/5.4)
  if(lift!==old.lift)stroke('knee',.105+.07*pace,.84+.24*pace+(lift?.045:-.045))
  if(heel!==old.heel)sound('cdn/sfx-heavy-robotic-metal-step-clunk.mp3',p,{gain:.29,rate:heel?1.04:.97})
 }
 if(blast!==old.blast)stroke(blast?'brace':'vent',.34,blast?.84:1.2)
 else if(shot&&shot!==old.shot)stroke('wrist',j.chain===2?.29:.21,j.side===1?1.09:.93)
 else if(e!==old.e)stroke(e?'extend':'brace',.17,1.16)
 if(brake>0&&!old.brake)stroke('vent',.37,1.16)
 else if(fly>.26&&old.fly<=.26)stroke('brace',.33,1.14)
 else if(v.hover&&!old.hover)stroke('extend',.31,1.08)
 else if(j.dash>t&&j.dash!==old.dash)stroke('brace',.24,1.27)
}
export function grounded(p,f){let m=p.motion.move,j=state(p);if(!m.airborne&&!m.swims&&(f>10||j.slam)){p.voyage.hover=false;j.land=time.now+1.24;j.wave=j.slam;j.slam=false;sound('cdn/sfx-heavy-metal-ground-slam.mp3',p);spawn({passable:true,at:[p.at.space,p.at.x,p.at.y-.73,p.at.z],'fx/emit':{dust:9,out:7,lasts:.5},ends:time.now+.25})}}
export function quip(p,k,tell){let j=state(p);j.emote=k+1;j.until=time.now+2.6;j.voice?.stop(.08);j.voice=sound(['cdn/value.a9f578d1cb0d84280a067419eef22c75ce33412f293a06c955a79fc287461c65.mp3','cdn/value.9e12c86e198913b4d134d9937a0795bc52cb1b8fa2b9e50f56f44a5de2ed3c15.mp3','cdn/value.67c04cb7fd067fdf383fcdc96d2456d21cc4454abff82daaac20fbba1b54b362.mp3','cdn/value.1833398bd5d6ec6bdb820f237528c0919b8a180b47b113d2a27775b6c7997e1a.mp3'][k],p,{group:'voice'});tell(["Yeah, yeah, hold the applause. Stark's here.",'And that, ladies and gentlemen, is how you make an entrance.','J.A.R.V.I.S., remind me why I left the lab for this.','Cute. Really. Did you build that in a cave, too?'][k],4)}
function line(a,b,w,d=.09){let x=b.x-a.x,y=b.y-a.y,z=b.z-a.z;spawn({passable:true,at:[a.x>950?4:1,a.x+x/2,a.y+y/2,a.z+z/2],rotation:[-Math.atan2(y,hypot(x,z)),Math.atan2(x,z),0],size:[w,w,hypot(x,y,z)],repulse:true,ends:time.now+d})}
export function weapons(p,d,input,boxes,fish,remove){let j=state(p),v=p.voyage,t=time.now,a=p.at,m=p.motion.move,c=mainCamera,r=c.rotation.y,k=c.rotation.x,X=-sin(r)*cos(k),Z=-cos(r)*cos(k),Y=sin(k),origin={x:a.x,y:a.y+.46,z:a.z},end={x:c.at.x+X*90,y:c.at.y+Y*90,z:c.at.z+Z*90},list=a.space===4?foes():boxes.filter(b=>b.t?.at).map(b=>b.t);if(fish)list.push(fish);for(let o of near(p,65,'motorArt'))if(o!==v.seat)list.push(o)
let targets=list.filter(o=>o.at&&!o.valeDead).map(o=>{let x=o.at.x-c.at.x,y=o.at.y-c.at.y+(o.jewel>=20?1:0),z=o.at.z-c.at.z,l=x*X+y*Y+z*Z;return {o,l,h:hypot(x-l*X,y-l*Y,z-l*Z),dist:hypot(a.x-o.at.x,a.y-o.at.y,a.z-o.at.z)}}).sort((a,b)=>a.h-b.h)
function impact(o,n,um=false){if(!o?.at)return;let b=boxes.find(b=>b.t===o),q=o.at;if(b){if((b.hp-=n)<=0){scatter(q.x,q.y,q.z,X,Z,8);drop([1,q.x,q.y,q.z],3);remove(o);b.t=null;b.resp=12}}else if(o===fish){v.boss=um?v.boss<=5?0:max(1,v.boss-15):max(0,v.boss-min(n/5,12));o.white.pain=1}else if(o.jewel!==undefined){realmHit(p,q.x,q.y,q.z,2,n,true,um,false,o);if(o.jewel===20||o.jewel===21){q.x+=X*2;q.z+=Z*2}}else if(o.motorArt!==undefined){o.roadV=0;if(o.velocity){o.velocity.x+=X*5;o.velocity.z+=Z*5}}if(!um)v.charge=min(100,v.charge+9);sound('cdn/sfx-metallic-impact-snap.mp3',p,{gain:.45})}
j.heat=max(0,j.heat-d*.32);if(input.ultimate&&v.charge>=100&&!(j.beam>t)){v.charge=0;j.beam=t+2.88;j.burnPath={};j.start=null;j.slam=false;p.umLeft=75;j.hit=new Set();sound('cdn/sfx-rising-electric-whine-then-three-second-energy-laser.mp3',p)}
if(j.beam>t){if(j.beam-t<2.5){let stop=pulseHit(p,c.at,[X,Y,Z],origin,end,null,j.burnPath||(j.burnPath={})).point
line(origin,stop,1.26,.04);let reach=hypot(stop.x-c.at.x,stop.y-c.at.y,stop.z-c.at.z)
for(let u of targets)if(u.l>0&&u.l<(u.o.motorArt!==undefined?reach+2.6:95)&&u.h<2.8&&!j.hit.has(u.o)){j.hit.add(u.o);impact(u.o,100,true)}}return}
let hold=v.trick.held||p.touchDash||v.dash.held&&!(v.hover&&p.walk.move.forward>.28);if(v.hover&&v.dash.held&&p.walk.move.forward>.28)j.start=null;if(hold&&j.start==null)j.start=t
if(j.start!=null){if(t-j.start>.27){let locks=targets.filter(u=>u.l>0&&u.h<u.l*.55&&u.dist<65).slice(0,4);for(let {o} of locks){let q=o.at;if(hold){if(!o.mark?.at)o.mark=spawn({at:[a.space,q.x,q.y+1,q.z],style:'font:80px Arial;color:cyan;',text:'◎'});o.mark.ends=t+.1}else j.shots.push({o,born:t,from:{...origin}})}}else if(!hold){j.dash=t+.26;p.spSafe=t+.39;j.f=p.walk.move.forward*31;j.l=p.walk.move.right*31||(!j.f?31:0);sound('cdn/sfx-short-pneumatic-thruster.mp3',p)}if(!hold)j.start=null}
j.shots=j.shots.filter(s=>{if(!s.o.at)return false;let q=s.o.at,u=min(1,(t-s.born)*1.75),b={x:a.x+(q.x-a.x)*u,y:a.y+(q.y-a.y)*u+sin(u*Math.PI)*5,z:a.z+(q.z-a.z)*u};line(s.from,b,.18,.13);if(!(s.smoke>t)){spawn({passable:true,at:[a.space,b.x,b.y,b.z],"fx/emit":{smoke:1,out:.5,lasts:.32},ends:t+.08});s.smoke=t+.07}s.from=b;if(u===1){impact(s.o,75);sound('cdn/sfx-missile-explosion.mp3',p);spawn({at:[a.space,b.x,b.y,b.z],passable:true,'fx/emit':{fire:8,smoke:6,out:3,lasts:.6},ends:t+.22})}return u<1})
if(j.wave){for(let u of targets)if(u.dist<8)impact(u.o,70);j.wave=false}
if(t<j.next)return
if(input.fight){if(m.airborne||v.hover){v.hover=false;j.slam=true;return}j.chain=j.lastHit>t?(j.chain+1)%3:0;j.lastHit=t+.94;j.side=[1,-1,0][j.chain];j.shot=t+.24;j.next=t+.32;if(j.chain===2)for(let s of [-1,1])line({x:a.x+cos(r)*s*.33,y:a.y+.44,z:a.z-sin(r)*s*.33},{x:a.x+X*3,y:a.y+.44,z:a.z+Z*3},.33,.16);sound('cdn/sfx-armored-punch-whoosh.mp3',p);for(let u of targets)if(u.dist<3.8)impact(u.o,28+j.chain*14)}else if(input.fire&&j.heat<.92){j.side=j.side===1?-1:1;j.shot=t+.21;j.next=t+.17;j.heat+=.131;let hit=targets.find(u=>u.h<1+u.l*.035&&u.l>0&&u.l<90);let palm={x:a.x+cos(r)*j.side*.32+X*.66,y:origin.y+Y*.66,z:a.z-sin(r)*j.side*.32+Z*.66},result=pulseHit(p,c.at,[X,Y,Z],palm,end,hit);line(palm,result.point,.19);sound('cdn/sfx-sci-fi-repulsor-laser-pulse.mp3',p,{gain:.52});if(result.target)impact(result.target,24)}}
