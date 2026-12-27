export const schema='bool',local=true,vertexCount=6,bounds=380,pointerEvents='none',pipeline={depthWriteEnabled:false,blend:'add'}
export const shader=`struct VertexOutput{at:vec3f,q:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{let uv=quad(v.vertexIndex);let h=size_y(k);let x=uv.x*2.-1.;let d=uv.y*h;let spot=vec3f(at_x(k)+sin(camera.time*.52)*d*.31,at_y(k)-d,at_z(k)+.25*d);return VertexOutput(spot+camera.right*x*(1.+d*.16),vec2f(x,uv.y));}
fn fragment(c:VertexOutput)->vec4f{let a=.19*pow(1.-abs(c.q.x),1.5)*(1.-c.q.y);return vec4f(vec3f(.42,.66,.93)*a,a);}`
