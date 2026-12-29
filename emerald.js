import {shape} from './hardLight'
import {material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true
export function mesh(m,l,t){shape(m,t.emerald)}
export const shader=material({}, {},0,{fragment:`let rim=1.-abs(dot(normalize(camera.at-c.at),s.normal));let grid=step(.985,max(cos(c.local.y*26.-camera.time*9.),cos(c.local.x*26.)));s.color*=.62;s.emissive+=vec3f(.09,1.,.32)*(.18+rim*rim*1.5+grid*.54);`})+`
fn keep(c:VertexOutput)->bool{
let kind=emerald(c.thing);
let d=fract(52.982*fract(dot(floor(c.pixel.xy),vec2f(.06711056,.00583715))));
if(kind==5.||kind==15.){
let rim=1.-abs(dot(normalize(camera.at-c.at),c.normal));let grid=step(.993,max(cos(c.local.y*26.-camera.time*9.),cos(c.local.x*26.)));
return d<rim*rim*.89+select(.045+.25*grid,0.,kind==15.);}
return d<.86;}`
