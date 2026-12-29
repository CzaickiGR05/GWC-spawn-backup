import {carry,basis} from './refraction'
import {transit} from './apertureAudio'
import {raycast as jackRay} from "lib/ray"
import {elasticMove} from './sling'
import {hookLedge} from './mutant'
import {trail,scramble} from './ascent'
import {bubbles} from './pearl'
import {waterMove} from "./waterEntry"
import {descend} from './plunge'
import {footwork} from './closeFight'
import {ascend} from './thunder'
import {bound} from './gamma'
import {stalk} from './lunarStep'
import {acrobat} from "./maximum"
import {rush,dropIn} from "./liberty"
import {steps,landed} from "./optic"
import {thrust,grounded} from './iron'
import {weave,afterWeave,unthread} from './aerial'
import {resolve} from './spiderStage'
import {strikes,contact} from "./treads"
import {print} from './sandbank'
import {hurt} from './trauma'
import {stomp} from './monger'
let lastStep,materialUnderfoot='',lastContact=-10,scuff
import {sound} from './heroMix'
import {pose} from 'lib/motion'
let foot=0
// A player's hand on their person (you.yml), and the step that walks them. The stick walks their person the way this device's camera looks, at a walk under a soft push and a run under a full one. This file says where they want to go and how that feels: how quickly they set off and stop, and how a jump goes. The mover takes them there over the land and whatever stands on it, in this step.
import { move } from "lib/motion/move";
import {travel as soar} from './wings'
import {fly} from "./radAir"
import {solarFlight} from "./solarFlight"
export const schema = { runFlex:"range", highFlight:"range", instability:"range", pegLoad:"range", glideTurn:"range", impact:"range",radDown:"button", titleGlide:"range", rosterGlide:"range", footsteps:"range", move: "stick", jump: "button", slow: "button" };
export const starts = { runFlex:{value:1,min:.45,max:1.35}, highFlight:{value:3,min:1,max:5}, instability:{value:.74,min:0,max:1}, pegLoad:{value:.78,min:0,max:1}, glideTurn:{value:2.6,min:1.2,max:5}, impact:{value:.83,min:.25,max:1.5},radDown:["KeyC","ControlLeft","ControlRight","PadB"], titleGlide:{value:.34,min:.18,max:.65}, rosterGlide:{value:.32,min:.12,max:.7}, footsteps:{value:.5,min:0,max:1}, jump: ["Space", "PadA"], slow: ["ShiftLeft", "PadL3"] };
const RUN = 5; // meters a second at a full push: a run
const EASE = 7; // how quickly they come to the speed the stick asks, and to a stop: a second, seven times what is left
const LEAP = 6.8; // meters a second a jump leaves the ground at
const HEAVY = 11.2; // meters a second each second a fall gains over the world's gravity: a jump is 1.1 m high and lands in two thirds of a second
const LATE = .1; // seconds a press of the jump still counts before they land, and a jump still counts after they walk off an edge
const SOFT = 3, HARD = 12; // meters a second a landing is felt from in the hand that walks them, softly and hard: a jump lands at LEAP
// `wants`, `stood`: what is left of LATE for a press of the jump, and off a floor
let pad = null, asked = false, wants = 0, stood = 0;
export function step(own, dt) {
  if (!me || own.player !== me) return;if(own.inCab||own.poolGame){own.motion.move.x=own.motion.move.z=0;return}
  if(!dt || own.voyage.inGame && [4,5].includes(own.voyage.mode))return
  // `go.x`, `go.z`: m/s they go now. The mover takes them on by it in every step until it says 0, and a doorway that turns them turns it
  const go = own.motion.move, spider=(own.voyage.hero===3||own.voyage.hero===14||own.voyage.hero===16)
  if(own.homeStride&&own.at.space===13&&own.voyage.mode===3){let [x,z,r]=own.homeStride;go.x=x;go.z=z;own.rotation.y=r;return}
  if(own.showroom||own.vuPlacement)own.vuConfirm=true
  if(own.vuConfirm){wants=0;if(!own.showroom&&!own.vuPlacement&&!own.walk.jump.held&&!own.walk.jump.pressed&&!own.walk.jump.released)own.vuConfirm=false;else if(own.walk.jump.held||own.walk.jump.pressed||own.walk.jump.released){go.x=go.z=0;return}}
  if(own.railLeap){let k=own.railLeap,u=time.now-k.start;if(u<.42&&!own.at.parent&&own.voyage.mode===3){go.x=k.x;go.z=k.z;go.vy=5.1-u*18;return}own.railLeap=null}
  if(own.weaving&&(!spider||own.relay||own.crossing||own.fallState||own.showroom||own.voyage.mode!==3||own.voyage.hp<=0||own.at.parent!==null||own.voyage.seat))unthread(own)
  // Release the previous hold on live players as well as fresh spawns.
  if(own.hipWeight!==undefined){pose(own,'hips',0,0,0,0);own.hipWeight=undefined}
  if(own.voyage.story===23&&own.inquiry&&!own.inquiry.phase&&own.inquiry.door?.hp>0){let a=own.at;if(a.y<12.85){a.x=0;a.z=3;a.y=12.91}if(a.y<=12.92&&go.vy<=0){go.vy=0;go.airborne=false;go.stands=true;a.y=12.9}}
  if (own.aligningGate||own.relay||own.crossing||own.inquiry&&own.inquiry.stage!=='search'&&own.inquiry.stage!=='patrol'&&(own.inquiry.stage!=='club'||own.inquiry.out)||own.fallState||own.showroom||own.voyage.mode!==3||own.voyage.hp<=0) {go.x=go.z=0;return}
  // the hand is let go of as its player walks on into another game, and while they ride a thing: they stop
  if (dt === 0 || own.at.parent !== null) { if (go.x !== 0 || go.z !== 0) go.x = go.z = 0; return; }
  // two keys held push no harder than one, and `slow` held makes a full push a soft one: a walk where a hand has keys and no soft push
  go.hands=false;go.step=own.at.space===10?1.08:own.at.space===7&&own.at.z>3000?.74:own.at.x>366&&own.at.x<374&&own.at.z>139&&own.at.z<151?.445:own.at.x> -9&&own.at.x< -4&&own.at.z> -17&&own.at.z< -15.5?.46:own.at.x<-.85&&own.at.x> -3.1&&own.at.z< -14&&own.at.z> -19?.52:.32;const hand = own.walk, push = (own.voyage.panic?(own.voyage.story===2?1.45:2.6):1)*  Math.max(1, Math.hypot(hand.move.right, hand.move.forward)) * 1, right = hand.move.right / push, forward = hand.move.forward / push;
  if (pointer.touch && !asked) { asked = true; import("./pad.js").then((file) => { pad = file; }); }
  if(own.plunge){if(own.weaving)unthread(own);descend(own,go)}else if([40,44,45].includes(own.voyage.hero)&&own.ringState?.fly||own.voyage.hero===31&&own.solar?.fly){wants=stood=0;solarFlight(own,go,dt,right,forward,mainCamera.rotation.y)}else if(own.voyage.hero===15)surf(own,go,dt,right,forward,hand.jump.pressed||!!pad?.pressed(),mainCamera.rotation.y);else if(own.voyage.hero===13)ascend(own,go,dt,right,forward,hand.jump.pressed||!!pad?.pressed(),mainCamera.rotation.y);else if(own.voyage.hero===12)bound(own,go,dt,right,forward,hand.jump.pressed||!!pad?.pressed(),mainCamera.rotation.y);else if(own.voyage.hero===11)stomp(own,go,dt,right,forward,hand.jump.pressed||!!pad?.pressed(),mainCamera.rotation.y);else if((own.voyage.hero===9||own.voyage.hero===10))stalk(own,go,dt,right,forward,hand.jump.pressed||!!pad?.pressed(),mainCamera.rotation.y);else if(own.voyage.hero===8)acrobat(own,go,dt,right,forward,hand.jump.pressed||!!pad?.pressed(),mainCamera.rotation.y);else if(own.voyage.hero===7)rush(own,go,dt,right,forward,hand.jump.pressed||!!pad?.pressed(),mainCamera.rotation.y);else if(own.voyage.hero===6){steps(own,go,dt,right,forward,hand.jump.pressed||!!pad?.pressed(),mainCamera.rotation.y)}else if((own.voyage.hero===4||own.voyage.hero===5)){thrust(own,go,dt,right,forward,hand.jump.pressed||!!pad?.pressed(),mainCamera.rotation.y)}else if(own.voyage.hero===16&&Math.max(own.voyage.vnCar,own.voyage.vnDash)>time.now){let r=mainCamera.rotation.y,h=own.voyage.vnCar>time.now?32:27;own.rotation.y=r;go.x=-h*Math.sin(r);go.z=-h*Math.cos(r);go.vy=Math.min(0,go.vy)-30*dt;own.voyage.spPose=0}else if(spider){wants=stood=0;weave(own,go,dt,right,forward,!!pad?.pressed()||hand.jump.pressed,mainCamera?.rotation?.y||0)}else{
  if (pad?.pressed() || hand.jump.pressed) wants = LATE; else if (wants > 0) wants -= dt;
  if (!go.airborne) stood = LATE; else if (stood > 0) stood -= dt;
  if (!(own.closeLink?.end>time.now) && own.voyage.hero<27 && own.voyage.hero!==25 && own.voyage.hero!==24 && own.voyage.hero!==2 && !(own.voyage.hero===19&&(own.peak?.wall||own.peak?.vault>time.now)) && wants <= 0 && right === 0 && forward === 0 && go.x === 0 && go.z === 0 && !go.airborne&&!go.swims) return;
  const turn = mainCamera?.rotation?.y || 0, sin = Math.sin(turn), cos = Math.cos(turn);
  let limp=1
  if(own.voyage.hero===37&&!go.swims&&!go.airborne){let j=own.clark??={},load=hand.pegLoad.value,effort=Math.min(1,Math.hypot(right,forward));if(!(j.roll>time.now||j.lock>time.now||j.down||j.sign===2&&j.em>time.now))j.phase=(j.phase||0)+dt*effort*(own.shoulder?4.8:own.voyage.dash.held?10:7.3);let plant=Math.max(0,Math.sin(j.phase||0));limp=1-load*(.29+.62*plant*plant);j.weight=load*plant*effort}
  const pace=limp*(own.at.space===22&&own.eggTill>time.now?1.85:own.at.space===21&&own.dcFast>time.now?2.65:own.at.space===17?(own.inquiry?.pull||own.inquiry?.haul?.71:own.at.z>276?.82:1):own.voyage.hero>=27?(go.swims?.78:own.shoulder?.36:own.voyage.dash.held||own.voyage.story===24&&(own.inquiry?.running||own.voyage.magFast.held)?1.47:1):own.voyage.hero===22?(own.alpha?.dash>time.now?2.45:1.14):own.voyage.hero===21?(own.mog?.roll>time.now?2.1:1.06):own.voyage.hero===20&&go.swims?.48:own.voyage.hero===17?(go.swims?1/(1.4*mainCamera.eye.waterDrag.value):own.voyage.jBag>time.now?0:own.shoulder?.34:hand.slow.held?.92:.62):own.shoulder?(mainCamera.eye.aimWalk.value||.32):1); const wx = (right * cos - forward * sin) * RUN*pace, wz = (-right * sin - forward * cos) * RUN*pace, gain = 1 - Math.exp(-dt * (own.runOff>time.now?3.6:EASE));
  const vx = go.x + (wx - go.x) * gain, vz = go.z + (wz - go.z) * gain;
  // within a centimeter a second of what the stick asks they go as it asks
  go.x = Math.abs(wx - vx) < .01 ? wx : vx; go.z = Math.abs(wz - vz) < .01 ? wz : vz;
  // a key let go of early is a short jump
  if(own.voyage.hero===17&&go.swims){
    if(wants>0&&own.jOnBed&&!own.jLeap){own.jLeap={speed:4.65,start:time.now};own.jOnBed=false;bubbles(own.at,9,-.73)}
    wants=stood=0
  }else if (wants > 0 && stood > 0) { go.vy = own.at.space===22&&own.eggTill>time.now?LEAP*1.75:own.voyage.hero===33&&own.lucha?.surge>time.now?LEAP*1.13*Math.sqrt(1.2):own.voyage.hero===17?5.65:own.voyage.hero>=21?LEAP*1.13:LEAP; wants = 0; stood = 0; }
  else if (go.airborne) { if (go.vy > 0 && hand.jump.released && !(own.voyage.hero===41&&own.lab?.sailing)) go.vy *= .5; go.vy -= HEAVY * dt * (own.orbitLow?.21:1); }
  if(own.voyage.hero===38){let j=own.germ||{},t=time.now;if(j.down){go.x=go.z=0;go.vy=-31}else if(j.stop>t||j.freeze>t||j.lock>t||j.em>t&&j.sign===2)go.x=go.z=0;else if(j.roll>t||j.combo===2&&j.end>t+.33){let speed=j.roll>t?21:6;go.x=j.dx*speed;go.z=j.dz*speed}}
  if(own.voyage.hero===37){let j=own.clark||{},t=time.now;if(j.down){go.x=go.z=0;go.vy=-30}else if(j.stop>t||j.freeze>t||j.em>t&&j.sign===2)go.x=go.z=0;else if(j.roll>t||j.lock>t){let rate=j.roll>t?17:j.lock-t<1.21&&j.lock-t>.77?8:0;go.x=j.dx*rate;go.z=j.dz*rate}}
  if(own.voyage.hero===36){let j=own.mall||{},t=time.now;if(j.down){go.x=go.z=0;go.vy=-29}else if(j.lock>t)go.x=go.z=0;else if(j.roll>t||j.combo===2&&j.end>t+.18){let speed=j.roll>t?17:8;go.x=j.dx*speed;go.z=j.dz*speed}else if(j.em>t&&j.sign===2){let yaw=j.stareYaw??=own.rotation.y,left=j.em-t,ramp=Math.min(1,left/.26,(2.34-left)/.26),speed=.53*ramp*ramp*(3-2*ramp);go.x=Math.sin(yaw)*speed;go.z=Math.cos(yaw)*speed}}
  if(own.voyage.hero===35){let j=own.scav||{},t=time.now;if(j.down){go.x=go.z=0;go.vy=-24}else if(j.stop>t||j.lock>t)go.x=go.z=0;else if(j.roll>t||j.lunge>t){go.x=j.dx*9;go.z=j.dz*9}else if(j.burstUntil>t){let r=mainCamera.rotation.y,l=7.3/Math.max(1,Math.hypot(right,forward));go.x=(right*Math.cos(r)-forward*Math.sin(r))*l;go.z=(-right*Math.sin(r)-forward*Math.cos(r))*l}}
  if(own.voyage.hero===39){let j=own.therapy||{},t=time.now;if(j.down){go.x=go.z=0;go.vy=-24}else if(j.lock>t+1.28){go.x=-j.x*2;go.z=-j.z*2}else if(j.stop>t||j.lock>t)go.x=go.z=0;else if(j.roll>t||j.lunge>t){go.x=j.dx*9;go.z=j.dz*9}else if(j.burstUntil>t){let r=mainCamera.rotation.y,l=7.3/Math.max(1,Math.hypot(right,forward));go.x=(right*Math.cos(r)-forward*Math.sin(r))*l;go.z=(-right*Math.sin(r)-forward*Math.cos(r))*l}}
  if(own.voyage.hero===34){let j=own.crown||{},l=j.lock-time.now;if(l>0){go.x=-Math.sin(j.r)*(l>1.5?1:12);go.z=-Math.cos(j.r)*(l>1.5?1:12)}else if(j.down){go.x=go.z=0;go.vy=-23}else if(j.stop>time.now)go.x=go.z=0;else {go.x*=.87;go.z*=.87}}
  if(own.voyage.hero===33){let j=own.lucha||{};if(j.surge>time.now)go.vy=Math.max(-4,go.vy);if(j.down){go.vy=-17;go.x=j.dx*6;go.z=j.dz*6}else if(j.roll>time.now||j.lunge>time.now){go.x=j.dx*10;go.z=j.dz*10}if(go.airborne&&go.vy>0)go.step=.84}
  if(own.voyage.hero===2){go.step=go.airborne?.18:.78;soar(own,go,dt,hand.jump)}
  }
  if(own.voyage.hero===18&&own.craft?.fly&&go.airborne){let turn=mainCamera.rotation.y,sin=Math.sin(turn),cos=Math.cos(turn);go.x=-sin*12;go.z=-cos*12;go.vy=Math.max(go.vy,-2.1+Math.min(0,mainCamera.rotation.x)*6);own.rotation.y=turn}
  if(own.voyage.hero===19&&!own.plunge)scramble(own,go,dt,right,forward,hand.jump.pressed||!!pad?.pressed())
  if(own.voyage.hero===26){let j=own.rad??={};go.step=.65;fly(own,go,j,dt,hand.jump.pressed||pad?.pressed());if(!j.fly&&forward>.4&&go.airborne){let a=own.at,r=own.rotation.y;let hit=y=>jackRay([a.space,a.x,a.y+y,a.z],[-Math.sin(r),0,-Math.cos(r)],.86,own);if(hit(-.28)&&!hit(.42)){go.vy=6;j.vault=time.now+.32}}if(j.drop)go.vy=j.pause>time.now?0:-31;if(j.um>time.now||j.freeze>time.now)go.x=go.z=0}if(own.voyage.hero===25)elasticMove(own,go,forward);if(own.voyage.hero===24)driveBob(own,go,forward);if(own.voyage.hero===22){go.step=.46;if(own.alpha?.drop)go.vy=-24}
  if([40,44,45].includes(own.voyage.hero)){let j=own.ringState||{},t=time.now,a=own.at;if(j.down||j.robo>t||j.freeze>t){go.x=go.z=0;go.vy=j.down?-44:0}else if(j.dash>t){go.x=j.dx*39;go.z=j.dz*39;go.vy=0}else if(j.hook){let X=j.hook[1]-a.x,Y=j.hook[2]-a.y+1,Z=j.hook[3]-a.z,L=Math.hypot(X,Y,Z);if(L<1.4||j.cast<t-1.1)j.hook=null;else{go.x=X*38/L;go.z=Z*38/L;go.vy=Y*38/L}}}
  if(own.voyage.hero>=27&&!own.solar?.fly&&!own.ringState?.fly){
    let j=own.mi6??={},a=own.at,t=time.now,sin=Math.sin(mainCamera.rotation.y),cos=Math.cos(mainCamera.rotation.y)
    go.step=.38
    if(go.airborne&&!go.swims&&forward>.38&&!j.drop&&!(j.vault>t-.38)){
      const wall=y=>jackRay([a.space,a.x,a.y+y,a.z],[-sin,0,-cos],.86,own)
      if((wall(-.42)||own.voyage.hero===35&&wall(.03))&&!wall(.45)&&!wall(.93)){go.vy=Math.max(own.voyage.hero===35?5.6:4.2,go.vy);j.vault=t+.39}
    }
    if(j.drop&&!go.swims)go.vy=j.hang>t?.25:-20
    if(own.voyage.hero===28&&(j.slide>t||j.drop)){let skid=j.drop?8:16;go.x=-sin*skid;go.z=-cos*skid}
    if(j.um>t||j.freeze>t){let back=j.um-t<1.84&&j.um-t>1.42?1.18:0;go.x=sin*back;go.z=cos*back}
  }
  if(own.voyage.hero===21){go.step=.42;if(own.mog?.drop)go.vy=-23}
  if(own.voyage.hero===20)hookLedge(own,go,forward)
  if(own.voyage.hero===41&&own.lab?.gates?.length===2){
    const j=own.lab,a=own.at,t=time.now
    if(j.vector&&(j.launch>t||j.sailing&&go.airborne)){
      go.x=j.vector[0];go.z=j.vector[2]
    }else j.sailing=false
    if(!(own.lastGate>t))for(let i=0;i<2;i++){
      const q=j.gates[i],b=j.gates[1-i];if(!q||!b||q.rim?.at?.space!==a.space)continue
      const [u,v,w]=q.n, dx=a.x-q.a[0],dy=a.y-q.a[1],dz=a.z-q.a[2],d=dx*u+dy*v+dz*w
      const side=dx*Math.cos(q.yaw)-dz*Math.sin(q.yaw),up=dy*Math.hypot(u,w)-v*(dx*Math.sin(q.yaw)+dz*Math.cos(q.yaw))
      const approach=-(go.x*u+go.vy*v+go.z*w),flat=Math.abs(v)>.7,wall=Math.abs(b.n[1])<.4
      if(d<-.1||d>(flat?.92:.31)+Math.max(0,approach)*dt||side*side/.54+up*up/1.36>1||approach<(flat?-.01:.02))continue
      let incoming=[go.x,go.vy,go.z]
      if(flat&&v>0&&!go.airborne&&go.vy===0)incoming[1]=-Math.sqrt(2*HEAVY*.86)
      const out=carry(q,b,incoming),[R,U,N]=basis(b),clearance=.36+.64*Math.abs(N[1]),lateral=Math.max(-.46,Math.min(.46,side)),vertical=Math.max(wall?-.22:-.8,Math.min(wall?.22:.8,up))
      own.at=[a.space,...b.a.map((x,k)=>x+N[k]*clearance-R[k]*lateral+U[k]*vertical)]
      let look=mainCamera.eye.look,yaw=look.turn,pitch=look.tilt,dir=carry(q,b,[-Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch)])
      look.turn=Math.hypot(dir[0],dir[2])>.02?Math.atan2(-dir[0],-dir[2]):b.yaw+Math.PI
      look.tilt=Math.asin(Math.max(-.995,Math.min(.995,dir[1])));own.rotation.y=look.turn
      j.vector=out;j.incoming=incoming;j.sailing=true;j.launch=t+(!flat&&wall?.065:.14);go.vy=out[1];go.airborne=true;own.lastGate=t+.1;j.emerged=t;j.exitGate=b
      transit(i,a.space,b,true);break
    }
    if(j.launch>t){go.x=j.vector[0];go.z=j.vector[2]}
  }
  const fell = !own.plunge&&go.airborne ? -go.vy : 0;
  const dock=own.at.y>.64;
  const priorStep=footwork(own,dt);const oldX=own.at.x,oldZ=own.at.z;
  const submergedJason=own.voyage.hero===17&&go.swims
  const plant=submergedJason&&!priorStep&&Math.hypot(right,forward)<.13
  const bedY=own.at.y
  if(submergedJason){
    if(plant)go.x=go.z=0
    let leap=own.jLeap
    if(leap){let resistance=mainCamera.eye.waterDrag.value*.36;leap.speed=Math.max(-2.3,leap.speed+dt*(-3.95-resistance*leap.speed));go.y=leap.speed}
    else go.y=-3
    own.sunkWalk=true
  }else if(own.sunkWalk){go.y=0;own.sunkWalk=false;own.jOnBed=false;own.jLeap=null}
  if(own.at.space===13&&go.swims&&own.at.y>3.3){
    let a=own.at,c=60*Math.floor(a.x/60)+30,u=a.x-c,v=a.z-(a.z<0?-73:91);if(Math.abs(u)>7.75)u-=Math.sign(u)*15.5
    if(Math.abs(u)<5.1&&Math.abs(v)<2.6&&((Math.abs(u)>4.51&&u*go.x>1)||(Math.abs(v)>2.01&&v*go.z>1))){go.vy=0;go.swims=false;go.airborne=true;a.y=4.12+own.size.y*.5;own.dip=null;if(Math.abs(v)>2.01&&v*go.z>1)a.z+=Math.sign(v)*(2.96-Math.abs(v));else a.x+=Math.sign(u)*(5.47-Math.abs(u))}
  }
  const deck66=own.voyage.story>=21&&own.inquiry;const was66=deck66?own.at.y:0
  waterMove(own,dt,move);
  if(deck66){let a=own.at,top=-100;const test=o=>{let b=o.at;if(!b||b.y< -20)return;let h=b.y+o.size.y*.5;if(Math.abs(a.x-b.x)>o.size.x*.5+.06||Math.abs(a.z-b.z)>o.size.z*.5+.06)return;if(was66>=h+.49&&a.y<=h+.91&&go.vy<=0)top=Math.max(top,h);else if(was66<h+.49&&a.y+.84>b.y-o.size.y*.5&&was66>.6&&!own.dark?.hook){let dx=o.size.x*.5+.08-Math.abs(a.x-b.x),dz=o.size.z*.5+.08-Math.abs(a.z-b.z);if(dx<dz)a.x+=Math.sign(a.x-b.x||1)*dx;else a.z+=Math.sign(a.z-b.z||1)*dz}};if(deck66.ship)for(let o of deck66.deck)test(o);for(let o of deck66.targs)if(o.floor)test(o.floor);if(top> -50){a.y=top+.9;go.vy=0;go.swims=go.airborne=false;go.stands=true;own.dip=null}}
  if(submergedJason&&go.swims){
    own.jOnBed=go.y<0&&own.at.y-bedY>go.y*dt*.48
    if(own.jOnBed&&own.jLeap){own.jLeap=null;own.jLand=time.now;bubbles(own.at,7,-.78)}
    if(plant){own.at.x=oldX;own.at.z=oldZ;go.x=go.z=0}
    const length=Math.hypot(own.at.x-oldX,own.at.z-oldZ)
    if(length<1&&!own.jLeap)own.jStride=(own.jStride||0)+length/.93
  }
  if(priorStep){go.x=priorStep[0];go.z=priorStep[1]}
  if(own.at.space!==68&&own.at.space!==66&&dock&&Math.abs(own.at.x)<2.96&&own.at.z>=-35.93&&own.at.z<=1.93&&own.at.y<.91){own.at.y=.92;go.vy=0;go.swims=go.airborne=false}
  if(own.plunge){}else if(own.voyage.hero>=4&&(own.voyage.hover||own.armor?.shot>time.now||own.armor?.beam>time.now||own.armor?.strike>time.now||own.armor?.ward))own.rotation.y=mainCamera.rotation.y; if(spider){afterWeave(own,go,fell);resolve(own)}
  else if(own.voyage.hero>=8){}else if(own.voyage.hero===7)dropIn(own,fell);else if(own.voyage.hero===6)landed(own,fell);else if(own.voyage.hero>=4)grounded(own,fell);else if(fell>11&&!go.airborne&&!go.swims&&own.at.y>-.6)hurt(own,Math.min(100,(fell-10)*6),'HARD FALL',go.x||1,go.z||-2,-3)
  if(own.voyage.hero>=27&&(own.shoulder||own.mi6?.end>time.now||own.mi6?.um>time.now))own.rotation.y=mainCamera.rotation.y; if(own.closeLink?.end>time.now)own.rotation.y=own.closeLink.face
  if(!me.god){for(let t of near(own,1.55,'locals')){
   let x=own.at.x-t.at.x,z=own.at.z-t.at.z,r=Math.hypot(x,z),gap=t.motion?.limp?.85:.68
   if(r<.001||r>1.36||Math.abs(own.at.y-t.at.y)>1.32)continue
   if(r<gap){own.at.x+=x*(gap-r)/r;own.at.z+=z*(gap-r)/r}
   let inward=(go.x*x+go.z*z)/r,limit=Math.max(0,r-gap)/Math.max(dt,.001)
   if(inward< -limit){go.x-=x/r*(inward+limit);go.z-=z/r*(inward+limit)}
  }}
  const travel=Math.hypot(own.at.x-oldX,own.at.z-oldZ)
  if(own.voyage.hero===36&&own.mall?.sign===2&&own.mall.em>time.now&&own.mall.stareYaw!=null)own.rotation.y=own.mall.stareYaw
  if(own.footSpace!==own.at.space){
    own.footSpace=own.at.space;foot=0;lastStep?.stop(.04);scuff?.stop(.04);lastContact=-10;materialUnderfoot=''
  }
  if(!(own.nextStroke>time.now)&&!go.airborne&&!go.swims&&!own.voyage.seat&&!own.deck&&(travel>.0001||fell>SOFT)){
    const dragon=own.voyage.hero===2,landed=fell>SOFT,kind=contact(own)
    const gap=time.now-lastContact,change=kind!==materialUnderfoot
    if((kind==='sand'||kind==='wetSand')&&(own.sandStep=(own.sandStep||0)-travel)<=0){print(own);own.sandStep=.78}
    const mask=own.voyage.hero===17
    const stepLength=own.shoulder?.81:hand.slow.held?1.53:1.24
    if(mask){
      own.jStride=(own.jStride||0)+travel/stepLength
      foot=own.jHeel===Math.floor(own.jStride)?1:0
      if(landed)own.jLand=time.now
    }else foot-=travel
    if(own.voyage.hero!==38&&own.voyage.hero!==37&&own.voyage.hero!==36&&(landed||(foot<=0||change)&&gap>(dragon?.105:.138))){
      if(mask)own.jHeel=Math.floor(own.jStride)
      const stride=dragon?(own.rush?1.85:1.15):own.shoulder?.89:1.56
      const side=(own.heelCount||0)+1;own.heelCount=side
      const weight=own.voyage.hero===34?1.56:own.voyage.hero===33?1.32:own.voyage.hero===24?1.52:mask?1.47:dragon?.76:own.voyage.hero===1?1.1:1
      const strength=.34*own.walk.footsteps.value*(landed?Math.min(.78,.38+fell*.035):own.shoulder?.24:.385)
      const pitch=(own.voyage.hero===35?1.17:own.voyage.hero===34?.77:own.voyage.hero===33?.87:own.voyage.hero===24?.74:mask?.74:dragon?1.21:own.voyage.hero===1?.924:1)*(1+.047*Math.sin(2.4*side)+(side%2?.024:-.024))
      if(change&&materialUnderfoot){lastStep?.stop(.063);own.stepBlend=materialUnderfoot+' to '+kind}
      materialUnderfoot=kind;own.stepSurface=kind;lastContact=time.now;foot=stride
      if(landed&&(own.voyage.hero===32||own.voyage.hero===11||own.voyage.hero===30)){let a=own.at; sound('cdn/sfx-heavy-armor-ground-impact.mp3',own,{gain:.145*own.walk.footsteps.value,rate:.71});if(a.space===7&&(a.z>3000||a.y>760))spawn({at:[7,a.x,a.y-1.4,a.z],passable:true,ends:time.now+.16,'fx/emit':{dust:a.z>3000?6:0,glow:a.z>3000?0:5,out:2,lasts:.27},color:[.83,.17,65]})}
const test=own.testRig?.cut007
if(own.voyage.hero===41&&test>=4)sound('cdn/sfx-short-robotic-servo-whirr.mp3',null,{gain:.09,rate:test===4?1.32:.8})
if(own.voyage.hero===43&&own.voyage.activeSkinIds.includes('bendy_gel_'))sound('cdn/sfx-small-wet-gel-squelch.mp3',own,{gain:.18,rate:own.voyage.activeSkinIds.includes('gel_blue')?1.4:1});lastStep=sound(own.voyage.hero===43?'cdn/sfx-slide-projector-click-paper-tap.mp3':own.voyage.hero===42?'cdn/sfx-hurried-sneaker-scuff-with-cloth-rustle.mp3':own.voyage.hero===41?test===3?'cdn/sfx-single-plastic-brick-click.mp3':test===4?'cdn/sfx-light-metallic-footstep-clink.mp3':test===5?'cdn/sfx-heavy-hydraulic-metal-clank.mp3':test===2?'cdn/sfx-barefoot-step.mp3':"cdn/sfx-ceramic-boot-clack.mp3":(own.voyage.hero===39||own.voyage.hero===35||own.voyage.hero===34||own.voyage.hero>=27&&own.voyage.hero<31)&&['metal','wood','road','marble','tile','rock','stone','concrete'].includes(kind)?'cdn/sfx-single-sharp-leather-oxford-dress-shoe-heel-click-on-stone.mp3':own.voyage.hero===18?strikes[kind==="grass"?kind:"stone"]||strikes[kind]:own.voyage.hero===11?'cdn/sfx-heavy-hydraulic-metal-clank.mp3':own.voyage.hero===10?(kind==='grass'?'cdn/sfx-short-grassy-turf-crunch.mp3':'cdn/sfx-football-cleats-clack-on-concrete.mp3'):strikes[kind],null,{group:'sfx',gain:strength*weight,rate:pitch*(landed?.91:1)})
      if(dragon&&['metal','wood','road','marble','tile','rock','stone','concrete'].includes(kind)){
        scuff?.stop(.034);scuff=sound(strikes.claw,null,{group:'sfx',gain:strength*.42,rate:pitch*.92})
      }
    }
  }
  if (fell > SOFT && !go.airborne) haptic(fell > HARD ? "heavy" : "soft");
}

import {surf} from './osborn'

import {driveBob} from './train'
