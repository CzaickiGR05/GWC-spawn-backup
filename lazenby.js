// Bern • millimetres from the eye plane, D forward
export const schema={era:"u8",blink:'f32',look:'f32',brow:'f32',speech:'f32',smirk:'f32'},local=true,pointerEvents='none'
export const attributes={scNormal:'float32x3',scPigment:'float32x4',scPose:'float32x4'}
export const shader=`
struct VertexOutput{at:vec3f,n:vec3f,p:vec3f,dye:vec4f,uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let p=v.at*1000.;var q=p;let a=abs(p.x);let w=v.scPose;let front=smoothstep(24.,65.,-p.z);
 let brow=lazenby_brow(k)*select(2.,7.,p.x>0.)*front*exp(-pow(abs((a-33.)/27.),2.)-pow(abs((p.y-17.)/12.),2.));
 let jaw=lazenby_speech(k)*smoothstep(51.,78.,-p.y)*smoothstep(-20.,80.,-p.z);
 let grin=lazenby_smirk(k)*front*exp(-pow(abs((a-29.)/16.),2.)-pow(abs((p.y+72.)/18.),2.))*select(.28,1.,p.x>0.);
 let seal=mix(1.,max(.0,1.-a*a/900.),smoothstep(56.,69.,-p.y)*(1.-smoothstep(77.,100.,-p.y)));
 q.y+=w.x*lazenby_blink(k)+brow+6.*grin-jaw*w.y*seal;
 q.z+=jaw*w.y*seal*.22;q.x+=sign(p.x)*grin*3.;
 if(lazenby_era(k)==14.&&v.scPigment.w==2.&&p.y>30.){q.y-=smoothstep(38.,79.,-p.z)*(1.-smoothstep(77.,108.,p.y))*(21.+3.*sin(p.x*2.));q.z-=6.*smoothstep(40.,82.,-p.z);}
 return VertexOutput(toWorld(q*.001,k),rotate(v.scNormal,k),p,v.scPigment,w.zw);
}
fn fragment(c:VertexOutput)->Lit{
 let p=c.p;let kind=c.dye.w;var rgb=c.dye.xyz;var n=normalize(c.n);var glow=rgb*.037;var rough=.56;
 let grain=fract(52.982*fract(dot(floor(p*2.4),vec3f(.06711,.005837,.07481))));let focus=1.-smoothstep(.32,2.,length(camera.at-c.at));
 if(kind<.5){
 let beard=smoothstep(50.,89.,-p.y)*smoothstep(25.,60.,-p.z);
 let pore=(grain-.5)*focus;rgb*=vec3f(1.,1.07,1.14)*(.94+.21*pore)-beard*(vec3f(.16,.107,.069)+pore*.17);
 n=normalize(n+vec3f(pore,.5-grain*grain*1.5,-pore)*.065*focus);rough+=pore*.16;
 }else if(kind<1.5){
 let d=vec2f(p.x-sign(p.x)*32.-lazenby_look(c.thing)*4.3,p.y-.14);let r=length(d);let gold=.5+.5*sin(atan2(d.y,d.x)*34.);
 let iris=vec3f(.013,.006,.004)+vec3f(.155,.064,.021)*smoothstep(2.1,3.2,r)*(1.-smoothstep(4.7,5.7,r))*(.62+gold*.38);
 rgb=mix(iris,rgb,smoothstep(6.,6.4,r))*c.uv.y;glow=rgb*.13+vec3f(1.55)*exp(-dot(d-vec2f(1.9,1.8),d-vec2f(1.9,1.8))*1.43);rough=.29;
 }else if(kind<2.5){let strand=sin(c.uv.x*458.+2.*sin(c.uv.y*12.));rgb*=1.+focus*(.26*strand+.36*(grain-.5));rough=.62+strand*.042*focus;}
 else{rough=.54;rgb*=1.+(grain-.5)*focus*.083;}
 if(kind<.5){
 let a=abs(p.x);let front=smoothstep(18.,75.,-p.z);let socket=exp(-pow(abs(a-31.)/23.,2.)-pow(abs(p.y-2.)/11.,2.));
 let naso=exp(-pow(abs(a-19.+.41*(p.y+43.))/3.6,2.)-pow(abs(p.y+61.)/18.,2.));
 let cheek=exp(-pow(abs(a-54.)/14.,2.)-pow(abs(p.y+53.)/25.,2.));let cleft=exp(-pow(abs(p.y+91.)/5.,2.)-pow(a/20.,2.));
 let shadow=clamp(1.-front*(.33*socket+.17*naso+.25*cheek+.22*cleft),.4,1.);
 rgb*=vec3f(.68,.61,.61)*shadow*(.84+.22*clamp(n.y-.52*n.x,-1.,1.));glow*=.47;
 }else if(kind<1.5){glow*=.64*(1.-lazenby_blink(c.thing));rgb*=.78;}else if(kind<2.5){rgb*=vec3f(.56,.49,.49);}else{rgb*=.73;}
 if(lazenby_era(c.thing)==18.){
 if(kind==2.){let silver=smoothstep(49.,76.,abs(p.x))*(1.-smoothstep(32.,90.,p.y));rgb+=vec3f(.78,.76,.75)*(.038+silver*.48)*grain;}
 if(kind==0.){let lines=sin(.91*p.y+.7*sin(p.x*.12));rgb*=1.-(.13+.15*lines)*smoothstep(19.,32.,p.y)*smoothstep(45.,85.,-p.z)-.24*exp(-pow(abs(p.y+11.)/4.,2.))*smoothstep(25.,42.,abs(p.x));}}
 return Lit(rgb,c.at,n,rough,0.,glow);
}`
const {cos,sin,sqrt,abs,exp,PI,min,max}=Math
const G=(x,r)=>exp(-x*x/(r*r)),mix=(a,b,f)=>a+(b-a)*f,clip=x=>min(1,max(0,x)),skin=[.622,.318,.188],shade=(c,k)=>[c[0]*k,c[1]*k,c[2]*k]
function curve(rows,y,i){let j=0;while(j+2<rows.length&&rows[j+1][0]<y)j++
 let a=rows[max(0,j-1)],b=rows[j],c=rows[j+1],d=rows[min(rows.length-1,j+2)],h=c[0]-b[0],s=clip((y-b[0])/h);return mix(b[i],c[i],s*s*(3-2*s))+s*(1-s)*h*((1-s)*(c[i]-a[i])/(c[0]-a[0])-s*(d[i]-b[i])/(d[0]-b[0]))}
