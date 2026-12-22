// Gathered pleats & the two principal bending modes of the mantle.
export const schema={open:'f32',pitch:'f32',draw:'f32',speed:'f32',lift:'f32',lag:'f32',drift:'f32',twist:'f32',shorten:'f32',shield:'f32',rag:'f32',edition:'f32'}
export const local=true,bounds=5.8,pointerEvents='none'
const {min,max,sin,cos,hypot}=Math
function bend(a,i,target,w,h){
 const d=a[i+1]+h*w*w*(target-a[i]);a[i+1]=d/(1+h*w*(1.34+h*w));a[i]+=h*a[i+1]
}
export function drape(root,torso,p,dt,spread=0){
 if(!root.cloak){
  root.cloak=spawn({moonCape:{},at:[torso,0,.49,.103],passable:true,color:root.cut===27?[.829,.023,83]:root.cut===18?[.32,.138,301]:root.cut>=3?[.96,.015,229]:[.795,.012,87]})
  root.bits.push(root.cloak);root.foldState=new Float32Array(8)
 }
 const k=root.cloak.moonCape,m=p?.motion?.move,a=root.foldState
 k.edition=root.cut;k.rag=root.cut===18||root.cut===19?1:0;k.shield=root.cut===10?1:0; k.draw=p?.voyage?.seat||m?.swims?0:1
 if(!k.draw)return
 const yaw=p?.rotation.y||0,t=time.now,dx=m?.x||0,dz=m?.z||0
 const run=min(1,hypot(dx,dz)/7),lift=min(1.15,run*.9+max(0,-(m?.vy||0))*.043)
 const last=root.mantleYaw??yaw;root.mantleYaw=yaw
 const side=max(-.4,min(.4,(dz*sin(yaw)-dx*cos(yaw))*.031-sin(yaw-last)*1.55+.085*sin(t*1.74+yaw)))
 let left=min(.08,dt||0)
 while(left>0){let h=min(left,.012);left-=h
  bend(a,0,lift,22,h);bend(a,2,a[0],14,h);bend(a,4,side,17,h);bend(a,6,a[4],12,h)
 }
 k.open=spread;k.speed=run;k.pitch=max(-1.56,min(.4,torso.rotation.x));k.shorten=max(0,.9-torso.at.y)
 k.lift=a[0];k.lag=a[2];k.drift=a[4];k.twist=a[6]
}
export function mesh(m){
 function pt(i,j){m.vertex(i/88-.5,.5-j/24,0)}
 for(let i=0;i<88;i++)for(let j=0;j<24;j++){
  pt(i,j);pt(i+1,j);pt(i,j+1);pt(i+1,j);pt(i+1,j+1);pt(i,j+1)
 }
}
export const shader=`
struct VertexOutput {at:vec3f,cloth:vec3f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let u=v.at.x*2.;let d=.5-v.at.y;let q=u*u;let b=moonCape_open(k);
 let pitch=moonCape_pitch(k);let t=camera.time;let r=moonCape_speed(k);
 let f=mix(moonCape_lift(k),moonCape_lag(k),d*d);
 let wind=mix(moonCape_drift(k),moonCape_twist(k),d);
 let ripple=sin(10.*d-6.7*t+3.*u)+.41*sin(16.*d-10.*t-6.*u);
 let wave=sin(2.1*t-4.9*d+u*3.)+.36*ripple;
 let pleat=u*18.9+.55*sin(6.2*u+3.6*d)+d*.41*wave;
 let rib=cos(pleat)+.17*cos(2.*pleat);
 let gather=smoothstep(0.,.17,d);
 let shoulder=.068-.053*q+.014*rib;
 let fold=(.013+.026*gather+.019*d)*rib;
 let pull=clamp(max(.79*r,f),0.,1.18);
 // Keep the leading fold outside the shoulder blades; the train lifts under drag.
 let angle=.105+.86*pull+.049*d*wave;
 let ed=moonCape_edition(k);let bat=ed==24.||ed==27.;
 let arc=sqrt(max(0.,1.-pow(abs(fract(u*4.)*2.-1.),2.)));
 let scallop=select(0.,arc*pow(d,3.),bat);
 let lengthD=d*(1.-.138*scallop)*(1.-moonCape_rag(k)*pow(d,4.)*.18*abs(sin(21.*u)+.42*sin(49.*u)))*(1.279-.154*q-.063*q*q+.022*cos(pleat)+.023*d*wave);
 let x=u*(.239+.164*d+.11*d*pull)+d*d*(wind+.047*wave);
 let down=-lengthD*cos(angle)-.043*q+.012*d*d*ripple+moonCape_shorten(k)*d;
 let back=shoulder+.055*gather+fold+lengthD*sin(angle)+.032*d*wave+.13*r*gather;
 let train=vec3f(x,down,max(.059*gather,back));
 // In plan view the inner crescent sweeps forward, tapering to two horns.
 // Pitch the span back out of the torso lean, retaining a raised central keel.
 let h=q*q;let collar=smoothstep(.095,.24,abs(u));
 let bow=mix(shoulder,-.64*q-.55*h*q,collar);
 let chord=(1.-h)*(1.62+.57*q)+.007;
 let flightZ=bow+d*chord*(1.-.245*scallop)+.023*d*(1.-h)*rib;
 let flightY=.054*collar+.122*q-.48*d*(1.-h)+.117*sin(3.14*d)*(1.-h)+(.031*rib+.044*ripple*d)*gather*(1.-h)+u*(.23*wind+.05*sin(t*4.-4.*q));
 let sail=vec3f(2.26*u,flightY*cos(pitch)+flightZ*sin(pitch),flightZ*cos(pitch)-flightY*sin(pitch));
 let apron=vec3f(0.,0.,-moonCape_shield(k)*smoothstep(.0,.07,d)*(1.-smoothstep(.29,.53,d))*max(0.,train.z-.056));let pos=mix(train+apron,sail,b)*moonCape_draw(k);
 return VertexOutput(toWorld(pos,k),vec3f(u,d,rib));
}
fn keep(c:VertexOutput)->bool{return distance(c.at,camera.at)>.43;}
fn fragment(c:VertexOutput)->Lit{
 let u=c.cloth.x;let d=c.cloth.y;let b=moonCape_open(c.thing);
 let side=(1.-abs(u))*mix(.46,2.2,b);
 let hem=min(side,min(1.-d,mix(1.,d,b))*1.27);
 let w=max(.0008,fwidth(hem)*.62);
 let border=1.-smoothstep(.006-w,.006+w,hem);
 let line=1.-smoothstep(.002-w,.002+w,abs(hem-.032));
 let path=select(u*mix(.46,2.2,b),d*1.27,side<hem+.001);
 let chevron=abs(fract(path*25.)-.5)*.026;
 let stitch=1.-smoothstep(.0016-w,.0016+w,abs(hem-.012-chevron));
 let gilt=clamp(max(border,line*.74)+stitch*.8*(1.-smoothstep(.004,.013,w)),0.,1.);
 let uv=vec2f(u*.64,d*1.36);let loom=uv*1900.;
 let thread=sin(loom.x)*cos(loom.y)+.35*sin(loom.y*2.1);
 let detailF=1.-smoothstep(1.,5.,length(fwidth(loom)));
 let dye=tint(c.thing)*(.92+.069*c.cloth.z+.016*sin(84.*u+sin(d*12.))+.019*sin(d*117.+sin(34.*u)));
 let ed=moonCape_edition(c.thing);
 var color=mix(dye,vec3f(.437,.205,.047),gilt)*(1.+thread*.138*detailF);
 if(ed>=21.){
 let black=vec3f(.009,.012,.021);let silver=vec3f(.43,.53,.63);
 let lining=select(select(dye,black,ed==24.||ed==25.||ed==27.),silver,ed==21.);
 let outer=select(dye,lining,c.frontFacing);
 let stripe=abs(hem-.077-.065*abs(fract(u*3.)-.5));
 let trim=select(select(silver,black,ed>=24.),vec3f(.56,.32,.055),ed==22.||ed==23.);
 color=mix(outer,trim,select(gilt,select(0.,1.,stripe<.025||hem<.028),ed==26.))*(1.+thread*.14*detailF);
 }
 let n=normalize(c.normal+vec3f(thread*.056,.029*cos(loom.y),.012)*detailF);
 return Lit(color,c.at,n,.87-.45*gilt,.59*gilt,color*.061);
}`
