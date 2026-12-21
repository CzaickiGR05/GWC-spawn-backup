import {sound} from 'lib/sound'
import {pose} from 'lib/motion'
let brace=0
let foot=0
// A player's hand on their person (you.yml), and the step that walks them. The stick walks their person the way this device's camera looks, at a walk under a soft push and a run under a full one. This file says where they want to go and how that feels: how quickly they set off and stop, and how a jump goes. The mover takes them there over the land and whatever stands on it, in this step.
import { move } from "lib/motion/move";
export const schema = { move: "stick", jump: "button", slow: "button", hipSway:"range" };
export const starts = { hipSway:{min:0,max:1,value:.48}, jump: ["Space", "PadA"], slow: ["ShiftLeft", "PadL3"] };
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
  // Ease the pelvis toward a level running stance, leaving the stride and feet free.
  let target=own.voyage.mode>=3 && own.voyage.hp>0 && !go.swims && !go.climbs ? (1-own.walk.hipSway.value)*(go.airborne?.55:1):0
  brace+=(target-brace)*(1-Math.exp(-dt*14))
  if(Math.abs(brace-target)<.002)brace=target
  if(own.hipWeight!==brace){pose(own,'hips',0,0,0,brace);own.hipWeight=brace}
  if (own.voyage.mode!==3||own.voyage.hp<=0) {go.x=go.z=0;return}
  // the hand is let go of as its player walks on into another game, and while they ride a thing: they stop
  if (dt === 0 || own.at.parent !== null) { if (go.x !== 0 || go.z !== 0) go.x = go.z = 0; return; }
  // two keys held push no harder than one, and `slow` held makes a full push a soft one: a walk where a hand has keys and no soft push
  go.hands=true;const hand = own.walk, push = (own.voyage.panic?2.6:1)*  Math.max(1, Math.hypot(hand.move.right, hand.move.forward)) * 1, right = hand.move.right / push, forward = hand.move.forward / push;
  if (pointer.touch && !asked) { asked = true; import("./pad.js").then((file) => { pad = file; }); }
  if (pad?.pressed() || hand.jump.pressed) wants = LATE; else if (wants > 0) wants -= dt;
  if (!go.airborne) stood = LATE; else if (stood > 0) stood -= dt;
  if (wants <= 0 && right === 0 && forward === 0 && go.x === 0 && go.z === 0 && !go.airborne&&!go.swims) return;
  const turn = mainCamera?.rotation?.y || 0, sin = Math.sin(turn), cos = Math.cos(turn);
  const wx = (right * cos - forward * sin) * RUN, wz = (-right * sin - forward * cos) * RUN, gain = 1 - Math.exp(-dt * EASE);
  const vx = go.x + (wx - go.x) * gain, vz = go.z + (wz - go.z) * gain;
  // within a centimeter a second of what the stick asks they go as it asks
  go.x = Math.abs(wx - vx) < .01 ? wx : vx; go.z = Math.abs(wz - vz) < .01 ? wz : vz;
  // a key let go of early is a short jump
  if (wants > 0 && stood > 0) { go.vy = LEAP; wants = 0; stood = 0; }
  else if (go.airborne) { if (go.vy > 0 && hand.jump.released) go.vy *= .5; go.vy -= HEAVY * dt; }
  const fell = go.airborne ? -go.vy : 0;
  const dock=own.at.y>.64;
  move(own, dt);
  if(dock&&Math.abs(own.at.x)<2.96&&own.at.z>=-35.93&&own.at.z<=1.93&&own.at.y<.91){own.at.y=.92;go.vy=0;go.swims=go.airborne=false}
  if (!go.airborne && (foot-=Math.hypot(go.x,go.z)*dt)<=0 || fell>SOFT&&!go.airborne) {foot=1.72;const a=own.at; sound(a.y<.15?'cdn/sfx-short-footstep-splash-in-surf.mp3':a.z<1&&Math.abs(a.x)<9?'cdn/sfx-single-heavy-boot-on-hollow-dock-plank.mp3':'cdn/sfx-one-boot-step-on-beach-sand.mp3',null,{gain:fell>SOFT?.38:.19,rate:1+Math.sin(time.now*12)*.09})}
  if (fell > SOFT && !go.airborne) haptic(fell > HARD ? "heavy" : "soft");
}
