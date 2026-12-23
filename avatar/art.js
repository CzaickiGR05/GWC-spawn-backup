// ejected from library/avatar/art.js of Spawn's build 07ebde9f1981. Yours now: delete it to undo.
// THE LIBRARY'S OWN ART OF A PERSON. A text in, a person out: the one sculpted body in their own shape; every
// garment a pattern cut on that body by its words, standing off it as cloth of its kind hangs (a drape); what is no cloth a word of the library's
// (words.js) in their tones; anything else their own shapes, their edges turned. Nothing here knows a person.
// WHAT A FILE AT THIS NAME MAY SAY: body() (this game's proportions, ratios of the standard body; grown: { }, more of them, for those held for no child), head (true: a person with a human face
// wears the made head; false: each head is shaped from its person's words), nobody (the text drawn for a thing with no person),
// roll(seed) (a person from a number), moves (() => import("./motion.js"): their motion; null: they stand as they are made), cards (true: its people are cards that face the eye, and what lib/savi draws beside them, Savi, her bubbles, her toy and her helpers' fires, is laid on such a card), attributes, mesh, shader, whose fn avatarOver(color: vec3f, k: Thing, rest: vec3f, facing: f32,
// pixel: vec2f) -> vec3f is asked at each pixel of them (rest: where it is on them at rest, meters, y up from their feet; facing: 1
// where their surface faces the camera, 0 at their rim; color: as it is under white light. It is asked first of what glows of it: what it makes of that is light). Its fn avatarAt(at: vec3f, k: Thing, rest: vec3f, worn: f32) -> vec3f is asked at each corner of them
// (at: where it is drawn, as yet; worn: 1 for what they wear and their hair, 0 for their own skin) and answers where it is drawn. A file of a game's gives either by a fn of that name and form in its own `shader`, `textures` of its own beside it; `shader` is the paint of a plain person,
// and who has avatar/coat, avatar/woven, avatar/through or avatar/sheer is drawn in coat, woven, blended or sheer (avatar/wovencoat, avatar/sheercoat: with a coat beside it, in those).
import { MATTER as M, FABRIC as FB, PRINT as PR, WEAVES, FI as F, FACE_BIT } from "./person.js";
import { nobody, roll } from "./dice.js";
export { none, holds, lacks } from "./packs.js";
export { tables, homed, words, came } from "./homes.js";
export { textures, buffers, warms, unworn, wears, stirs } from "./sheets.js";
// (a corner says which of its wearer's words it is of, and the thing the layer that word's picture lies in: sheets.js `wornLayer`, asked by name: a game whose own sheets.js is older is told so here at its save)
import { wornLayer } from "./sheets.js";
import { saysOnce } from "./limbround.js";
import { both, near, walled } from "./walls.js";
import { hungWay } from "./drapeway.js";
import { avatarLine } from "./thinline.js";
import { netted, LODS, nearOf } from "./dressed.js";
import { clearIn } from "./madeof.js";
import * as nets from "./dressed.js";
// (corner.js holds the shader text every art of a person reads: it stands with its import)
import { listed as shared, SENDS } from "./corner.js";
import { listed as skinned } from "./skins.js";
import { STRANDS, TRESS, WIDE } from "./strands.js";
import { DYEASKED, DYELAID } from "./hairdye.js";
import { PIECED } from "./pieced.js";
import { RIGGED } from "./rigged.js";
import * as spinning from "./spinning.js";
import { avatarPlain, avatarWordShares, avatarWordLight, avatarWorded, avatarPrint, avatarHash, avatarBlot, avatarStar, avatarHeart, avatarFlower, avatarLaid, avatarWebbed, PRINTFAR, printNear, printShare } from "./prints.js";
import { noise3 } from "lib/noise";
import * as LIES from "./lies.js";
import { HANDED, avatarHand, handPainted } from "./handpaint.js";
import { avatarFoot, footPainted } from "./feet.js";
import { hersIn } from "./hers.js";
import { SKINSAYS } from "./herskin.js";
import { HALF } from "./halves.js";
import { EASED } from "./eased.js";
import { BLOOD, BLOODED, ROSY } from "./blood.js";
import { AGED } from "./aged.js";
import { stuffMatters } from "./stuffs.js";
import { moods } from "./mood.js";
import { gone } from "./jaws.js";
// (threads.js holds the shader text of a cloth's threads: it stands with its import)
import "./threads.js";
import { SPARED } from "./spared.js";
export { nobody, roll };
// (a coat's is coat.js's, but `lies` under 4 with no such part, `bares`; 16: what is seen through has no program yet, drawn here)
// (a field read makes one again. Not home, `head` is read: the store says it has no piece the library's word stands in, which a making alone asks. Home, `lost`: a failed table of theirs that then comes, and that answer; `head` is then the made head's own part)
// (their mesh is told in heights of their thing, every way: where a device refuses its program Spawn's arriving look lays it by that, and not as wide as their thing's box is)
export const stands = true;
export const mesh = (m, lod, thing) => thing.avatar === undefined || (thing.avatar.lies % 16 < 4 ? thing.avatar.lies % 16 && thing["avatar/coat"] !== undefined : 1) || thing["avatar/turning"]?.all ? (m.none?.(), 0) : coated(m, lod, thing.avatar.bodied || thing.avatar.drawn, thing.avatar.home, thing.avatar.l0, thing.avatar.l1, thing.avatar.l2, thing.avatar.home ? thing.avatar.lost : thing.avatar.head, thing.avatar.lies > 15, thing["avatar/turning"] === undefined ? 0 : 1);
// (byText: a net of this art's is of what its thing says of them alone, so it is made once for everybody, and a page asks for nothing they are made of: people.js)
export const byText = true;
// (`stead`: stead.js's figure may stand for this art's people: each handed it is drawn by its part or its stand-in, and it says none where it writes nothing. A game's own art that does not say so has none: people.js)
export const stead = true;
// (`whole`: while that figure stands no corner of this art's parts stands anywhere, nor of their made head's (head.js): all of them comes as it goes. One whose own head.js is older keeps that head beside it)
export const whole = true;
// (a face's corners say its first's `what`, `flat, either`: the maker strips them; a blend keeps her order. A beard's last of them is its corner's own, where about the mouth it lies: no pixel reads it. What a corner's own numbers alone say is worked out once as their net is laid, limbround.js saysOnce, and by no corner of any frame. Each size numbers only the rows its faces use. Scratch rows, slot buffers, and flat-signature tags are reused across builds and released when idle.)
let _slots = new Int32Array(0), _flatId = new Int32Array(0), _sig = new Float64Array(352), _E = new Float32Array(0), _E64 = new Float64Array(0), _SR = new Float64Array(64);
const _freeArt = () => { _slots = new Int32Array(0); _flatId = new Int32Array(0); _E = new Float32Array(0); _E64 = new Float64Array(0); };
function said(m, flat = false) {
  m.rests?.(_freeArt);
  const put = m.vertex, putR = put.r?.p ? put.r : null, putRp = putR ? putR.p : null;
  let slots, E, flatId, sigN = 0, lastSig = 0;
  let c = 0, fId = -1, d0 = null, o0 = 0;
  let f7 = 0, f8 = 0, f9 = 0, f10 = 0, f11 = 0, f12 = 0, f13 = 0, f14 = 0, f27 = 0, f28 = 0, f30 = 0;
  const tagOf = (d, o) => {
    const a7 = d[o + 7], a8 = d[o + 8], a9 = d[o + 9], a10 = d[o + 10], a11 = d[o + 11], a12 = d[o + 12], a13 = d[o + 13], a14 = d[o + 14], a27 = d[o + 27], a28 = d[o + 28], a30 = d[o + 30];
    if (a7 !== a7 || a8 !== a8 || a9 !== a9 || a10 !== a10 || a11 !== a11 || a12 !== a12 || a13 !== a13 || a14 !== a14 || a27 !== a27 || a28 !== a28 || a30 !== a30) return 0;
    if (lastSig > 0) {
      const s = (lastSig - 1) * 11;
      if (_sig[s + 8] === a27 && _sig[s + 9] === a28 && _sig[s] === a7 && _sig[s + 1] === a8 && _sig[s + 2] === a9 && _sig[s + 3] === a10 && _sig[s + 4] === a11 && _sig[s + 5] === a12 && _sig[s + 6] === a13 && _sig[s + 7] === a14 && _sig[s + 10] === a30) return lastSig;
    }
    for (let k = 0, s = 0; k < sigN; k++, s += 11) {
      if (_sig[s + 8] === a27 && _sig[s + 9] === a28 && _sig[s] === a7 && _sig[s + 1] === a8 && _sig[s + 2] === a9 && _sig[s + 3] === a10 && _sig[s + 4] === a11 && _sig[s + 5] === a12 && _sig[s + 6] === a13 && _sig[s + 7] === a14 && _sig[s + 10] === a30) return (lastSig = k + 1);
    }
    const need = (sigN + 1) * 11;
    if (_sig.length < need) { const nxt = new Float64Array(Math.max(need, _sig.length * 2)); nxt.set(_sig); _sig = nxt; }
    const s = sigN * 11;
    _sig[s] = a7; _sig[s + 1] = a8; _sig[s + 2] = a9; _sig[s + 3] = a10; _sig[s + 4] = a11; _sig[s + 5] = a12; _sig[s + 6] = a13; _sig[s + 7] = a14; _sig[s + 8] = a27; _sig[s + 9] = a28; _sig[s + 10] = a30;
    return (lastSig = ++sigN);
  };
  const loadFirst = () => {
    if (d0 !== null) {
      f7 = d0[o0 + 7]; f8 = d0[o0 + 8]; f9 = d0[o0 + 9]; f10 = d0[o0 + 10]; f11 = d0[o0 + 11]; f12 = d0[o0 + 12]; f13 = d0[o0 + 13]; f14 = d0[o0 + 14]; f27 = d0[o0 + 27]; f28 = d0[o0 + 28]; f30 = d0[o0 + 30];
      d0 = null;
    }
  };
  const sameFlat = (a, o) => a[o + 27] === f27 && a[o + 28] === f28 && a[o + 7] === f7 && a[o + 8] === f8 && a[o + 9] === f9 && a[o + 10] === f10 && a[o + 11] === f11 && a[o + 12] === f12 && a[o + 13] === f13 && a[o + 14] === f14 && (a[o + 30] === f30 || ((a[o + 28] & 6) === 6 && Math.round(a[o + 10] * 255) === M.hair));
  const applyFlat = (a) => {
    if (c === 0) {
      f7 = a[7]; f8 = a[8]; f9 = a[9]; f10 = a[10]; f11 = a[11]; f12 = a[12]; f13 = a[13]; f14 = a[14]; f27 = a[27]; f28 = a[28]; f30 = a[30];
      d0 = null; fId = -1; c = 1; return;
    }
    loadFirst();
    if (!sameFlat(a, 0)) {
      const beard = (a[28] & 6) === 6 && Math.round(a[10] * 255) === M.hair;
      a[7] = f7; a[8] = f8; a[9] = f9; a[10] = f10; a[11] = f11; a[12] = f12; a[13] = f13; a[14] = f14; a[27] = f27; a[28] = f28;
      if (!beard) a[30] = f30;
    }
    if (++c === 3) c = 0;
  };
  const vertex = (...a) => { if (flat) applyFlat(a); saysOnce(a, 0); put(...a); };
  // Give every source row named by the faces a fixed slot before any
  // corner is painted. Filtering an arm or flattening a face cannot
  // advance the allocator. Negative slots have already been painted.
  const colorRows = (d, w, faces) => {
    const rows = d.length / w;
    if (_slots.length < rows) _slots = new Int32Array(rows);
    else _slots.fill(0, 0, rows);
    slots = _slots;
    let n = 0;
    for (let k = 0, L = faces.length; k < L; k++) {
      const r = faces[k];
      if (!slots[r]) slots[r] = ++n;
    }
    if (flat) {
      if (_flatId.length < n) _flatId = new Int32Array(n);
      flatId = _flatId; sigN = 0; lastSig = 0;
    }
    const need = n * w;
    if (d.BYTES_PER_ELEMENT === 4) {
      if (_E.length < need) _E = new Float32Array(need);
      E = _E.subarray(0, need);
    } else {
      if (_E64.length < need) _E64 = new Float64Array(need);
      E = _E64.subarray(0, need);
    }
  };
  if (put.row) vertex.row = flat
    ? (d, r, w) => {
        const slot = slots[r];
        let i;
        if (slot > 0) {
          slots[r] = -slot;
          i = slot - 1;
          const to = i * w, from = r * w;
          for (let k = 0; k < w; k++) E[to + k] = d[from + k];
          flatId[i] = tagOf(d, from);
          saysOnce(E, to);
        } else {
          i = -slot - 1;
        }
        const tag = flatId[i];
        if (c === 0) { fId = tag; d0 = d; o0 = r * w; c = 1; return put.row(E, i, w); }
        if (tag === fId && fId > 0) { if (++c === 3) c = 0; return put.row(E, i, w); }
        loadFirst();
        const o = r * w;
        if (sameFlat(d, o)) { if (++c === 3) c = 0; return put.row(E, i, w); }
        if (putR) {
          const beard = (d[o + 28] & 6) === 6 && Math.round(d[o + 10] * 255) === M.hair;
          for (let k = 0; k < w; k++) putR[k] = d[o + k];
          putR[7] = f7; putR[8] = f8; putR[9] = f9; putR[10] = f10; putR[11] = f11; putR[12] = f12; putR[13] = f13; putR[14] = f14; putR[27] = f27; putR[28] = f28;
          if (!beard) putR[30] = f30;
          saysOnce(putR, 0);
          if (++c === 3) c = 0;
          return putRp(w);
        }
        const a = new Array(w); for (let k = 0; k < w; k++) a[k] = d[o + k];
        applyFlat(a); saysOnce(a, 0); put(...a);
      }
    : (d, r, w) => {
        const slot = slots[r];
        if (slot > 0) {
          slots[r] = -slot;
          const i = slot - 1, to = i * w, from = r * w;
          for (let k = 0; k < w; k++) E[to + k] = d[from + k];
          saysOnce(E, to);
          return put.row(E, i, w);
        }
        return put.row(E, -slot - 1, w);
      };
  if (putR) {
    if (_SR.length < putR.length) _SR = new Float64Array(putR.length);
    const r = (vertex.r = _SR);
    r.p = flat
      ? (w, y) => { for (let k = 0; k < w; k++) putR[k] = r[k]; applyFlat(putR); saysOnce(putR, 0); return putRp(w, y); }
      : (w, y) => { for (let k = 0; k < w; k++) putR[k] = r[k]; saysOnce(putR, 0); return putRp(w, y); };
  }
  return { __proto__: m, vertex, colorRows };
}
// (THEIR NET IS ONE IN ANY PAINT: `m.same` hands each standing size on, by dressed.js `sizeReads` of the text handed (people.js); far, that size alone. A game's older: all. A FAR MAKING, AND ONE UNDER 32 PX, LAYS THE SIZES ASKED BESIDE IT, `m.more`: who arrives near is never seen near as their far figure, the figure in their stead stands till then, and who is asked two sizes is dressed once)
export function coated(m, lod, text, home, l0, l1, l2, head, whole, part = 0, eased = true) { const near = nearOf(lod) < 5, K = (at) => JSON.stringify((nets.sizeReads ?? ((at, ...all) => all))(at, text, home, l0, l1, l2, head, whole, part, ...(eased ? [] : [0]))); do { const far = lod > LODS.length; if (m.same?.([], K(nearOf(lod)), () => [...LODS, 0].map((_, l) => K(nearOf(far ? lod : l + 1))))) return;
  netted(said(m, true), nearOf(lod), text, home, body(), l0, l1, l2, false, whole, lod === 1, undefined, part, false, home && (head & 16) !== 0, home ? head % 32 : 1, nearOf(far ? 0 : m.more?.(1) ?? 0), eased); if (near || !text) return; } while ((lod = m.more?.())); }
