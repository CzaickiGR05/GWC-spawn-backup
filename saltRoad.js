import {routes} from './lanes'
export const schema='bool',local=true
export const attributes={stripe:'float32x2'}
export function mesh(m){for(let r of routes){let dist=0;for(let i=1;i<r.length;i++){let [x,z]=r[i-1],[X,Z]=r[i],l=Math.hypot(X-x,Z-z),u=(X-x)/l,v=(Z-z)/l;function p(t,w){return [x+u*t-v*w,0,z+v*t+u*w,w,dist+t]}let pad=r.length===5?7:1.65;let a=p(-pad,-8),b=p(-pad,8),c=p(l+pad,8),d=p(l+pad,-8);for(let h of [a,b,c,a,c,d])m.vertex(...h);dist+=l}}}
export const surfaces={kingTar:'cdn/texture-faded-old-cracked-asphalt-with-gravel.png.pbr.json'}
export const shader=`struct VertexOutput{at:vec3f, stripe:vec2f} fn vertex(v:VertexInput,t:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,t),v.stripe);} fn fragment(c:VertexOutput)->Lit{let a=surface(kingTar,c,4.);let u=abs(c.stripe.x);let n=grained(c.at.xz*2.).x;let w=1.-smoothstep(-190.,250.,c.at.x);let pile=smoothstep(4.7,7.9,u+n*.64);let color=mix(a.color*.64,vec3f(.73,.81,.93),w*(.07+.1*smoothstep(.07,.4,abs(abs(u-3.)-.86))+.78*pile));let mark=abs(u-.14)<.061&&fract(c.stripe.y/7.)<.66;return Lit(select(select(color,vec3f(.81),abs(u-5.85)<.08),vec3f(.98,.66,.12),mark),c.at,a.normal,.27+w*.32,0.,vec3f(0.));}`
