// In millimetres. Sculpt cheek, socket, muzzle and nasal planes on one continuous head.
export function clark(g,i,eyes=false){
const old=i>=5&&i<=7,comic=i<5,lit=i===2,open=[6,7,8,10].includes(i),skin=old?'#bf8669':comic?'#e2a07c':'#dc9f79',crease=old?'#945c4b':comic?'#754238':'#a56850',brow=old?'#63534c':comic?'#201320':'#482722',lip=old?'#9e5a50':'#ad6056',dark='#361b21',{sin,cos,exp,abs,sqrt,max,pow,PI}=Math
const profile=[[-125,1,89,89],[-123,18,103,60],[-119,35,108,41],[-113,51,108,17],[-105,62,106,-5],[-96,68,104,-18],[-78,72,104,-53],[-57,76,104,-79],[-33,84,104,-98],[-16,87,104,-106],[1,85,103,-110],[32,88,105,-112],[65,86,101,-109],[90,78,89,-99],[112,60,67,-83],[129,33,40,-54],[136,1,-6,-6]]
function row(y){let n=1;while(n<profile.length-1&&profile[n][0]<y)n++;let a=profile[n-1],b=profile[n],t=(y-a[0])/(b[0]-a[0]);return [1,2,3].map(j=>a[j]+(b[j]-a[j])*t)}
function depth(x,y){let [w,f,h]=row(y),l=abs(x),q=max(0,1-(l/w)**2),d=open?(h+f)*.5+(f-h)*.5*pow(q,.43):h+(f-h)*pow(q,.36),p=(a,b,u,v)=>exp(-(((l-a)/u)**2+((y-b)/v)**2));return d+(i===0?7:0)+q*(
 8*p(35,12,32,10)-8*p(35,-4,21,10)+5*p(9,7,14,17)+11*p(48,-25,24,16)-6*p(57,-52,17,20)+
 18*p(0,-17,10,30)+22*p(0,-34,11,10)+11*p(12,-38,7,6)-3*p(0,-49,4,7)+
 8*p(0,-60,33,22)+3*p(7,-61,18,5)+5*p(0,-70,19,6)-4*p(0,-80,22,6)+8*p(0,-102,29,14)-2*p(0,-104,4,7))}
function pt(x,y,z=0){return [x*.001,y*.001,-.001*(depth(x,y)+z)]}
function line(c,P,r){g.color(c).tube(P,r.map(v=>v*.001),8)}
function mark(c,s,A,r,z=.6){line(c,A.map(([x,y])=>pt(s*x,y,z)),r)}
function orb(c,x,y,d,a,b,h){g.color(c).sphere([x*.001,y*.001,-d*.001],[a*.001,b*.001,h*.001],24)}
g.save().scale(open?.976:1,open?.956:1,open?.91:1).metalness(0).roughness(.64)
if(!eyes){function skull(a,y){if(!open){let x=Math.min(67,row(y)[0]*.97)*sin(a);return pt(x,y)}let [w,f,h]=row(y),x=w*sin(a);if(cos(a)>=0)return pt(x,y);return [x*.001,y*.001,-.001*((h+f)*.5+(f-h)*.5*cos(a))]}
g.color(skin).smooth().parametric((u,v)=>skull((u-.5)*(open?2:1)*PI,open?v*261-125:v*160-122),128,116)
if(open){
function lock(a,v,extra=0){let c=cos(a),y0= c>0?16+61*c**.86-9*exp(-((c-.65)**2)*43)+3*sin(a*6):18+78*c;
let y=y0+(136-y0)*v,angle=a+.39*sin(v*PI),[x,h,z]=skull(angle,y),weight=Math.min(1,v*12),r=(.003+weight*(.006+.002*cos(26*a+3*v)+.0007*sin(73*a))+extra)*sqrt(1-v);return [x+r*sin(angle),h+(.004+.009*weight)*v+.004*weight+extra,z-r*cos(angle)]}
g.color(old?'#98999c':i===10?'#70432c':'#16121a').roughness(.57).parametric((u,v)=>lock((u-.5)*2*PI,v),180,36)
for(let j=0;j<96;j++){let a=j*2*PI/96;line(old?(j%3?'#bbbabc':'#808183'):i===10?(j%3?'#885838':'#553124'):(j%3?'#281b20':'#191412'),Array.from({length:17},(_,n)=>lock(a,n*.061,.0006)),Array.from({length:17},(_,n)=>.15+1.45*sin(n*PI/16)))}
}
for(let s of [-1,1]){
 if(open){orb(skin,s*87,-27,-2,12,27,17);orb(crease,s*92,-25,8,6,17,9);line(skin,[[s*.09,-.004,-.015],[s*.096,-.01,-.01],[s*.096,-.025,-.009],[s*.09,-.045,-.011]],[2,4,3,2]);}
 mark(brow,s,[[11,11],[18,12],[30,13],[43,14],[51,13],[59,10],[64,6]],[.5,3.5,3.9,3.4,2.7,1.6,.2],1.1)
 mark('#c18769',s,[[18,0],[24,4],[33,6],[43,5],[51,0]],[.2,.65,.8,.6,.2]);mark('#bc8067',s,[[20,-10],[31,-12],[41,-12],[49,-9]],[.1,.54,.47,.1]);
 mark('#623427',s,[[5,-42],[9,-40],[13,-40],[16,-42]],[.4,1.35,1.15,.15],1.1)
 mark('#d49a76',s,[[18,-39],[21,-45],[27,-52],[32,-62],[34,-68]],[.2,.45,.52,.42,.1]);
 const seam=u=>-65+.8*Math.sin(u*4)-.7*u
 for(let top of [false,true])g.color(top?'#b96a57':'#c67465').parametric((u,v)=>{let w=(1-u*u)**.8;return pt(s*u*29,seam(u)+w*v*(top?5+2*sin(8*u):-8),1.2+2*w*sin(v*PI))},32,8)
 line('#682e29',Array.from({length:16},(_,n)=>pt(s*29*n/15,seam(n/15),1.9)),Array.from({length:16},(_,n)=>.83-.65*(n/15)**4))
 mark('#bc8065',s,[[0,-79],[9,-79],[16,-78]],[.48,.42,.1]);
}}
else for(let s of [-1,1]){
 function eye(u,v){let x=18+32*u,y=-5+u+sin(PI*u)*(v*10-4);return pt(x*s,y,1.8+sin(PI*u)*(3+sin(v*PI)*1.6))}
 g.save().roughness(.29).color('#eee4df').parametric(eye,36,12)
 for(let [r,c,b] of [[5.65,'#172338',.4],[4.9,'#35638e',.8],[2.8,'#090d18',1.2]])g.color(c).parametric((u,v)=>{let x=cos(u*PI*2)*r*v/32+.5,y=sin(u*PI*2)*r*v/10+.54;let [a,h,z]=eye(x,Math.max(0,Math.min(1,y)));return [a,h,z-b*.001]},30,6)
 let [a,h,z]=eye(.45,.74);orb('#ffffff',a*1000,h*1000,-z*1000+1.6,1.1,1,.6);g.restore()
 for(let v of [0,1])line(v?'#48262a':'#b27762',Array.from({length:17},(_,n)=>eye(n/16,v)),Array.from({length:17},(_,n)=>.2+sin(n*PI/16)*(v?1:.5)))
}g.restore()}
