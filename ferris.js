// Film suit. Dimensions in mm on the pilot skeleton.
import {gaze} from './steadyGaze'
export function ferris(g,i){

g.scale(.001,.001,.001)
const {sin:S,cos:C,abs:A,exp:E,sqrt:Q,max:M,min:N,PI}=Math,sides=[-1,1],skin='#bd7957',main='#096144',dark='#0c1c22',hair='#241916'
let seed=11;function rnd(){return (seed=seed*16807%2147483647)/2147483647}
function col(c,r=.55,m=0){g.color(c).roughness(r).metalness(m)}
function oval(c,x,y,z,a,b,d){col(c);g.sphere([x,y,z],[a,b,d],28)}
function line(c,p,w){col(c);g.tube(p,w,7)}
function loft(c,rows,warp,n=56){col(c,.44);g.parametric((u,v)=>{let t=u*2*PI,k=v*(rows.length-1),j=N(rows.length-2,Math.floor(k)),[y,w,d,z=0]=rows[j].map((x,l)=>x+(rows[j+1][l]-x)*(k-j)),p=[w*S(t),y,z-d*C(t)];return warp?warp(...p,t):p},n,(rows.length-1)*(warp?7:1))}
if(i===2||i===4){let rows=[[0,11,18,-65],[4,25,32,-54],[13,35,44,-42],[28,49,55,-27],[43,60,63,-15],[60,65,70,-5],[84,71,82,2],[107,73,86,3],[136,75,88,4],[169,75,88,6],[190,69,81,7],[213,52,62,8],[228,0,0,9]]
function sculpt(x,y,z,t){let X=A(x),b=(a,h,w,d)=>E(-(((X-a)/w)**2+((y-h)/d)**2));return [x,y,z-M(0,C(t))*(10*b(0,15,22,12)+13*b(0,43,37,16)+10*b(37,84,26,17)+8*b(33,123,32,11)-5*b(33,107,22,9)+19*b(0,88,11,27)+23*b(0,69,11,10)+13*b(13,67,7,6)-3*b(31,48,5,8)-4*b(0,27,16,4))]}
function front(x,y){let j=0;while(rows[j+1][0]<y)j++;let f=(y-rows[j][0])/(rows[j+1][0]-rows[j][0]),[,w,d,z]=rows[j].map((a,k)=>a+f*(rows[j+1][k]-a)),a=Math.asin(N(.98,A(x)/w));return sculpt(x,y,z-d*C(a),a)[2]}
if(i===4){g.scale(1000,1000,1000);return gaze(g,16,front)}
loft(skin,rows,sculpt,108)
for(let s of sides){oval(skin,74*s,92,0,12,28,16);oval('#96553c',79*s,95,-8,5,18,9);oval('#522820',11*s,64,-94,4,1.8,3)
// wrap the domino between the orbital rim and the outside of the cheek
col('#086542',.39,.12);g.parametric((u,v)=>{let a=u*PI*2,x=32+(15+23*v)*C(a),y=109+(6+16*v)*S(a)+.19*(x-32)+v*4*C(2*a);x=M(0,x);let z=front(x,y)-2.2;return [s*x,y,z]},72,12)
col(main,.38);g.parametric((u,v)=>{let x=14*u;let y=119-48*v+u*v*8;return [s*x,y,front(x,y)-2.4]},12,12);line('#804837',[[s*25,39,-84],[s*29,43,-81],[s*31,47,-78]],[.5,.9,.1])}
for(let n=0;n<1100;n++){let k=Math.floor(rnd()*5),a=(rnd()-.5)*2.8,q=rnd(),[y,w,d,o]=rows[k].map((x,l)=>x+q*(rows[k+1][l]-x)),x=w*S(a);if(y>25+A(x)*.63&&!(y>46&&y<59&&A(x)<26)||y>32&&y<47&&A(x)<26)continue;let p=sculpt(x,y,o-d*C(a),a);line('#80553f',[p,[x+S(a),y-1.3,p[2]-.84]],.37)}
}
if(i===5)for(let s of sides){let p=[[0,42,-92],[s*7,43,-91],[s*17,41,-89],[s*28,43+s,-82]];line('#934a3c',p,[2.4,3,2,.3]);line('#b86654',[[0,36,-94],[s*12,37,-92],[s*22,40,-87],[s*28,43+s,-82]],[3.5,3,1.6,.2]);line('#622e27',[[0,40,-95],[s*12,40,-93],[s*27,43+s,-83]],[.8,.7,.1])}
if(i===3){oval(hair,0,185,10,78,51,89);oval(hair,0,148,44,74,76,57)
for(let n=0;n<670;n++){let a=rnd()*PI*2,r=rnd(),t=1.85-.61*C(a)-.21*C(2*a),len=.65+r*.4,pts=[],w=[];for(let j=0;j<=13;j++){let v=j/13,b=.01+v*len*N(2.72,t+.3),h=a+.16*S(6*v+a)+.07*C(v*15+a),f=3*S(v*16+a*6)+r*4;pts.push([(78+f)*S(b)*S(h),155+(81+f)*C(b),8-(94+f)*S(b)*C(h)]);w.push(.15+(2+r*4)*S(PI*v)**.6)}line(['#241a17','#36231c','#2c1e17','#402920','#271913'][n%5],pts,w)}
for(let s of sides)line(hair,[[s*68,176,-32],[s*76,140,-20],[s*74,88,-20]],[13,9,3])}
if(i===1){loft(main,[[-48,128,92,0],[14,147,105,0],[104,139,100,0],[186,153,111,0],[252,176,119,0],[324,207,134,0],[370,221,133,0],[418,212,110,0],[456,145,91,0],[485,74,76,0],[541,61,60,0],[597,55,57,0]],(x,y,z,t)=>{let X=A(x),b=(h,w)=>E(-(((y-h)/w)**2));return [x,y,z-M(0,C(t))*(24*b(351,62)*E(-(((X-87)/86)**2))+10*(b(212,27)+b(157,25)+b(105,22))*E(-(((X-52)/45)**2)))]},88)
col('#07392c');g.cylinder([0,334,-130],[0,334,-155],85,78,64);g.emissive('#89ffce',1.2);oval('#e5fff9',0,334,-153,71,73,14);g.emissive('#000',0);col('#064333');g.torus([0,334,-168],[0,0,1],34,10,48);for(let s of sides)line('#064333',[[-44,334+42*s,-164],[0,334+43*s,-167],[44,334+42*s,-164]],9)}
if(i===6)oval(main,0,-9,0,153,99,108)
if(i===7)loft(main,[[74,0,0],[65,45,52],[42,75,80],[9,92,94],[-41,88,88],[-95,70,75],[-168,74,79],[-205,71,78],[-272,54,60],[-315,47,53],[-340,30,31]])
if(i===8||i===15)loft(dark,[[42,0,0],[23,48,49],[0,56,55],[-63,68,73],[-107,64,69],[-188,43,49],[-249,34,39]])
if(i===9)oval(main,0,-34,0,34,55,47)
if(i===10||i===11){line(main,[[0,9,0],[0,-28,0],[0,-56,5],[0,-64,8]],[11,11,9,5]);if(i===11){g.emissive('#23ff86',1.8);g.torus([0,-13,0],[0,1,0],13,4);oval('#dbfff4',14,-13,0,9,12,12)}}
if(i===12)loft(dark,[[55,68,78],[0,88,99],[-128,98,114],[-212,88,100],[-331,64,69],[-397,60,71],[-434,56,64],[-467,0,0]])
if(i===13)loft(main,[[29,55,59,0],[-18,59,61,0],[-112,76,83,15],[-168,69,73,16],[-248,48,52,9],[-343,36,41,1],[-410,38,40,0]])
if(i===14){oval(main,0,-18,-31,48,54,90);oval(main,0,-47,-94,54,28,65);for(let j=-2;j<=2;j++)oval(main,j*20,-61,-143,11,13,26-j*j*2)}
}
