export const schema='bool',local=true,vertexCount=6
export const shader=`struct VertexOutput {at:vec3f,uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{let p=quad(v.vertexIndex);return VertexOutput(toWorld(vec3f(p.x,0,p.y),k),p);}
fn fragment(c:VertexOutput)->vec4f{return vec4f(tint(c.thing)*9.,1.);}`
