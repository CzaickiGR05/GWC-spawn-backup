// Bind helper-joint weights to their actual moving limbs.
export * from 'lib/avatar/art'
import * as art from 'lib/avatar/art'
import {HALF} from 'lib/avatar/halves'
const adjust = `fn amityBind(b:vec4u)->vec4u {var r=b;
${HALF.map(h=>`r=select(r,vec4u(${h.of}u),b==vec4u(${h.bone}u));`).join('\n')}
return r;}`
function bind(s){return adjust+'\n'+s.replaceAll('v.bones','amityBind(v.bones)')}
export const shader=bind(art.shader), coat=bind(art.coat), woven=bind(art.woven), wovencoat=bind(art.wovencoat), lookcoat=bind(art.lookcoat)
export const turning=()=>bind(art.turning())
