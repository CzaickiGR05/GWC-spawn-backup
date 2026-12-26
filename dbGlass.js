export const schema='bool',local=true,pointerEvents='none'
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export function mesh(m){for(let [z,y] of [[-.635,-.163],[1.32,.682]]){let a=[-.77,.85,z],b=[.77,.85,z],c=[.61,1.29,y],d=[-.61,1.29,y];for(let p of [a,b,c,a,c,d])m.vertex(...p)}}
export const shader=`fn fragment(c:VertexOutput)->vec4f{return vec4f(.125,.192,.235,.29+.51*pow(1.-abs(dot(normalize(camera.at-c.at),c.normal)),3.));}`
