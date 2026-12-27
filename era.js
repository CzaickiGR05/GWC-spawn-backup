import {sample} from 'lib/curve'
// In millimetres. Sculpt cheek, socket, muzzle and nasal planes on one continuous head.
export function era(g,S,eyes=false){
const i=8,toon=S===9,ink=S>=5&&S<=9,king=S===7,blur=S===10;const old=i>=5&&i<=7,comic=i<5,lit=i===2,open=[6,7,8,10].includes(i),skin=old?'#bf8669':comic?'#e2a07c':ink?'#c38861':'#ac785e',crease=old?'#945c4b':comic?'#754238':'#a56850',brow=old?'#63534c':comic?'#201320':'#482722',lip=old?'#9e5a50':'#ad6056',dark='#361b21',{sin,cos,exp,abs,sqrt,max,pow,PI}=Math
// Independent millimetre sections, mandible through crown; nasal ridge, cheek relief, orbital recess and expression
const [width,front,nose,cheek,socket,smile,slant,curl]=({
2:[[1,18,35,47,57,62,68,71,77,79,79,81,80,78,60,33,1],[89,103,108,108,106,104,104,104,104,104,103,105,101,89,67,40,-6],18,8,10,-2,7,1],
4:[[1,19,31,42,54,65,69,70,79,81,79,78,79,71,57,25,1],[91,107,112,111,104,100,103,103,106,105,100,102,99,89,63,33,-8],21,14,12,1,1,1.18],
5:[[1,23,38,51,62,71,73,74,77,81,79,79,76,70,58,37,1],[91,104,110,111,107,104,106,105,104,105,100,105,98,91,70,35,-5],15,9,7,5,4,1.36],
6:[[1,22,41,56,65,70,74,78,81,83,84,84,79,64,44,23,1],[92,109,112,111,108,106,106,109,104,104,105,107,103,90,62,27,-7],18,5,6,2,5,.63],
7:[[1,27,41,56,69,76,78,79,82,85,82,84,78,71,58,32,1],[93,109,113,113,107,102,104,108,105,106,104,107,97,82,56,24,-6],23,13,14,-4,7,0],
8:[[1,17,30,39,49,60,67,70,77,81,78,76,75,73,52,28,1],[90,109,114,110,102,101,104,102,106,102,100,105,99,91,69,32,-6],17,12,10,-1,6,.95],
9:[[1,35,53,68,78,80,80,80,79,78,79,81,79,76,65,42,1],[96,114,115,115,113,108,107,106,105,103,102,105,102,91,79,45,-3],14,2,4,0,6,.94],
10:[[1,22,40,53,61,66,73,77,80,81,82,84,83,76,58,36,1],[91,105,109,108,105,103,106,106,108,106,102,104,102,96,71,34,-5],15,6,8,1,-1,0],
11:[[1,16,28,42,54,61,64,69,75,76,75,76,75,72,60,35,1],[92,108,114,112,105,102,105,104,103,104,100,104,101,87,65,36,-6],19,10,9,2,2,.82]
})[S]
const profile=[-125,-123,-119,-113,-105,-96,-78,-57,-33,-16,1,32,65,90,112,129,136].map((y,n)=>[y,width[n],front[n],[89,60,41,17,-5,-18,-53,-79,-98,-106,-110,-112,-109,-99,-83,-54,-6][n]])
function row(y){let n=1;while(n<profile.length-1&&profile[n][0]<y)n++;let a=profile[n-1],b=profile[n],t=(y-a[0])/(b[0]-a[0]);return [1,2,3].map(j=>a[j]+(b[j]-a[j])*t)}
function depth(x,y){let [w,f,h]=row(y),l=abs(x),q=max(0,1-(l/w)**2),d=open?(h+f)*.5+(f-h)*.5*pow(q,toon?.23:.43):h+(f-h)*pow(q,.36),p=(a,b,u,v)=>exp(-(((l-a)/u)**2+((y-b)/v)**2));return d+(i===0?7:0)+q*(
 6*p(35,12,32,10)-socket*p(35,-4,21,10)+5*p(9,7,14,17)+cheek*p(48,-25,24,16)-6*p(57,-52,17,20)+
 nose*p(0,-19,11,31)+17*p(0,-39,12,10)+12*p(13,-44,8,7)-3*p(0,-49,4,7)+
 8*p(0,-69,33,22)+3*p(7,-70,18,5)+5*p(0,-80,19,6)-4*p(0,-89,22,6)+4*p(0,-109,29,14)-2*p(0,-104,4,7))}
function pt(x,y,z=0){return [x*.001,y*.001,-.001*(depth(x,y)+z)]}
function line(c,P,r){g.color(c).tube(P,r.map(v=>v*.001),8)}
function mark(c,s,A,r,z=.6){line(c,A.map(([x,y])=>pt(s*x,y,z)),r)}
function orb(c,x,y,d,a,b,h){g.color(c).sphere([x*.001,y*.001,-d*.001],[a*.001,b*.001,h*.001],24)}
g.save().scale(open?.976:1,open?.956:1,open?.91:1).metalness(0).roughness(.64)
if(!eyes){function crown(y){return y-(blur?.16:S===6?.4:.29)*max(0,y-63)}
function skull(a,y){if(!open){let x=Math.min(67,row(y)[0]*.97)*sin(a);return pt(x,y)}let [w,f,h]=row(y),x=w*sin(a);if(cos(a)>=0)return pt(x,y);return [x*.001,y*.001,-.001*((h+f)*.5+(f-h)*.5*cos(a))]}
g.save().texture('features').color('#ffffff').smooth().parametric((u,v)=>{let [x,y,z]=skull((u-.5)*2*PI,v*261-125);return [x,crown(y*1000)*.001,z,.506-x/.202,.471-(y+.005)/.265]},168,144);g.restore()
if(open){
function lock(a,v){let c=cos(a),f=max(0,c),y0=-12+(king?94:blur?66:76)*Math.min(1,f*1.55)**1.4+min0(c)*65-24*exp(-((f-.19)**2)*210)+f*((S===8||S===2?8:3)*sin(a*9+S)-6*cos(5*a)+1.5*sin(23*a));
let y=y0+(136-y0)*v,angle=a+.24*sin(v*PI),[x,h,z]=skull(angle,y),weight=Math.min(1,v*13),r=(.002+weight*(.007+.002*cos(17*a+6*v+sin(10*a))+.0007*sin(67*a)))*sqrt(1-v);return [x+r*sin(angle),crown(h*1000+11*v+3*weight)*.001,z-r*cos(angle)]}
function min0(c){return Math.min(0,c)}
g.color('#100f16').roughness(.65).parametric((u,v)=>lock((u-.5)*2*PI,v),220,55)
for(let j=0;j<55;j++){let a=j*2*PI/55;let t=Array.from({length:26},(_,n)=>lock(a+.035*sin(n*.52+j),n*.037));line(king&&abs(sin(a))>.78?'#c6c1b9':ink&&j%3===0?'#2b4567':'#11111a',t,t.map((_,n)=>.25+((king?5:2)+sin(j*34))*sin(n*PI/25)))}
for(let n=0;n<(toon?0:10);n++){
 let t=n/9,x=-43+t*90,y=(king?83:blur?54:64)-6*cos(5*x/80)+4*sin(n*5),d=depth(x,y),a=sin(n*3.7)
 let wave=sample([[x,y,d-6],[x+(blur?-17:S===8?16:7),y+5,d+3],[x+8,88+6*a,d+1],[x+2,107+6*a,82-x*x*.012],[x+(blur?20:-11),126+(S===8?12:3)*a,58-x*x*.008],[x-20,136-x*x*.005,19],[x-10,131-x*x*.004,-36]],32,false)
 for(let j=-3;j<=3;j++)line(j===0?'#12121a':j%2?'#191820':'#0f0e14',wave.map(([x,y,z],k)=>[(x+j*2+2*sin(k*.6+j*.13))*.001,crown(y)*.001,-z*.001]),wave.map((_,k)=>.1+(j===0?10:9-j*j*.54)*sin(PI*k/32)**.6))
}
}
for(let s of [-1,1]){
 if(open){orb(skin,s*81,-27,-2,12,27,17);orb(crease,s*88,-25,5,5,15,8);line(skin,[[s*.089,-.016,-.012],[s*.092,-.006,-.008],[s*.094,-.003,.004],[s*.094,-.011,.013],[s*.093,-.028,.011],[s*.09,-.043,.002]],[2,4,4,3,3,1]);}
 let arc=u=>9+slant*(u-.45)+2*sin(u*3.8)-4*u**4
 for(let j=-2;j<=2;j++){let pts=Array.from({length:26},(_,n)=>{let u=n/25;return pt(s*(12+46*u),arc(u)+j*1.32*(1-u**3),1.1)});line(j===0?'#20151a':'#301e1c',pts,pts.map((_,n)=>.1+1.32*(1-(n/25)**2)*Math.min(1,n/2)))}
 let seam=u=>-74+smile*u**2*(S===5&&s<0?.35:1)+.45*sin(5*u)-.25*cos(3*u)
 for(let top of [false,true])g.color(top?'#845344':'#975f4f').parametric((u,v)=>{let w=(1-u*u)**.95;return pt(s*u*30,seam(u)+w*v*(top?3+.9*sin(8*u):-5),.7+1.8*w*sin(v*PI))},32,8)
 line('#502425',Array.from({length:24},(_,n)=>pt(s*30*n/23,seam(n/23),1)),Array.from({length:24},(_,n)=>.85-.7*(n/23)**3))
 if(king||S===2){for(let h of [0,5])mark('#735047',s,[[2,24+h],[17,25+h],[30,28+h],[42,27+h]],[.2,.55,.51,.1]);mark('#613c34',s,[[19,-47],[28,-55],[34,-69],[36,-80]],[.15,.7,.6,.1])}
 if(ink){mark('#221623',s,[[1,-101],[4,-99],[5,-97]],[1,1,.3]);mark('#211622',s,[[44,-31],[54,-26],[61,-19]],[.1,.8,.2])}
 if(S===2)for(let n=0;n<12;n++)mark('#60504a',s,[[26+n,-38+n],[36+n,-33+n],[45+n,-27+n]],[.1,1.1,.2]);
 mark('#582e26'  ,s,[[7,-47],[10,-46],[13,-46],[16,-48]],[.18,1,.9,.1],1)
}}
else for(let s of [-1,1]){
 function eye(u,v){let x=18+32*u,y=-5+u+sin(PI*u)*((v-.45)*(toon||S===6?4:S===2?6:9)+slant*(u-.5));return pt(x*s,y,1.8+sin(PI*u)*(1.5+sin(v*PI)*1.6))}
 if(S===2)g.emissive('#ff3b1f',5);g.save().roughness(.29).color('#9b8b82').parametric(eye,36,12)
 for(let [r,c,b] of [[6.4,'#172338',.4],[5.65,toon?'#101017':S===4?'#3774a1':'#26405a',.8],[2.8,'#090d18',1.2]])g.color(c).parametric((u,v)=>{let x=cos(u*PI*2)*r*v/32+.5,y=sin(u*PI*2)*r*v/8.6+.56;let [a,h,z]=eye(x,Math.max(0,Math.min(1,y)));return [a,h,z-b*.001]},30,6)
 let [a,h,z]=eye(.45,.74);orb('#ffffff',a*1000,h*1000,-z*1000+1.6,.7,.6,.45);g.restore()
 mark("#875442",s,[[18,-5],[24,1],[34,4],[43,3],[51,-3]],[.1,.7,.8,.7,.15]);
 for(let v of [0,1])line(v?'#402228':'#b27762',Array.from({length:17},(_,n)=>eye(n/16,v)),Array.from({length:17},(_,n)=>.2+sin(n*PI/16)*(v?1.3:.8)))
}g.restore()}
