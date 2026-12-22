import {cuts} from './moonCuts'
import {armor} from './moonArmor'
import {hood} from './moonHood'
import {material,build} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u16',local=true,bounds=3,pointerEvents='none'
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
 let cut=floor(moonPart(c.thing)/10.);
 if(cut>=3. && cut!=6. && cut!=27.){
 let edge=abs(dot(normal,normalize(camera.at-c.at)));let light=dot(normal,normalize(vec3f(-.43,.81,-.31)));
 let hatch=step(.57,sin((c.pixel.x+c.pixel.y)*1.46));
 let value=select(select(.21,.36,hatch>.5),1.23,light>-.08);
 let page=color*value+vec3f(.11,.17,.23)*step(.59,light);
 return Painted_(select(page*.36,vec3f(.004),edge<.18),c.at,normal,.95,0.,c.emissive+select(page*.66,vec3f(0.),edge<.18),c.color.a,false);}
 return Painted_(`)
export function mesh(m,lod,t){build(m,g=>{let k=t.moonPart%10,n=Math.floor(t.moonPart/10);if(n&&n!==2)cuts(g,n,k);else if(n===2&&k===2)cuts(g,n,k);else if(k===2)hood(g);else {armor(g,k);if(n===2&&k===1){g.color(.79,.016,84);for(let i=0;i<3;i++)g.tube([[-.122,.493,.02],[-.133,.485,.11],[0,.398-i*.021,.16],[.133,.485,.11],[.122,.493,.02]],.031,10)}}},undefined,undefined,lod)}
