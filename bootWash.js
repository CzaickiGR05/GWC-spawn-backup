export const local=true,schema={age:'f32',seed:'f32',core:'bool',skirt:'bool'},vertexCount=6,bounds=14,pointerEvents='none'
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export const shader=`
struct VertexOutput{at:vec3f,st:vec2f,life:f32}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let st=quad(v.vertexIndex)*2.-1.;let seed=bootWash_seed(k);let core=bootWash_core(k)>.5;
 let u=select(clamp(bootWash_age(k),0.,1.),0.,core);
 let skirt=bootWash_skirt(k)>.5;let r=select(.56+2.82*sqrt(u),1.32,core);
 var drift=vec3f(sin(seed*3.1)*4.6,-1.7+u*2.4,cos(seed)*4.6)*u;
 if(skirt){drift=vec3f(sin(seed)*3.8,-1.4,cos(seed)*2.8)*u;}return VertexOutput(toWorld(vec3f(0),k)+drift+r*(camera.right*st.x+camera.up*st.y),st,u);}
fn fragment(c:VertexOutput)->vec4f{
 let s=bootWash_seed(c.thing);let p=c.st;let u=c.life;
 let q=p*6.+s;let f=sin(q.x+sin(q.y*1.6+u*4.))*cos(q.y+sin(q.x*2.))+ .35*sin(q.x*4.+q.y)*cos(q.y*3.);
 let d=dot(p,p);if(bootWash_core(c.thing)>.5){return vec4f(4.,3.35,3.05,exp(-6.*d)*.78);}
 let a=max(0.,1.-d+.17*f)*(1.-smoothstep(.66,1.,d));
 return vec4f(mix(vec3f(1.8,1.48,1.39),vec3f(.56,.54,.58),smoothstep(0.,.48,u))*(.9+.12*f),.38*a*a*(1.-u)*select(1.,1.-smoothstep(.18,.55,u),bootWash_skirt(c.thing)>.5));}`
