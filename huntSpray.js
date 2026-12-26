// Local wind-sheared salt, soot and CO2. Instance count adapts before simulation.
export const schema={mode:'u8',power:'f32',age:'f32'},local=true,vertexCount=6,bounds=21,pointerEvents='none'
export const detailRange=[.35,1],instances=d=>Math.ceil(68*d*d)
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha',operation:'add'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha',operation:'add'}},depthWriteEnabled:false}
export const shader=`
struct VertexOutput { at:vec3f, uv:vec2f, rgba:vec4f, seed:f32 }
fn vertex(v:VertexInput,k:Thing,j:u32)->VertexOutput{
 let r=hash(j+7u,43u);let u=quad(v.vertexIndex)*2.-1.;let m=huntSpray_mode(k);let t=huntSpray_age(k);
 let warm=huntSpray_power(k);let rand=r.xyz*2.-1.;
 var f=fract(t*(1.+r.w)+r.x);var a=sin(3.14159*f);
 var off=vec3f(rand.x*f*1.3,a*r.y*.94,f*(.6+2.3*r.z));var size=vec2f(.022,.082)*(.5+r.z);
 var col=vec3f(.92,1.14,1.31);var alpha=a*.82;
 if(m==1.){
 f=fract(t*(.22+.17*r.w)+r.x);off=vec3f(f*(1.1+rand.z*1.04),f*(3.6+rand.x),f*5.+rand.x*f*1.5);
 size=vec2f(.24+.93*f);col=vec3f(.018,.024,.03)+.06*r.z;alpha=(1.-f)*.46;
 }else if(m==2.){
 off=vec3f(rand.x*(.06+f*.42),rand.y*f*.44,-.21-f*1.6);size=vec2f(.1+f*.31);alpha=(1.-f)*.37;
 }else if(m==3.){
 off=vec3f(.68*rand.x+.37*f,f*(.72+r.y*.93),.47*rand.z+f*f*.52);
 col=mix(vec3f(5.,1.86,.135),vec3f(1.94,.07,.005),f);alpha=(1.-f)*.84;size=vec2f(.16,.42)*(1.-.67*f);
 }else if(m==4.){
 off=vec3f(rand.x*2.7*f,3.8*a*r.y,rand.z*2.8*f);size=vec2f(.074,.31);alpha=.73*a;
 }else if(m==5.){
 off=vec3f(.13*rand.x,.13*rand.y,-f*3.);size=vec2f(.14);col=vec3f(6.,.24,.027);alpha=.73*(1.-f);
 }else if(m==6.){
 off=vec3f(rand.x*.8*f,.25*a,rand.z*.72*f);size=vec2f(.039,.24);alpha=.8*a;col=vec3f(2.1,1.4,.63);
 }
 var c:VertexOutput;c.at=toWorld(off,k)+(camera.right*u.x*size.x+camera.up*u.y*size.y);c.uv=u;c.rgba=vec4f(col,alpha*warm);c.seed=r.w*5.+t;return c;
}
fn fragment(c:VertexOutput)->vec4f{
 let p=c.uv;let w=grained(.107*p+c.seed*.04).x;let a=saturate((1.-length(p))*1.54-.48*w);return vec4f(c.rgba.rgb,c.rgba.a*a);
}`
