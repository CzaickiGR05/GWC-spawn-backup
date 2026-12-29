import {build} from 'lib/mesh'
export const schema='bool',local=true,pipeline={depthCompare:'always',depthWriteEnabled:false}
export function mesh(m){build(m,g=>{for(let n=-2;n<=2;n++)g.torus([0,n*.22,0],[0,1,0],.49,.022)})}
export const shader=`fn fragment(c:VertexOutput)->vec4f{return vec4f(.1,2.,.62,1.);}`
