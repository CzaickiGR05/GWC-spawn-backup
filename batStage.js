import {build,material} from 'lib/mesh'
import {sculpt as burton} from './fins89'
import {sculpt as deco} from './noirTAS'
import {sculpt as futura} from './futura66'
import {sculpt as saga} from './muscle22'
import {sculpt as tank} from './tumblerBody'
import {detailPart,surfaces} from './batWorkshop'
import {axle,models} from './batSpec'
import {studioPaint} from './vuFinish'
export {attributes} from 'lib/mesh'
export {surfaces}
export const local=true,schema='u8',pointerEvents='none',bounds=32
const shapes=[burton,deco,futura,saga,tank]
export function piece(g,s,k){g.save();if(k<4)shapes[s](g,k);else detailPart(g,s,k);g.restore()}
export function displayBat(m,s){build(m,g=>{for(let k=0;k<9;k++){g.save();if(k>=4&&k<=7)g.translate(...axle(s,k-4));if(k===8)g.translate(-.37,models[s].hip+.41,-.151);piece(g,s,k);g.restore()}})}
export function mesh(m,l,t){displayBat(m,t.batStage)}
export function finish(which,body=false){return material(surfaces,{},0,{recolor:Object.keys(surfaces),vertex:body?`
 let p=v.at;let fold=select(damage_left(k),damage_right(k),p.x>0.)*(1.-smoothstep(.6,2.,abs(p.z)));
 let pinch=select(damage_nose(k),damage_tail(k),p.z>0.)*smoothstep(1.35,2.5,abs(p.z));
 c.at+=rotate(vec3f(-p.x*fold*.25,-pinch*.154,-p.z*pinch*.18)*(.83+.17*sin(13.*p.x+9.*p.y)),k);`:which.startsWith('batStage')?`c.at.x=at_x(k)+(c.at.x-at_x(k))*max(1.,batAspect(k));`:'',fragment:`
 let face=normalize(camera.at-c.at);let rim=1.-abs(dot(face,s.normal));
 if(${which}==1.){
 let h=dot(s.normal,normalize(vec3f(.37,.77,.55)));let strip=step(.84,abs(dot(reflect(-face,s.normal),normalize(vec3f(.32,.94,0.)))));
 let tintBand=vec3f(.024,.062,.149)*step(.28,h)+vec3f(.063,.14,.29)*strip+vec3f(.022,.048,.088)*step(.75,rim);
 s.emissive+=tintBand;s.color*=.5+.5*step(.09,h);s.roughness=.49;
 }else{s.emissive+=vec3f(.028,.05,.084)*rim*rim;}
 ${body?'s.color*=1.-damage_wear(c.thing)*.72;':''}`})}
export const shader=studioPaint(finish('batStage(c.thing)'))