// (what turns of them and an eye of shapes' lid alone: turning.js draws it, the body leaves it out; or all, their part saying `all`: the tool's, of an art that says `wholly`)
// (of: which of their one net's faces, with `part`: eyearms.js draws their arms alone so)
export function turned(m, lod, text, home, l0, l1, l2, whole, of, part = 2, lost = 0) { return netted(of ? of(said(m, true)) : said(m, true), nearOf(lod), text, home, body(), l0, l1, l2, false, whole, lod === 1, undefined, part, false, (lost & 16) !== 0); } export const wholly = true;
// (what is seen through alone: through.js's)
export const through = (m, lod, text, home, l0, l1, l2, lost = 0) => netted(said(m, false), nearOf(lod), text, home, body(), l0, l1, l2, true, false, lod === 1, undefined, 0, false, (lost & 16) !== 0, 1, 0, true);
export const schema = {};
export const head = true;
export const requires = ["avatar/head"];
// (what is seen through: a blended part)
export const clear = true;
export const body = () => ({});
const motion = import("./motion.js");
export const moves = () => motion;
export const listed = []; void shared; void skinned;
export const attributes = { normal: "snorm8x4", tone: "unorm8x4", tone2: "unorm8x4", uv: "float32x2", strip: "float32x2", bones: "uint8x4", weights: "unorm8x4", more: "uint8x4", /* (how far behind it is drawn: corner.js avatarBehind. It lies in the half word a corner had free after its place) */ under: "float16" };
export const pipeline = { cullMode: "none" };
// (its program is asked as this file lands, ahead of the first person: theirs are a second of a phone's threads, and one said behind the first picture waits for none)
export const ahead = "place";
// (as many faces as a size shows, dressed.js LODS and MOST: from 560 css px across their reach, 240, 90 and 32, the far figure under that. A face is some four px wide, their shadow's as plain by its own texels)
export const lods = LODS, detailRange = [0.5, 1];
const avatarGrain = (p) => Math.min(1, Math.max(0, 0.5 + 0.7 * noise3(p[0], p[1], p[2])));
// WHAT IS SEEN THROUGH: clearer where one looks straight into it, whole at its rim; water runs down itself and is white where it breaks, slime is wet, ice is frosted and cracked
// (a pale film takes from what is behind it by the light on it, the more the clearer it is: a shade that fell on a wing lay on it as on a board. A black veil takes the same in any light)
// (its kind: fxs.js, in the place of a print's, from 40). It is blended, so it is lit here
const BLENDED = `
  let air = fogged(vec3f(0.0), c.at); let lit = max(lit_(vec3f(1.0), c.at, n) - air, vec3f(0.0)); let bright = lit.g;
  let nh = max(dot(n, avatarKey(v)), 0.0);
  color = color * lit + glows + lit * pow(nh, 40.0) * (1.0 - rough) * 0.5; var shows = avatarShows(flag); let rim = pow(1.0 - nv, 2.0);
  if (print >= 40u && print < 80u) {
    let kind = print - 40u; let wet = pow(nh, 70.0) * bright;
    // (its grain's two places by its kind, asked from one: a device's compiler lays the grain again at each place that asks it)
    var grain = vec2f(0.0); var place = c.rest * vec3f(46.0, 9.0, 46.0) + vec3f(0.0, camera.time * 7.0, 0.0); var second = c.rest * vec3f(120.0, 22.0, 120.0) + vec3f(3.0, camera.time * 15.0, 1.0);
    if (kind == 6u) { place = c.rest * 34.0 + vec3f(0.0, camera.time * 0.5, 0.0); } if (kind == 7u) { place = c.rest * 60.0; second = c.rest * 22.0; }
    for (var i = 0u; i < 2u; i++) { if (kind != 4u && kind != 7u && (kind != 6u || i > 0u)) { break; } grain = vec2f(avatarGrain(place), grain.x); place = second; }
    if (kind == 4u) { let run = grain.y; let thin = grain.x; let foam = smoothstep(0.62, 0.8, run * 0.7 + thin * 0.45); color = tone * lit * (0.5 + 0.7 * run) + lit * vec3f(0.9) * foam + wet; shows = clamp(0.34 + 0.5 * rim + 0.5 * foam, 0.0, 0.96); }
    else if (kind == 6u) { let in_ = grain.x; color = tone * lit * (0.75 + 0.4 * in_) + tone * 0.18 * bright + wet * 1.6 + lit * rim * 0.25; shows = clamp(0.6 + 0.36 * rim, 0.0, 0.97); }
    else if (kind == 7u) { let frost = grain.y; let crack = 1.0 - smoothstep(0.0, 0.05, abs(grain.x - 0.5)); color = mix(tone, vec3f(0.95, 0.98, 1.0), 0.35 * frost + 0.5 * crack) * lit * 1.05 + wet * 1.3 + lit * rim * 0.35; shows = clamp(0.5 + 0.45 * rim + 0.3 * crack + 0.15 * frost, 0.0, 0.97); }
    else { color = color * 0.9 + tone * bright * 0.1 + wet * 1.2 + lit * rim * 0.18; shows = clamp(shows * 0.75 + 0.5 * rim, 0.0, 0.95); }
  } else { shows = clamp(shows + 0.35 * rim, 0.0, 0.97); color += tone * bright * rim * 0.25; }
  ${both}
  return vec4f((avatarOver(color, k, c.rest, nv, c.pixel.xy) + air) * shows, shows - shows * (1.0 - shows) * saturate(2.0 * tone.g) * max(1.0 - bright, 0.0));`;
