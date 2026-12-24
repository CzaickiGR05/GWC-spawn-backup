export const schema='bool',local=true,pipeline={blend:true,depthWriteEnabled:false}
export function mesh(m){let a=[-.89,0,0],b=[.89,0,0],c=[.815,.6,.218],d=[-.815,.6,.218];for(let p of [a,b,c,a,c,d])m.vertex(...p)}
export const shader=`fn fragment(c:VertexOutput)->vec4f{return vec4f(.25,.45,.56,.18+.35*pow(1.-abs(dot(normalize(camera.at-c.at),c.normal)),3.));}`
