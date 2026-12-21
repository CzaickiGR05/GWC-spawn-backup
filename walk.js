import {print} from './sandbank'
import {hurt} from './trauma'
import {raycast} from 'lib/ray'
import {lies} from './land/ground'
let lastStep,materialUnderfoot='',lastContact=-10,lastBlend=-10,scuff
function footClip(kind){return kind==='water'?'cdn/sfx-short-footstep-splash-in-surf.mp3':kind==='wood'?'cdn/sfx-single-heavy-boot-on-hollow-dock-plank.mp3':kind==='road'?'cdn/sfx-one-shoe-step-on-gritty-asphalt-immediate-short-dry-tap.mp3':kind==='grass'?'cdn/sfx-single-boot-step-crunch-of-dry-grass-immediate.mp3':'cdn/sfx-one-boot-step-on-beach-sand.mp3'}
import {sound} from 'lib/sound'
import {pose} from 'lib/motion'
let foot=0
// A player's hand on their person (you.yml), and the step that walks them. The stick walks their person the way this device's camera looks, at a walk under a soft push and a run under a full one. This file says where they want to go and how that feels: how quickly they set off and stop, and how a jump goes. The mover takes them there over the land and whatever stands on it, in this step.
import { move } from "lib/motion/move";
import {travel as soar} from './wings'
export const schema = { move: "stick", jump: "button", slow: "button" };
export const starts = { jump: ["Space", "PadA"], slow: ["ShiftLeft", "PadL3"] };
const RUN = 5; // meters a second at a full push: a run
const EASE = 7; // how quickly they come to the speed the stick asks, and to a stop: a second, seven times what is left
const LEAP = 6.8; // meters a second a jump leaves the ground at
const HEAVY = 11.2; // meters a second each second a fall gains over the world's gravity: a jump is 1.1 m high and lands in two thirds of a second
const LATE = .1; // seconds a press of the jump still counts before they land, and a jump still counts after they walk off an edge
const SOFT = 3, HARD = 12; // meters a second a landing is felt from in the hand that walks them, softly and hard: a jump lands at LEAP
// `wants`, `stood`: what is left of LATE for a press of the jump, and off a floor
let pad = null, asked = false, wants = 0, stood = 0;
export function step(own, dt) {
  if (!me || own.player !== me) return;
  // `go.x`, `go.z`: m/s they go now. The mover takes them on by it in every step until it says 0, and a doorway that turns them turns it
  const go = own.motion.move;
  // Release the previous hold on live players as well as fresh spawns.
  if(own.hipWeight!==undefined){pose(own,'hips',0,0,0,0);own.hipWeight=undefined}
  if (own.crossing||own.inquiry&&own.inquiry.stage!=='search'&&own.inquiry.stage!=='patrol'||own.fallState||own.showroom||own.voyage.mode!==3||own.voyage.hp<=0) {go.x=go.z=0;return}
  // the hand is let go of as its player walks on into another game, and while they ride a thing: they stop
  if (dt === 0 || own.at.parent !== null) { if (go.x !== 0 || go.z !== 0) go.x = go.z = 0; return; }
  // two keys held push no harder than one, and `slow` held makes a full push a soft one: a walk where a hand has keys and no soft push
  go.hands=false;go.step=own.at.x>366&&own.at.x<374&&own.at.z>139&&own.at.z<151?.445:own.at.x> -9&&own.at.x< -4&&own.at.z> -17&&own.at.z< -15.5?.46:own.at.x<-.85&&own.at.x> -3.1&&own.at.z< -14&&own.at.z> -19?.52:.32;const hand = own.walk, push = (own.voyage.panic?(own.voyage.story===2?1.45:2.6):1)*  Math.max(1, Math.hypot(hand.move.right, hand.move.forward)) * 1, right = hand.move.right / push, forward = hand.move.forward / push;
  if (pointer.touch && !asked) { asked = true; import("./pad.js").then((file) => { pad = file; }); }
  if (pad?.pressed() || hand.jump.pressed) wants = LATE; else if (wants > 0) wants -= dt;
  if (!go.airborne) stood = LATE; else if (stood > 0) stood -= dt;
  if (own.voyage.hero!==2 && wants <= 0 && right === 0 && forward === 0 && go.x === 0 && go.z === 0 && !go.airborne&&!go.swims) return;
  const turn = mainCamera?.rotation?.y || 0, sin = Math.sin(turn), cos = Math.cos(turn);
  const pace=own.shoulder?(mainCamera.eye.aimWalk.value||.32):1; const wx = (right * cos - forward * sin) * RUN*pace, wz = (-right * sin - forward * cos) * RUN*pace, gain = 1 - Math.exp(-dt * (own.runOff>time.now?3.6:EASE));
  const vx = go.x + (wx - go.x) * gain, vz = go.z + (wz - go.z) * gain;
  // within a centimeter a second of what the stick asks they go as it asks
  go.x = Math.abs(wx - vx) < .01 ? wx : vx; go.z = Math.abs(wz - vz) < .01 ? wz : vz;
  // a key let go of early is a short jump
  if (wants > 0 && stood > 0) { go.vy = LEAP; wants = 0; stood = 0; }
  else if (go.airborne) { if (go.vy > 0 && hand.jump.released) go.vy *= .5; go.vy -= HEAVY * dt; }
  if(own.voyage.hero===2){go.step=go.airborne?.18:.78;soar(own,go,dt,hand.jump)}
  const fell = go.airborne ? -go.vy : 0;
  const dock=own.at.y>.64;
  const oldX=own.at.x,oldZ=own.at.z;
  move(own, dt);
  if(dock&&Math.abs(own.at.x)<2.96&&own.at.z>=-35.93&&own.at.z<=1.93&&own.at.y<.91){own.at.y=.92;go.vy=0;go.swims=go.airborne=false}
  if(fell>11&&!go.airborne&&!go.swims&&own.at.y>-.6)hurt(own,Math.min(100,(fell-10)*6),'HARD FALL',go.x||1,go.z||-2,-3)
  if(!me.god){for(let t of near(own,1.55,'locals')){
   let x=own.at.x-t.at.x,z=own.at.z-t.at.z,r=Math.hypot(x,z),gap=t.motion?.limp?.85:.68
   if(r<.001||r>1.36||Math.abs(own.at.y-t.at.y)>1.32)continue
   if(r<gap){own.at.x+=x*(gap-r)/r;own.at.z+=z*(gap-r)/r}
   let inward=(go.x*x+go.z*z)/r,limit=Math.max(0,r-gap)/Math.max(dt,.001)
   if(inward< -limit){go.x-=x/r*(inward+limit);go.z-=z/r*(inward+limit)}
  }}
  const travel=Math.hypot(own.at.x-oldX,own.at.z-oldZ)
  if(!go.airborne && (travel>.0001||fell>SOFT)){
    const a=own.at,hit=raycast([a.x >950?4:1,a.x,a.y-.35,a.z],[0,-1,0],.77,own)
    const [sand,grass,road]=lies(a.x,a.y,a.z)
    if(go.swims)return
    const kind=a.y<.76?'water':hit?.thing?.waterfront!==undefined||[7,8,25,6].includes(hit?.thing?.cape)?'wood':road>.48?'road':grass>sand?'grass':'sand'
    const changedFloor=materialUnderfoot!==''&&materialUnderfoot!==kind
    if(!hit?.thing&&(own.sandStep=(own.sandStep||0)-travel)<=0){print(own);own.sandStep=.78}foot-=travel
    if(changedFloor||foot<=0||fell>SOFT){
      const gap=time.now-lastContact
      const blend=changedFloor&&gap<1.6&&time.now-lastBlend>.17&&fell<=SOFT
      if(changedFloor){
        lastStep?.stop(blend?.155:.095)
        if(blend){
          scuff?.stop(.07)
          if(gap>.17)scuff=sound(footClip(materialUnderfoot),null,{group:'sfx',gain:materialUnderfoot==='water'?.105:.125,rate:1.28})
          lastBlend=time.now;own.stepBlend=materialUnderfoot+' to '+kind
        }
      }
      lastContact=time.now
      materialUnderfoot=kind;own.stepSurface=kind;foot=1.72
      const clip=footClip(kind)
      lastStep=sound(clip,null,{group:'sfx',gain:fell>SOFT?.64:changedFloor&&gap<.17?.15:blend?.277:.34,rate:1+Math.sin(time.now*12)*.09})
    }
  }
  if (fell > SOFT && !go.airborne) haptic(fell > HARD ? "heavy" : "soft");
}
