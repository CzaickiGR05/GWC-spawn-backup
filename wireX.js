export const schema='bool',vertexCount=6
export const shader=`struct VertexOutput{at:vec3f,p:vec2f} fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.at.xy*vec2f(size_x(k),size_y(k)));} fn keep(c:VertexOutput)->bool{let f=fract(vec2f(c.p.x+c.p.y,c.p.x-c.p.y)*7.);return min(f.x,f.y)<.066;} fn fragment(c:VertexOutput)->Lit{return Lit(vec3f(.22),c.at,c.normal);}`
