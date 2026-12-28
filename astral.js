export const schema={ink:'vec3f',strength:'f32',grain:'f32',bleed:'f32',power:'f32',center:'vec2f'},local=true,vertexCount=6,bounds=200
export const shader=`// Background is drawn in view-plane coordinates, behind every miniature.
// Cell ids and phases stay stable as each shower drifts across the void.
fn driftPrism(p:vec2f,kind:f32,layer:f32)->vec3f{
 let t=camera.time;let flake=kind==5.;let magic=kind==1.;let block=kind==4.;let spark=kind==2.;
 let v=select(-.041,.065,flake)*(.6+.39*layer);
 let grid=select(10.,16.,flake)+layer*4.;
 let q=(p+vec2f(.017*sin(6.*p.y+t*.75+layer*2.)+.007*t,v*t))*grid;
 let cell=floor(q)+vec2f(1200.,2200.);let h=hash(u32(cell.x),u32(cell.y)+u32(layer)*347u);
 let u=fract(q)-.175-h.xy*.65;
 let s=(.016+.031*h.z)*(1.26-.25*layer);
 let twinkle=.52+.48*sin(13.*h.x+3.*t+layer);
 let r=length(u);let core=1.-smoothstep(.15*s,s,select(r,max(abs(u.x),abs(u.y)),block));
 let crossGlow=exp(-min(abs(u.x),abs(u.y))*145.-14.*r);
 let gleam=select(.32*twinkle,0.,block||flake)*crossGlow+.13*exp(-r*31.);
 var color=select(vec3f(1.9,1.04,.17),vec3f(.54,.78,1.),flake);
 if(spark){color=mix(vec3f(1.5,.16,.05),vec3f(.1,.62,2.),step(.47,h.y))+vec3f(.9,.85,.6)*step(.87,h.y);}
 if(block){color=select(vec3f(.98,.55,.09),vec3f(.15,.74,1.),h.y>.5);}
 return color*select(.38+.62*twinkle,.67,flake)*(core+gleam)*step(h.w,select(.37,.83,flake));
}
fn shardAir(p:vec2f,kind:f32)->vec3f{
 let timeB=camera.time;let a=abs(p.x);let y=p.y+.05;let q=vec2f(p.x,y);
 let wave=grained(q*vec2f(.057,.105)+vec2f(.002*timeB,0.)).x+.41*grained(q*vec2f(.115,.245)-vec2f(.003*timeB,.01)).y;
 let bank=exp(-abs(y-.019*wave+.017*sin(8.*p.x+timeB*.24))*12.)*(1.+.46*wave);
 let halo=exp(-length(q*vec2f(2.6,4.)));
 let bounce=exp(-abs(y+.08)*9.-a*2.8);
 let wash=exp(-length(q-vec2f(-.19,.15))*6.5);
 let lamp=exp(-length((q-vec2f(.125,.04))*vec2f(12.,16.)))+.65*exp(-length((q+vec2f(.15,-.01))*vec2f(15.,21.)));
 if(kind==8.){
  let filament=exp(-abs(y-.079-.014*wave)*114.-abs(q.x+.154)*3.);
  return vec3f(.034,.093,.239)*halo+vec3f(.014,.205,.275)*bounce+vec3f(.35,.52,.71)*bank*exp(-2.85*a)+vec3f(1.14,.69,.296)*(wash+.29*filament);
 }
 if(kind==6.){
  // Bungalow at night: slate fill, sodium spill in the marine layer and a slow crimson undertone.
  let veil=exp(-length(q*vec2f(2.9,5.1)))*(1.+.22*wave);
  let porch=exp(-length((q-vec2f(.012,.047))*vec2f(7.4,11.)));
  let pulse=.6+.4*sin(timeB*1.14);
  let ember=exp(-length((q+vec2f(.183,.043))*vec2f(9.,23.)));
  return vec3f(.039,.196,.213)*veil+vec3f(.051,.13,.159)*bank*exp(-a*2.55)+vec3f(.81,.346,.088)*porch*(.72+.28*bank)+vec3f(.27,.006,.014)*pulse*ember;
 }
 if(kind==3.){return vec3f(.04,.11,.245)*halo+vec3f(.086,.147,.224)*bank*exp(-a*1.76)+vec3f(.56,.205,.034)*lamp*(.96+.04*sin(timeB*3.));}
 if(kind==0.){return vec3f(.96,.77,.49)*wash+vec3f(.153,.245,.29)*bank*exp(-a*2.)+vec3f(.006,.09,.29)*bounce;}
 let motes=(driftPrism(q,kind,0.)+driftPrism(q,kind,1.))*exp(-1.4*a-1.9*abs(y));
 if(kind==10.){return vec3f(.94,.34,.074)*halo+vec3f(.008,.53,.63)*bounce+vec3f(1.,.72,.21)*wash+vec3f(1.6,.87,.24)*motes;}
 if(kind==1.){return vec3f(.35,.062,.68)*halo+vec3f(.014,.43,.64)*bounce+vec3f(1.,.52,.135)*wash+motes;}
 if(kind==2.){return vec3f(.68,.408,.162)*wash+vec3f(.14,.26,.43)*halo+vec3f(.056,.11,.26)*bounce+motes;}
 if(kind==4.){return vec3f(.018,.284,.79)*halo+vec3f(.22,.37,.44)*wash+vec3f(.74,.27,.01)*lamp*(.9+.095*sin(timeB*9.)+.061*cos(timeB*16.))+motes;}
 return vec3f(.034,.11,.46)*halo+vec3f(.048,.096,.26)*bounce+vec3f(.98,.41,.08)*lamp+vec3f(.042,.076,.2)*bank*exp(-a*3.)+motes;
}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(camera.at+camera.forward*42.+(camera.right*(quad(v.vertexIndex).x-.5)+camera.up*(quad(v.vertexIndex).y-.5))*235.);}
fn fragment(c:VertexOutput)->vec4f{let d=c.at-camera.at;let p=vec2f(dot(d,camera.right),dot(d,camera.up))/42.;let k=c.thing;let a=astral_ink(k);let b=length(p*vec2f(1.,1.7));let h=hash(u32(c.pixel.x),u32(c.pixel.y));let radius=min(.84,camera.resolution.x/camera.resolution.y*.377);let r=length(vec2f(p.x/radius,(p.y-.078+.11*p.x)/.135));let arc=exp(-abs(r-.976)*175.)+exp(-abs(r-1.024)*235.);let haze=.21*exp(-b*3.)+.066*exp(-abs(p.y+.1*p.x+.08*sin(p.x*7.+camera.time*.24))*11.);let dim=astral_power(k);var field=vec3f(0.);if(dim>.001){field=dim*shardAir(p-astral_center(k),astral_bleed(k));}return vec4f(field+vec3f(.002,.006,.014)+a*(haze*astral_strength(k)+arc*.56+step(.99935,h.x)*h.z)+(h.y-.5)*astral_grain(k),1.);}`
