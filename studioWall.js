export const local=true,schema='bool',vertexCount=6
export const shader=`
fn vertex(v:VertexInput,k:Thing)->VertexOutput{var o:VertexOutput; o.at=toWorld(vec3f(quad(v.vertexIndex)-.5,0.),k);return o;}
fn fragment(c:VertexOutput)->vec4f{
 if(size_y(c.thing)<10.){return vec4f(.0052,.0194,.0423,1.);}
 let uv=c.pixel.xy/camera.resolution;
 let q=(uv-vec2f(select(.535,.25,camera.resolution.x<camera.resolution.y),.452))*vec2f(camera.resolution.x/camera.resolution.y,1.);
 if(size_y(c.thing)==164.){
 let p=(uv-select(vec2f(.725,.455),vec2f(.5,.265),camera.resolution.x<camera.resolution.y))*vec2f(camera.resolution.x/camera.resolution.y,1.);
 let r=length(p);let ang=atan2(p.y,p.x);
 let marks=(1.-smoothstep(.0003,.0016,abs(r-.362)))+.55*step(.94,cos(ang*144.))*(1.-smoothstep(.003,.005,abs(r-.371)));
 let aura=exp(-dot(p,p)*5.3);let pool=exp(-abs(p.y-.32)*14.-p.x*p.x*9.);
 return vec4f(vec3f(.004,.011,.026)+vec3f(.086,.189,.265)*aura+vec3f(.025,.053,.062)*marks+vec3f(.03,.065,.094)*pool+vec3f(.02,.01,.044)*exp(-abs(p.x+p.y*.5-.37)*4.),1.);
 }
 let d=length(q);let a=atan2(q.y,q.x);
 let light=exp(-dot(q,q)*6.);
 let orbit=1.-smoothstep(.0003,.0017,abs(d-.32));
 let ticks=step(.92,cos(120.*a))*(1.-smoothstep(.005,.006,abs(d-.334)));
 return vec4f(vec3f(.006,.021,.038)+vec3f(.069,.143,.19)*light+vec3f(.061,.07,.06)*(orbit+ticks)+vec3f(.0018,.004,.006)*step(.5,fract((q.x-q.y)*48.)),.85);
}`
