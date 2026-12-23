export const schema='bool',local=true,pipeline={blend:true,depthWriteEnabled:false}
export function mesh(m){let a=[-.21,.22,-.16],b=[.21,.22,-.16],c=[.2,.374,-.087],d=[-.2,.374,-.087];for(let p of [a,b,c,a,c,d])m.vertex(...p)}
export const shader=`fn fragment(c:VertexOutput)->vec4f{return vec4f(.58,.86,1.,.26);}`
