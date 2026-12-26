// San Monique • millimetres from the eye plane, D forward
export const schema={era:"u8",blink:'f32',look:'f32',brow:'f32',speech:'f32',smirk:'f32'},local=true,pointerEvents='none'
export const attributes={scNormal:'float32x3',scPigment:'float32x4',scPose:'float32x4'}
export const textures={clubPortrait:{source:'cdn/image-u0alulg3h.webp'}}
export const shader=`
struct VertexOutput{at:vec3f,n:vec3f,p:vec3f,dye:vec4f,uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let p=v.at*1000.;var q=p;let a=abs(p.x);let w=v.scPose;let front=smoothstep(24.,65.,-p.z);
 let brow=mayfair_brow(k)*select(1.,10.,p.x>0.)*front*exp(-pow(abs((a-33.)/27.),2.)-pow(abs((p.y-17.)/12.),2.));
 let jaw=mayfair_speech(k)*smoothstep(51.,78.,-p.y)*smoothstep(-20.,80.,-p.z);
 let grin=mayfair_smirk(k)*front*exp(-pow(abs((a-29.)/16.),2.)-pow(abs((p.y+72.)/18.),2.))*select(.28,1.,p.x>0.);
 let seal=mix(1.,max(.0,1.-a*a/900.),smoothstep(56.,69.,-p.y)*(1.-smoothstep(77.,100.,-p.y)));
 q.y+=min(p.y,0.)*.064;q.y+=w.x*mayfair_blink(k)+brow+6.*grin-jaw*w.y*seal;
 q.z+=jaw*w.y*seal*.22;q.x+=sign(p.x)*grin*3.;
 if(mayfair_era(k)==14.&&v.scPigment.w==2.&&p.y>30.){q.y-=smoothstep(38.,79.,-p.z)*(1.-smoothstep(77.,108.,p.y))*(21.+3.*sin(p.x*2.));q.z-=6.*smoothstep(40.,82.,-p.z);}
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
 let d=vec2f(p.x-sign(p.x)*32.-mayfair_look(c.thing)*4.3,p.y-.14);let r=length(d);let gold=.5+.5*sin(atan2(d.y,d.x)*34.);
 let iris=vec3f(.013,.006,.004)+vec3f(.14,.265,.33)*smoothstep(2.1,3.2,r)*(1.-smoothstep(4.7,5.7,r))*(.62+gold*.38);
 rgb=mix(iris,rgb,smoothstep(6.,6.4,r))*c.uv.y;glow=rgb*.13+vec3f(1.09)*exp(-dot(d-vec2f(1.9,1.8),d-vec2f(1.9,1.8))*1.82);rough=.29;
 }else if(kind<2.5){let strand=sin(c.uv.x*458.+2.*sin(c.uv.y*12.));rgb*=1.+focus*(.26*strand+.36*(grain-.5));rough=.64+strand*.042*focus;}
 else{rough=.54;rgb*=1.+(grain-.5)*focus*.083;}
 if(kind<.5){
 let a=abs(p.x);let front=smoothstep(18.,75.,-p.z);let socket=exp(-pow(abs(a-31.)/23.,2.)-pow(abs(p.y-2.)/11.,2.));
 let naso=exp(-pow(abs(a-19.+.41*(p.y+43.))/3.6,2.)-pow(abs(p.y+61.)/18.,2.));
 let cheek=exp(-pow(abs(a-54.)/14.,2.)-pow(abs(p.y+53.)/25.,2.));let cleft=exp(-pow(abs(p.y+91.)/5.,2.)-pow(a/20.,2.));
 let shadow=clamp(1.-front*(.33*socket+.17*naso+.25*cheek+.22*cleft),.4,1.);
 let detailSkin=.74*(.07*(grain-.5))*smoothstep(55.,80.,-p.z);rough+=detailSkin*.18;
 let fold=exp(-pow(abs(p.y+10.8-.009*(a-31.)*(a-31.))/1.5,2.)-pow(abs(a-33.)/17.,2.));
 let refUV=vec2f(334.-p.x*1.056+min(0.,p.z+93.)*.16,164.-p.y*1.09)/vec2f(675.,505.);
 let refTone=dot(clubPortrait(refUV).rgb,vec3f(.31,.55,.14));
 let zone=front*(1.-smoothstep(47.,68.,a))*(1.-smoothstep(45.,59.,p.y))*smoothstep(-115.,-96.,p.y)*smoothstep(3.,9.,abs(p.y)+max(0.,15.-a));
 rgb*=mix(1.,clamp(.52+refTone*2.15,.57,1.33),zone*.78);
 rgb*=vec3f(.731,.593,.623)*(1.+detailSkin-.18*fold*front)*shadow*(.84+.22*clamp(n.y-.52*n.x,-1.,1.));glow*=.47;
 }else if(kind<1.5){glow*=.64*(1.-mayfair_blink(c.thing));rgb*=.78;}else if(kind<2.5){rgb*=vec3f(.78,.77,.7);}else{rgb*=.73;}
 if(mayfair_era(c.thing)==18.){
 if(kind==2.){let silver=smoothstep(49.,76.,abs(p.x))*(1.-smoothstep(32.,90.,p.y));rgb+=vec3f(.78,.76,.75)*(.019+silver*.21)*(.7+.3*grain);}
 if(kind==0.){let lines=sin(.91*p.y+.7*sin(p.x*.12));rgb*=1.-(.13+.15*lines)*smoothstep(19.,32.,p.y)*smoothstep(45.,85.,-p.z)-.24*exp(-pow(abs(p.y+11.)/4.,2.))*smoothstep(25.,42.,abs(p.x));}}
 if(mayfair_era(c.thing)==38.){let x=abs(p.x);if(kind==0.){let base=smoothstep(-15.,47.,-p.z);rgb=mix(rgb,vec3f(.89,.864,.83)*(.86+.1*grain),base);rough=.94;let tear=abs(p.x+32.-.23*p.y);if(p.z< -43.&&((tear<3.5+.067*p.y&&p.y<0.&&p.y> -41.)||length(vec2f(tear,p.y+42.))<3.5||length(vec2f(x-32.,p.y*2.))<18.)){rgb=vec3f(.009);}if(p.z< -50.&&x<38.&&abs(p.y+72.+.008*x*x)<13.-.2*x){rgb=vec3f(.49,.005,.013);}}if(kind==2.&&p.y<26.&&p.z< -40.){rgb=vec3f(.004);}if(kind==3.&&p.y< -60.){rgb*=vec3f(1.5,.14,.17);}}
 return Lit(rgb,c.at,n,rough,0.,glow);
}`
const {cos,sin,sqrt,abs,exp,PI,min,max}=Math
const G=(x,r)=>exp(-x*x/(r*r)),mix=(a,b,f)=>a+(b-a)*f,clip=x=>min(1,max(0,x)),skin=[.622,.318,.188],shade=(c,k)=>[c[0]*k,c[1]*k,c[2]*k]
function curve(rows,y,i){let j=0;while(j+2<rows.length&&rows[j+1][0]<y)j++
 let a=rows[max(0,j-1)],b=rows[j],c=rows[j+1],d=rows[min(rows.length-1,j+2)],h=c[0]-b[0],s=clip((y-b[0])/h);return mix(b[i],c[i],s*s*(3-2*s))+s*(1-s)*h*((1-s)*(c[i]-a[i])/(c[0]-a[0])-s*(d[i]-b[i])/(d[0]-b[0]))}
