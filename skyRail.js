import {pose,lap} from './circuit'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,bounds=110,shader=material({}, {},0)
export function mesh(m){build(m,g=>{
 function section(s,u,h){let {x,y,z,b,yaw,pitch}=pose(s),r=u*Math.cos(b)-h*Math.sin(b),v=u*Math.sin(b)+h*Math.cos(b);return [x-42+Math.cos(yaw)*r+Math.sin(yaw)*v*Math.sin(pitch),y-20+v*Math.cos(pitch),z+22-Math.sin(yaw)*r+Math.cos(yaw)*v*Math.sin(pitch)]}
 function plank(s,e,l,r,a,b){let end=t=>[section(t,l,a),section(t,r,a),section(t,r,b),section(t,l,b)],p=end(s),q=end(e);for(let i=0;i<4;i++){let j=(i+1)%4;g.quad(p[i],p[j],q[j],q[i])}g.quad(...p);g.quad(...q.reverse())}
 for(let i=0;i<360;i++){let s=i*lap/360,e=(i+1)*lap/360;g.color(.93,.023,222);plank(s,e,-1.04,1.04,-.58,-.26);g.color(.54,.114,241);plank(s,e,-.47,.47,-.82,-.58);if(i%2===0){g.color(.46,.064,58);plank(s,e,-1.16,1.16,-.26,-.12)}g.color(.76,.029,245);for(let k of [-.64,.64])plank(s,e,k-.103,k+.103,-.12,0);if(s<49||s>lap-25){g.color(i%2?.84:.65,.17,80);plank(s,e,-.21,.21,-.12,-.04)}}
 },{}, {})}
