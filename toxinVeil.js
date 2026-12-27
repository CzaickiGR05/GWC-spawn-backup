export const schema='bool',local=true,vertexCount=6,instances=detail=>Math.max(6,Math.floor(23*detail)),bounds=1.6,pointerEvents='none'
export const pipeline={depthWriteEnabled:false,blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}}}
export const shader=`struct VertexOutput{at:vec3f,uv:vec2f,fade:f32}
fn vertex(v:VertexInput,k:Thing,j:u32)->VertexOutput{let q=quad(v.vertexIndex)-.5;let i=f32(j);let t=fract(camera.time*.62+i*.382);let p=vec3f(sin(i*8.)*(.22+t*.09)+.04*sin(t*8.+i),t*.53-.19,.06*cos(i*9.));return VertexOutput(toWorld(p+vec3f(q*vec2f(.19,.31),0.),k),q,sin(t*3.14));}
fn fragment(c:VertexOutput)->vec4f{return vec4f(.002,.001,.006,c.fade*.21*max(0.,1.-length(c.uv)*2.));}`
