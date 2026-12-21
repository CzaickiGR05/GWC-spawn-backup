// A taut bundle with a bright spine and two fine helically wrapped filaments.
export const schema={from:'vec3f',to:'vec3f'}, local=true, bounds=120,vertexCount=6*32,pointerEvents='none'
export const shader=`struct VertexOutput{at:vec3f,thread:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 var c:VertexOutput;let i=v.vertexIndex%6u;let q=vec2f(select(0.,1.,i==1u||i==2u||i==4u),select(-.5,.5,i==2u||i>=4u));let f=(f32(v.vertexIndex/6u)+q.x)/32.;let a=silkArc_from(k);let b=silkArc_to(k);let p=mix(a,b,f);let d=distance(camera.at,p);let n=normalize(cross(camera.at-p,b-a));c.at=p+n*q.y*max(.048,d*3.7/camera.resolution.y);c.thread=vec2f(q.y*2.,f*distance(a,b));return c;}
fn castShadow(c:VertexOutput)->bool{return false;}
fn fragment(c:VertexOutput)->vec4f{let x=abs(c.thread.x);let w=abs(sin(c.thread.y*8.));let l=1.-smoothstep(.26,.78,x);return vec4f(vec3f(.18,.26,.35)+vec3f(.95,1.,1.1)*max(l,.68*(1.-smoothstep(.08,.29,abs(x-w*.87)))),1.);}`
