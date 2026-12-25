import {build} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,pointerEvents='none'
export function mesh(m){build(m,g=>{g.smooth(1);for(let j=0;j<20;j++){let x=(j-10)*24,h=(1-Math.abs(x)/260)*(.62+.35*Math.sin(j*2.49));g.sphere([x,42*h,28*Math.sin(j*9)],[75,19+60*h,65],22)}})}
export const shader=`fn fragment(c:VertexOutput)->vec4f{let k=smoothstep(-.94,.9,dot(c.normal,normalize(vec3f(.6,.94,.32))));return vec4f(mix(vec3f(.46,.61,.76),vec3f(1.32,1.24,1.09),k),1.);}`
