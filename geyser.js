// One Shot • pressure crown, entrained air and ballistic salt. Local stage clock only.
export const schema={mode:'u8',age:'f32',count:'u16',dx:'f32',dy:'f32',dz:'f32',mx:'f32',my:'f32',mz:'f32',power:'f32'},local=true,bounds=110,vertexCount=6,instances='geyser_count',pointerEvents='none'
export const pipeline={blend:{color:{srcFactor:'src-alpha',dstFactor:'one-minus-src-alpha'},alpha:{srcFactor:'one',dstFactor:'one-minus-src-alpha'}},depthWriteEnabled:false}
export function spray(s,add){
 const home=[20,0,0,0],pool=[0,1,2,3].map(mode=>add({at:home,passable:true,geyser:{mode,count:0}}))
 s.spray=dt=>{
  const end=s.stage==='out',m=s.mouth||home,b=s.shark||home,w=s.stern||home
  function set(i,p,n,t,power=1,x=0,y=0,z=0){const o=pool[i],g=o.geyser
   if(!n||!p||power<=0){if(g.count)g.count=0;return}
   o.at=p;g.age=t;g.count=Math.ceil(n*(.24+.76*Math.min(1,detail*detail)));g.dx=x;g.dy=y;g.dz=z;g.power=power;g.mx=m[1];g.my=m[2];g.mz=m[3]
  }
  set(0,s.blast,end&&s.age<8?2600:0,s.age)
  let x=b[1]-m[1],z=b[3]-m[3],l=Math.hypot(x,z)||1
  set(1,[20,b[1],0,b[3]],!end&&s.shark?310:0,s.t,Math.min(1,1.45+b[2]),x/l,0,z/l)
  set(2,[20,w[1],0,w[3]],s.stern&&(!end||s.age<3)?240:0,s.t,end?1-s.age/3:1,s.impact||0)
  const a=s.origin,h=s.hit
  if(a&&h&&s.fired>=0&&s.fired<.66)set(3,h,98,s.fired,1,a[1]-h[1],a[2]-h[2],a[3]-h[3]);else set(3,null,0,0)
 }
}
export const shader=`
struct VertexOutput { at:vec3f, uv:vec2f, rgba:vec4f, shape:vec2f }
fn vertex(v:VertexInput,k:Thing,j:u32)->VertexOutput{
 let mode=geyser_mode(k);let t=geyser_age(k);let D=vec3f(geyser_dx(k),geyser_dy(k),geyser_dz(k));let O=toWorld(vec3f(0.),k);
 let r=hash(j+14u,191u);let q=hash(j+9u,37u);let u=quad(v.vertexIndex)*2.-1.;let theta=r.x*6.283185;let ray=vec3f(cos(theta),0.,sin(theta));let Y=vec3f(0.,1.,0.);
 var p=O;var V=Y;var w=.025;var h=.09;var alpha=.84;var kind=0.;
 var col=mix(vec3f(.40,.72,.83),vec3f(2.4,1.99,1.21),r.w);
 if(mode==0.){
  let band=j%20u;let life=max(0.,t-q.x*q.x*.47);let wind=vec3f(.49,0.,.18)*life*life;
  // Groups of jets share an axis, then tear apart as gravity takes hold.
  let jet=hash(j%31u,53u);let angle=jet.x*6.283185+(q.z-.5)*.24;
  let side=vec3f(cos(angle),0.,sin(angle));let speed=mix(20.,8.,jet.y)*(.52+.64*r.z);
  let B=side*(1.+jet.y*jet.y*10.)+ray*(.45+q.w*1.95)+Y*speed;
  V=B-Y*13.*life+wind*.4;p+=B*life-Y*6.5*life*life+wind+ray*.32;
  alpha*=smoothstep(0.,.05,life)*smoothstep(-.1,.24,p.y);
  w=.009+.043*q.y*q.y;h=w+.013*length(V);
  if(band<3u){
   kind=1.;w=(.26+q.w*.41+life*.21);h=w*(1.+.081*length(V));alpha*=.71*(1.-smoothstep(.63,2.8,life));
   col=mix(vec3f(.21,.47,.58),vec3f(1.54,1.53,1.28),saturate(.32*q.y+.045*p.y+.38*side.x));
  }else if(band==3u){
   // The pressure front sheets out across the surface, followed by spindrift.
   let radius=(1.-exp(-1.26*t))*(12.+q.x*4.)+t*1.6;
   p=vec3f(O.x,.14+q.z*sin(min(3.14,t*3.)),O.z)+ray*radius;
   V=cross(ray,Y);w=.10+q.w*.27;h=.8+q.y;alpha=.61*(1.-smoothstep(.42,2.37,t));kind=1.;
  }else if(band==4u){
   let f=saturate(life*.6);p=vec3f(O.x,.32,O.z)+ray*(r.y*7.*f)+wind*.34+Y*(.27+r.z*5.6*f*(1.-life*.12));
   w=.4+1.96*f;h=w;kind=1.;alpha=.21*smoothstep(.1,.93,life)*(1.-smoothstep(2.,7.6,life));
   col=mix(vec3f(.52,.72,.82),vec3f(1.7,1.31,.84),q.z);
  }else if(band==5u&&r.w<.29){
   kind=2.;p+=ray*life*3.;V=vec3f(sin(17.*life+theta),cos(19.*life),sin(theta));w=.04+.078*q.y;h=.09+.23*r.w;
   col=mix(vec3f(.024,.042,.052),vec3f(.38,.22,.11),q.w)+pow(abs(V.x),40.)*vec3f(1.8,1.2,.69);
  }else if(j==19u){p=O;w=2.+15.*t;h=w;alpha=1.-smoothstep(.03,.32,t);col=vec3f(9.,9.,7.);}
 }else if(mode==1.){
  let f=fract(t*(.69+.24*q.z)+r.y);let side=cross(Y,D)*select(-1.,1.,q.w>.5);
  let crest=sin(3.14159*f);p+=D*(f*8.-1.)+side*(.84+f*2.1+.35*q.y)+Y*(.09+crest*q.x*q.x*.89);
  V=D+side*.5+Y*(1.-2.*f);alpha*=crest;
  if(r.w<.46){kind=1.;w=.13+f*.37;h=w*2.;p.y=.15+.13*r.z;col=vec3f(.65,.95,1.);}
 }else if(mode==2.){
  let f=fract(t*(.91+.45*q.z)+r.x);let side=select(-1.,1.,q.y>.5);let force=1.+D.x*4.;
  p+=vec3f(side*(1.76+f*1.42),.13+sin(f*3.14159)*force*(.19+.97*q.w*q.w),r.z*5.-2.5+f);
  V=vec3f(side,force*3.*(1.-2.*f),1.);alpha*=sin(f*3.14159)*(.55+.42*sin(t*3.+side));
  if(q.x<.31){kind=1.;w=.24+f*.37;h=w*1.44;}
 }else{
  let f=t/.66;alpha*=1.-f;V=ray*(.4+r.z*2.4)+Y*(1.+4.*q.w);p+=V*t-Y*7.8*t*t;V-=Y*15.6*t;h=.08;w=.016;
  if(j==0u){p=O+D*(.48+u.y*.46);V=D;h=0.;w=.011;col=vec3f(6.,3.6,1.);alpha=.91*(1.-smoothstep(.025,.118,t));}
  else if(r.w<.23){kind=1.;w=.04+.46*f;h=w;}
 }
 if(mode==1.||mode==2.){
  let M=vec3f(geyser_mx(k),geyser_my(k),geyser_mz(k))-camera.at;let L=p-camera.at;
  alpha*=smoothstep(.82,1.62,length(L-M*dot(M,L)/max(.0001,dot(M,M))))*smoothstep(.6,2.,length(L));
 }
 let axis=normalize(vec2f(dot(camera.right,V),dot(camera.up,V))+vec2f(.00001,.00002));
 let xy=(axis*h*u.y+vec2f(axis.y,-axis.x)*w*u.x)*step(.001,alpha);
 return VertexOutput(p+camera.right*xy.x+camera.up*xy.y,u,vec4f(col,alpha*geyser_power(k)),vec2f(kind,r.x));
}
fn fragment(c:VertexOutput)->vec4f{
 let p=c.uv;var a=1.-dot(p,p);var light=1.;
 if(c.shape.x==1.){
  let n=grained(.13*p+c.shape.y).x;let b=grained(.46*p-c.shape.y).y;
  a=saturate(a*1.4-.74*n-.4*b);light=.64+.81*n+.31*b+.21*p.x;
 }else if(c.shape.x==2.){a=step(abs(p.x+.24*p.y),.66-.3*p.y);light=select(.48,1.3,p.x>.04);}
 return vec4f(c.rgba.rgb*light,c.rgba.a*saturate(a));
}`
