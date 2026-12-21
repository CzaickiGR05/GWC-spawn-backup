export const local=true,schema='bool',vertexCount=6
export const shader=`
fn vertex(v:VertexInput,k:Thing)->VertexOutput{var o:VertexOutput; o.at=toWorld(vec3f(quad(v.vertexIndex)-.5,0.),k);return o;}
fn fragment(c:VertexOutput)->vec4f{
 let uv=c.pixel.xy/camera.resolution;
 let q=(uv-vec2f(select(.535,.25,camera.resolution.x<camera.resolution.y),.452))*vec2f(camera.resolution.x/camera.resolution.y,1.);
 let d=length(q);let a=atan2(q.y,q.x);
 let light=exp(-dot(q,q)*6.);
 let orbit=1.-smoothstep(.0003,.0017,abs(d-.32));
 let ticks=step(.92,cos(120.*a))*(1.-smoothstep(.005,.006,abs(d-.334)));
 return vec4f(vec3f(.006,.021,.038)+vec3f(.069,.143,.19)*light+vec3f(.061,.07,.06)*(orbit+ticks)+vec3f(.0018,.004,.006)*step(.5,fract((q.x-q.y)*48.)),1.);
}`