// WHAT LIES ON THEM BY RULE (skins.js) is asked in the paint of those alone who have any (coat.js): a paint that can ask it is dearer a pixel, asked or not
const SKINCOAT = (look) => `  // WHAT LIES ON THEM BY RULE (skins.js): a skin of another kind, on their skin and, where it says so, on what they wear
  ${LIES.asked}
  if (coat != 0u) {
    ${LIES.hh}
    if ((coat & 1u) != 0u && glow < 0.5 && ${SPARED}) { ${LIES.place}
    avatarTurns(n, v, sunDirection()); avatarLies_(lieAt, lieWay, dh); let o = avatarSkinned(tone, k, q.x, q.y, q.z, q.w, px, worn9); dh = o.dh; if (head9) { tone = mix(tone, (o.tone - tone * (1.0 - o.much)) / max(o.much, 1.0e-3) * word9.y, o.much * word9.x); } else { tone = o.tone; } let on9 = o.much * saturate(1.0 + o.gloss.y); rough = mix(rough, o.gloss.x, on9); metal = mix(metal, o.gloss.z, on9); sheen = mix(sheen, o.gloss.w, on9); soft = max(soft * (1.0 - 0.8 * on9), 0.45); glow = o.glow; }
${look ? `    if ((coat & 2u) != 0u && c.limb.z > 0.5 && hh.z > 0.0) { ${LIES.look} glow = max(glow, f.a); }` : ""}  }
`;
// HOW A CLOTH IS MADE (its weave, a print past the first six) is a paint of its own (woven.js, sheer.js) for those whose clothes say one (`weaves`), and with what lies on them by rule a third (wovencoat.js, sheercoat.js) for who has both, a face on a body's net (`woven` 2) in lookcoat.js's and sheercoat.js's alone: a compiler's work grows faster than its program, a rule laid in who asks none seven eighths of the weave's
// (a shoe's cloth is in its first tone alone: its sole and its laces are of none. weaveLight: a weave's own light all over it, person.js; satin's there is what an art that draws no weave shows of it)
const weaveLight = (f) => { const [a, b, p, away] = WEAVES[f]; return `${a} + ${b} * pow(${away ? "1.0 - nv0" : "nv0"}, ${p.toFixed(1)})`; };
// (the fabrics with a light of their own, a bit each)
const SHINES = ["satin", "velvet", "fishnet", "sequins", "vinyl", "mail", "scale", "holo", "brocade", "lame"].reduce((b, f) => b | (1 << FB[f]), 0);
const WOVENFNS = `${avatarStar.wgsl}
${avatarHeart.wgsl}
${avatarFlower.wgsl}
${avatarPrint.wgsl}
// (lace, net and tulle are seen through where they have no thread)
fn keep(c: VertexOutput) -> bool {
  let cell = c.what.z & 255u; if (cell < 100u) { return ${near}; } let fab = (cell - 100u) / 7u; if (fab < ${FB.lace}u || fab > ${FB.fishnet}u || c.shade.y < 0.1) { return true; }
  if (fab == ${FB.tulle}u) { let p = vec2u(c.pixel.xy); return ((p.x + p.y * 3u) & 3u) < 2u; }
  if (fab == ${FB.fishnet}u) { /* (wide even meshes, a thread never less than a pixel: where a mesh is too narrow for that, far off and at a limb's sides, it is a sheer gray) */ let q = c.strip / 0.034; let wide = 1.41 / (pixels(1.0, c.at) * 0.034); let p = vec2u(c.pixel.xy);
    if (wide > 0.24 * abs(dot(normalize(c.normal), normalize(camera.at - c.at)))) { return ((p.x + p.y) & 1u) == 0u; } return min(abs(fract(q.x + q.y) - 0.5), abs(fract(q.x - q.y) - 0.5)) < max(0.05, 0.62 * wide); }
  // (a net's threads are finer than a texel of the sun's picture, a flat one: there lace is the cloth it hems, or its roses' own shade lay on a leg as scratches)
  if (isDepth_ && camera.fov == 0.0 && pixels(1.0, c.at) < 520.0) { return true; }
  // (roses and their leaves, close worked, in a fine net: a petal's own line and a leaf's rib are open. A net too fine for the glass is half of its pixels)
  let q = c.strip / 0.06; let e = fract(q) - 0.5; let r = length(e); if (avatarFlower(e.x, e.y) < 0.0) { return abs(r - 0.13) > 0.016 && (r < 0.13 || abs(cos(atan2(e.x, e.y) * 2.5)) > 0.2); }
  let l = fract(q + 0.5) - 0.5; let u = (l.x + l.y) * 0.707; let w = (l.x - l.y) * 0.707; if (length(vec2f(u / 0.22, w / 0.075)) < 1.0) { return abs(w) > 0.012; }
  if (pixels(1.0, c.at) < 520.0) { let p = vec2u(c.pixel.xy); return ((p.x + p.y) & 1u) == 0u; }
  return min(abs(fract((q.x + q.y) * 4.5) - 0.5), abs(fract((q.x - q.y) * 4.5) - 0.5)) < 0.12;
}
`, WOVEN = `  // HOW A CLOTH IS MADE, over what it is made of
  if (fab > 0u) {
    var q = c.strip; if (isWord) { let l9 = abs(cross(dpdx(c.rest), dpdy(c.rest))); q = avatarLaid(c.rest.x, c.rest.y, c.rest.z, l9.x, l9.y, l9.z); } var g = vec2f(0.0); ply.steep = 0.0; let nv0 = saturate(dot(n, v));
    // A satin weave reflects in a broad ribbon across the grain.
    // The narrow highlight in it picks up the light's color. Both
    // follow the same folds as the silhouette, including across seams.
    let lame9 = fab == ${FB.lame}u; var shine9 = 0.0;
    if (fab == ${FB.satin}u || lame9 || fab == ${FB.sequins}u) {
      let hard9 = select(u32(lame9), 2u, m == ${M.metal}u && fab != ${FB.sequins}u);
      let light9 = sunDirection();
      let side9 = clamp(dot(light9, camera.right) * 2.0 + 0.37 * (dot(light9, light9) - 1.0), -1.0, 1.0);
      let refl9 = reflect(-v, n);
      let skew9 = dot(refl9, camera.right) * side9;
      let across9 = refl9.y + 0.39 * skew9 - 0.52;
      let fill9 = skew9 + 0.59;
      let width9 = vec3f(2.16, 2.86, 3.52)[hard9];
      let glint9 = exp(-width9 * width9 * across9 * across9);
      let edge9 = exp(-16.0 * fill9 * fill9);
      let top9 = max(max(tone.r, tone.g), tone.b);
      let dye9 = tone / max(top9, 0.045);
      shine9 = (glint9 + 0.42 * edge9 * (1.0 - glint9)) * smoothstep(0.02, 0.72, ao);
      rough = 1.0;
      sheen = 0.2 * ao;
      metal = 0.0;
      if (fab != ${FB.sequins}u) {
        let core9 = shine9 * shine9;
        let deep9 = mix(vec3f(0.59, 0.46, 0.22)[hard9], 0.97, saturate(dot(tone, vec3f(0.2126, 0.7152, 0.0722))));
        tone *= deep9 + vec3f(0.61, 0.95, 0.85)[hard9] * shine9;
        tone += mix(dye9, vec3f(1.0), 0.18 + 0.54 * core9) * vec3f(0.095, 0.43, 0.75)[hard9] * (0.35 + 0.65 * sqrt(max(0.0, top9))) * core9 * core9;
        if (lame9) { tone *= 1.0 + 0.34 * (avatarHash(floor(q * 500.0)) - 0.5) * avatarFine(px, 0.002); }
      }
    }
    if (fab == ${FB.velvet}u) { rough = 1.0; sheen = 1.9; let own9 = tone; tone *= (${weaveLight("velvet")}) * (0.92 + 0.16 * aged9); /* (a black one's pile lights up at its edges, more on the side of the light) */ tone += avatarBlack(own9, 0.17 * pow(1.0 - nv0, 1.6) * (1.0 - 0.6 + 0.6 * saturate(2.0 * dot(n, avatarKey(v)) - 0.4)) * ao); }
    else if (fab == ${FB.wool}u) { if (m == ${M.knit}u) { ply = avatarPly(75.0, -135.0, 90.0, 0.8, 0.5); } else { sheen = 1.1; /* (a coat's wool is felted: no thread of it is seen, and it is lighter where one looks along its hairs) */ tone *= (0.88 + 0.56 * (1.0 - nv0)) * (1.0 + (0.46 - 0.35 * saturate(first.g)) * (aged9 - 0.5)); } }
    else if (fab == ${FB.tweed}u) { let h = avatarHash(floor(q * 330.0)); sheen = 0.8; tone *= mix(1.0, 0.62 + 0.76 * h, avatarFine(px, 0.003)); ply = avatarPly(0.0, 200.0, 200.0, 0.4, 0.12); }
    else if (fab == ${FB.sequins}u) { let e = q / 0.0046; let row = floor(e.y); let on8 = vec2f(e.x + 0.5 * fract(row * 0.5) * 2.0, e.y); let cc = vec2f(floor(on8.x), row); let disc9 = length(fract(on8) - 0.5); let h1 = avatarHash(cc); let h2 = avatarHash(cc + 7.3); let seen9 = avatarFine(px, 0.0046); g = (vec2f(h1, h2) - 0.5) * seen9;
      /* (where the light falls on them nearly all of them flash; beside that one here and there does, and the rest is the cloth's own tone. Too fine to be told apart, they are as bright as their share of them) */ let lit9 = clamp(0.9 * shine9, 0.03, 0.92);
      let on9 = mix(lit9, step(1.0 - lit9, h2), seen9); tone = tone * (0.28 + 0.45 * h1 * h1) + on9 * (0.07 + 1.7 * tone) * (0.6 + 0.6 * h1); /* (each is round, and the cloth between them dark) */ tone *= 1.0 - 0.55 * seen9 * smoothstep(0.4, 0.56, disc9); }
    else if (fab == ${FB.vinyl}u) { rough = 0.3; sheen = 0.06; var dot9 = 0.8;
      /* (VINYL IS PATENT LEATHER, a skirt's of cloth, and a boot's under glass: it is deep in its own tone, and two or three long narrow lights run down it, the brightest on the side the sun is on. They lie on the piece, eight round each leg and eight round a hip or a skirt, none of them at its front, its back or its sides, and the light says only how bright each is. Where a legging goes from hip to leg the ones fade out as the others come. By the way the cloth faces alone they were a white blotch wherever it is flat before one, and broke at each small fold; and the sun's own wide light on it laid a gray sheet over a lifted thigh. On a chest, which is round both ways, there is one small window) */
      let key9 = avatarKey(v);
      if (m == ${M.cloth}u || m == ${M.glass}u) { glow = 0.0; rough = 1.0; dot9 *= 1.0 - smoothstep(0.1, 0.16, c.rest.y); let up9 = dot(n.xz, n.xz); let to9 = max(dot(n.xz, key9.xz), 0.0); let sun9 = to9 * to9 / max(up9 * dot(key9.xz, key9.xz), 1.0e-5); let eye9 = dot(n, v) * dot(n, v); let low9 = select(0.0, 0.17, !isCloth || (cell - 100u) % 7u != 6u);
        let at9 = fract(4.3 * c.rest.y) * 2.0 - 1.0; let x9 = vec2f(c.rest.x, c.rest.x - 0.11 * sign(c.rest.x)) + 0.032 * at9 * (1.0 - abs(at9)); let z9 = vec2f(c.rest.z); let far9 = x9 * x9 + z9 * z9; var line9 = 4.0 * x9 * z9 * (z9 * z9 - x9 * x9) / max(far9 * far9, vec2f(1.0e-9)); line9 *= line9; line9 *= line9; line9 *= line9; let wide9 = line9; line9 *= line9; line9 *= line9; line9 *= wide9;
        var lit9 = mix(line9.x, line9.y, (1.0 - smoothstep(0.6, 0.66, c.rest.y - low9)) * (1.0 - smoothstep(0.0121, 0.0225, far9.y))) * smoothstep(0.09, 0.72, up9) * max(0.9 * sun9 * sun9 * sun9 * sun9, 0.3 * eye9 * eye9);
        let high9 = smoothstep(1.02, 1.1, c.rest.y); if (high9 > 0.0) { lit9 = mix(lit9, 0.7 * avatarWindow(n, 0.6, 9.0, 4.0), high9); }
        tone = avatarGlossed(tone, n, v, 0.025) + avatarShine(tone) * lit9; }
      tone += dot9 * pow(max(dot(n, key9), 0.0), 260.0); }
    else if (fab == ${FB.mail}u) { let e = q / 0.0105; let row = floor(e.y); let f = fract(vec2f(e.x + 0.5 * fract(row * 0.5) * 2.0, e.y)) - 0.5; let d = abs(length(f) - 0.34); let ring = 1.0 - smoothstep(0.07, 0.14, d); metal = 1.0; rough = 0.62; let seen = avatarFine(px, 0.0105); tone *= mix(0.72, mix(0.2, 1.15, ring), seen); g = normalize(f + vec2f(1.0e-4)) * (length(f) - 0.34) * -5.0 * ring * seen; }
    else if (fab == ${FB.scale}u) { /* (small diamonds that lie flat, each lighter toward its lower point, a dark line between them; what is metal has one broad light over all of them, for a slope of each one's own gave each its own small sun. Too fine to be told apart, they are their mean) */ let e = vec2f(q.x, -q.x) / 0.019 - q.y / 0.023; let f = abs(fract(e) - 0.5); let low9 = fract(e.x) + fract(e.y); tone *= mix(0.86, mix(0.78 + 0.26 * low9, 0.3, smoothstep(0.39, 0.46, max(f.x, f.y))), avatarFine(px, 0.013)); rough = 0.65; if (m == ${M.metal}u) { metal = 1.0; rough = 0.7; tone += 1.2 * tone * pow(max(dot(n, avatarKey(v)), 0.0), 8.0); } }
    else if (fab == ${FB.corduroy}u) { sheen = 0.9; ply = avatarPly(0.0, 150.0, 0.0, 1.0, 0.34); }
    else if (fab == ${FB.canvas}u) { sheen = 0.2; ply = avatarPly(600.0, 0.0, 600.0, 0.5, 0.22); }
    else if (fab == ${FB.quilt}u) { let e = vec2f(q.x + q.y, q.x - q.y) / 0.075; let f = fract(e) - 0.5; let d = 0.5 - max(abs(f.x), abs(f.y)); let pf = vec2f(f.x + f.y, f.x - f.y); g = pf * 0.9 * smoothstep(0.0, 0.25, d); tone *= 1.0 - 0.35 * (1.0 - smoothstep(0.01, 0.04, d)); ao *= mix(0.65, 1.0, smoothstep(0.0, 0.2, d)); }
    else if (fab == ${FB.holo}u) { /* (its colours run across what swells and down what falls, by where a place is on them and not in its piece: at a side's seam they broke off; a third on, a chest has the colours it had by its piece, and its light lies soft and broad where a place looks level: the sun's own was a round spot on each breast) */ let hue = nv0 * 1.7 + n.y * 2.0 + dot(c.rest.xy, vec2f(3.5, 3.0)) + 0.33; let level9 = (n.y - 0.12) * 9.0; tone = mix(mix(tone, 0.56 + 0.42 * cos(6.2832 * (vec3f(hue) + vec3f(0.0, 0.33, 0.67))), 0.8), vec3f(1.5), 0.8 * exp(-level9 * level9) * smoothstep(0.4, 0.85, nv0)); metal = 1.0; rough = 0.8; }
    else if (fab == ${FB.cable}u) { let e = vec2f(q.x / 0.03, q.y / 0.026); let cx = fract(e.x) - 0.5; let tw = 0.18 * sin(e.y * 6.2832); let a = abs(cx - tw); let b = abs(cx + tw); let d = min(a, b); g.x = sign(cx) * smoothstep(0.02, 0.2, d) * 0.8 * avatarFine(px, 0.015); tone *= 0.72 + 0.4 * (1.0 - smoothstep(0.05, 0.22, d)); tone *= 1.0 - 0.1 * avatarFine(px, 0.007) * sin(q.y * 900.0 + abs(cx) * 9.0); sheen = 0.8; }
    else if (fab == ${FB.brocade}u) { let e1 = fract(q / 0.07) - 0.5; let e2 = fract(q / vec2f(0.055, 0.08)) - 0.5; let k2 = max(1.0 - smoothstep(-0.03, 0.03, avatarFlower(e1.x, e1.y)), 0.8 * (1.0 - smoothstep(0.02, 0.07, abs(length(e2) - 0.4)))); tone *= mix(0.86, 1.4, k2); rough = mix(0.95, 0.75, k2); }
    else if (fab == ${FB.ribbed}u) { ply = avatarPly(0.0, 125.0, 0.0, 1.2, 0.34); }
    else if (fab == ${FB.bandage}u) { let u = (q.y + 0.22 * q.x + 0.004 * sin(q.x * 37.0)) / 0.046; let f = fract(u); let h = avatarHash(vec2f(floor(u), 3.0)); tone *= 0.82 + 0.26 * h; tone *= mix(0.5, 1.0, smoothstep(0.0, 0.16 + 0.1 * h, f)); g.y = -(0.5 - f) * 0.9; tone *= 1.0 + 0.1 * sin(q.x * 1400.0) * sin(q.y * 1400.0) * avatarFine(px, 0.0045); rough = 0.97; }
    else if (fab == ${FB.mesh}u) { let f = fract(q / 0.006 + vec2f(0.0, 0.0)) - 0.5; tone *= 1.0 - 0.45 * mix(0.14, 1.0 - smoothstep(0.16, 0.26, length(f)), avatarFine(px, 0.006)); }
    // (what of them stands up has a slope)
    if (${['sequins', 'mail', 'quilt', 'cable', 'bandage'].map((f) => `fab == ${FB[f]}u`).join(' || ')}) { let dpx = dpdx(rel_); let dpy = dpdy(rel_); let sx = dpdx(q); let sy = dpdy(q); let p2 = cross(dpy, n); let p1 = cross(n, dpx); let sg = sign(dot(dpx, p2)); let T = (p2 * sx.x + p1 * sy.x) * sg; let Bt = (p2 * sx.y + p1 * sy.y) * sg; n = normalize(n - (T * g.x + Bt * g.y) * inverseSqrt(max(max(dot(T, T), dot(Bt, Bt)), 1.0e-20))); }
  }
`;
export const weaves = (P) => [P.skin, ...P.wear].some((x) => (x.fabric && x.fabric !== "none") || (x.print && PR[x.print.kind] > PR.speckle));
// THE PAINT SAYS WHAT A PIXEL OF THEM IS, AND LIGHTS NOTHING: the world's one light falls on what shows. A picture is read by who wears one: what a corner is (`what`) is its
// triangle's, so a block of four pixels reads one picture or none.
// (A HAIR THAT IS MADE AND PAINTED is laid as cloth, as every made piece is, and hair (m) from where the paint asks its byte: the hair's own lines are not its, and what is said of every hair is said behind them, where m is hair)
// (A PRINT THIS PAINT HAS NO RULE OF, past the first six, is said by its corners as one of the six, prints.js printNear, till the woven paint is made)
// (what: the tone and, over it, the matter; the second tone and the print; the cell, the flag and, at the top, the print's size; and a third tone packed in one number, a word's or a lining's, which is its triangle's too: read between two corners it was neither's, in specks. White is a float's last odd whole number: a half added made it the one over, and a shoe's white laces were blue)
// (skin: the word a corner is posed by; more: said of a corner once it is. eyearms.js)
// A body's net and its turning parts share the program. A draw supplies one bool.
// dressed.js puts a turn or lid in an unweighted second slot, past the rig.
// Strip just that marker on the body. A weighted second joint stays put.
const bent = "avatarEased(s.normal, way_.xyz, v.at, s.at, v.bones, v.more, k)";
// GWC: keep the hinge helpers off of the playable models' skin.
const rebind = HALF.map(h=>`gwBones = select(gwBones, vec4u(${h.of}u), v.bones == vec4u(${h.bone}u));`).join('\n');
const pose = (turns, skin) => turns === undefined ? `let s = ${skin}(at_, way_.xyz, gwBones, v.weights, k);` : `
  let turning_ = ${turns};
  var bones_ = gwBones;
  if (!turning_ && bones_.y >= ${RIGGED}u) { bones_.y = 0u; }
  let s = avatarPosed(at_, way_.xyz, bones_, v.weights, v.strip.x, k);
  var normal_ = s.normal;
  if (!turning_) { normal_ = ${bent}; }`;
