// A refracting pocket of heated air, confined to the reach of the steel.
export const local=true,schema='bool',vertexCount=6,pointerEvents='none',bounds=4
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'zero',dstFactor:'one'}},depthWriteEnabled:false}
export const shader=`
struct VertexOutput{at:vec3f,q:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let q=quad(v.vertexIndex)*2.-1.;return VertexOutput(toWorld(vec3f(0.),k)+camera.right*q.x*1.27+camera.up*q.y, q);
}
fn fragment(c:VertexOutput)->vec4f{
 let q=c.q;let t=camera.time;let strength=max(0.,1.-dot(q,q));
 let d=sin(q.y*21.-t*14.+2.*sin(q.x*12.+t*6.));let offset=vec2f(d,sin(17.*q.x+2.*d-t*5.));
 let uv=c.pixel.xy/camera.resolution;
 return vec4f(colliderTap(uv+offset*strength*.004).rgb+vec3f(.27,.062,.001)*strength,.47*strength);
}`
