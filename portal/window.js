// ejected from library/portal/window.js of Spawn's build 9d0a390458b2. Yours now: delete it to undo.
// A PROPERTY OF THIS DEVICE'S OWN, GIVEN BY THE LIBRARY (portal/sight.js): AN OPENING THAT SHOWS THE PLACE ON ITS OTHER SIDE, as wide and as tall as its thing's
// size and turned by `turn`: that place is `space`, turned `far` about up from this one, and what stands there then by as much as `by` and `rest` (two singles an axis). space 0: it shows nothing.
import { NEAR, face } from "./opening.js";
import "./seen.js";
import "lib/frame/words";
export { windows, shows, told, seen, airs, AIR, BOX, boxed } from "./opening.js";
export const schema = { space: "u32", by: "vec3f", rest: "vec3f", turn: "f32", far: "f32", open: "f32", slot: "u32" };
export const local = true;
export const requires = ["passable"];
export const vertexCount = 6;
export const pointerEvents = "none";
export const pipeline = face;
export const shader = `
struct VertexOutput { at: vec3f, layer: f32, aperture: vec2f }
fn castShadow(c: VertexOutput) -> bool { return false; }
fn vertex(v: VertexInput, k: Thing) -> VertexOutput {
  var c: VertexOutput; let turn = portal_window_turn(k); let right = vec3f(cos(turn), 0.0, -sin(turn)); let ahead = vec3f(sin(turn), 0.0, cos(turn));
  let mid = toWorld(vec3f(0.0), k); let off = dot(mainCamera.at - mid, ahead); let back = max(${NEAR} - abs(off), 0.0); let q = (quad(v.vertexIndex) - 0.5) * portal_window_open(k);
  c.at = mid + right * (q.x * (size_x(k) + 2.0 * back)) + vec3f(0.0, q.y * (size_y(k) + 2.0 * back), 0.0) - ahead * select(back, -back, off < 0.0);
  c.aperture = vec2f(0.0);
  for(var j=0u; j<testRings_count();j++) {
    let r = testRings_k(j);
    let center = toWorld(vec3f(0.0), r);
    if(distance(center, mid)<0.09){
      c.aperture = q*2.0;
      c.at = center + rotate(vec3f(q.x*1.60,q.y*2.44,0.0),r);
      break;
    }
  }
  c.layer = f32(portal_window_slot(k));
  return c;
}
fn fragment(c: VertexOutput) -> vec4f { if (!isEye || dot(c.aperture,c.aperture)>1.0) { discard; return vec4f(0.0); } let uv = c.pixel.xy / camera.resolution; let i = u32(c.layer + 0.5); let s = portalPicture(uv, i); let a = saturate(s.a); if (a < 1.0) { return vec4f(s.rgb + backdropBy_(uv, portal_window_far(windows_k(i))) * (1.0 - a), 1.0); } return vec4f(s.rgb, 1.0); }
`;
