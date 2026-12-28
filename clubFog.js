export const schema='bool',local=true,bounds=[82,30,42],instances=d=>d<=.25?0:Math.floor(190*d*d),vertexCount=6,pointerEvents='none',pipeline={depthWriteEnabled:false,blend:'add'}
export const shader=`struct VertexOutput{at:vec3f,q:vec2f}
fn vertex(v:VertexInput,k:Thing,j:u32)->VertexOutput{let uv=quad(v.vertexIndex)*2.-1.;let h=hash(j,84u);let p=vec3f(59.*(h.x-.5)+sin(camera.time+h.z*4.),3.+8.*h.y,16.*(h.z-.5));return VertexOutput(toWorld(p,k)+4.6*(camera.right*uv.x+camera.up*uv.y),uv);}
fn fragment(c:VertexOutput)->vec4f{let heat=max(0.,sin(camera.time*.49+c.at.x*.022));let g=.038*pow(max(0.,1.-dot(c.q,c.q)),3.);return vec4f(vec3f(1.,.006+.26*heat,.019)*g,1.);}`
