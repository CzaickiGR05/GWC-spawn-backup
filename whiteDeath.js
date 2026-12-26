// Same cranial vault, gill flaps, paired teeth and swept foils as the Amity encounter.
import { mesh as greatWhite } from './white.js'
export { attributes } from 'lib/mesh'
export const schema='u8', local=true, bounds=[5.5,4.8,8.5]
export function mesh(m){greatWhite(m)}
export const shader=`
struct VertexOutput {at:vec3f,normal:vec3f,rest:vec3f,tag:f32}
fn orcaSwivel(a:f32)->mat2x2f {let x=cos(a);let y=sin(a);return mat2x2f(x,y,-y,x);}
fn vertex(v:VertexInput,k:Thing)->VertexOutput {
 var c:VertexOutput; c.flat=false;
 var p=v.at*8.; var n=v.normal.xyz; c.rest=p;
 let f=round(v.uv.x); c.tag=f;
 let attack=whiteDeath(k);
 let phase=camera.time*4.28;
 let gape=attack*(1.29+.034*sin(phase*2.));
 let hinge=vec2f(-.125,1.72);
 let joint=smoothstep(1.72,2.18,p.z);
 let jaw=orcaSwivel(gape*v.uv.y*joint);
 // Nest the dental arcade inside the lips on patrol.
 if(f==4.||f==5.) {
   p.y=mix(hinge.x+(p.y-hinge.x)*.06,p.y,attack);
   p.x*=mix(.94,1.,attack);
   p.z-=.032*(1.-attack);
 }
 if(f==3.) {p.y=mix(hinge.x+(p.y-hinge.x)*.22,p.y,attack);}
 p=vec3f(p.x,jaw*(p.yz-hinge)+hinge); n=vec3f(n.x,jaw*n.yz);
 let chin=smoothstep(.82,1.72,c.rest.z)*(1.-smoothstep(1.72,2.65,c.rest.z))*smoothstep(.12,.76,-c.rest.y);
 p.y-=.21*chin*gape;
 p.z+=joint*.037*attack;
 if(f==6.) {p.x+=sign(p.x)*.009*sin(phase*1.4+p.z*7.);}
 // Continuous wave through the caudal peduncle. Keep the snout steady on the target.
 let flex=orcaSwivel(.093*sign(p.x)*sin(phase*.53-p.z)*smoothstep(.8,2.,abs(p.x)));
 p=vec3f(flex*p.xy,p.z);n=vec3f(flex*n.xy,n.z);
 let t=max(0.,1.5-p.z);let amp=.037+.009*attack;let a=phase-t*1.09;
 let bend=amp*t*t*sin(a);let slope=amp*t*(2.*sin(a)-1.09*t*cos(a));
 let yaw=orcaSwivel(atan(slope));let off=yaw*vec2f(p.x,0.);
 p=vec3f(off.x+bend,p.y+.022*t*cos(a*.5),p.z+off.y+.006*t*t);
 let nn=yaw*n.xz;
 c.normal=worldNormal(vec3f(-nn.x,n.y,-nn.y),k);
 c.at=toWorld(vec3f(-1.127*p.x,1.127*p.y,-1.127*p.z+.018),k);
 return c;
}
fn bruceSkin(p:vec3f)->f32 {var a=fract(p*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
fn fragment(c:VertexOutput)->Lit {
 let p=c.rest;let f=round(c.tag);let z=p.z;let y=p.y;let x=abs(p.x);
 let grain=bruceSkin(floor(p*470.))-.5;
 let mottling=sin(z*19.+sin(y*18.))*cos(y*21.+x*30.)+.5*sin(57.*z+12.*x)*sin(y*41.);
 let band=sin(10.*z+2.*y+sin(z*6.))+.45*sin(21.*z+3.*y);
 let line=y+.19+.052*band+.025*mottling+.009*grain-.19*smoothstep(1.45,2.92,z);
 var col=mix(vec3f(.8,.763,.68),mix(vec3f(.213,.247,.268),vec3f(.048,.069,.093),smoothstep(-.3,.76,y+.13*mottling)),smoothstep(-.046,.063,line));
 var r=.29; var glow=vec3f(0.); var n=c.normal;
 if(f==0.) {
  col*=1.+.064*band;
  let cut=abs(y+.047+.22*(z-2.66)+.006*sin(66.*z));
  col*=1.-.47*(1.-smoothstep(.001,.009,cut))*(1.-smoothstep(.1,.19,abs(z-2.66)));
  let scar=z+.41*y+.009*mottling;let marks=abs(fract(scar*9.)-.5);
  let patch=(1.-smoothstep(.3,.37,abs(scar+.44)))*(1.-smoothstep(.13,.3,abs(y-.31)));
  col+=vec3f(.22,.17,.14)*patch*(1.-smoothstep(.008,.065,marks));
  let pore=length(vec2f(fract(z*34.)-.5,(y-.06-.045*sin(z*7.))*33.));if(z>2.43&&y>.01&&pore<.16){col*=.35;}
 }
 if(f==2.) {
  let depthShade=smoothstep(1.72,2.92,z);
  let folds=sin(84.*(z+.25*x*x)+1.2*mottling);
  col=mix(vec3f(.021,.0007,.002),vec3f(.276,.013,.023),depthShade)*(.92+.115*folds);
  r=.68-.37*depthShade;glow=col*.07;
 }
 if(f==3.) {col=vec3f(.32,.047,.048);r=.35;}
 if(f==4.||f==5.) {
  let h=abs(y+.125);
  let rim=abs(fract(atan2(z-1.76,max(.001,x)*select(1.798,1.966,f==4.))*7.958)-.5);
  let edge=smoothstep(.21,.44,rim+1.47*h);
  let serration=sin(h*950.+31.*x);
  col=mix(vec3f(.44,.223,.12),vec3f(.98,.925,.754),smoothstep(.014,.078,h));
  col*=1.+edge*serration*.23;
  n+=edge*serration*rotate(vec3f(.06,.12,.04),c.thing);
  r=.33;glow=col*.085;
 }
 if(f==6.) {col=mix(vec3f(.49,.46,.41),vec3f(.114,.137,.154),smoothstep(-.24,.31,y));r=.39;}
 if(f==7.) {col=vec3f(.032,.016,.015);}
 if(f==8.) {return Lit(vec3f(.003,.004,.006),c.at,c.normal,.16,.64,vec3f(.001,.002,.003));}
 if(f==9.) {col=mix(vec3f(.066,.101,.128),vec3f(.023,.039,.057),smoothstep(.41,1.59,y));}
 if(f==10.) {return Lit(vec3f(.8),c.at,c.normal,.16,0.,vec3f(.93));}
 if(f==11.) {col=vec3f(.075,.069,.057);}
 col*=1.+.115*grain+.052*mottling;
 return Lit(col,c.at,normalize(n+vec3f(.019*grain,.015*grain,0.)),r,0.,glow);
}`
