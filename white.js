import {build} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema={beat:'f32',bite:'f32',rush:'f32',pain:'f32',turn:'f32'}
export const shader=`
struct VertexOutput {at:vec3f,normal:vec3f,rest:vec3f,tag:f32}
fn sharkRot(a: f32)->mat2x2f{return mat2x2f(cos(a),sin(a),-sin(a),cos(a));}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 var c:VertexOutput;c.flat=false;var p=v.at*8.;c.rest=p;var n=v.normal.xyz;c.tag=v.uv.x;
 let gape=white_bite(k);let phase=white_beat(k);let hurt=white_pain(k);
 let hinge=vec2f(-.125,1.72);let m=sharkRot(gape*v.uv.y*smoothstep(1.72,2.18,p.z));
 p=vec3f(p.x,m*(p.yz-hinge)+hinge);n=vec3f(n.x,m*n.yz);
 let chin=smoothstep(.82,1.72,c.rest.z)*(1.-smoothstep(1.72,2.65,c.rest.z))*smoothstep(.12,.76,-c.rest.y);
 p.y-=.21*chin*gape;
 if(v.uv.x==4.){p.z+=.032*gape;}
 if(v.uv.x==6.){p.x+=sign(p.x)*.009*sin(phase*1.4+p.z*7.);}
 let flex=sharkRot(sign(p.x)*(.08*sin(phase*.64)+white_turn(k)*.18)*smoothstep(.82,2.,abs(p.x)));
 p=vec3f(flex*p.xy,p.z);n=vec3f(flex*n.xy,n.z);
 let t=max(0.,1.5-p.z);let amp=.042+.016*white_rush(k);let a=phase-t*1.14;let bend=amp*t*t*sin(a)+.067*white_turn(k)*t*t;
 let slope=amp*t*(2.*sin(a)-1.14*t*cos(a))+.134*white_turn(k)*t;
 let yaw=sharkRot(atan(slope));let off=yaw*vec2f(p.x,0.);
 p=vec3f(off.x+bend+hurt*.14*sin(phase*5.),p.y+.035*t*cos(a*.5),p.z+off.y+.012*t*t);
 let nn=yaw*n.xz;c.normal=worldNormal(vec3f(nn.x,n.y,nn.y),k);c.at=toWorld(p*.125,k);return c;
}
fn hideGrain(p:vec3f)->f32{var a=fract(p*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
fn fragment(c:VertexOutput)->Lit{
 let p=c.rest;let f=round(c.tag);let z=p.z;let y=p.y;let x=abs(p.x);let grain=hideGrain(floor(p*480.))-.5;
 let mottling=sin(z*19.+sin(y*18.))*cos(y*21.+x*30.)+.5*sin(57.*z+12.*x)*sin(y*41.);
 let band=sin(10.*z+2.*y+sin(z*6.))+.45*sin(21.*z+3.*y);
 let line=y+.19+.052*band+.025*mottling+.009*grain-.19*smoothstep(1.45,2.92,z);
 var col=mix(vec3f(.8,.735,.643),mix(vec3f(.275,.273,.266),vec3f(.079,.092,.119),smoothstep(-.3,.76,y+.13*mottling)),smoothstep(-.062,.079,line));var r=.36;col*=1.+.064*band;
 if(f==1.){col=vec3f(.32,.34,.32);}
 if(f==2.){return Lit(vec3f(.024,.002,.003)*(.38+.59*smoothstep(1.7,2.7,z)+.075*mottling),c.at,c.normal,.96,0.,vec3f(0.));}
 if(f==3.){col=vec3f(.195,.038,.036);r=.53;}
 if(f==4.||f==5.){col=vec3f(.94,.847,.636);r=.39;}
 if(f==6.){col=mix(vec3f(.44,.4,.36),vec3f(.125,.125,.134),smoothstep(-.24,.31,y));r=.57;}
 if(f==7.){col=vec3f(.046,.035,.031);}
 if(f==8.){return Lit(vec3f(.005,.006,.009),c.at,c.normal,.43,.85,vec3f(.002,.002,.004)); }
 if(f==9.){col=vec3f(.041,.068,.086);}
 if(f==10.){return Lit(vec3f(.8),c.at,c.normal,.2,0.,vec3f(.93));}
 if(f==11.){col=vec3f(.114,.105,.098);}
 if(f==0.){
 let cut=abs(y+.047+.22*(z-2.66)+.006*sin(66.*z));
 col*=1.-.47*(1.-smoothstep(.001,.009,cut))*(1.-smoothstep(.1,.19,abs(z-2.66)));
 let scar=z+.41*y+.009*mottling;let marks=abs(fract(scar*9.)-.5);let patch=(1.-smoothstep(.3,.37,abs(scar+.44)))*(1.-smoothstep(.13,.3,abs(y-.31)));
 col+=vec3f(.22,.17,.14)*patch*(1.-smoothstep(.008,.065,marks));
 let pore=length(vec2f(fract(z*34.)-.5,(y-.06-.045*sin(z*7.))*33.));if(z>2.43&&y>.01&&pore<.16){col*=.35;}
 }
 col*=1.+.12*grain+.055*mottling;let normal=normalize(c.normal+vec3f(.018*grain,.015*grain,0.));
 return Lit(col,c.at,normal,r,0.,vec3f(0.));
}`
export function mesh(m){build(m,g=>{
 g.scale(.125,.125,.125);g.smooth(1.12)
 const pi=Math.PI,s=Math.sin,c=Math.cos,sqrt=Math.sqrt
 // cross sections through the trunk and swept foils, with Catmull-Rom interpolation
 function loft(nodes,point,tag=0,jaw=0,n=36,steps=4,arc=2*pi){let prev
 for(let j=0;j<=(nodes.length-1)*steps;j++){
 let k=Math.min(nodes.length-2,Math.floor(j/steps)),u=j/steps-k,A=nodes[k-1]||nodes[k],B=nodes[k],C=nodes[k+1],D=nodes[k+2]||C
 let row=B.map((b,i)=>b+.5*u*(C[i]-A[i]+u*(2*A[i]-5*b+4*C[i]-D[i]+u*(3*(b-C[i])+D[i]-A[i])))),ring=[]
 for(let i=0;i<=n;i++){let a=arc*i/n;ring.push([...point(row,c(a),s(a)),tag,jaw]);if(i&&prev)g.quad(prev[i-1],prev[i],ring[i],ring[i-1])}prev=ring
 }}
 function oval(x,y,z,w,h,d,tag,jaw=0,n=18){loft(Array.from({length:13},(_,i)=>[pi*i/12]),([a],b,e)=>[x+w*b*s(a),y+h*e*s(a),z+d*c(a)],tag,jaw,n,1)}
 const flank=([z,w,h,y],b,e)=>[w*b,y+h*e,z]
 loft([[-2.98,.01,.02,.06],[-2.78,.118,.15,.045],[-2.41,.152,.136,.025],[-2,.212,.23,.002],[-1.55,.315,.39,0],[-.95,.48,.56,0],[0,.66,.747,0],[.81,.739,.822,0],[1.34,.75,.811,-.021],[1.72,.72,.76,-.04]],flank,0,0,72,6)
 // Separate cranial vault and mandible. A pleated membrane closes the corners at full gape.
 const top=[[1.72,.72,.845],[2.02,.711,.827],[2.34,.66,.765],[2.64,.537,.688],[2.89,.407,.57],[3.04,.26,.446],[3.144,.111,.285],[3.166,0,0]]
 const low=[[1.72,.72,.675],[2.02,.706,.632],[2.34,.643,.518],[2.62,.538,.37],[2.81,.377,.263],[2.95,.181,.132],[2.98,0,0]]
 for(let side of [1,-1]){
 let jaw=side<0?.55:-.12,arr=side>0?top:low
 loft(arr,([z,w,h],b,e)=>[w*b,-.125+side*h*e,z],0,jaw,44,7,pi)
 loft(arr,([z,w,h],b,e)=>[w*b,-.125+side*.079*e,z],2,jaw,40,7,pi)
 for(let i=0;i<34;i++){let a=i*pi/34,b=(i+1)*pi/34;let q=(a,k)=>[.72*c(a),-.125+(.76+.085*k)*s(a)*k,1.72,2,k<0?.55:-.12];g.quad(q(a,side),q(b,side),[.72*c(b),-.125,1.72,2,0],[.72*c(a),-.125,1.72,2,0])}
 if(side>0)oval(0,-.244,1.879,.636,.371,.261,2)
 let ring=[];for(let j=0;j<=32;j++){let a=pi*j/32;ring.push([.64*c(a),1.76+(side>0?1.22:1.121)*s(a)])}
 loft(ring,([x,z],b,e)=>[x+.066*b*x/.64,-.128+.069*e,z+.071*b*(z-1.76)],3,jaw,14,2)
 for(let r=0;r<2;r++)for(let j=0;j<25;j++){
 let a=pi*(j+.5+r*.31)/25,h=(.093+.084*s(a)+.022*c(j*43))*(1-r*.32),w=.052+.015*s(a)+.006*c(j*21)
 loft([[0,1],[.22,.91],[.7,.41],[1,0]],([t,radius],b,e)=>{let out=e*.029*radius-.041*t*t-r*.082,X=w*radius*b+.02*c(a)*t;return [(.62+out)*c(a)-X*s(a),-.126-side*(h*t-.014),1.76+((side>0?1.219:1.115)+out)*s(a)+X*c(a)]},side>0?4:5,jaw,10,2)
 }
 }
 for(let d of [-1,1])for(let i=0;i<18;i++)for(let j=0;j<14;j++){
  function cheek(x,y){let t=x/18,f=y/14;return [d*(.716-.099*t*t-.075*s(pi*f)*t),-.125,1.72+t*(.59-.134*s(pi*f)),3,-.12+.67*f]}
  g.quad(cheek(i,j),cheek(i+1,j),cheek(i+1,j+1),cheek(i,j+1))
 }
 oval(0,-.095,2.266,.439,.102,.473,2,.55)
 function fin(rows){loft(rows,([x,y,z,w,h],b,e)=>[x+h*b,y,z+w*e],9,0,30,5)}
 fin([[0,.57,.12,.63,.17],[0,.85,.035,.407,.111],[0,1.23,-.054,.216,.071],[0,1.55,-.174,.119,.046],[0,1.635,-.209,.071,.033],[0,1.66,-.225,.004,.004]])
 for(let d of [-1,1]){
 fin([[0,0,-2.76,.248,.128],[0,d*.31,-2.88,.227,.096],[0,d*.66,-3.036,.176,.068],[0,d*.954,-3.277,.095,.038],[0,d*(d>0?1.21:1.06),-3.49,.008,.003]])
 fin([[0,.22*d,-1.91,.238,.064],[0,.355*d,-2,.11,.04],[0,.422*d,-2.11,.005,.002]])
 function wing(rows){loft(rows,([x,y,z,w,h],b,e)=>[d*x,y+h*b,z+w*e],9,0,30,5)}
 wing([[.36,-.32,.75,.57,.161],[.797,-.38,.71,.486,.12],[1.15,-.467,.545,.36,.083],[1.61,-.61,.17,.217,.05],[1.91,-.69,-.232,.084,.025],[1.965,-.711,-.366,.002,.002]])
 wing([[.24,-.28,-1,.31,.084],[.49,-.32,-1.1,.198,.065],[.72,-.385,-1.315,.005,.005]])
 oval(d*.575,.206,2.365,.073,.112,.127,0,-.12,30);oval(d*.607,.202,2.375,.062,.084,.095,11,-.12,30)
 oval(d*.628,.202,2.383,.053,.073,.082,8,-.12,32)
 oval(d*.674,.222,2.424,.009,.011,.012,10,-.12);oval(d*.681,.225,2.395,.004,.006,.006,10,-.12)
 oval(d*.389,-.035,2.89,.019,.047,.023,7,-.12)
 for(let i=0;i<5;i++){
 let path=Array.from({length:17},(_,j)=>{let t=j/16,y=-.429+1.017*t-.019*i,z=1.461-.114*i+.21*(t-.5)-.052*s(t*pi),x=(.745-.023*(z-1.2)**2)*sqrt(1-((y+.019)/.81)**2);return [x,y,z,s(pi*t)**.55]})
 for(let k of [0,1])loft(path,([x,y,z,r],b,e)=>[d*(x+.009+r*b*(k?.029:.014)),y,z+.048*k+r*e*(k?.044:.032)],k?6:7,0,12,2)
 }
 }
})}
