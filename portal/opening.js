// ejected from library/portal/opening.js of Spawn's build 31fa35762a3b. Yours now: delete it to undo.
// THE OPENINGS THIS DEVICE SHOWS (portal/window), AND THE CAMERAS OF WHAT STANDS THROUGH THEM: what their face (window.js), their picture (seen.js) and who lays them (sight.js) all ask. A face's program reads the picture: window.js takes
// seen.js, so whoever takes the face has the picture it reads, and what both ask is here.
import { E, turnOf } from "lib/turn";
import { openings } from "lib/viewer";
import { doorway } from "lib/fx/doors";
// Only games that use a second camera link its effect materials.
openings.effects = doorway;
export const windows = having("portal/window", "at", "size");
// Keep each window's index in `windows` on its component only when a portal/window changes or ends ("loop" sleeps with no cost when nothing changes).
on("draw", () => { let dirty = false; for (const _ of changed("portal/window")) dirty = true; for (const _ of gone("portal/window")) dirty = true; if (dirty) { let i = 0; for (const w of windows) { const p = w.portal.window; if (p.slot !== i) p.slot = i; i++; } } return "loop"; });
// how many stand in the eye's place (n), how many of them are on the glass (on), the frame in hand (beat), and whether they can be shown: their pass has run (seen.js) and their own program is made
export const shows = { n: 0, on: 0, beat: 0, ran: () => false };
// the face's own pipeline
export const face = {};
// meters: the nearest a lens sees, to the corner of the widest. A face an eye comes nearer to stands back by the rest, and is as much larger each way: it lies over the whole of the eye's lens.
export const NEAR = 0.12;
const lies = (w, turn, out) => boxed(w.size.x, w.size.y, W, turn, out.at, out.rotation.y, out.rotation.x, out.rotation.z, out.fov, out.size, out.resolution.x, out.resolution.y);
const shut = (out) => { out.resolution = ONE; CUT[2] = 0; out.scissor = CUT; };
// seen(w, out): the camera of an opening's picture. out begins as the device's own view (LOW-LEVEL.md `mainCamera`)
export const BOX = new Float64Array(4);
const W = new Float64Array(7), CLIP = [0, 0, 0, 0], CUT = [0, 0, 0, 0], ONE = [1, 1], posed = new Map();
export const told = (w) => posed.has(w);
import {carry,basis,dot3} from '../refraction'
function apertureView(w,out){
 const [a,b]=w.aperture,eye=out.at,rot=out.rotation,delta=[eye.x-a.a[0],eye.y-a.a[1],eye.z-a.a[2]]
 if(dot3(delta,a.n)<.001||eye.space!==w.at.space)return shut(out)
 const m=new Float64Array(9);E[0]=rot.x;E[1]=rot.y;E[2]=rot.z;turnOf(m,0)
 const right=m.slice(0,3),up=m.slice(3,6),back=m.slice(6),[r,u]=basis(a),port=out.resolution,wide=port.x,high=port.y,scale=high*.5/Math.tan(out.fov*.5)
 let x0=wide,y0=high,x1=0,y1=0
 for(let i of [-.85,.85])for(let j of [-1.26,1.26]){
   const d=delta.map((v,k)=>r[k]*i+u[k]*j-v),z=-dot3(d,back)
   if(z<.01){x0=y0=0;x1=wide;y1=high;continue}
   let x=wide*.5+scale*dot3(d,right)/z,y=high*.5-scale*dot3(d,up)/z
   x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)
 }
 x0=Math.max(0,Math.floor(x0)-2);y0=Math.max(0,Math.floor(y0)-2);x1=Math.min(wide,Math.ceil(x1)+2);y1=Math.min(high,Math.ceil(y1)+2)
 if(x1<=x0||y1<=y0)return shut(out)
 const R=carry(a,b,right),U=carry(a,b,up),B=carry(a,b,back),offset=carry(a,b,delta)
 rot.x=Math.asin(Math.max(-1,Math.min(1,-B[1])));rot.y=Math.atan2(B[0],B[2]);rot.z=Math.atan2(R[1],U[1]);w.viewAngles=[rot.x,rot.y,rot.z]
 eye.x=b.a[0]+offset[0];eye.y=b.a[1]+offset[1];eye.z=b.a[2]+offset[2]
 out.clip=[...b.n,-dot3(b.n,b.a)-.005];out.scissor=[x0,y0,x1-x0,y1-y0]
}
export function seen(w, out) {
  if(w.portal.window.space)for(let ring of having('ovalGate','at'))if(ring.aperture&&ring.at.space===w.at.space&&Math.hypot(ring.at.x-w.at.x,ring.at.y-w.at.y,ring.at.z-w.at.z)<.08){posed.set(w,new Float64Array(9));return apertureView(ring,out)}
  const p = w.portal.window; let was = posed.get(w); if (was === undefined) posed.set(w, (was = new Float64Array(9)));
  if (!(p.space > 0) || !worldPosition(w, W) || W[0] !== out.at.space) return shut(out);
  let on = lies(w, p.turn, out); for (let i = 0; i < 4; i++) CUT[i] = BOX[i];
  // one that moves is drawn as it stood a frame ago: the rectangle holds it there too, where the two overlap. `was`: where it stands, where it stood a frame ago, and the frame: each of its cameras is asked in one
  if (was[8] !== shows.beat) { was[8] = shows.beat; for (let i = 0; i < 4; i++) { was[4 + i] = was[i]; was[i] = W[i]; } }
  const by = was[4] === W[0] ? Math.hypot(was[5] - W[1], was[6] - W[2], was[7] - W[3]) : 0;
  if (by > 0 && by < w.size.x) {
    for (let i = 1; i < 4; i++) W[i] = was[4 + i];
    if (lies(w, p.turn, out)) { for (let i = 0; i < 4; i++) CUT[i] = !on ? BOX[i] : i < 2 ? Math.min(CUT[i], BOX[i]) : Math.max(CUT[i], BOX[i]); on = true; }
    for (let i = 1; i < 4; i++) W[i] = was[i];
  }
  if (!on) return shut(out);
  // a view with no depth looks at the side it faces, wherever it stands
  const n = Math.sin(p.turn), c = Math.cos(p.turn), dx = p.by.x + p.rest.x, dy = p.by.y + p.rest.y, dz = p.by.z + p.rest.z, k = (out.fov > 0 ? (out.at.x - W[1]) * n + (out.at.z - W[3]) * c : M[6] * n + M[8] * c) < 0 ? 1 : -1;
  // (`far`: the far place is turned so far about up from this one: the camera is the view turned as far and then by and rest on (`out.turn`), and the plane it draws behind stands where the opening's middle comes out, turned with it)
  const far = p.far, cf = Math.cos(far), sf = Math.sin(far), fn = k * Math.sin(p.turn + far), fc = k * Math.cos(p.turn + far);
  CLIP[0] = fn; CLIP[2] = fc; CLIP[3] = -(fn * (W[1] * cf + W[3] * sf + dx) + fc * (W[3] * cf - W[1] * sf + dz));
  CUT[0] = Math.floor(CUT[0]); CUT[1] = Math.floor(CUT[1]); CUT[2] = Math.ceil(CUT[2]) - CUT[0]; CUT[3] = Math.ceil(CUT[3]) - CUT[1];
  out.at.space = p.space; out.at.x += dx; out.at.y += dy; out.at.z += dz; if (far !== 0) out.turn = far; out.clip = CLIP; out.scissor = CUT;
}
// the same of a picture half as wide (seen.js): its pixels are asked of a camera of its own
export function halves(w, out) { seen(w, out); }
// airs(w, out): the camera of what stands in the air before it (seen.js): the same, of as few pixels as lay its rectangle out AIR across at the most
export const AIR = 64;
export function airs(w, out) {
  out.resolution.x = canvas.width; out.resolution.y = canvas.height; seen(w, out); if (!(CUT[2] > 0)) return;
  const s = AIR / Math.max(CUT[2], CUT[3]); out.resolution.x = Math.max(2, Math.round(canvas.width * s)); out.resolution.y = Math.max(2, Math.round(canvas.height * s));
  CUT[0] = Math.max(0, CUT[0] * s); CUT[1] = Math.max(0, CUT[1] * s); CUT[2] *= s; CUT[3] *= s; out.scissor = CUT;
}
// boxed(...) -> whether an opening lies on the glass of a view, and BOX the rectangle that holds it there, in the picture's pixels: its face's corners, cut to what lies LENS before the eye
// (its turn is worked out where it is another than the one before: each opening of a frame is asked by one eye, and by each of its passes' cameras)
export const LENS = 0.02;
const M = new Float64Array(9), X = new Float64Array(4), Y = new Float64Array(4), Z = new Float64Array(4), T = new Float64Array(3).fill(NaN);
export function boxed(width, height, at, turn, eye, yaw, tilt, roll, fov, size, wide, high) {
  if (T[0] !== tilt || T[1] !== yaw || T[2] !== roll) { E[0] = T[0] = tilt; E[1] = T[1] = yaw; E[2] = T[2] = roll; turnOf(M, 0); }
  const flat = !(fov > 0), c = Math.cos(turn), s = Math.sin(turn), ox = at[1] - eye.x, oy = at[2] - eye.y, oz = at[3] - eye.z, off = -(ox * s + oz * c), back = flat ? 0 : Math.max(NEAR - Math.abs(off), 0), e = width / 2 + back, u = height / 2 + back, f = off < 0 ? back : -back;
  for (let i = 0; i < 4; i++) {
    const a = i === 1 || i === 2 ? e : -e, px = ox + a * c + f * s, py = oy + (i > 1 ? u : -u), pz = oz - a * s + f * c;
    X[i] = px * M[0] + py * M[1] + pz * M[2]; Y[i] = px * M[3] + py * M[4] + pz * M[5]; Z[i] = flat ? 1 : -(px * M[6] + py * M[7] + pz * M[8]);
  }
  const half = flat ? Math.max(size.x / 2, (size.y / 2) * (wide / high)) : Math.tan(fov / 2) * (wide / high), tall = (half * high) / wide;
  BOX[0] = BOX[1] = Infinity; BOX[2] = BOX[3] = -Infinity;
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) & 3, t = (LENS - Z[i]) / (Z[j] - Z[i]);
    if (Z[i] >= LENS) meets(X[i] / Z[i] / half, Y[i] / Z[i] / tall, wide, high);
    if (Z[i] >= LENS !== Z[j] >= LENS) meets((X[i] + (X[j] - X[i]) * t) / LENS / half, (Y[i] + (Y[j] - Y[i]) * t) / LENS / tall, wide, high);
  }
  BOX[0] = Math.max(0, BOX[0] - 1); BOX[1] = Math.max(0, BOX[1] - 1); BOX[2] = Math.min(wide, BOX[2] + 1); BOX[3] = Math.min(high, BOX[3] + 1);
  return BOX[2] - BOX[0] > 2 && BOX[3] - BOX[1] > 2;
}
function meets(x, y, wide, high) {
  const px = (x / 2 + 0.5) * wide, py = (0.5 - y / 2) * high;
  if (px < BOX[0]) BOX[0] = px; if (px > BOX[2]) BOX[2] = px; if (py < BOX[1]) BOX[1] = py; if (py > BOX[3]) BOX[3] = py;
}
