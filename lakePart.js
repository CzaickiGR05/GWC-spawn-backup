import {interiorPBR} from './materialPool'
import {charEdit} from "./charWood"
import {build,material} from 'lib/mesh'
export {attributes,lods} from 'lib/mesh'
import {tree} from 'lib/mesh/trees'
export const schema='u8',local=true
export const surfaces={wood:interiorPBR.oak,road:'cdn/texture-faded-old-cracked-asphalt-with-gravel.png.pbr.json',rock:interiorPBR.slate}
export const shader=material(surfaces,{},0,{fragment:charEdit+`
if(camera.space==9.){
 let kind=lakePart(c.thing);let wet=select(.38,.87,kind==4.||kind==5.||c.normal.y>.52);
 let streak=grained((c.at.xz+vec2f(c.at.y))*vec2f(.042,.005)).x;
 s.roughness=mix(s.roughness,.247+streak*.11,wet);
 if(kind==9.){
  let p=abs(c.local.xy);let bar=step(.034,min(p.x,p.y))*step(.055,.925-p.x)*step(.055,.69-p.y);
  s.emissive+=vec3f(1.54,.633,.162)*bar*winterUniform.z*(.43+.19*c.local.y+.12*cos(c.local.x*36.));
 }
}`,vertex:`if(lakePart(c.thing)==4.||lakePart(c.thing)==5.){let base=toWorld(vec3f(0.),c.thing);let factor=1.-smoothstep(139.,173.,distance(camera.at.xz,base.xz));c.at=base+(c.at-base)*vec3f(factor,1.,factor);}`})
export function mesh(m,lod,t){build(m,g=>{let k=t.lakePart;g.color(null);g.surface(k===2?'road':k===3?'rock':'wood',k===2?4:1.8);g.roughness(.52);if(k===8){g.color(.32,.05,60);g.cylinder([0,-.5,0],[0,.5,0],.5,.25,10)}else if(k===4||k===5){g.color(.32,.05,60);tree(g,{trunk:.25,crown:k===4?[[2,4],[3,6],[1.7,12],[0,18]]:[[3,3],[4,7],[0,10]],branches:k===4?46:37,leaf:[.36,.087,144],seed:k,rise:k===4?.18:-.65})}else if(k===6){g.surface(null);g.roughness(.23);g.metalness(.71);g.sphere([0,0,0],.5,12)}else if(k===7)g.sphere([0,0,0],.5,7);else g.box([-.5,-.5,-.5],[.5,.5,.5])},surfaces,{},lod)}