// mandibular angle, malar arch, temples, occiput
const skull=[[-135,1,71,-70],[-132,19,85,-44],[-125,32,95,0],[-112,49,100,28],[-94,62,94,48],[-72,67,96,67],[-52,74,93,86],[-28,78,90,98],[-10,77,88,104],[4,76,88,106],[18,77,93,106],[38,78,91,102],[63,74,84,92],[83,64,69,77],[98,44,47,55],[106,23,23,31],[109,.1,-4,4]]
const ridge=[[-57,0,10],[-50,3,9],[-46,16,10],[-42,29,12],[-36,32,12],[-30,32,13],[-19,25,11],[-7,17,10],[6,9,9],[16,4,10],[31,0,11]]
function relief(x,y){let a=abs(x),f=(X,Y,w,h)=>G(a-X,w)*G(y-Y,h)
 return curve(ridge,y,1)*G(a,curve(ridge,y,2))+11*f(14,-40,6.4,6.7)-2*f(19,-44,3,7)
 +9*f(27,12,22,8)-7*f(32,0,18,10)-2*f(18,-8,8,12)+2.6*f(48,-23,19,17)-2.5*f(55,-55,14,19)
 +3*f(20,-60,19,16)-2.2*f(18-.43*(y+43),-61,3.1,16)+1.3*f(5,-56,3,9)-1.3*f(0,-55,4,9)
 -2.6*f(30,-77,5,5)-2.4*f(0,-91,18,5)+3*f(12,-110,15,14)-4*f(0,-114,5,11)-1.4*f(6,22,2,9)
}
function hull(t,y){let w=curve(skull,y,1),d=curve(skull,y,2),b=curve(skull,y,3),x=sin(t)*w,c=cos(t),z=(d-b+(d+b)*c)*.5
 if(c>0){let box=clip((y+135)/33)*clip((75-y)/39);z+=box*47*c*(1-c*c)*(.53+.47*G(y+56,62))+relief(x,y)*clip(c*2)}return [x,y,z]}
