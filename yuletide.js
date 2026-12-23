import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='bool'
export const shader=material({}, {},0)
export function mesh(m){build(m,g=>{g.color(.83,.17,75);g.cylinder([0,-2,0],[0,0,0],.081,.05,12);function tip(i,s=1,z=0){let a=i*Math.PI/5,r=(i%2?.68:1.61)*s;return [r*Math.sin(a),r*Math.cos(a),z]}for(let j=0;j<10;j++){for(let d of [-1,1]){g.color(.99,.14,89);g.emissive(.99,.155,j%2?92:66,j%2?5:2.15);g.tri([0,0,d*.47],tip(j,1,d*.065),tip(j+1,1,d*.065));g.emissive(.96,.17,66,1.3);g.cylinder(tip(j,1,d*.065),tip(j+1,1,d*.065),.039,.039,8)}g.quad(tip(j,1,.065),tip(j+1,1,.065),tip(j+1,1,-.065),tip(j,1,-.065))}})}
