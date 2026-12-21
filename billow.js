export const schema={phase:'f32',sea:'f32',seed:'f32'}
export const local=true,vertexCount=6,pointerEvents='none'
export const pipeline={blend:'add',depthWriteEnabled:false}
export const shader=`
struct VertexOutput{at:vec3f,uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 var c:VertexOutput;c.uv=quad(v.vertexIndex)*2.-1.;
 c.at=toWorld(vec3f(0.),k)+(camera.right*c.uv.x*size_x(k)+camera.up*c.uv.y*size_y(k))*.7;
 return c;
}
fn fragment(c:VertexOutput)->vec4f{
 let k=c.thing;let t=billow_phase(k);let p=c.uv;let d=billow_seed(k)+t*6.;
 let turb=sin(p.x*12.+d+sin(16.*p.y))*cos(p.y*8.-d)+.5*sin(34.*p.y+cos(44.*p.x+d));
 let v=max(0.,1.-length(p)*1.3+turb*.19);
 let hot=mix(vec3f(1.7,.16,.008),vec3f(3.6,1.7,.26),v*v);
 return vec4f(mix(hot,vec3f(.36,.79,1.),billow_sea(k))*v*v*(1.-t),1.);
}`
