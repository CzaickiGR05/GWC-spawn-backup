import {sculpt} from './motorArt'
export {surfaces,textures} from "./motorArt"
export {attributes} from 'lib/mesh'
export const local=true,schema='u16',bounds=24,pointerEvents='none',pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export function mesh(m,l,t){if(t.hologram===83)return;sculpt(m,t.hologram===87?246:t.hologram===86?240:t.hologram===85?235:t.hologram===84?230:t.hologram===82?221:t.hologram===81?211:t.hologram===51?150:t.hologram)}
export const shader=`fn fragment(c:VertexOutput)->vec4f{let k=c.thing;let u=transfer_phase(k);
 if(u>0.){let h=(c.at.y-at_y(k))/transfer_height(k);let d=h-u*1.2+.1;
 let edge=exp(-abs(d)*42.);let band=.5+.5*cos(h*190.-u*23.);
 return vec4f(mix(vec3f(.14,.67,1.3),vec3f(.62,.11,1.),smoothstep(0.,.32,d))+vec3f(3.,5.,6.)*edge,clamp(.07+.16*band+.38*step(d,0.)+edge,.04,1.));}
 return vec4f(tint(c.thing)*(.6+abs(c.normal.y)*.8),.29);}`
