export const local=true,schema={strength:'f32',seed:'f32'}
export const vertexCount=6
export const pointerEvents='none'
export const pipeline={blend:'add',depthWriteEnabled:false}
export const shader=`
struct VertexOutput {at:vec3f,uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let tip=vec3f(0.,.018315,-.159);
 let grip=vec3f(0.,sightLock_grip(k),0.);
 let a=sightLock_kick(k);
 let axis=camera.forward*cos(a)+camera.up*sin(a);
 let frame=mat3x3f(camera.right,cross(camera.right,axis),-axis);
 let blend=sightLock_blend(k);
 let center=mix(toWorld(tip,k),toWorld(grip,k)+frame*(tip-grip),blend);
 let dir=normalize(mix(toWorld(tip-vec3f(0.,0.,.1),k),toWorld(grip,k)+frame*(tip-grip)+axis*.1,blend)-center);
 var c:VertexOutput;
 c.uv=quad(v.vertexIndex)*2.-1.;
 c.at=center+(camera.right*c.uv.x+camera.up*c.uv.y)*.155*muzzle_strength(k)+dir*.025;
 return c;
}
fn fragment(c:VertexOutput)->vec4f{
 let r=length(c.uv); let a=atan2(c.uv.y,c.uv.x)+muzzle_seed(c.thing);
 let rays=pow(max(0.,cos(5.*a+sin(3.*a))),6.)*.43+pow(max(0.,sin(9.*a)),10.)*.18;
 let shape=1.-smoothstep(.02,.30+rays,r);
 let fire=(vec3f(5.,1.45,.22)*shape+vec3f(1.,.37,.05)*pow(max(0.,1.-r),3.)+vec3f(5.,5.,3.)*exp(-r*13.))*muzzle_strength(c.thing);
 return vec4f(fire,1.);
}`
