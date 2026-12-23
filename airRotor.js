import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='bool'
export const shader=material({}, {},0,{vertex:`let a=camera.time*4.;c.at=toWorld(vec3f(v.at.x*cos(a)-v.at.z*sin(a),v.at.y,v.at.z*cos(a)+v.at.x*sin(a)),k);`})
export function mesh(m){build(m,g=>{g.color(.55,.03,213);g.cylinder([0,.06,0],[0,.24,0],.32,.26,16);for(let i=0;i<8;i++){g.rotate(0,.7854,0);g.box([.2,.113,-.16],[1.59,.17,.16],.027)}})}
