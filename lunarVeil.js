export const schema='f32',local=true,bounds=80,pointerEvents='none'
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export const vertexCount=6*325
export const shader=`struct VertexOutput{at:vec3f, veil:vec4f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{var o:VertexOutput;let t=lunarVeil(k);let i=f32(v.vertexIndex/6u);let q=quad(v.vertexIndex%6u)*2.-1.;var p=vec3f(3.+q.x*5.,7.15+q.y*5.,-3.);let h=max(t-1.45,0.);let a=i*2.39996;let s=fract(i*.371);let d=vec3f(cos(a),0.,sin(a));
 if(abs(i-1.)<.5){p=vec3f(q.x*29.,.19,q.y*29.);}
 if(abs(i-2.)<.5){p=vec3f(-3.15,.22,.28)+vec3f(q*4.,0.);}
 if(i>2.5){let r=select(1.7+.9*sin(a*13.),(4.+s*16.)*h,i>112.);let y=select(fract(t*.43+s)*6.,h*(3.+9.*fract(i*.243)-10.*h),i>112.);p=select(vec3f(-1.43,0.,1.),vec3f(-3.15,.2,.28),i>112.)+r*d+vec3f(q.x*.023,y+q.y*.109,q.x*.022);}
 o.at=toWorld(p,k);o.veil=vec4f(q,t,i);return o;}
fn fragment(c:VertexOutput)->vec4f{let q=c.veil.xy;let t=c.veil.z;let i=round(c.veil.w);let r=length(q);let f=smoothstep(0.,.33,t)-smoothstep(2.18,2.85,t);let blue=vec3f(.48,.76,1.18);let h=t-1.45;
 if(i<.5){let a=atan2(q.y,q.x);let b=a+3.*r-t*1.8;let v=sin(b*9.+sin(a*6.+t*5.))+sin(19.*b-r*18.)*.63+sin(b*42.)*.4;let e=r-.355;let glow=exp(-abs(e)*83.);let fire=exp(-abs(e)*12.)*(.59+.23*v)*smoothstep(-.03,.04,e);return vec4f(vec3f(.006,.012,.028)+blue*(5.*glow+2.*fire+.12*(1.+v*.45)*smoothstep(.35,.43,r)),f*(1.-smoothstep(.39,.94,r)));}
 if(abs(i-1.)<.5){let x=r*29.;let d=x-h*22.;let w=exp(-abs(d)*3.)+.53*exp(-abs(d+1.4)*6.)+.32*exp(-abs(d+4.)*1.4);return vec4f(blue*3.,step(0.,h)*f*min(1.,w+.25*exp(-abs(d)*.29)));}
 if(abs(i-2.)<.5){return vec4f(blue*5.,step(0.,h)*exp(-max(h,0.)*6.-r*4.));}
 return vec4f(mix(blue,vec3f(1.,.65,.26),fract(i*.17))*5.,max(0.,1.-r)*f*select(.7,step(0.,h),i>112.));}`
