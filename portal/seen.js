// ejected from library/portal/seen.js of Spawn's build 31fa35762a3b. Yours now: delete it to undo.
// THE PICTURE OF WHAT STANDS THROUGH AN OPENING (portal/window.js): the device's own view, moved as far as the two places lie apart, with nothing before
// the opening's plane in it, and kept to the rectangle of the glass the opening lies in. One picture an opening that shows (portal/sight.js). Its solid parts are
// stored and lit as the eye's are (lib/frame/surfaces), by the eye's own programs of them, and one that lights them.
import { windows, shows, seen, halves, airs, AIR, face } from "./opening.js";
import { stored, stores } from "lib/frame/surfaces";
import "lib/frame/words";
export const listed = ["portalLit", "portalAirs", "PortalAirs", "portalGathers", "PortalGathered", "yonderFar_", "yonderId_", "yonderAir_", "yonderCloud_"];
export const textures = {
  portalIds: { format: "r32uint", size: 1 }, ...stored("portal"),
  portalRound: { format: "rgba16float", size: 0.5 }, portalLamps: { format: "rgba16float", size: 0.5 }, portalBy: { format: "r32uint", size: 0.5 },
  portalPicture: { format: "rgba16float", size: 1 }, portalDepth: { format: "depth32float", size: 1 },
  portalAir: { format: "rgba16float", size: [2 * AIR, 2 * AIR] }, portalCloud: { format: "rgba16float", size: [2 * AIR, 2 * AIR] },
};
// an opening off the glass costs none of them: till all that shows one is made they run for one that stands in the eye's place
const times = () => {for(const w of windows)if(w.aperture)return 1;return +(shows.on !== 0 || (shows.n !== 0 && !shows.ran()));}
export const passes = [
  { label: "geometry through doorways", shader: "yonderId", target: ["portalIds", "portalDepth"], camera: [windows, seen], mainCamera: true, times },
  ...stores("portal", "portalDepth", { label: "surfaces through doorways", camera: [windows, seen], mainCamera: true, times }),
  { label: "air through doorways", shader: "portalAirs", target: ["portalAir", "portalCloud"], camera: [windows, airs], mainCamera: true, times },
  { label: "light gathered through doorways", shader: "portalGathers", target: ["portalRound", "portalLamps", "portalBy"], surfaces: true, camera: [windows, halves], mainCamera: true, times },
  { label: "light through doorways", shader: "portalLit", target: ["portalPicture", "portalDepth"], surfaces: true, camera: [windows, seen], mainCamera: true, times },
  { label: "through doorways", shader: "fragment", target: ["portalPicture", "portalDepth"], camera: [windows, seen], mainCamera: true, times },
];
// THE AIR AND THE CLOUDS BEFORE WHAT AN OPENING SHOWS are walked ahead, a few ways across its rectangle and SLICES far along each (four by four of them in its tile), and a pixel reads what lies between: a walk in each pixel's program
// was the most of those programs' letters, and an iPhone 12 made none of them in a minute. NEAREST, FARTHEST: meters of the first slice and the last.
const SLICES = 16, NEAREST = 4, FARTHEST = 4000;
export const shader = `fn portalLit(p: Pixel) -> vec4f { return litAt_(p.px); }
// (the rectangle of its picture a camera draws, in shares of it from its upper left)
fn portalRect(crop: vec4f) -> vec4f { let a = (vec2f(-1.0, 1.0) - crop.zw) / crop.xy; let b = (vec2f(1.0, -1.0) - crop.zw) / crop.xy; return vec4f(a.x * 0.5 + 0.5, 0.5 - a.y * 0.5, b.x * 0.5 + 0.5, 0.5 - b.y * 0.5); }
// WHAT CHANGES SLOWLY ACROSS IT IS ASKED ONCE FOR FOUR PIXELS, as of the eye's own picture (lib/light \`gathered_\`): of the four a texel lies between, at the one nearest the eye. A pixel mixes the four texels it lies between, each by as far as its surface is the pixel's. Each reads its own opening's tile and no other's:
// (where a way of a camera's picture is, so many meters along it)
fn portalAt_(on: vec2f, size: vec2f, far: f32) -> vec3f {
  if (camera.fov == 0.0) { return camera.at + camera.right * ((2.0 * on.x - 1.0) * length(camera.inverse[0].xyz)) + camera.up * ((1.0 - 2.0 * on.y) * length(camera.inverse[1].xyz)) + camera.forward * far; }
  let t = tan(camera.fov * 0.5); return camera.at + normalize(camera.forward + camera.right * ((2.0 * on.x - 1.0) * size.x / size.y * t) + camera.up * ((1.0 - 2.0 * on.y) * t)) * far;
}
// (which of the openings a camera's is: O(1) from the window's slot maintained in opening.js)
fn portalOf_() -> u32 { return u32(portal_window_slot(camera.thing)); }
struct PortalGathered { portalRound: vec4f, portalLamps: vec4f, portalBy: u32 }
fn portalGathers(p: Pixel) -> PortalGathered {
  let i = portalOf_(); let port = portalDepth_camera[i].viewport; let r = portalRect(portalDepth_camera[i].crop_); let n = vec2f(textureDimensions(portalDepth)); let low = round((port.xy + r.xy * port.zw) * n); let top = max(round((port.xy + r.zw * port.zw) * n) - 2.0, low);
  let a = clamp(floor((port.xy + p.uv * port.zw) * n - 0.5), low, top); let d = textureGather(portalDepth, nearestSampler, (a + 1.0) / n); let least = min(min(d.x, d.y), min(d.z, d.w));
  let px = min(vec2u(a) + select(select(select(vec2u(1u), vec2u(0u, 1u), d.x == least), vec2u(1u, 0u), d.z == least), vec2u(0u), d.w == least), vec2u(n) - 1u); let s = storedAt_(px);
  // (the tiles of the two sizes lie at shares of their own: a pixel of the whole one's is where its own camera says)
  let l = ((vec2f(px) + 0.5) / n - port.xy) / port.zw; let g = gathered_(s.is, portalAt_(l, portalDepth_camera[i].resolution, portalDepth(l, i)), s.normal, s.rough, s.z); return PortalGathered(g.gatheredRound, g.gatheredLamps, g.gatheredBy.x);
}
fn lightsBy__through(px: vec2u, z: f32, normal: vec3f) { portalMixed_(px, z, normal); }
fn portalMixed_(px: vec2u, z: f32, normal: vec3f) { if (keptOn__asked || sunShade__asked || lamplight_asked || mirrorRound__asked) {
  let i = portalOf_(); let port = portalRound_camera[i].viewport; let r = portalRect(portalRound_camera[i].crop_); let n = vec2f(textureDimensions(portalRound)); let low = (port.xy + r.xy * port.zw) * n + 0.5; let top = max((port.xy + r.zw * port.zw) * n - 0.5, low);
  let h = clamp((port.xy + ((vec2f(px) + 0.5) / vec2f(textureDimensions(portalDepth)) - camera.viewport.xy) / camera.viewport.zw * port.zw) * n, low, top); let a = floor(h - 0.5);
  let is = squaresAre_(textureGather(0, portalBy, nearestSampler, (a + 1.0) / n).wzxy, z, normal);
  if (!(min(min(is.x, is.y), min(is.z, is.w)) > 0.5 * max(max(is.x, is.y), max(is.z, is.w)))) {
    let f = clamp(h - 0.5 - a, vec2f(0.01), vec2f(0.99)); let by = is * vec4f(1.0 - f.x, f.x, 1.0 - f.x, f.x) * vec4f(vec2f(1.0 - f.y), vec2f(f.y));
    let rows = by.xz + by.yw; let share = rows.y / (rows.x + rows.y); let u = (a.x + 0.5 + by.yw / rows) / n.x; let v = (a.y + vec2f(0.5, 1.5)) / n.y; let s = vec2f(u.x, v.x); let t = vec2f(u.y, v.y);
    throughA = mix(textureSampleLevel(portalRound, linearSampler, s, 0.0), textureSampleLevel(portalRound, linearSampler, t, 0.0), share);
    throughB = mix(textureSampleLevel(portalLamps, linearSampler, s, 0.0), textureSampleLevel(portalLamps, linearSampler, t, 0.0), share);
  } else { throughA = textureSampleLevel(portalRound, linearSampler, h / n, 0.0); throughB = textureSampleLevel(portalLamps, linearSampler, h / n, 0.0); }
} }
struct PortalAirs { portalAir: vec4f, portalCloud: vec4f }
fn portalAirs(p: Pixel) -> PortalAirs {
  let r = portalRect(camera.crop_); let f = clamp((p.uv - r.xy) / (r.zw - r.xy) * 4.0, vec2f(0.0), vec2f(3.9999)); let cell = floor(f); let on = r.xy + (f - cell) * (r.zw - r.xy);
  let far = ${NEAREST}.0 * pow(${FARTHEST / NEAREST}.0, (cell.x + 4.0 * cell.y) / ${SLICES - 1}.0); let at = portalAt_(on, camera.resolution, far);
  return PortalAirs(airWalk_(at), cloudWalk_(at));
}
// (where a place's air lies in it: the two slices it is between, its share of the farther, its tile; under 0: none)
struct PortalSlot { a: vec2f, b: vec2f, share: f32, less: f32, i: i32 }
fn portalSlot(at: vec3f) -> PortalSlot {
  for (var i = 0u; i < windows_count(); i++) {
    let size = portalAir_camera[i].resolution; if (size.x < 2.0 || portalAir_camera[i].space != camera.space || distance(portalAir_camera[i].at, camera.at) > 0.01) { continue; }
    let r = portalRect(portalAir_camera[i].crop_); let half = 2.0 / (size * (r.zw - r.xy)); let q = clamp((project(at, camera).xy - r.xy) / (r.zw - r.xy), half, 1.0 - half);
    let long = select(distance(at, camera.at), dot(at - camera.at, camera.forward), camera.fov == 0.0); let z = clamp(log2(max(long, ${NEAREST}.0) / ${NEAREST}.0) * ${((SLICES - 1) / Math.log2(FARTHEST / NEAREST)).toFixed(6)}, 0.0, ${SLICES - 1}.0); let k = min(floor(z), ${SLICES - 2}.0);
    let a = vec2f(k % 4.0, floor(k * 0.25)); let b = vec2f((k + 1.0) % 4.0, floor((k + 1.0) * 0.25));
    return PortalSlot(r.xy + (a + q) * 0.25 * (r.zw - r.xy), r.xy + (b + q) * 0.25 * (r.zw - r.xy), z - k, saturate(long / ${NEAREST}.0), i32(i));
  }
  return PortalSlot(vec2f(0.0), vec2f(0.0), 0.0, 0.0, -1);
}
fn yonderAir_(at: vec3f) -> vec4f { let s = portalSlot(at); if (s.i < 0) { return vec4f(0.0); } return mix(portalAir(s.a, u32(s.i)), portalAir(s.b, u32(s.i)), s.share) * s.less; }
fn yonderCloud_(at: vec3f) -> vec4f { let s = portalSlot(at); if (s.i < 0) { return vec4f(0.0); } return mix(portalCloud(s.a, u32(s.i)), portalCloud(s.b, u32(s.i)), s.share) * s.less; }
// (lib/frame's words, said again)
fn yonderFar_(uv: vec2f, from: vec3f) -> f32 {
  for (var i = 0u; i < windows_count(); i++) { if (portalDepth_camera[i].resolution.x > 1.0 && distance(portalDepth_camera[i].at, from) < 1.0) { let far = portalDepth(uv, i); return select(1.0e9, far, far > 0.0); } }
  return 1.0e9;
}
fn yonderId_(px: vec2i) -> u32 { return textureLoad(portalIds, px, 0).x; }
`;
// a window's face is shown once a pass has written its picture: the light's, or the one of what is lit where it is drawn. A world has either or both, and no frame waits to learn which: what the other
// draws comes into the picture as it is made. Before a bare sky neither runs: then it is shown once nothing is in the making
let made = false;
shows.ran = () => (made ||= face.ran === true && (passes[7].ran === true || passes[8].ran === true || !canvas.making));
