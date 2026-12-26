import {material,build} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=material(),pointerEvents='none',pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export function mesh(m){build(m,g=>{g.color('#8abbff').opacity(.125).roughness(.12).parametric((u,v)=>{let a=u*6.283185,r=1.19-.16*v;return [Math.sin(a)*r,1.38+.81*v,-Math.cos(a)*r*1.31]},96,6)})}
