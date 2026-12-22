export const local=true,schema={birth:'f32',seed:'f32',core:'bool'},vertexCount=6,bounds=14,pointerEvents='none'
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export const shader=`
struct VertexOutput{at:vec3f,st:vec2f,life:f32}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let st=quad(v.vertexIndex)*2.-1.;let seed=bootWash_seed(k);let core=bootWash_core(k)>.5;
 let u=select(clamp(camera.time-bootWash_birth(k)%3600.,0.,1.),0.,core);
 let r=select(.47+1.78*sqrt(u),1.32,core);
 let drift=vec3f(sin(seed*3.1)*2.6,-2.7+u*2.4,cos(seed)*2.6)*u;
 return VertexOutput(toWorld(vec3f(0),k)+drift+r*(camera.right*st.x+camera.up*st.y),st,u);}
fn fragment(c:VertexOutput)->vec4f{
 let s=bootWash_seed(c.thing);let p=c.st;let u=c.life;
 let q=p*6.+s;let f=sin(q.x+sin(q.y*1.6+u*4.))*cos(q.y+sin(q.x*2.))+ .35*sin(q.x*4.+q.y)*cos(q.y*3.);
 let d=dot(p,p);if(bootWash_core(c.thing)>.5){return vec4f(4.,3.35,3.05,exp(-6.*d)*.78);}
 let a=max(0.,1.-d+.17*f)*(1.-smoothstep(.66,1.,d));
 return vec4f(mix(vec3f(1.8,1.48,1.39),vec3f(.56,.54,.58),smoothstep(0.,.48,u))*(.9+.12*f),.54*a*a*(1.-u));}`
