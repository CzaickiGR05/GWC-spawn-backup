// millimetres, origin between pupils. One skin from chin to crown, including alae and orbital folds.
const {sin,cos,exp,abs,sqrt,max,min,PI,pow}=Math
const rows=[[-133,0,2,91],[-130,24,19,79],[-122,44,39,65],[-109,61,60,45],[-90,73,79,23],[-68,76,89,12],[-47,78,94,5],[-23,84,101,0],[0,85,102,-2],[26,84,106,-2],[58,85,106,-3],[79,83,101,-5],[96,76,91,-7],[113,61,73,-8],[125,39,47,-8],[131,18,22,-8],[133,0,0,-8]]
function shape(y){let i=0;while(i<rows.length-2&&rows[i+1][0]<y)i++;let a=rows[max(0,i-1)],b=rows[i],c=rows[i+1],d=rows[min(rows.length-1,i+2)],t=(y-b[0])/(c[0]-b[0]);return [1,2,3].map(j=>b[j]+.5*t*(c[j]-a[j]+t*(2*a[j]-5*b[j]+4*c[j]-d[j]+t*(3*(b[j]-c[j])+d[j]-a[j]))))}
function G(x,y){return exp(-x*x-y*y)}
function depth(x,y,row=shape(y)){
 let [w,r,z]=row,X=abs(x),a=max(0,1-(x/max(.001,w))**2),b=(u,v,l,h)=>G((X-u)/l,(y-v)/h),q=(X-37)/18
 return z+r*sqrt(a)+a*(
  10*b(57,-23,24,19)+5*b(58,9,22,32)-5*b(54,-48,18,19)
 +10*b(33,16+.16*(X-33),30,10)-10*b(37,0,21,11)-2*b(35,-11,23,3)+3*b(36,-8,18,4)
 +3*b(7,17,5,15)-2*b(4,23,1.7,9)
 +14*b(0,-21,11,32)+8*b(0,-36,17,21)+14*b(0,-45,16,12)+5*b(0,-53,6,6)
 +17*b(17,-48,10,9)-6*b(15,-53,6,3)-2*b(26,-49,3,9)
 +15*b(0,-73,46,27)+3*b(6,-66,4,10)-2*b(0,-66,3,6)
 -1.9*b(26-.42*(y+50),-66,3.5,18)-3*b(31,-87,6,6)
 +4*b(10,-80,17,6)+6*b(0,-94,21,7)-4*b(0,-103,22,5)+7*b(0,-115,28,10)+5*b(51,-83,20,22))
}
export function detective(g,n){
 g.save().scale(.001,.001,.001).smooth().roughness(.57)
 let skin='#935e43',shade='#623932',dark='#34201f';function patch(c,F,u=36,v=8){g.color(c).parametric(F,u,v)}
 if(n===2){patch(skin,(u,v)=>{let y=-133+266*v,row=shape(y),[w,r,z]=row,t=(u-.5)*2*PI,x=w*sin(t);return [x,y,cos(t)>0?-depth(x,y,row):r*-cos(t)-z]},164,156)
 for(let s of [-1,1]){
 // ear helix, concha and tragus
 g.color(skin).sphere([s*86,-2,2],[14,31,17],26);g.color(shade).sphere([s*91,0,-9],[7,19,5],22)
 g.color(skin).tube([[84,13,-11],[87,24,-12],[93,23,-10],[97,17,-8],[98,6,-6],[94,-12,-9],[88,-21,-9]].map(([x,y,z])=>[x*s,y,z]),[2,3,3,2,2,2,3],10)
 g.sphere([87*s,-5,-13],[3,6,4],14)
 patch('#281718',(u,v)=>{let x=15+6*cos(PI*2*u)*v,y=-53+2.25*sin(PI*2*u)*v+.1*(x-15);return [s*x,y,-depth(x,y)-1.1]},24,5)
 patch('#251919',(u,v)=>{let x=11+55*u,y=10+10*sin(2.5*u)-6*u**6+(v-.45)*(9-7*u**3)*min(1,u*7)+.29*sin(113*u);return [x*s,y,-depth(x,y)-.55-1.3*sin(PI*v)]},70,6)
 patch(shade,(u,v)=>{let x=19+37*u,y=1+7*sin(PI*u)**.7+u*3+v*1.25;return [s*x,y,-depth(x,y)-.4]})
 }
 }
 if(n===4||n===5)for(let s of [-1,1]){
 function eye(u,v,roll=0){let x=21+32*u,k=sin(PI*u)**.74,y=-2+3*u+k*(9.1*v-4.7)+roll*k;return [s*x,y,-depth(x,y)-.7-k*(3+1.2*sin(PI*v))]}
 patch('#b09b85',eye,50,16)
 for(let a of [0,1]){patch(a?shade:skin,(u,v)=>{let p=eye(u,a,(a?4:-4)*v);p[2]-=1.8*sin(PI*v);return p});patch(a?'#231718':shade,(u,v)=>{let p=eye(u,a,(a?1.6:-.7)*v);p[2]-=.6;return p})}
 }
 if(n===2||n===3){let low=n===3;patch(low?'#9a5649':'#713931',(u,v)=>{let x=64*u-32,k=sin(PI*u),y=-84-.5*(x/30)**2-1.4*G(x/9,0)+(low?-11*k**.72:9*k+2*G((abs(x)-8)/6,0))*v;return [x,y,-depth(x,y)-.85-k*(1.9+2.3*sin(PI*v))]},66,12)
 if(!low)patch('#31191b',(u,v)=>{let x=64*u-32,y=-84-.5*(x/30)**2-1.4*G(x/9,0)-2*v*sin(u*PI);return [x,y,-depth(x,y)-1.55-2.9*sin(u*PI)]},64,4)
 }
 g.restore()
}
// Clipped coils, razor line, stubble and skin tone are object-space material, no image input.
export const complexion=`
let p=c.local*1000.;let x=abs(p.x);let y=p.y;
let grain=fract(52.982*fract(dot(p,vec3f(.389,.213,.163))));
if(bit==2.){
 let a=abs(atan2(p.x,-p.z));let edge=71.-39.*smoothstep(.73,.91,a)-22.*smoothstep(.92,1.18,a)-45.*smoothstep(1.6,2.45,a);
 let hair=smoothstep(edge-.75,edge+.5,y+grain*1.4)*select(1.,0.,x>84.&&y<30.);
 let wave=sin(.71*y+.17*length(p.xz+vec2f(12.,25.))+sin(.14*p.x)+sin(.13*p.z));
 let fade=mix(smoothstep(-3.,72.,y+grain*12.),1.,1.-smoothstep(.78,1.24,a));
 let eyeShade=exp(-dot((vec2f(x-37.,y-2.)/vec2f(26.,15.)),(vec2f(x-37.,y-2.)/vec2f(26.,15.))));
 let beard=smoothstep(53.,69.,-y)*(1.-smoothstep(26.,55.,x))+smoothstep(85.,114.,-y);
 let orbital=length(vec2f((x-37.)*.65,y+1.));
 let lipShadow=length(vec2f(x*.49,y+65.));
 let pores=fract(sin(dot(floor(p*1.84),vec3f(92.,31.,65.)))*617.);
 let jaw=smoothstep(49.,81.,-y+0.61*x)*smoothstep(15.,65.,-p.z);
 s.color*=1.-step(p.z,-55.)*(.28*(1.-smoothstep(5.,21.,orbital))+.26*(1.-smoothstep(5.,16.,lipShadow))+.24*(1.-smoothstep(1.,10.,length(vec2f(x*.54,y+101.)))));
 s.color*=1.-.22*jaw*(1.-pores)+.16*(grain-.5)-.49*eyeShade*step(p.z,-50.)-.16*min(1.,beard)*(.5+grain);
 s.color=mix(s.color,vec3f(.009,.007,.007)*(.44+1.8*pores+.31*wave),hair*fade);
 s.roughness=mix(.48+.09*pores,.88,hair*fade);
}else if((bit==4.||bit==5.)&&s.color.r>.32){let d=length(vec2f(x-36.,y-.6));s.color=mix(vec3f(.015,.009,.008),s.color,smoothstep(6.,6.5,d));if(d<5.4){s.color=vec3f(.072,.061,.035)*(.64+grain)*smoothstep(2.2,3.,d);}
 if(length(vec2f(p.x-sign(p.x)*36.+1.8,y-2.))<1.14){s.emissive+=vec3f(.86);}s.roughness=.23;}
`
