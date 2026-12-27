export const local=true,schema='bool',pointerEvents='none',pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export function mesh(m){for(let i=0;i<24;i++){m.vertex(0,0,0);for(let j of [i,i+1])m.vertex(5*Math.sin(j*.2618),5*Math.cos(j*.2618),-17)}}
export const shader=`fn fragment(c:VertexOutput)->vec4f{return vec4f(1.,.84,.39,.11);}`
