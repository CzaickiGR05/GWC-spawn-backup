export const schema='bool',local=true,bounds=5,pointerEvents='none',vertexCount=96*23
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one'},alpha:{srcFactor:'zero',dstFactor:'one'}},depthWriteEnabled:false}
export const shader=`struct VertexOutput{at:vec3f,uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let id=v.vertexIndex/96u;let h=id<15u;let l=f32(id);let i=select(select(30u,39u,id>18u),6u,h);let a=l*2.4;let t=camera.time*5.+a;
 let r=select(.046,.069,h);let p=vec4f(select(vec3f(select(.204,-.204,id>18u),.87,0.),vec3f(0.,1.728,.004),h)+r*vec3f(sin(a),0.,cos(a)),1.);
 let center=toWorld(vec3f(dot(spiderBody_rows(k,i),p),dot(spiderBody_rows(k,i+1u),p),dot(spiderBody_rows(k,i+2u),p)),k);
 let j=v.vertexIndex%6u;let y=(f32(v.vertexIndex%96u/6u)+select(0.,1.,j==2u||j>=4u))/16.;let x=select(-1.,1.,j==1u||j==3u||j==5u);let scale=select(.38,1.,h);let w=.032*(1.-y)*(.9+.27*sin(17.*y-t));var c:VertexOutput;
 c.at=center+scale*(camera.right*(x*w+y*(.058*sin(t-7.*y)+.04*sin(a)))+vec3f(0.,y*(.178+.055*cos(a*3.)+.027*sin(t)),0.));c.uv=vec2f(x,y);return c;}
fn fragment(c:VertexOutput)->vec4f{let f=1.-abs(c.uv.x);return vec4f(.01,.27+.7*f,1.55,f*(1.-c.uv.y)*1.05*smoothstep(0.,.18,c.uv.y)*smoothstep(.36,1.,distance(camera.at,c.at)));}`