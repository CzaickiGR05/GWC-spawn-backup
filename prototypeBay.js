import {displayBat,surfaces} from './batStage'
import {material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export {surfaces}
export const schema='bool',local=true
export function mesh(m){displayBat(m,4)}
export const shader=material(surfaces,{},0,{recolor:Object.keys(surfaces),fragment:`let q=c.local;let patch=sin(q.x*7.+q.z*5.)+cos(q.z*8.+q.y*4.);if(q.y>.68&&s.metalness>.18&&abs(q.x)<1.52){s.color=mix(vec3f(.14,.106,.064),vec3f(.54,.4,.21),smoothstep(-.42,-.36,patch));}s.color*=.46;s.emissive+=s.color*.07;`})