const paint = (through, coat, woven, turns, skin = "motionSkin", more = "", eases = skin === "motionSkin") => {
  // painted() gives coats and woven cloth the whole mesh. Its marked corners blink here or move in turning.js.
  const garment = !through && (coat || woven);
  return `
diagnostic(off, derivative_uniformity);
struct VertexOutput { at: vec3f, normal: vec3f, uv: vec2f, strip: vec2f, rest: vec3f, faces: vec3f, shade: vec4f, ${coat ? "limb: vec3f, " : ""}${through ? "" : "@interpolate(flat, either) "}what: vec4u }
${PRINTFAR}
${woven ? "" : printNear()}
${avatarHash.wgsl}
${avatarPlain.wgsl}
${avatarLaid.wgsl}
${avatarWebbed.wgsl}
${through && !coat ? "" : avatarWordShares.wgsl}
${coat ? avatarWordLight.wgsl : ""}
${avatarWorded.wgsl}
${through ? "" : hungWay}
${avatarLine}
${avatarGrain.wgsl}
${avatarBlot.wgsl}
${avatarHand.wgsl}
${avatarFoot.wgsl}
${AGED}
${STRANDS}
${TRESS}
${PIECED}
${through ? "" : moods + gone(F)}
${woven ? WOVENFNS : through ? walled : ""}
${wornLayer}
${SKINSAYS}${BLOOD}
// (BLACK CLOTH HAS FORM: what is added to it so that it shows at least this much light, half of it its own hue. It was a hole, with no bust and no waist. From a charcoal on up a tone shows its own, and nothing is added)
fn avatarBlack(tone: vec3f, least: f32) -> vec3f { let is9 = max(dot(tone, vec3f(0.2126, 0.7152, 0.0722)), 1.0e-3); return max(least * (1.0 - smoothstep(0.006, 0.018, is9)) - is9, 0.0) * mix(vec3f(1.0), tone / is9, 0.5); }
${eases ? EASED(F.elbow, F.knee) : ""}fn vertex(v: VertexInput, k: Thing) -> VertexOutput {
  var c: VertexOutput;${more ? "" : " if (avatar_stead(k) > 0.0) { return c; }"} let matter_ = u32(v.tone.a * 255.0 + 0.5); var ends_ = v.more.zw; ${through ? "let fx_ = u32(v.tone2.a * 255.0 + 0.5); var at_ = v.at; if (fx_ == 44u || fx_ == 46u) { let q_ = avatarRest(v.at); at_ += v.normal.xyz * ((sin(q_.y * 24.0 + camera.time * 5.0 + q_.x * 15.0) + sin(q_.x * 31.0 + camera.time * 3.7)) * select(0.0016, 0.0026, fx_ == 46u)); }" : garment && lids ? `var at_ = v.at; if (v.bones.y == ${lids}u) { ${spinning.lid("at_", "at_", "v.normal.xyz", "v.strip.x")} }` : `var at_ = v.at;`}${through ? "" : ` at_ += avatarGone(v.bones, v.weights, k); if ((v.more.y & 6u) == 6u && matter_ == ${M.hair}u) { /* (a beard goes with the jaw, and with what the skin it grows on does about the mouth: where it lies there, dressed.js mouthed) */ let feels = headFeels(k); ends_ = vec2u(0u); at_ += vec3f(0.0, v.strip) * (avatar_face(k, ${F.open}) + feels.jaw.x); let s_ = avatar_face(k, ${F.headS}) / avatarTall; let m_ = (f32(v.more.z) - 128.0) / 48.0; if (feels.on) { let d_ = headMoves(feels, m_, (f32(v.more.w) - 128.0) / 48.0, 0.0, 0.0, sign(m_), 0.0, saturate(-v.strip.x / (0.016 * s_)), true); at_ += vec3f(-d_.x, d_.y, -d_.z) * s_; } }`} let line_ = avatarLine(v, k); at_ += line_.xyz; let tone_ = vec4f(mix(v.tone2.rgb, v.tone.rgb, abs(line_.w)), v.tone.a); let tone2_ = vec4f(v.tone2.rgb, select(v.tone2.a, 0.0, line_.w < 0.0)); var way_ = v.normal; if (matter_ == ${M.skin}u && v.more.x == 0u && v.strip.y < 3.5 && v.uv.x < ${HANDED} && (v.uv.x != 0.0 || v.uv.y != 0.0)) { way_ = avatarFolds(way_.xyz, way_.w, v.uv, k); } var gwBones = v.bones; ${rebind} ${pose(turns, skin)}
  c.rest = avatarRest(v.at); c.at = avatarBehind(avatarAt(toWorld(s.at, k), k, c.rest, select(1.0, 0.0, matter_ == ${M.skin}u)), v.under, k); if(forged(k)>0.){c.at=vec3f(0.,-9000.,0.);} c.normal = rotate(${turns !== undefined ? "normal_" : eases ? bent : "s.normal"}, k); c.at = avatarLineOver(c.at, c.normal, line_.w, k);${more}${garment ? ` if (v.bones.y >= ${RIGGED}u && avatar_turning_all(k) > 0.0) { c.at *= 0.0; }` : ""}
  c.faces = v.normal.xyz * vec3f(-1.0, 1.0, -1.0); c.uv = v.uv; c.strip = select(v.strip, vec2f(0.0), line_.w < 0.0); c.shade = vec4f(way_.w, f32(ends_.x) / 255.0, avatarLent(v.under), 0.0);
  if (matter_ == ${M.denim}u) { /* (denim says there how pale it is washed where it is worn: a heroine's jeans are the palest) */ c.shade.w = 1.5 + 0.6 * ${hersIn(F.hers)}; }
  else if (matter_ == ${M.skin}u) { /* (a skin says there what it is: herskin.js) */ let hers = ${hersIn(F.hers)}; let own = avatarLinear(v.tone.rgb); c.shade.z = -avatarSkinSays(own, (u32(avatar_face(k, ${F.bits}) + 0.5) & ${FACE_BIT.grown}u) != 0u, hers); /* (and how near its blood is, where what is worn says its wear, how light it lies and where it shines: blood.js) */ let bloom = avatar_face(k, ${F.bloom}); let lives = avatarBloom(v.bones, v.weights, c.faces, sign(c.rest.x), bloom); let shows = avatarBloodShows(own); let rosy = avatarRosy(v.more); if (rosy > 0.0) { c.shade.y = 0.0; } c.shade.w = select(min(shows, 1.0), mix(shows, min(shows, 1.35), lives.w * bloom), lives.x > 0.0) * lives.x + ${ROSY} * rosy; c.shade.x += min(shows, 1.4) * lives.y - 0.4 * rosy; /* (THE LIGHT ON A BODY LIES BROAD AND SOFT, on hers 0.66 rough and on anybody's over bone 0.62: as smooth as her face is, a thigh, a belly and an arm, which are large and round, had each a small white spot of the sun as on plastic. The same light spread wider: nobody is lighter or darker for it. Her neck is as her face) */ let says = fract(-c.shade.z); let broad = mix(says, 0.66, hers * lives.w); let sheen = min(max(hers, 1.0 - smoothstep(0.02, 0.2, own.g)) * shows, 1.0) * (broad - 0.62);
    // Leave a quarter of the gloss where the skin folds. Half left
    // a bright triangle in the studio light. Removing it completely
    // made the skin look flat during a lift.
    c.shade.z += says - broad + select(sheen, 0.75 * (1.0 - broad), lives.z < 0.0) * lives.z;
  }
  else { /* (wear in patches of ten centimeters, wider than a face) */ c.shade.w = smoothstep(0.22, 0.78, avatarGrain(c.rest * vec3f(11.0, 8.0, 11.0))); }
  ${coat ? "c.limb = avatarLimbs(v.bones, v.weights); " : ""}let layer_ = avatarLayer(v.more.x, k); let cell_ = layer_ & 255u; let free_ = avatar_move(k, 3u) > 0.5; if (cell_ >= 100u) { let back_ = 0.45 * dot(avatarLinear(v.tone.rgb), vec3f(0.2126, 0.7152, 0.0722)) * (1.0 - c.shade.x) * select(1.0, smoothstep(0.1, 0.6, c.shade.x), free_); /* (and where a place is shut no light comes in that it could give back: the fork of white trousers was as pale as their front) */ c.shade.x = (1.0 + c.shade.x) / (1.0 - back_) - 1.0; if (matter_ == ${M.denim}u || (cell_ - 100u) % 7u != 6u) { /* (inside a thigh it is a third as deep: it was a hard dark band there) */ c.shade.x = mix(c.shade.x, 1.0, 0.65 * (1.0 - smoothstep(0.8, 0.95, c.rest.y))); } } c.what = vec4u(pack4x8unorm(tone_), pack4x8unorm(tone2_), layer_ | (v.more.y << 8u) | select(0u, 65536u, free_) /* (they are held for no child) */ | (ends_.y << 24u), u32(max(select(v.strip.x, v.uv.y, (v.more.y & 32u) != 0u), 0.0) + 0.25)); ${woven ? "" : " let near_ = avatarNear(c.what, c.strip); c.what = near_.what; c.strip = near_.strip;"} return c;
}
${SENDS}fn fragment(c: VertexOutput) -> ${through ? "vec4f" : "Painted_"} {
  let k = c.thing; let laid = c.what.x >> 24u; var m = laid; let print = c.what.y >> 24u; let cell = c.what.z & 255u; let flag = (c.what.z >> 8u) & 255u; let psize = f32(c.what.z >> 24u) / 500.0; var n = normalize(c.normal);
  let toEye = camera.at - c.at; let v = toEye / max(length(toEye), 1.0e-4); let back = dot(n, v) < -0.05 && !c.frontFacing; if (back) { n = select(-n, v, m == ${M.hair}u && c.uv.y < 1.5); }
  let first = avatarLinear(unpack4x8unorm(c.what.x).rgb); var tone = first; var rough = 1.0; var soft = 0.5; var sheen = 0.15; var metal = 0.0; var glow = 0.0; var ao = c.shade.x;
  let px = avatarTall / (max(pixels(1.0, c.at), 1.0e-3) * max(size_y(k), 1.0e-6));
  let isWord = cell > 0u && cell < 100u; let isCloth = cell >= 100u; let lent = c.shade.z; let piece = isWord && c.shade.y > 0.9;${coat ? " var word9 = vec2f(0.0, 1.0);" : ""} let edge = c.shade.y * 0.1;
  // (an arm raised high draws a fold of its cloth open, and its corners' normals look far away from how its faces lie, all of it glancing, and leather gray as the sky. A corner's normal is the sum of what its bones make of it, and the shorter the further they turn apart: from 60 degrees to 120 what glances is turned to the eye and has no shine, by what goes over from corner to corner, so no face of the fold is lit by itself. And a narrow gown that a stride draws taut between two legs is seen from the side, where its corners look behind her, past the eye: patent, scales and sequins were white there. drawn9: 0 there)
  let drawn9 = select(1.0, 1.0 - max((1.0 - smoothstep(0.5, 0.87, length(c.normal))) * (1.0 - smoothstep(0.1, 0.5, dot(n, v))), smoothstep(0.0, 0.2, -dot(n, v))), isCloth); n = normalize(n + (1.0 - drawn9) * v);
  // (the matter they are painted as, how much of this place is of it, and the way it faces as it takes its light: said below, and asked once)
  var law9 = ${M.cloth}u; var most9 = drawn9; var on9 = n;
  ${woven ? " var fab = select(select(select(0u, u32(c.shade.y * 255.0 + 0.5), isWord), c.what.z >> 26u, piece), (cell - 100u) / 7u, isCloth);" : ""}
  let lines9 = piece && ((c.what.z >> 24u) & 3u) == 2u; var ply = avatarPly(0.0, 0.0, 0.0, 0.0, 0.0); var lay9 = 0.5; var thread9 = 0.5; var fold9 = 1.0; let plain9 = isCloth && (m == ${M.cloth}u || m == ${M.knit}u)${woven ? " && (fab == 0u || fab == " + FB.ribbed + "u)" : ""};
  // (what is worn is not one tone: how far it has gone pale or dark with wear. Denim is washed where it is worn; a coat's wool is felted of hairs of many tones, its nap, which a drape's picture holds, and any drape's where it hangs with none. Plain cloth has no light of its own to show: it is told by how it lies, broad, to its hems, and by a thread that runs round and along the limb, near by)
${woven ? `  let felt9 = fab == ${FB.wool}u && m == ${M.cloth}u;
` : ''}  var aged9 = c.shade.w; if (m == ${M.denim}u) { aged9 = 0.5; }${woven ? ' if (felt9) { aged9 = 0.5; }' : ''}
${coat || woven ? DYEASKED : ""}  if (piece) { tone = select(avatarPieced(c.uv, cell - 1u + select(0u, 256u, ((c.what.z >> 24u) & 3u) == 1u), c.what.y, vec2f(f32(c.what.w), max(c.strip.y, 0.0)), first).rgb, first, lines9 && !c.frontFacing); rough = select(0.7, 1.0, lines9); sheen = 0.1; if (((c.what.z >> 24u) & 3u) == 1u) { rough = 0.88; sheen = 0.3; m = ${M.hair}u;
    // (a painted hair of more than one tone says in its strip's second how far from its root a place is, as a hair of strands does)
${coat || woven ? DYELAID : ""} }
    // (said: drawn as the matter it is said to be; none: its painting)
    law9 = laid; }
  else if (isWord || isCloth) {
    var way = vec3f(0.5);
    ${through ? "if (isCloth) { way.z = 1.0; }" : `if (isCloth && ${woven ? "(m != " + M.metal + "u || fab > 0u)" : "m != " + M.metal + "u"}) { let dn = ${woven ? "(cell - 100u) % 7u; if (dn < 6u) {" : "cell - 100u;"} let hung9 = avatarCloth(dn, c.uv, c.strip, ${woven ? "felt9" : "false"}); way = hung9.way; lay9 = hung9.lay; thread9 = hung9.thread; fold9 = way.z; way = mix(way, vec3f(0.5, 0.5, 1.0), max(lent, select(0.0, f32(c.what.z >> 24u) / 255.0 * smoothstep(0.98, 1.1, c.rest.y) * (1.0 - smoothstep(1.3, 1.36, c.rest.y)) * (1.0 - smoothstep(0.12, 0.17, abs(c.rest.x))) * smoothstep(0.0, 0.06, c.rest.z), print == 0u || print == 22u))); ao = min(ao, mix(1.0, way.z, 0.7)); ${woven ? "} else if (felt9) { thread9 = select(0.5, drapeWay(avatarThread(c.strip, true), 0u).a, avatarDrapes[1].w == 1u); } if (felt9) { aged9 += 1.2 * (thread9 - 0.5); } " : ""}}`}
    else {
      let li = cell - 1u; var pic = vec3f(0.6, 0.0, 0.0); if (li < textureNumLayers(wordPaint)) { pic = wordPaint(c.uv, li).rgb; }${woven ? " if (pic.r < max(pic.g, pic.b)) { fab = 0u; }" : ""}
      ${through ? "way = vec3f(0.5, 0.5, 0.0);" : `if (li < textureNumLayers(wordWay)) { let e = 1.5 / f32(textureDimensions(wordWay).y); let y = clamp(c.uv.y, e, 1.0 - e); way = vec3f(wordWay(vec2f(c.uv.x, y / 3.0), li).r, wordWay(vec2f(c.uv.x, (y + 1.0) / 3.0), li).r, wordWay(vec2f(c.uv.x, (y + 2.0) / 3.0), li).r); }`}
      tone = avatarWorded(pic, first, avatarLinear(unpack4x8unorm(c.what.y).rgb), avatarTone(f32(c.what.w)));${coat ? " let ws9 = avatarWordShares(pic); word9 = vec2f(ws9.w * (1.0 - ws9.z), avatarWordLight(pic, ws9.xyz));" : ""} if ((flag & 2u) != 0u) { tone *= 0.3; }
      // (4 on a word's corner: its third tone is their own skin, a foot in a sandal, and takes light as their skin does: as leather it was gray in its shade, where the leg over it is warm)
      if ((flag & 4u) != 0u) { soft = max(soft, smoothstep(0.2, 0.4, (pic.b - max(pic.r, pic.g)) / max(pic.b, 0.001))); }
      // (A SHOE IS AS SMOOTH AS ITS PICTURE SAYS, so leather has one clear light on its toe, and what of it is near black sends half of the sky's light that a paler one does: all of it lay over black shoes as a gray, beside trousers as black as they. A thigh boot is one up to its rim: 16 on a word's corner)
      let steel = step(0.5, way.z); metal = steel; rough = max(select(way.z * 2.0, way.z * 2.0 - 1.0, steel > 0.5), 0.35); sheen = 0.3; if (steel < 0.5) { if (c.rest.y < 0.6 || (flag & 16u) != 0u) { sheen = 0.0; metal = 1.0 - smoothstep(0.02, 0.07, max(tone.r, max(tone.g, tone.b))); } else { let r = max(1.0 - rough, 0.1); rough = 1.0 - r * r; } }
      // (a shoe is of its matter where it is of its first tone, its upper: its sole and its laces, the other two, are as they are painted. It is so up a thigh boot's whole shaft. And where a place is of it but for a hair, it is all of it: a store's picture holds a trace of another tone in squares of four by four texels, and where leather was mixed to a hair under a roughness of 1 the lights gave it the sky's mirror, in small gray squares on a black boot. A head, a hat and a thing in the hand are as they are painted all over)
      ${through ? "" : `if (laid != ${M.cloth}u && c.rest.y < 0.9 && abs(c.rest.x) < 0.3${woven ? ` && !(laid == ${M.glass}u && fab == ${FB.vinyl}u)` : ""}) { let w9 = avatarWordShares(pic); law9 = laid; most9 = saturate(1.15 - 1.3 * w9.w * (w9.y + w9.z)) * (1.0 - steel); }`}
    }
    ${through ? "" : `let dpx = dpdx(rel_); let dpy = dpdy(rel_); let du = dpdx(c.uv); let dv = dpdy(c.uv); let p2 = cross(dpy, n); let p1 = cross(n, dpx); let sg = sign(dot(dpx, p2));
    let T = (p2 * du.x + p1 * dv.x) * sg; let Bt = (p2 * du.y + p1 * dv.y) * sg; let inv = inverseSqrt(max(max(dot(T, T), dot(Bt, Bt)), 1.0e-20)); let d = vec2f(way.x * 2.0 - 1.0, 1.0 - way.y * 2.0);
    n = normalize(n * sqrt(max(1.0 - dot(d, d), 0.05)) + T * inv * d.x + Bt * inv * d.y);`}
  }
  // PRINTS, by the way round the limb or the trunk; a word's, on the plane its face lies nearest (prints.js avatarLaid: l9, the face's way, by how the place changes over the glass)
  if (print > 0u && print != 22u && psize > 0.0) { let l9 = abs(cross(dpdx(c.rest), dpdy(c.rest))); var q = c.strip; if (isWord) { q = avatarLaid(c.rest.x, c.rest.y, c.rest.z, l9.x, l9.y, l9.z); } ${woven ? `if (print == ${PR.web}u) { q = avatarWebbed(c.rest.x, c.rest.y - c.strip.y, c.rest.z); } ` : ""}q /= max(psize, 0.004); let two = avatarLinear(unpack4x8unorm(c.what.y).rgb); let lum = vec3f(0.3, 0.6, 0.1);
    ${printShare(woven)}
    tone = mix(tone, select(two, two * dot(tone, lum) / max(dot(first, lum), 0.02), isWord), ${woven ? "max(share9, 0.0)); tone = mix(tone, vec3f(0.5), max(-share9, 0.0));" : "share9);"} }
  if ((isCloth || print == 22u) && edge < 0.038 + px) {
    // A HEM: turned under and sewn, as wide as its cloth asks; a knit's is a rib.
    let hemW = select(select(0.016, 0.034, m == ${M.knit}u), 0.012, m == ${M.leather}u);
    /* (a trim is the share of this pixel's cloth that lies nearer the edge than the trim is wide: one finer than a pixel is a whole line still, and fainter) */ if (print == 22u) { let h9 = max(0.5 * px, 0.001); let in9 = max(edge - h9, 0.0); tone = mix(tone, avatarLinear(unpack4x8unorm(c.what.y).rgb), clamp((hemW + 0.003 - in9) / (edge + h9 - in9), 0.0, 1.0)); }
    if (m == ${M.denim}u) { /* (denim is sewn twice, in a paler thread; white denim in a darker) */ tone = mix(tone, select(1.5 * tone + 0.05, 0.6 * tone, tone.g > 0.5), 0.8 - 0.8 * smoothstep(0.0006, 0.0012 + px, abs(abs(edge - 0.013) - 0.003))); }
    else if (${woven ? '!felt9 && ' : ''}(m == ${M.cloth}u || m == ${M.knit}u || m == ${M.leather}u || m == ${M.paper}u)) { let st = 1.0 - smoothstep(0.0006, 0.0012 + px, abs(edge - hemW)); tone *= 1.0 - 0.3 * st; ao *= 1.0 - 0.25 * st; }
    // (a plate's edge is turned and catches the light, with a line pressed in behind it)
    if (m == ${M.metal}u && print != 22u) { tone = mix(tone, tone * 1.5 + 0.06, 1.0 - smoothstep(0.004, 0.006 + px, edge)); tone *= 1.0 - 0.55 * (1.0 - smoothstep(0.002, 0.004 + px, abs(edge - 0.014))); }
    if ((flag & 8u) != 0u) { let band = 1.0 - smoothstep(0.011, 0.013, edge); tone = mix(tone, tone * 1.35 + 0.04, band); ao *= 1.0 - 0.45 * (1.0 - smoothstep(0.0008, 0.002 + px, abs(edge - 0.0125))); }
  }
  var lieAt = c.rest; var lieWay = c.faces; var dh = vec2f(0.0);${coat ? " if (c.limb.x > 0.5 && c.strip.y < 3.5) { let s = sign(c.rest.x + 1.0e-5); let turn = mat3x3f(0.7071, -0.7071 * s, 0.0, 0.7071 * s, 0.7071, 0.0, 0.0, 0.0, 1.0); lieAt = turn * lieAt; lieWay = turn * lieWay; }" : ""}
  if (!isWord) {
    if (m == ${M.skin}u) { let says9 = avatarSkinSaid(-c.shade.z); rough = says9.x; soft = says9.y; sheen = 0.2; tone *= ${BLOODED("c.shade.w")}; }
    else if (m == ${M.cloth}u) { sheen = 0.5; }
    else if (m == ${M.hair}u) { soft = 0.45; if (c.uv.y > 3.5) { let l9 = avatarLockLit(c.uv, avatarLockRuns(c.strip, c.rest, c.at), c.what.z >> 24u, c.at, n, v, avatarKey(v), first, avatarLinear(unpack4x8unorm(c.what.y).rgb), ao); tone = l9.tone; n = l9.n; ao = l9.ao; rough = 1.0; sheen = 0.0; }
    else if (c.uv.y > 1.5) { let light = 0.2 + 1.1 * ao;
      if (c.uv.y > 2.5) { let s = avatarStrandsLit(c.uv.x * ${WIDE}, light); let most = max(max(tone.r, tone.g), max(tone.b, 0.02)); let own = tone * ((0.93 + 0.12 * (s.z - 0.5) + 0.06 * (s.w - 0.5)) * (1.0 - 0.18 * smoothstep(0.2, 0.6, most))); tone = mix(mix(own, tone * 0.45, s.y), tone * 1.55 + 0.05 * mix(vec3f(1.0), tone / most, 0.55), s.x); } else { tone *= light; }
      ao = mix(0.6, 1.0, ao); rough = 0.88; sheen = 0.3;
    } else { let s = avatarStrands(c.uv.x * ${WIDE}, c.uv.y, ao); let under = avatarLinear(unpack4x8unorm(c.what.y).rgb); let most = max(max(tone.r, tone.g), max(tone.b, 0.02)); let pale = smoothstep(0.25, 0.7, dot(tone, vec3f(0.2126, 0.7152, 0.0722)));
      let band = tone * (1.5 - 0.2 * pale) + (0.06 - 0.03 * smoothstep(0.01, 0.12, most)) * mix(vec3f(1.0), tone / most, 0.7) + 0.22 * pale * max(vec3f(1.0) - tone, vec3f(0.0)); let own = tone + (0.02 - 0.02 * smoothstep(0.01, 0.07, most)) * mix(vec3f(1.0), tone / most, 0.5); tone = mix(mix(under, own * (1.0 + 0.05 * (s.z - 0.5)), select(s.x, 0.0, back)), band, select(s.y, 0.0, back)); n = normalize(mix(n, v, select(0.6 * (1.0 - s.x), 0.0, back))); ao = 1.0; rough = 1.0; sheen = 0.0; }
${coat || woven ? DYELAID : ""}    }
    else if (m == ${M.fur}u) { sheen = 0.4; }
    else if (m == ${M.stone}u) { sheen = 0.1; }
    else if (m == ${M.knit}u) { sheen = 2.2; ply = avatarPly(500.0, -900.0, 600.0, 0.8, 0.42); }
    else if (m == ${M.denim}u) { sheen = 0.3; let blue9 = 1.0 - 0.7 * first.g * first.g; /* (a white twill shows its threads less) */ ply = avatarPly(0.0, 125.0, 175.0, 0.4 * blue9, 0.26 * blue9);
      // (denim's dye goes where it is worn, and it is a lighter blue there of its own: along a thigh's front and a knee, and at each edge)
      let pale = saturate(smoothstep(0.45, 1.0, c.faces.z) * (1.0 - smoothstep(0.04, 0.32, abs(c.rest.y - 0.64))) + 1.0 - smoothstep(0.004, 0.03, edge)) * saturate(4.0 * ao - 1.8) * (1.0 - first.g * first.g);
      // Use the same filtered weave that follows the garment's cut.
      tone *= mix(0.86, c.shade.w, pale) * (1.0 + 0.35 * blue9 * (thread9 - 0.5)); }
    else if (m == ${M.moss}u) { sheen = 0.9; tone *= vec3f(0.935, 0.96, 0.675); }
    else if (m == ${M.slime}u) { soft = 1.0; }
    else if (m == ${M.paper}u) { sheen = 0.5; }
    // (a matter of ice is the law's of a grown one: of one who may be a child it is drawn as it was)
    if (m != ${M.ice}u || (u32(avatar_face(k, ${F.bits}) + 0.5) & ${FACE_BIT.grown}u) != 0u) { law9 = m; most9 = drawn9; on9 = n; }
  }
  if (law9 >= avatarLawFrom && law9 <= avatarLawTo) { let a9 = avatarMatter(law9, vec4f(rough, metal, sheen, glow)); let by9 = select(1.0, most9, isWord);
    tone = mix(tone, avatarMatterTone(${woven ? `select(law9, ${M.cloth}u, !isWord && (fab == ${FB.velvet}u || fab == ${FB.satin}u || fab == ${FB.lame}u || (fab == ${FB.vinyl}u && m == ${M.glass}u)))` : "law9"}, tone, on9, v), most9); rough = mix(rough, a9.x, by9); metal = mix(metal, a9.y, by9); sheen = mix(sheen, a9.z, by9); glow = mix(glow, a9.w, by9); }
  if (!isWord) {
    // (what is fur, stone, wood, leather, bone or moss is of its stuff's picture: stuffs.js)
    let stuff = ${stuffMatters.reduce((to, [w, l]) => `select(${to}, ${l}u, m == ${M[w]}u)`, "255u")};
    if (stuff < 255u) { let s = avatarStuff(stuff, lieAt, lieWay, 0.0); tone *= mix(s.light, 1.0, 0.85 * first.g); rough = s.rough; dh = s.dh; if (m == ${M.leather}u) { tone = mix(tone, tone * 1.5 + 0.015, 0.6 * (1.0 - smoothstep(0.001, 0.005, edge)) * select(0.0, 1.0, isCloth)); } }
${handPainted("normalize(c.faces)", true)}
${footPainted("normalize(c.faces)", true)}
    // (and with age a hand's back and a neck fold: aged.js)
    if (m == ${M.skin}u && (flag & 1u) != 0u) { let old9 = avatar_face(k, ${F.lined}); if (old9 > 0.0) { let rx8 = dpdx(c.rest); let ry8 = dpdy(c.rest); var high8 = 0.0;
      if (hand9) { let f9 = normalize(c.faces); let o9 = avatarOldHand(c.uv.x - 8.0, c.uv.y, 0.70711 * (select(-1.0, 1.0, c.rest.x > 0.0) * f9.x + f9.y), old9, px); tone *= o9.x; high8 = o9.y; }
      else { let s9 = max(avatar_face(k, ${F.headS}), 1.0e-4); let o9 = avatarOldNeck((c.rest - vec3f(avatar_face(k, ${F.headX}), avatar_face(k, ${F.headY}), avatar_face(k, ${F.headZ}))) / s9, rx8 / s9, ry8 / s9, old9); tone *= 1.0 - 0.3 * max(o9.x, 0.0) * vec3f(0.77, 1.04, 1.16); dh -= 0.0011 * o9.yz; }
      dh += vec2f(dpdx(high8), dpdy(high8)); } }
    tone = mix(tone, tone * 1.4 + 0.05, select(0.0, c.shade.y, !isCloth && m != ${M.hair}u && !hand9 && print != 22u && (flag & 4u) == 0u) * (1.0 - glow) * 0.55);
  }
${woven ? WOVEN : ""}  // (and black that does not shine has a soft broad light on the side the light comes from and where it lies out; a seam in it stays darker)
  if (isCloth && (m == ${M.cloth}u || m == ${M.knit}u || m == ${M.denim}u)${woven ? ` && ((${SHINES}u >> fab) & 1u) == 0u` : ""}) { tone += avatarBlack(tone, 0.03 * pow(saturate(dot(n, avatarKey(v))), 3.0) * (0.7 + 0.6 * lay9) * (1.0 - 0.3 * saturate(dot(n, sunDirection()))) * ao) * min(1.0, (tone.g + 0.001) / (first.g + 0.001)); }
  // (a thread narrower than four pixels beats against them, in lines like a wood's grain: from there on a cloth is asked for none. A knit's ribs are so wide that they are seen from further off)
  // (how a place changes to the next pixel is asked where every pixel near asks it: what is a triangle's own, and how far off, where nothing is seen yet)
  if (px < 0.0122 && (ply.steep > 0.0${woven ? " || isWord" : ""})) {
    let rx9 = dpdx(c.rest); let ry9 = dpdy(c.rest); let to9 = vec2f(dpdx(edge), dpdy(edge)); let fine9 = px * max(length(ply.way), ply.columns);
    let rib9 = select(1.0, edge / 0.034, m == ${M.knit}u && isCloth);
    if (ply.steep > 0.0 && (fine9 < 0.28 || rib9 < 1.0)) {
      let near9 = 1.0 - smoothstep(0.18, 0.28, fine9); ply.steep *= near9; ply.dark *= near9;
      let on = avatarRound(c.rest, rx9, ry9, c.faces, c.uv, select(vec2f(0.0), select(vec2f(0.95, 0.3), vec2f(0.82, 0.0), m == ${M.knit}u), c.uv.x != 0.0));
      // (a knit is gathered by ribs, hangs over them, and they lie in its shade, where its edge goes round a limb, at its hem, cuffs and collar: not down an opening, nor at a shoulder's seam, whose edge lies further out than a neck's, 10 cm. Round a trunk as many to a palm as round a wrist: half as many stood there as the gathers of a frill. They end 5 mm short of the edge, which is cast off in one line)
      if (rib9 < 1.0) { let round = vec2f(on.x.x, on.y.x); let from9 = abs(c.rest.x) - edge * sign(c.rest.x) * dot(to9, vec2f(rx9.x, ry9.x)) / max(dot(to9, to9), 1.0e-12);
        // The distance into a waistband increases up the knit. The
        // distance into a collar decreases. Both can sit at the same
        // height on two different people.
        let hem9 = on.at.y == c.rest.y && dot(to9, vec2f(on.x.y, on.y.y)) > 0.0;
        if ((hem9 || from9 < 0.1 || abs(c.rest.x) > 0.22) && abs(dot(to9, round)) < 0.94 * length(to9) * length(round)) { let seen9 = 1.0 - select(smoothstep(0.008, 0.012, px), smoothstep(0.004, 0.006, px), hem9); let end9 = seen9 * smoothstep(0.05, 0.2, rib9); ply = avatarPly(0.0, select(50.0, 100.0, hem9), 0.0, select(1.1, 0.7, hem9) * end9, 0.5 * end9); tone *= 1.0 - (0.1 + 0.35 * smoothstep(0.5, 0.95, rib9)) * seen9; } }
      if (m == ${M.denim}u) { /* (a warp's thread is thick and thin along itself) */ let slub9 = avatarBlot(on.at.x * 260.0, on.at.y * 45.0); tone *= 1.0 + 1.9 * ply.dark * (slub9 - 0.5); ply.dark *= 2.0 * slub9; }
      let t = avatarThreads(on, ply); tone *= t.x; dh += t.yz;
    }
  }
${coat ? SKINCOAT(woven > 1) : ""}  // (asked of every pixel: in a branch of its own it has no neighbour to tell by how far it lies from it, and a Pixel's cloth was peppered with black dots)
  // (plain cloth has no slope of its own. What parts them is a triangle's own: how a place changes to the next pixel is asked by every pixel near or by none)
  if (!isCloth || m != ${M.cloth}u || cell >= 107u) { n = avatarBump(n, c.at, dh); } rough = mix(1.0, rough, drawn9); sheen *= drawn9;
  // (the inside of cloth: in its shade, and of its lining's tone where it has one, 32; a lining that is made looks in, and its other side is out where a fold lets it)
  if (back != lines9 && (laid != ${M.hair}u || c.uv.y > 1.5)) { tone = select(tone * 0.6, avatarTone(f32(c.what.w)) * 0.8, (flag & 32u) != 0u); }
  // (cloth and hair are paler at their rim)
  // (a face in a crease may be turned past the eye: it is no rim. And of who is held for no child none of it is where a place is shut: the inner side of a thigh is seen along itself as one whole face, and lay under the fork as a pale wedge)
  let nv = abs(dot(n, v)); let off = 1.0 - nv; /* (nor is cloth a mirror where it is seen along itself: at a limb's edge that is a line, and there it was the whole side of a gown) */ if (isCloth && m != ${M.metal}u) { rough = mix(1.0, rough, smoothstep(0.0, 0.35, nv)); }
  // (and cloth from further in: its threads stand up into the light; a knit's and a velvet's, longer, at its very edge, so a black one is black. What is worn is paler where it is rubbed and darker toward its edges, its said tone the middle of it. No cloth mirrors what is round it)
  if (isCloth && metal < 0.5) { tone = mix(tone * 0.95, mix(tone, vec3f(dot(tone, vec3f(0.2126, 0.7152, 0.0722))), 0.04) * 1.04, aged9) * mix(0.9, 1.02, smoothstep(0.0, 0.07, edge)); if (plain9) { tone = (tone * (1.0 + 1.5 * (1.0 - 0.6 * saturate(first.g)) * (lay9 - 0.5))) * mix(1.0, fold9, 0.5 + 0.75 * saturate(first.g)) * (1.0 - 0.3 * (1.0 - smoothstep(0.0, 0.06, edge))) * (1.0 + (0.12 - 0.075 * saturate(first.g)) * 2.0 * (thread9 - 0.5)); } }
  // Filter individual fibres to their projected coverage before they fall below a pixel.
  let threadAt9 = c.rest.x + .34*c.rest.z + .0018*sin(80.*c.rest.y+31.*c.rest.z);
  let density9 = select(720., 1100., m == ${M.hair}u);
  let across9 = threadAt9*density9;
  let visible9 = 1.-smoothstep(.19,.84,fwidth(across9));
  if (m == ${M.fur}u || m == ${M.hair}u) {
    let wisp9 = .5+.5*cos(6.283185*across9+.65*sin(2.18*across9));
    tone *= 1.+visible9*(wisp9-.5)*.34;
    sheen += (.14+.13*wisp9)*select(.44,1.,m==${M.fur}u);
    rough = clamp(rough+.12*visible9*(.5-wisp9),.32,.96);
  }
  if(m==${M.skin}u){soft=min(1.,soft*1.16+.06);}
  if(loft(k)==1. && c.rest.y>1.555 && m==${M.cloth}u && first.b>first.r && first.b<.065){
    let bandQ=vec2f(.5+atan2(c.rest.x,c.rest.z)*.82,(1.644-c.rest.y+c.rest.z*.07-c.rest.x*.017)*21.+.5);
    let inkQ=textureSampleLevel(kerchiefInk,repeatSampler,bandQ,clamp(log2(max(px*3400.,1.)),0.,7.)).a;
    tone=mix(tone,vec3f(.72,.74,.7),inkQ*.95);
  }
  if(loft(k)>0.5 && (isCloth || m==${M.rubber}u || m==${M.leather}u)){
    let mapQ=vec2f(c.rest.x+.68*c.rest.z,c.rest.y+.19*c.rest.z);
    let strandsQ=textureSampleLevel(quintMarl,repeatSampler,mapQ/.103,clamp(log2(max(px*4850.,1.)),0.,7.)).rgb;
    let grainQ=strandsQ.g-.5;
    if(loft(k)==2. && m==${M.knit}u){
      let marlQ=strandsQ.r-.46;
      tone*=clamp(.94+3.1*marlQ+(strandsQ.b-.5)*.65,.19,2.4);
      rough=.95;sheen=.36;
      n=normalize(n+vec3f(.22*marlQ,.36*(strandsQ.b-.5),.13*marlQ));
    }else if(loft(k)==2. && m==${M.rubber}u){
      let saltQ=textureSampleLevel(quintMarl,repeatSampler,mapQ/.41,clamp(log2(max(px*1200.,1.)),0.,7.)).g;
      rough=clamp(.77-.17*saltQ+.32*grainQ,.53,.8);
      sheen=.16;metal=0.;tone=tone*(1.+.65*grainQ)+vec3f(.024,.028,.031)*smoothstep(.54,.86,saltQ+.44*grainQ);
      n=normalize(n+vec3f(.13*grainQ,.06*grainQ,0.));
    }else if(m==${M.leather}u || m==${M.cloth}u){
      tone*=1.+grainQ*.45;rough=clamp(rough+.17*grainQ,.53,.97);
    }
  }
  if(brine(k)>.5 && m!=${M.hair}u && (isCloth || m==${M.skin}u)){
    let damp9=saturate(.69+.45*(aged9-.5)+.13*(thread9-.5));
    let bare9=m==${M.skin}u;
    rough=mix(rough,select(.32,.38,bare9),damp9);
    sheen+=.11*damp9;
    if(isCloth && c.rest.y>.66 && c.rest.y<1.44 && first.r<first.g){
      // Crushed nylon: diagonal ridges fan out from the cinch and the two pushed cuffs.
      let q9=c.rest;
      let arm9=smoothstep(.16,.224,abs(q9.x));
      let draw9=mix(abs(q9.x+.023)*.49,.38*q9.z,arm9);
      let wave9=(q9.y+draw9+.018*sin(28.*q9.y+16.*q9.x))*114.+1.3*sin(48.*q9.z+9.*q9.x);
      let creases9=sin(wave9)+.48*sin(1.87*wave9+38.*q9.x+13.*q9.y);
      let pinch9=mix(1.-smoothstep(.085,.37,abs(q9.y-1.02)),.84,arm9);
      let fold9=pinch9*smoothstep(.87,.96,q9.y)*mix(.54,1.,smoothstep(.018,.091,abs(q9.x)));
      n=normalize(n+vec3f(.083*sign(q9.x),.265,.053*arm9)*fold9*creases9);
      tone*=1.-.26*fold9*smoothstep(-.97,.42,creases9);
      rough+=.07*fold9*creases9;
    }
    tone*=1.-select(.13,.07,bare9)*damp9;
  }
  var color = tone * (0.51 + 0.49 * ao) + off * off * select(off, 1.0, isCloth && sheen < 1.5) * sheen * 0.35 * (1.0 - metal) * (0.7 + 0.3 * n.y) * (tone + 0.12) * select(1.0, ao, (c.what.z & 65536u) != 0u);
  var glows = vec3f(0.0); if (glow > 0.0) { glows = tone * (0.95 + 0.75 * clamp(0.5 + 0.5 * dot(n, normalize(vec3f(-0.4, 0.8, 0.45))), 0.0, 1.0) + 0.5 * off * off * off) * glow * 0.9; color *= 1.0 - 0.9 * glow; }
  occlusion(0.5 + 0.5 * ao); soft_(avatarFlesh * soft * (1.0 - min(glow, 1.0)), tone);
  ${through ? BLENDED : `let comic=printRun(k);
 if(comic==6.){let gray=dot(color,vec3f(.3,.59,.11))*(.62+.43*dot(n,normalize(vec3f(-.45,.8,.37))))+.015*fract(sin(dot(c.pixel.xy,vec2f(21.5,78.1)))*252.);return Painted_(vec3f(0.),c.at,n,rough,0.,vec3f(gray),1.,true);}if(comic>0.){let l=dot(n,normalize(vec3f(-.45,.8,.37)));let edge=abs(nv);let hatch=select(1.,.54,comic==2.&&l<.3&&fract((c.pixel.x+c.pixel.y)*.24)<.36);let light=select(select(.059,.49,comic==3.),select(1.13,1.62,l>.72&&comic!=3.),l>.08);var ink=select(.014,light*hatch,edge>.21);if(comic>=4.){let brush=sin(dot(c.rest.xyz,vec3f(251.,635.,128.))+sin(c.rest.y*55.)*5.);ink=select(.012,(.31+.52*smoothstep(-.12,.08,l)+.38*smoothstep(.53,.65,l)+.065*brush+select(.0,.57,comic==5.&&edge<.37)),edge>.17);}return Painted_(color*.08*ink,c.at,n,.85,0.,color*ink+glows,1.,true);}
 return avatarPixel(color, glows, c.at, n, rough, metal, k, c.rest, nv, c.pixel.xy);`}
}
`;
};
export const shader = paint(false, false, false, false);
// A paint that takes a whole mesh hides the corners drawn by turning.js
// and can blink the others itself. Bit 1 covers coats and bit 2 woven cloth.
export const hides = 3, lids = spinning.LIDS, turns = nets.turnable === true, turning = () => paint(false, false, false, true), painted = (skin, more) => paint(false, false, false, undefined, skin, more);
// Only this paired paint can start its turning draw with the body.
export const turningAhead = turns ? ahead : undefined;
export const blended = paint(true, false, false), sheer = paint(true, false, true), sheercoat = paint(true, true, 2), lookcoat = paint(false, true, 2);
const STUFFED = new RegExp(`"(${stuffMatters.map(([w]) => w).join("|")}|glass|ice)"`), ARMLESS = /^(shoes|socks|legs|skirt|belt)$/;
// (bares, 2: a coat draws their body no other: it lays a stuff's picture along an arm and ends the glow of glass and ice. ARMLESS, a thing on none: no arm's; told, raw: their words again)
export const coat = paint(false, true, false), woven = paint(false, false, true), wovencoat = paint(false, true, true), dyes = true; export function bares(P) { return 2 * !STUFFED.test(JSON.stringify({ ...P, told: 0, raw: 0, wear: P.wear.filter((w) => !ARMLESS.test(w.kind)), also: P.also.filter((a) => /arm|hand|shoulder/i.test(a.on)) })); }
