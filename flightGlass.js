import {build} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool'
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export function mesh(m){build(m,g=>{
 const ring=z=>[[-.5,-.5,z],[.5,-.5,z],[.5,.5,z],[-.5,.5,z]]
 const a=ring(-.5),b=ring(.5);g.quad(...a);g.quad(...b);for(let i=0;i<4;i++){let j=(i+1)%4;g.quad(a[i],a[j],b[j],b[i])}
})}
export const shader=`fn fragment(c:VertexOutput)->vec4f{
let v=normalize(camera.at-c.at);let edge=pow(1.-abs(v.z),4.);let skyBand=smoothstep(-.16,.06,-v.y+.018*sin(v.x*37.));
let gleam=pow(max(0.,cos(1.61*c.at.x+.37*c.at.y-2.*v.x)),16.);
return vec4f(mix(vec3f(.06,.17,.21),vec3f(.55,.81,.92),skyBand),.032+.092*edge+.013*gleam);}`
