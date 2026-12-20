export const schema={index:'u8',age:'f32',warp:'f32',burst:'f32'}
export const bounds=180
export const vertexCount=192*6*12
export const pipeline={blend:{color:{srcFactor:'one',dstFactor:'one'},alpha:{srcFactor:'zero',dstFactor:'one'}},depthWriteEnabled:false}
export const shader=`
struct VertexOutput {at:vec3f,uv:vec2f,rgb:vec3f,kind:f32}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
let id=v.vertexIndex/6u;let q=quad(v.vertexIndex%6u);let i=armillary_index(k);let t=armillary_age(k);let w=armillary_warp(k);let b=armillary_burst(k);let wave=exp(-2.*abs(b-1.))*step(.001,b);
let cold=vec3f(.05,.48,1.);let hot=vec3f(1.,.27,.07);let flare=vec3f(1.,.85,.5);var c=mix(cold,hot,fract(i*.5)*2.);
if(i<3.5){let tube=f32(id/192u);let s=f32(id%192u)+q.x;let a=s*.032724925;let uv=vec2f(q.x,q.y)*2.-1.;let r=4.9-i*.69+floor(tube*.33333)*.102;let band=tube%3.;let glow=band>1.5;let size=select(.017,.18,glow);let dist=r+uv.y*size;let point=vec3f(cos(a)*dist,sin(a)*dist,.15*sin(a*3.+t+i)+.15*floor(tube/3.));let spark=pow(max(0.,cos(a*3.+i+t*1.4)),24.);let notch=step(.4,fract(s*.25));let col=mix(c,flare,.4*spark)*(1.+3.*w+wave*2.)*(.36+spark*3.);return VertexOutput(toWorld(point/12.,k),vec2f(uv.y,a),col*select(select(.13,notch*1.5,band<.5),.14,glow),1.);}
let h=hash(id,444u);let theta=h.x*6.283185+t*(.11+h.w*.13);let ray=vec3f(cos(theta),sin(theta),h.y*2.-1.);let uv=q*2.-1.;var center=ray*(h.z*16.);var extent=vec2f(.007+h.w*h.w*h.w*.048);var col=mix(cold,flare,h.y)*(.6+.4*sin(t*2.+h.x*232.));var kind=2.;
if(id<950u){let m=fract(h.x-t*.34-w);let a=m*9.+t*1.4+3.14159*f32(id%2u);let r=m*8.;center=vec3f(cos(a)*r,sin(a)*r*.42,sin(a*.9)*2.*m)+.28*(h.zyx-.5);extent=vec2f(.09+.11*h.w);col=mix(cold,hot,f32(id%2u))*(1.-m)*.68;}
if(id>=950u&&id<1120u){center=ray*(5.+5.*h.z)+vec3f(0.,0.,-2.);extent=vec2f(.08,.4)*(.55+h.w);kind=3.;col*=.42;}
if(id>=1120u&&id<1400u){let u=max(0.,b-.65*h.z);center=ray*(u*(2.+h.z*2.))+vec3f(0.,0.,u*3.);extent=vec2f(.23,1.12)*smoothstep(0.,.4,u)*(1.-smoothstep(2.6,4.3,u));kind=3.;col*=4.;}
if(id==1400u){center=vec3f(0.);extent=vec2f(6.+wave*6.+w*w*45.);col=vec3f(.32,.6,1.1)*(1.+wave*3.+w*6.);kind=4.;}
let a=theta+1.57+t*h.y*.2;let offset=mat2x2f(cos(a),sin(a),-sin(a),cos(a))*(uv*extent);return VertexOutput(vec3f(0.,1000.,0.)+center+vec3f(offset,0.),uv,col,kind);
}
fn fragment(f:VertexOutput)->vec4f{let r=length(f.uv);var a=pow(max(0.,1.-r),2.);if(f.kind<1.5){a=1.-abs(f.uv.x);}else if(f.kind>3.5){a=pow(max(0.,1.-r),5.)+.45*pow(max(0.,1.-abs(f.uv.y)*18.),4.)*a;}else if(f.kind>2.5){a=select(0.,.25+.7*step(0.,f.uv.x),abs(f.uv.x)+abs(f.uv.y)<1.);}
return vec4f(f.rgb*a,a);}`
