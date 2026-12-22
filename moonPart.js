import {armor} from './moonArmor'
import {hood} from './moonHood'
import {material,build} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,bounds=3,pointerEvents='none'
export const shader=material().replace('uv: vec2f }','uv: vec2f, yarn: vec3f }').replace('c.uv = v.uv;', 'c.uv = v.uv; c.yarn = v.at;').replace('return Painted_(',`
 let linenP=c.yarn*1000.;let thread=vec2f(linenP.x+linenP.z*.64,linenP.y-linenP.z*.72);
 let pix=max(length(dpdx(linenP)),length(dpdy(linenP)));
 let weave=(sin((thread.x+thread.y)*2.36)*sin((thread.x-thread.y)*2.46)+.39*sin(dot(linenP,vec3f(.87,3.14,2.17))))*(1.-smoothstep(.27,1.65,pix));
 let fleck=sin(thread.x*.65+sin(thread.y*.36))*sin(thread.y*.53+sin(thread.x*.56))*(1.-smoothstep(1.6,5.,pix));
 let patina=sin(thread.x*.043+sin(thread.y*.084))*sin(thread.y*.062+2.*cos(thread.x*.041));
 let oldCloth=.57+.06*sin(dot(linenP,vec3f(.021,.012,.017))+.4*patina);
 if(roughness>.58){color*=mix(vec3f(.94,.98,1.055)*oldCloth,vec3f(.81,.83,.85),smoothstep(.3,.62,color.r));}
 color*=1.+.36*weave+.184*fleck+.154*patina;
 roughness=clamp(roughness+.12*weave+.07*fleck,.12,1.);
 normal=normalize(normal+vec3f(.065*weave,.046*fleck,.06*weave));
 return Painted_(`)
export function mesh(m,lod,t){build(m,g=>{let k=t.moonPart;if(k===2)hood(g);else armor(g,k)},undefined,undefined,lod)}
