export const local=true,schema='bool',vertexCount=6,pointerEvents='none'
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export const shader=`struct VertexOutput { at:vec3f, uv:vec2f }
fn vertex(v:VertexInput,k:Thing)->VertexOutput{let u=quad(v.vertexIndex)-.5;return VertexOutput(toWorld(vec3f(u,0.),k),u);}
fn fragment(c:VertexOutput)->vec4f{let d=length(c.uv);return vec4f(mix(vec3f(.032,.041,.055),vec3f(1.,.74,.31),smoothstep(.459,.478,d)),(1.-smoothstep(.49,.5,d))*(.13+.065*sin(5.*atan2(c.uv.y,c.uv.x)+camera.time*142.)));}`