// mandibular angle, malar arch, temples, occiput
const skull=[[-120,1,75,-74],[-118,19,92,-46],[-113,34,97,0],[-104,47,100,28],[-91,58,95,48],[-74,63,94,67],[-52,68,94,86],[-28,73,91,98],[-10,73,87,104],[4,76,88,106],[18,77,93,106],[38,78,91,102],[63,74,84,92],[83,64,69,77],[98,44,47,55],[106,23,23,31],[109,.1,-4,4]]
const ridge=[[-57,0,10],[-50,3,9],[-46,16,10],[-42,29,12],[-36,29,11],[-30,26,12],[-19,25,11],[-7,17,10],[6,9,9],[16,4,10],[31,0,11]]
function relief(x,y){let a=abs(x),f=(X,Y,w,h)=>G(a-X,w)*G(y-Y,h)
 return curve(ridge,y,1)*G(a,curve(ridge,y,2))+12*f(13,-41,6.6,6.6)-2*f(19,-44,3,7)
 +8.3*f(29,12,24,8)-7*f(32,0,18,10)-2*f(18,-8,8,12)+7.2*f(44,-21,19,16)-5.1*f(50,-49,11,21)
 +3*f(20,-60,19,16)-2.2*f(18-.43*(y+43),-61,3.1,16)+1.3*f(5,-56,3,9)-1.3*f(0,-55,4,9)
 -2.6*f(30,-77,5,5)-2.4*f(0,-91,18,5)+2*f(12,-104,15,14)-1.2*f(0,-104,5,10)-1.4*f(6,22,2,9)
}
function hull(t,y){let w=curve(skull,y,1),d=curve(skull,y,2),b=curve(skull,y,3),x=sin(t)*w,c=cos(t),z=(d-b+(d+b)*c)*.5
 if(c>0){let box=clip((y+120)/26)*clip((75-y)/39);z+=box*47*c*(1-c*c)*(.53+.47*G(y+56,62))+relief(x,y)*clip(c*2)}return [x,y,z]}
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
 for(let side of [-1,1])patch(100,145,(u,v)=>{
 let t=side*(u<.74?u*1.24/.74:1.24+(u-.74)*(PI-1.24)/.26),[x,y,d]=hull(t,-120+229*v),a=abs(x),f=(X,Y,w,h)=>G(a-X,w)*G(y-Y,h)*clip(d/50)
 let ao=1-.4*f(30,2,23,14)-.28*f(10,-46,11,6)-.19*f(1,-90,20,6)-.16*f(30,-77,6,5)-.13*f(18-.43*(y+43),-61,3,16)-.11*f(54,-59,13,24)-.08*f(0,40+2*cos(a*.12),35,1.2)-.09*f(7,22,2,8)
 let flush=f(43,-28,23,16)+f(8,-38,19,11);return [x,y,d,shade([skin[0]+.04*flush,skin[1]-.028*flush,skin[2]-.025*flush],ao)]
 },side)
 for(let s of [-1,1]){
 // sclera and two lid surfaces share a mobile wet line
 function eye(u){let a=u*2-1,x=s*(32+15*a),w=Math.pow(max(.0001,1-a*a),.72),y=-.85+a*.36;return [x,y,w,a]}
 function orbit(x,y){let a=abs(x)-32;return 85.7-.32*a-.018*a*a-.031*y*y}
 patch(38,14,(u,v)=>{let [x,y,w]=eye(u);y+=(-3.2+7.9*v)*w;return [x,y,orbit(x,y),[.35,.281,.245],1,(.29-v)*7.91*w,0,0,.39+.58*sin(PI*v)]},s)
 for(let h of [-1,1])patch(38,15,(u,v)=>{let [x,y,w,a]=eye(u);let y0=y+(h>0?4.7:-3.2)*w;y=y0+h*v*(1.5+10.2*w);let roll=sin(PI*v),upper=h>0
 let d=mix(orbit(x,y0)+.25,D(x,y)-.45,v)+w*(roll*(upper?3.3:1.7)-G(v-.64,.12)*.55);let ao=(upper?.77:.9)-.24*G(v-.65,.095)-.17*G(v,.16)
 return [x,y,d,shade([.56,.26,.154],ao),0,(upper?-5.68:2.31)*w*(1-v),0]},s*h)
 patch(36,4,(u,v)=>{let [x,y,w]=eye(u);y+=4.7*w;return [x,y+v*w*1.3,orbit(x,y)+.72,[.035,.014,.009],3,-5.68*w,0]},s)
 // dense lifted inner brows, taper through the temples
 patch(44,9,(u,v)=>{let x=s*(8+54*u),w=Math.pow(sin(u*PI),.43),y=10.2+4.7*sin(PI*u)-2.1*u*u+(v-.5)*(6-2*u)*w+1.7*s*w+.5*sin(89*u+v*4)+.31*sin(181*u)
 return [x,y,D(x,y)+.48+1.55*w*sin(PI*v),shade([.106,.064,.036],.65+.58*v+.32*cos(114*u+v*4)),2,0,0,u,v]},s)
 patch(21,9,(u,v)=>{let a=2*u-1,x=s*(10.1+5.2*a),y=-43+2*a-1.5*a*a+(v-.5)*4*sqrt(max(0,1-a*a));return [x,y,D(x,y)+.48,[.05,.013,.008],3]},s)
 // pinna, concha and rolled helix
 patch(42,20,(u,r)=>{let t=2*PI*u,x=s*(79+13*cos(t)*r+4*r*sin(t)),y=-9+32*sin(t)*r,z=10-4*r*sin(t)-10*r*cos(t)+5*G(r-.82,.12)+3*G(r-.47,.13)-6*G(r-1,.1);return [x,y,z,shade([.59,.245,.136],.53+.44*r+.19*G(r-.82,.11))]},-s)
 patch(42,7,(u,r)=>{let t=2*PI*u;return [s*(79+13*cos(t)*r+4*r*sin(t)),-9+32*sin(t)*r,10-4*r*sin(t)-10*r*cos(t)-10+4*r*r,shade(skin,.75)]},s)
 }
 // Cupid's bow, articulated vermilion, oral shadow and incisal edge
 function mouth(u){let x=(u*2-1)*30,w=1-x*x/900,y=-72-2*w+.38*G(abs(x)-8,5)+.76*x/30;return [x,y,w]}
 for(let h of [-1,1])patch(55,12,(u,v)=>{let [x,y,w]=mouth(u),upper=h>0;y+=h*(.43+w*v*(upper?4.8+1.1*G(abs(x)-7,5):7.4));return [x,y,D(x,y)+w*((upper?4:4.7)*sin(PI*(.21+.79*v))+1.35*(1-v))-.05,shade(upper?[.325,.105,.081]:[.471,.166,.136],.48+.59*sin(v*2.2)),3,0,upper?-.15:10]},h)
 patch(55,10,(u,v)=>{let [x,y,w]=mouth(u);return [x,y+(v-.5)*2,D(x,y)+w*1.76+.05,[.043,.006,.004],3,0,mix(10,-.14,v)]})
 patch(42,4,(u,v)=>{let [x,y,w]=mouth(.19+.62*u);return [x,y,D(x,y)+1.88*w,shade([.56,.431,.32],.84+.12*cos(10*PI*u)),3,0,(1-v)*3.2]})
 // combed side part; the swept mass returns into the crown, temple points and nape
 const line=[[0,67],[.32,68],[.65,65],[.92,52],[1.13,40],[1.22,18],[1.3,-16],[1.41,-15],[1.51,8],[1.72,6],[2,-37],[2.44,-57],[PI,-61]]
 patch(178,66,(u,v)=>{let t=(2*u-1)*PI,base=curve(line,abs(t),1)+1.0*sin(121*t)+12*G(t+.46,.32)-8*G(t-.59,.58),part=G(t+.57,.071),sweep=G(t-.13,.79),w=sin(v*PI),a=t-.87*w*sweep-.13*w*sin(t),y=mix(base,108.99,sin(v*PI*.5)),[x,,d]=hull(a,y)
 let comb=.7*cos(t*78-v*7)+.28*cos(t*156-v*13),r=(6+6*sweep+2*sin(21*t-6*v)+comb-2.4*part)*clip(v*12)*cos(v*PI*.5)+1.05*(1-v)
 return [x+sin(a)*r,y+clip(v*11)*(8*v+w*(11*sweep+comb-4*part)+1.1*(1-v)),d+cos(a)*r,shade([.091,.052,.027],1+.37*comb-.7*part+.19*sweep),2,0,0,t,v]
 })
}
