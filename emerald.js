import {shape} from './hardLight'
import {material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true
export function mesh(m,l,t){shape(m,t.emerald)}
export const shader=material({}, {},0,{fragment:`let rim=1.-abs(dot(normalize(camera.at-c.at),s.normal));let grid=step(.985,max(cos(c.local.y*26.-camera.time*9.),cos(c.local.x*26.)));s.color*=.62;s.emissive+=vec3f(.09,1.,.32)*(.18+rim*rim*1.5+grid*.54);
let cut=round(color_h(c.thing));var glow=vec3f(.07,1.,.29);let pulse=.5+.5*sin(camera.time*11.+c.at.y*3.);
if(cut==3.){glow=vec3f(.035,.29,.52)*(1.+pulse);}if(cut==4.){glow=vec3f(.49,1.52,1.8);}if(cut==5.){glow=vec3f(.74,.83,1.);}if(cut==6.){glow=vec3f(.35+.62*pulse,1.,.05);}if(cut==8.){glow=vec3f(.42,1.3,.81);}if(cut==9.){glow=vec3f(1.6,.016,.008);}if(cut==10.){glow=vec3f(1.22)+.23*sin(c.at.y*4.+camera.time+vec3f(0.,2.,4.));}if(cut==11.){glow=vec3f(.04,1.,.24)*(.65+step(.76,pulse));}
if(cut==14.){glow=vec3f(1.8,.97,.012);}if(cut==14.||(cut>=3.&&cut<=11.&&cut!=7.)){s.color=glow*.26;s.emissive=glow*s.emissive.g;}
`})+`
fn keep(c:VertexOutput)->bool{
let kind=emerald(c.thing);
let d=fract(52.982*fract(dot(floor(c.pixel.xy),vec2f(.06711056,.00583715))));
if(kind==5.||kind==15.){
let rim=1.-abs(dot(normalize(camera.at-c.at),c.normal));let grid=step(.993,max(cos(c.local.y*26.-camera.time*9.),cos(c.local.x*26.)));
return d<rim*rim*.89+select(.045+.25*grid,0.,kind==15.);}
return d<.86;}`
