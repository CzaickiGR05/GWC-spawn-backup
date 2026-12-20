export const schema='bool'
export const local=true
export function mesh(m){let a=[0,-.4,-.5],b=[0,-.38,.5],c=[0,.49,.23];for(let k of [-1,1]){let d=[.09*k,-.1,0];for(let f of [[a,b,d],[a,c,d],[b,c,d]])for(let v of f)m.vertex(...v)}}
export const shader=`fn fragment(c:VertexOutput)->vec4f{return vec4f(pbr(vec3f(.026,.046,.062),c.at,c.normal,.29,0.,vec3f()),1.);}`