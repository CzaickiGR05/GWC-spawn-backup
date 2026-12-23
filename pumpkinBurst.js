export const local=true,schema={start:'time',green:'f32',seed:'f32'}
export const pointerEvents='none',vertexCount=6,bounds=20
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export function step(t,dt){if(t.light?.lamp){let age=time.now-t.pumpkinBurst.start;t.light.lamp.intensity=(t.pumpkinBurst.green?96:68)*Math.exp(-age*10)}}
export const shader=`
struct VertexOutput {at:vec3f,uv:vec2f,age:f32}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 var c:VertexOutput;let age=max(0.,1.65-(ends(k)-camera.time));c.age=age;
 c.uv=quad(v.vertexIndex)*2.-1.;let r=size_x(k)*(.13+.67*(1.-exp(-age*15.))+.38*age);
 c.at=toWorld(vec3f(0.),k)+r*(camera.right*c.uv.x+camera.up*c.uv.y)+vec3f(0.,age*(1.18+size_x(k)*.38),0.);return c;}
fn bombGrain(p:vec2f)->f32{let q=floor(p);let f=smoothstep(vec2f(0.),vec2f(1.),fract(p));let d=dot(q,vec2f(1.,57.));let h=fract(sin(d+vec4f(0.,1.,57.,58.))*3742.13);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
fn fragment(c:VertexOutput)->vec4f{
 let t=c.age;let p=c.uv*3.+pumpkinBurst_seed(c.thing)+vec2f(0.,t*1.7);
 let n=.57*bombGrain(p)+.27*bombGrain(p*2.3)+.16*bombGrain(p*5.8);
 let d=length(c.uv)+.76*(n-.5);let hot=clamp(1.6-2.65*t-d*.93-n*.44,0.,1.);
 let flame=mix(vec3f(3.,.29,.018),vec3f(.45,3.,.035),pumpkinBurst_green(c.thing));
 let rgb=vec3f(.011,.013,.016)*(.25+n)+flame*hot*hot+vec3f(6.,4.,1.6)*pow(hot,8.);
 return vec4f(rgb,(1.-smoothstep(.31,.78,d))*(1.-smoothstep(.26,1.63,t))*.89);}`
