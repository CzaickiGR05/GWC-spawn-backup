// In millimetres. Sculpt cheek, socket, muzzle and nasal planes on one continuous head.
export function clark(g,i,eyes=false){
const old=i>=5&&i<=7,comic=i<5,lit=i===2,open=[6,7,8,10].includes(i),skin=old?'#bf8669':comic?'#e2a07c':'#a9755c',crease=old?'#945c4b':comic?'#754238':'#a56850',brow=old?'#63534c':comic?'#201320':'#482722',lip=old?'#9e5a50':'#ad6056',dark='#361b21',{sin,cos,exp,abs,sqrt,max,pow,PI}=Math
const profile=[[-125,1,89,89],[-123,18,103,60],[-119,35,108,41],[-113,47,108,17],[-105,57,106,-5],[-96,62,104,-18],[-78,68,104,-53],[-57,71,104,-79],[-33,77,104,-98],[-16,79,104,-106],[1,79,103,-110],[32,81,105,-112],[65,80,101,-109],[90,78,89,-99],[112,60,67,-83],[129,33,40,-54],[136,1,-6,-6]]
function row(y){let n=1;while(n<profile.length-1&&profile[n][0]<y)n++;let a=profile[n-1],b=profile[n],t=(y-a[0])/(b[0]-a[0]);return [1,2,3].map(j=>a[j]+(b[j]-a[j])*t)}
function depth(x,y){let [w,f,h]=row(y),l=abs(x),q=max(0,1-(l/w)**2),d=open?(h+f)*.5+(f-h)*.5*pow(q,.43):h+(f-h)*pow(q,.36),p=(a,b,u,v)=>exp(-(((l-a)/u)**2+((y-b)/v)**2));return d+(i===0?7:0)+q*(
 8*p(35,12,32,10)-8*p(35,-4,21,10)+5*p(9,7,14,17)+11*p(48,-25,24,16)-6*p(57,-52,17,20)+
 18*p(0,-19,11,31)+17*p(0,-39,12,10)+12*p(13,-44,8,7)-3*p(0,-49,4,7)+
 8*p(0,-69,33,22)+3*p(7,-70,18,5)+5*p(0,-80,19,6)-4*p(0,-89,22,6)+4*p(0,-109,29,14)-2*p(0,-104,4,7))}
function pt(x,y,z=0){return [x*.001,y*.001,-.001*(depth(x,y)+z)]}
function line(c,P,r){g.color(c).tube(P,r.map(v=>v*.001),8)}
function mark(c,s,A,r,z=.6){line(c,A.map(([x,y])=>pt(s*x,y,z)),r)}
function orb(c,x,y,d,a,b,h){g.color(c).sphere([x*.001,y*.001,-d*.001],[a*.001,b*.001,h*.001],24)}
g.save().scale(open?.976:1,open?.956:1,open?.91:1).metalness(0).roughness(.64)
if(!eyes){function skull(a,y){if(!open){let x=Math.min(67,row(y)[0]*.97)*sin(a);return pt(x,y)}let [w,f,h]=row(y),x=w*sin(a);if(cos(a)>=0)return pt(x,y);return [x*.001,y*.001,-.001*((h+f)*.5+(f-h)*.5*cos(a))]}
g.save().texture('features').color('#ffffff').smooth().parametric((u,v)=>{let [x,y,z]=skull((u-.5)*2*PI,v*261-125);return [x,y,z,.506-x/.202,.471-(y+.005)/.265]},168,144);g.restore()
if(open){
function lock(a,v,extra=0){let c=cos(a),y0= c>0?-32+100*c**.55-39*exp(-((c-.48)**2)*70)+5*sin(a*7):-32+41*c;
let y=y0+(136-y0)*v,angle=a+.61*sin(v*PI),[x,h,z]=skull(angle,y),weight=Math.min(1,v*12),r=(.003+weight*(.006+.002*cos(19*a+6*v+sin(10*a))+.0007*sin(73*a))+extra)*sqrt(1-v);return [x+r*sin(angle),h+(.004+.009*weight)*v+.004*weight+extra,z-r*cos(angle)]}
g.color(old?'#98999c':i===10?'#70432c':'#16121a').roughness(.57).parametric((u,v)=>lock((u-.5)*2*PI,v),180,36)
for(let j=0;j<96;j++){let a=j*2*PI/96;line(old?(j%3?'#bbbabc':'#808183'):i===10?(j%3?'#885838':'#553124'):(j%3?'#161721':'#0b0b13'),Array.from({length:17},(_,n)=>lock(a,n*.061,.0006)),Array.from({length:17},(_,n)=>.15+1.45*sin(n*PI/16)))}
}
for(let s of [-1,1]){
 if(open){orb(skin,s*81,-27,-2,12,27,17);orb(crease,s*88,-25,5,5,15,8);line(skin,[[s*.089,-.016,-.012],[s*.092,-.006,-.008],[s*.094,-.003,.004],[s*.094,-.011,.013],[s*.093,-.028,.011],[s*.09,-.043,.002]],[2,4,4,3,3,1]);}
 mark('#582e26',s,[[7,-47],[10,-46],[13,-46],[16,-48]],[.18,1,.9,.1],1)
}}
else for(let s of [-1,1]){
 function eye(u,v){let x=18+32*u,y=-5+u+sin(PI*u)*(v*8.6-3.7);return pt(x*s,y,1.8+sin(PI*u)*(1.5+sin(v*PI)*1.6))}
 g.save().roughness(.29).color('#776365').parametric(eye,36,12)
 for(let [r,c,b] of [[6.4,'#172338',.4],[5.65,'#1a3447',.8],[2.8,'#090d18',1.2]])g.color(c).parametric((u,v)=>{let x=cos(u*PI*2)*r*v/32+.5,y=sin(u*PI*2)*r*v/8.6+.56;let [a,h,z]=eye(x,Math.max(0,Math.min(1,y)));return [a,h,z-b*.001]},30,6)
 let [a,h,z]=eye(.45,.74);orb('#ffffff',a*1000,h*1000,-z*1000+1.6,.7,.6,.45);g.restore()
 mark("#794536",s,[[18,-5],[24,1],[34,4],[43,3],[51,-3]],[.1,.7,.8,.7,.15]);
 for(let v of [0,1])line(v?'#402228':'#b27762',Array.from({length:17},(_,n)=>eye(n/16,v)),Array.from({length:17},(_,n)=>.2+sin(n*PI/16)*(v?1.3:.8)))
}g.restore()}