function D(x,y){return hull(Math.asin(min(.999,abs(x)/curve(skull,y,1))),y)[2]}
export function mesh(m,lod){
 const k=lod<1?1:lod===1?.69:lod===2?.47:.29
 // patch-local central differences for seamless soft normals
 function patch(U,V,fn,sign=1){U=max(4,Math.round(U*k));V=max(2,Math.round(V*k));let pts=[]
 for(let j=0;j<=V;j++)for(let i=0;i<=U;i++)pts.push(fn(i/U,j/V))
 const row=U+1
 for(let j=0;j<=V;j++)for(let i=0;i<=U;i++){
 let o=j*row+i,p=pts[o],a=pts[o+(i<U?1:0)],b=pts[o-(i?1:0)],c=pts[o+(j<V?row:0)],d=pts[o-(j?row:0)],x=a[0]-b[0],y=a[1]-b[1],z=a[2]-b[2],X=c[0]-d[0],Y=c[1]-d[1],Z=c[2]-d[2],A=y*Z-z*Y,B=z*X-x*Z,C=x*Y-y*X,R=sign/(Math.hypot(A,B,C)||1)
 p.data=[p[0]*.001,p[1]*.001,-p[2]*.001,A*R,B*R,-C*R,...p[3],p[4]||0,p[5]||0,p[6]??9,p[7]||0,p[8]||0]
 if(i&&j)for(let l of [o-row-1,o-row,o,o-row-1,o,o-1])m.vertex(...pts[l].data)
 }}
 for(let side of [-1,1])patch(83,125,(u,v)=>{
 let t=side*(u<.74?u*1.24/.74:1.24+(u-.74)*(PI-1.24)/.26),[x,y,d]=hull(t,-135+244*v),a=abs(x),f=(X,Y,w,h)=>G(a-X,w)*G(y-Y,h)*clip(d/50)
 let ao=1-.4*f(30,2,23,14)-.28*f(10,-46,11,6)-.19*f(1,-90,20,6)-.16*f(30,-77,6,5)-.13*f(18-.43*(y+43),-61,3,16)-.76*G(x+40,2.2)*G(y+69,2.2)*clip(d/60)-.11*f(54,-59,13,24)-.08*f(0,40+2*cos(a*.12),35,1.2)-.09*f(7,22,2,8)
 let flush=f(43,-28,23,16)+f(8,-38,19,11);return [x,y,d,shade([skin[0]+.04*flush,skin[1]-.028*flush,skin[2]-.025*flush],ao)]
 },side)
 for(let s of [-1,1]){
 // sclera and two lid surfaces share a mobile wet line
 function eye(u){let a=u*2-1,x=s*(32+15.5*a),w=Math.pow(max(.0001,1-a*a),.72),y=-.75+a*.6;return [x,y,w,a]}
 function orbit(x,y){let a=abs(x)-32;return 86.2-.27*a-.018*a*a-.031*y*y}
 patch(38,14,(u,v)=>{let [x,y,w]=eye(u);y+=(-3.2+7.9*v)*w;return [x,y,orbit(x,y),[.49,.384,.324],1,(.29-v)*7.91*w,0,0,.39+.58*sin(PI*v)]},s)
 for(let h of [-1,1])patch(38,15,(u,v)=>{let [x,y,w,a]=eye(u);let y0=y+(h>0?4.7:-3.2)*w;y=y0+h*v*(1.5+10.2*w);let roll=sin(PI*v),upper=h>0
 let d=mix(orbit(x,y0)+.25,D(x,y)-.45,v)+w*(roll*(upper?1.7:1.4)-G(v-.64,.12)*.55);let ao=(upper?.77:.9)-.24*G(v-.65,.095)-.17*G(v,.16)
 return [x,y,d,shade([.56,.26,.154],ao),0,(upper?-5.68:2.31)*w*(1-v),0]},s*h)
 patch(36,4,(u,v)=>{let [x,y,w]=eye(u);y+=4.7*w;return [x,y+v*w*1.3,orbit(x,y)+.72,[.035,.014,.009],3,-5.68*w,0]},s)
 // dense lifted inner brows, taper through the temples
 patch(44,9,(u,v)=>{let x=s*(8+54*u),w=Math.pow(sin(u*PI),.43),y=10+6.8*sin(PI*u)-3*u+(v-.5)*(10-6*u)*w+1.3*s*w+.38*sin(89*u)
 return [x,y,D(x,y)+.48+1.55*w*sin(PI*v),shade([.038,.017,.009],.65+.58*v+.32*cos(114*u+v*4)),2,0,0,u,v]},s)
 patch(21,9,(u,v)=>{let a=2*u-1,x=s*(10.9+5.8*a),y=-43+.9*a+(v-.5)*4*sqrt(max(0,1-a*a));return [x,y,D(x,y)+.48,[.05,.013,.008],3]},s)
 // pinna, concha and rolled helix
 patch(42,20,(u,r)=>{let t=2*PI*u,x=s*(79+10*cos(t)*r+3*r*sin(t)),y=-18+30*sin(t)*r,z=3-4*r*sin(t)-10*r*cos(t)+5*G(r-.82,.12)+3*G(r-.47,.13)-6*G(r-1,.1);return [x,y,z,shade([.59,.245,.136],.53+.44*r+.19*G(r-.82,.11))]},-s)
 patch(42,7,(u,r)=>{let t=2*PI*u;return [s*(79+10*cos(t)*r+3*r*sin(t)),-18+30*sin(t)*r,3-4*r*sin(t)-10*r*cos(t)-10+4*r*r,shade(skin,.75)]},s)
 }
 // Cupid's bow, articulated vermilion, oral shadow and incisal edge
 function mouth(u){let x=(u*2-1)*30,w=1-x*x/900,y=-74+1.2*w+.6*G(abs(x)-8,5)+1.8*x/30;return [x,y,w]}
 for(let h of [-1,1])patch(55,12,(u,v)=>{let [x,y,w]=mouth(u),upper=h>0;y+=h*(.43+w*v*(upper?4.5+1.2*G(abs(x)-7,5):7.4));return [x,y,D(x,y)+w*((upper?4:4.7)*sin(PI*(.21+.79*v))+1.35*(1-v))-.05,shade(upper?[.458,.187,.118]:[.559,.213,.152],.48+.59*sin(v*2.2)),3,0,upper?-.15:10]},h)
 patch(55,10,(u,v)=>{let [x,y,w]=mouth(u);return [x,y+(v-.5)*2,D(x,y)+w*1.76+.05,[.043,.006,.004],3,0,mix(10,-.14,v)]})
 patch(42,4,(u,v)=>{let [x,y,w]=mouth(.19+.62*u);return [x,y,D(x,y)+1.88*w,shade([.56,.431,.32],.84+.12*cos(10*PI*u)),3,0,(1-v)*3.2]})
 // combed side part; the swept mass returns into the crown, temple points and nape
 const line=[[0,52],[.32,51],[.65,54],[.92,49],[1.13,40],[1.22,18],[1.3,-24],[1.41,-23],[1.51,8],[1.72,6],[2,-37],[2.44,-57],[PI,-61]]
 patch(178,66,(u,v)=>{let t=(2*u-1)*PI,base=curve(line,abs(t),1)+1.7*sin(121*t),part=G(t+.64,.065),sweep=G(t-.13,.79),w=sin(v*PI),a=t+.74*w*sweep-.13*w*sin(t),y=mix(base,108.99,sin(v*PI*.5)),[x,,d]=hull(a,y)
 let comb=.7*cos(t*43+v*5)+.28*cos(t*112+v*13),r=(6.5+8.3*sweep+comb-3.9*part)*clip(v*12)*cos(v*PI*.5)-.45*(1-v)
 return [x+sin(a)*r,y+clip(v*11)*(9*v+w*(10*sweep+comb-4*part)),d+cos(a)*r,shade([.016,.008,.004],1+.22*comb-.7*part+.19*sweep),2,0,0,t,v]
 })
}
