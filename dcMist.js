export const schema='bool',local=true,vertexCount=6,bounds=8,pointerEvents='none',pipeline={blend:'add',depthWriteEnabled:false}
export const shader=`struct VertexOutput{at:vec3f,q:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{let uv=quad(v.vertexIndex);let h=1.-uv.y;let w=uv.x*2.-1.;let pt=toWorld(vec3f(h*h*1.4,4.*h,0.),k)+camera.right*w*(.57+h*1.2);return VertexOutput(pt,vec2f(w,h));}
fn fragment(c:VertexOutput)->vec4f{let n=grained(c.q*vec2f(.004,.009)-vec2f(.0,camera.time*.004)).x;let a=saturate(1.-abs(c.q.x+.32*n))*(1.-c.q.y)*(.12+.2*n);return vec4f(vec3f(.42,.53,.65)*a,a);}`
