import {build} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,pointerEvents='none'
export function mesh(m){build(m,g=>{g.smooth(1);for(let j=0;j<20;j++){let x=(j-10)*16,h=1-Math.abs(x)/210;g.sphere([x,29*h+18*Math.cos(j*7),22*Math.sin(j*9)],[53,68*h,51],16)}})}
export const shader=`fn fragment(c:VertexOutput)->vec4f{let k=smoothstep(-.74,.82,dot(c.normal,normalize(vec3f(.8,.84,.32))));return vec4f(mix(vec3f(.46,.61,.76),vec3f(1.32,1.24,1.09),k),1.);}`
