export const schema='bool',local=true,pointerEvents='none',pipeline={blend:true}
export function mesh(m){for(let [x,y] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])m.vertex(x*.094,y*.081-.032,-.151)}
export const shader=`fn fragment(c:VertexOutput)->vec4f{let r=reflect(normalize(c.at-camera.at),c.normal);let a=pow(max(0.,dot(r,normalize(vec3f(.45,.45,-1)))),12.);return vec4f(.46,.68,.78,.105+.26*a);}`
