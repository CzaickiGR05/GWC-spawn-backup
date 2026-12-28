// This device's camera, a thing of its own that is never sent: first person. follow.js places it each frame, and only its `look` turns it: an aim (the mouse, a pad's right stick, a finger's drag). `own` is the thing it looks out of. Of their own body their view has what a hand of theirs holds (a thing worn on a hand, by lib/hands' `hand`) and that arm, or all but its head by `headless(own, true, true)` of lib/motion/headless: a fist swings; their shadow, a mirror and other players have it whole.
export const schema = { look: "aim",flightResponse:"range",dialogueLevel:"range",menuVolume:"range",oaxacaNature:"range",shardGlow:"range", lakeRain:"range",aimSpeed:"range",meleeReach:"range",armSwing:"range",legSwing:"range",jumpSteering:"range",umRate:"range",waterDrag:"range",jasonWeight:"range",venomFlow:"range",thorFlow:"range",thorSpeed:"range",thorShoulder:"range",thorChase:"range",hulkStride:"range",malibuMusic:"range",aimWalk:"range", own: "thing" };
export const local = true;
const STEEP = 1.45; // radians it looks up and down at the most, short of straight
// radians it sees up and down, unless its player set their own: a desk, a phone upright, whose picture is narrow, and one sideways
const wide = () => me?.fov || (canvas.width < canvas.height ? 1.3 : canvas.height < 480 ? .95 : 1.1);
// there from the first picture, at eye height where the world begins, before its player's own thing has come
spawn({ eye: {flightResponse:{min:.55,max:1.65,value:1},dialogueLevel:{min:0,max:1.2,value:.63},menuVolume:{min:0,max:2,value:.26},oaxacaNature:{min:0,max:1,value:.08},shardGlow:{min:0,max:1,value:.28},lakeRain:{min:0,max:1,value:.36},meleeReach:{min:2,max:4.2,value:3.8},armSwing:{value:1,min:.45,max:1.25},legSwing:{value:1,min:.4,max:1.28},jumpSteering:{value:11,min:3,max:22},umRate:{value:.25,min:.05,max:1},waterDrag:{min:1,max:2.6,value:1.65},jasonWeight:{min:.45,max:1.45,value:1},venomFlow:{min:.5,max:1.35,value:1},thorFlow:{min:.35,max:1.45,value:1},thorSpeed:{min:33,max:95,value:58},thorShoulder:{min:.7,max:1.45,value:1.22},thorChase:{min:.5,max:4,value:1.65},hulkStride:{min:.5,max:1.25,value:1},malibuMusic:{min:0,max:1.5,value:.85},aimWalk:{min:.15,max:1,value:.32},aimSpeed:{min:.2,max:1,value:.52}}, camera: wide(), at: [2, 0, 1000, 10], rotation: [0, 0, 0] });
export function step(eye,dt) {
  if (!me) return;
  const e = eye.eye, look = e.look;
  if (e.own === null || e.own.player !== me) { let own = null; for (const t of having("walk", "player")) if (t.player === me) { own = t; break; } if (own === null) return; e.own = own; }
  look.sensitivity=e.own.shoulder&&e.own.voyage.mode===3?3*e.aimSpeed.value:3;
  look.locked = !([13,14,15].includes(e.own.voyage?.story) && e.own.inquiry?.stage!=='live') && !e.own.poolGame && e.own.voyage?.mode===3 && !e.own.showroom && !e.own.relay && !pointer.touch;
  if(e.own.relay){look.turn=e.own.relay.angle;look.tilt=e.own.relay.tilt;return}
  if (look.tilt > STEEP) look.tilt = STEEP; else if (look.tilt < -STEEP) look.tilt = -STEEP;
  // Turn the whole body into travel rather than twisting legs against a camera-locked torso.
  const own=e.own, go=own.motion.move
  if(own.rotation!==undefined && own.at?.parent===null && own.voyage.mode===3){
    const moving=Math.hypot(go.x,go.z)>.45
    if(own.shoulder||own.voyage.fire.held||own.voyage.fight.pressed)own.faceAimUntil=time.now+.42
    const aim=time.now<(own.faceAimUntil||0)
    const goal=(own.voyage.hero===3||own.voyage.hero===14)&&own.weaving?.wall?own.voyage.spYaw:aim?look.turn:moving?Math.atan2(-go.x,-go.z):own.rotation.y
    const delta=goal-own.rotation.y
    const yaw=own.rotation.y+Math.atan2(Math.sin(delta),Math.cos(delta))*(1-Math.exp(-(aim?28:16)*dt))
    if(Math.abs(delta)>.0001)own.rotation.y=Math.atan2(Math.sin(yaw),Math.cos(yaw))
  }
  eye.camera=wide();
}
