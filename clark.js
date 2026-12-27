// In millimetres. Sculpt cheek, socket, muzzle and nasal planes on one continuous head.
export function clark(g,i,eyes=false){
const old=i>=5&&i<=7,comic=i<5,lit=i===2,open=[6,7,8,10].includes(i),skin=old?'#bf8669':comic?'#e2a07c':'#dc9f79',crease=old?'#945c4b':comic?'#754238':'#a56850',brow=old?'#63534c':comic?'#201320':'#482722',lip=old?'#9e5a50':'#ad6056',dark='#361b21',{sin,cos,exp,abs,sqrt,max,pow,PI}=Math
const profile=[[-125,1,86,86],[-122,24,100,54],[-115,42,106,27],[-103,old?53:65,106,-7],[-83,old?67:81,105,-43],[-62,old?76:80,104,-75],[-37,86,103,-97],[-21,90,103,-107],[1,88,103,-111],[30,91,104,-113],[62,89,100,-110],[88,81,91,-99],[113,61,67,-84],[129,33,40,-54],[136,1,-6,-6]]
function row(y){let n=1;while(n<profile.length-1&&profile[n][0]<y)n++;let a=profile[n-1],b=profile[n],t=(y-a[0])/(b[0]-a[0]);return [1,2,3].map(j=>a[j]+(b[j]-a[j])*t)}
function depth(x,y){let [w,f,h]=row(y),l=abs(x),q=max(0,1-(l/w)**2),d=open?(h+f)*.5+(f-h)*.5*pow(q,.43):h+(f-h)*pow(q,.36),p=(a,b,u,v)=>exp(-(((l-a)/u)**2+((y-b)/v)**2));return d+(i===0?7:0)+q*(
 10*p(38,9+.22*l,34,11)-10*p(36,-6,23,11)+6*p(10,6,12,20)+12*p(52,-29,26,16)-(old?9:5)*p(56,-57,18,21)+
 19*p(0,-22,10,30)+(old?28:23)*p(0,-43,12,11)+12*p(13,-48,7,7)-4*p(0,-59,5,6)+
 7*p(0,-69,36,21)+3*p(7,-71,18,4)+4*p(0,-81,19,5)-4*p(0,-91,22,5)+6*p(0,-107,25,10)-5*p(0,-110,4,6))}
function pt(x,y,z=0){return [x*.001,y*.001,-.001*(depth(x,y)+z)]}
function line(c,P,r){g.color(c).tube(P,r.map(v=>v*.001),8)}
function mark(c,s,A,r,z=.6){line(c,A.map(([x,y])=>pt(s*x,y,z)),r)}
function orb(c,x,y,d,a,b,h){g.color(c).sphere([x*.001,y*.001,-d*.001],[a*.001,b*.001,h*.001],24)}
g.save().scale(open?1.035:1,open?.905:1,open?.91:1).metalness(0).roughness(.64)
if(!eyes){function skull(a,y){if(!open){let x=Math.min(67,row(y)[0]*.97)*sin(a);return pt(x,y)}let [w,f,h]=row(y),x=w*sin(a);if(cos(a)>=0)return pt(x,y);return [x*.001,y*.001,-.001*((h+f)*.5+(f-h)*.5*cos(a))]}
g.color(skin).smooth().parametric((u,v)=>skull((u-.5)*(open?2:1)*PI,open?v*261-125:v*160-122),128,116)
if(open){
function lock(a,v,extra=0){let c=cos(a),y0= c>0?18+49*c**1.35-9*exp(-((c-.65)**2)*43)+3*sin(a*6):18+78*c;
let y=y0+(136-y0)*v,angle=a+.23*sin(v*PI),[x,h,z]=skull(angle,y),weight=Math.min(1,v*12),r=(.003+weight*(.005+.002*cos(38*a)+.001*sin(73*a))+extra)*sqrt(1-v);return [x+r*sin(angle),h+(.004+.009*weight)*v+.004*weight+extra,z-r*cos(angle)]}
g.color(old?'#98999c':i===10?'#70432c':'#201815').roughness(.57).parametric((u,v)=>lock((u-.5)*2*PI,v),180,36)
for(let j=0;j<96;j++){let a=j*2*PI/96;line(old?(j%3?'#bbbabc':'#808183'):i===10?(j%3?'#885838':'#553124'):(j%3?'#33241f':'#191412'),Array.from({length:17},(_,n)=>lock(a,n*.061,.0006)),Array.from({length:17},(_,n)=>.15+1.45*sin(n*PI/16)))}
}
for(let s of [-1,1]){
 if(open){orb(skin,s*89,-16,-2,14,30,17);orb(crease,s*96,-13,8,6,17,9);line(skin,[[s*.091,.008,-.015],[s*.101,.006,-.01],[s*.102,-.013,-.009],[s*.096,-.036,-.011]],[2,4,3,2]);}
 mark(brow,s,[[9,6],[17,7],[32,11],[49,16],[63,14],[71,9]],[1,4,old?5:4,4,2.6,.4],1.8)
 mark(crease,s,[[4,14],[7,24],[6,34]],[.3,1,.1]);mark(crease,s,[[16,-14],[28,-18],[42,-19],[56,-15]],[.2,old?1.3:.65,.75,.15]);
 mark(dark,s,[[5,-52],[10,-51],[14,-50],[17,-51]],[.4,1.6,1.3,.15]);mark(crease,s,[[17,-47],[19,-54],[26,-60],[32,-71],[34,-82],[32,-90]],[.2,.8,old?1.45:.5,old?1.25:.35,.6,.1]);
 mark(lip,s,[[0,-73],[6,-72],[14,-73],[23,-72],[27,-72]],[1.7,2.4,2,1,.2],.6);mark(lip,s,[[0,-80],[9,-80],[17,-79],[24,-74]],[2.6,2.2,1.5,.2],.6);mark(dark,s,[[0,-76],[6,-75.5],[15,-76],[23,-74],[28,-73]],[1.1,1.2,1,1.2,.3],1.6)
 mark(crease,s,[[0,-89],[9,-89],[17,-87]],[.85,.7,.1]);if(old){for(let j=0;j<3;j++){mark(crease,s,[[51,-7],[60,-7-j*2],[69,-4-j*5]],[.1,.75,.1]);mark('#a66b51',s,[[0,32+j*9],[18,33+j*9],[34,36+j*9],[54,35+j*9]],[.55,.7,.65,.05])}mark(crease,s,[[25,-84],[31,-91],[32,-102]],[.1,.9,.1])}
}}
else for(let s of [-1,1]){
 let point=(u,v)=>{let x=17+36*u,y=-8+u*3+sin(PI*u)*(v*11-5);return pt(x*s,y,1.5+sin(PI*u)*(4+sin(v*PI)*2))};g.save().roughness(.25);if(lit)g.emissive('#38e8ff',3);g.color(lit?'#38e8ff':'#c4b9ad').parametric(point,28,8)
 let D=depth(34,-6)+7;if(!lit){orb(comic?'#465370':'#427596',s*34,-6,D,6.3,5.4,2);orb('#10101b',s*34,-6,D+2,3,3,1);orb('#ffffff',s*34-1.6,-4,D+3,1.35,1.2,.7)}g.restore();for(let v of [0,1])line(v?dark:crease,[0,.2,.4,.6,.8,1].map(u=>point(u,v)),v?[.5,1.1,1.4,1.4,1.3,.4]:[.3,.8,.85,.8,.5,.3])
}g.restore()}
