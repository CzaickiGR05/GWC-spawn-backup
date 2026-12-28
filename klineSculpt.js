// Millimetres about the neck pivot. Same projection for complexion and wounds.
const {sin:S,cos:C,exp:E,abs:A,sqrt:Q,max:M,min:N,PI}=Math
let seed=1337
function r(){return (seed=seed*16807%2147483647)/2147483647}
export const dermis=new OffscreenCanvas(1024,1024)
const ctx=dermis.getContext('2d');ctx.scale(4,-4);ctx.translate(128,-128);ctx.fillStyle='#ba8064';ctx.fillRect(-128,-128,256,256)
function wash(x,y,w,h,col,solid=false){ctx.save();ctx.translate(x,y);ctx.scale(w,h);let grad=ctx.createRadialGradient(0,0,0,0,0,1);grad.addColorStop(0,col);grad.addColorStop(1,'transparent');ctx.fillStyle=solid?col:grad;ctx.beginPath();ctx.arc(0,0,1,0,7);ctx.fill();ctx.restore()}
wash(0,5,77,123,'#f6bb98ce');wash(0,49,48,35,'#ffd2a18a');wash(0,-27,22,9,'#762c24bb');wash(0,-19,18,10,'#ce735f99');wash(0,-64,23,6,'#78352d8a');wash(0,-80,24,17,'#ffca9dc0');wash(0,-50,30,14,'#893f36ab')
for(let s of [-1,1]){
 wash(s*34,12,33,24,'#49231cfc');wash(s*32,7,23,17,'#75413dc9');wash(s*32,24,25,9,'#6e3825ad');wash(s*7,39,2,15,'#65332178');wash(s*46,-16,25,22,'#d65e476f');wash(s*44,-7,21,10,'#ffc292a3');wash(s*14,-9,9,27,'#873d31a0');wash(s*61,18,13,69,'#602a1c94');wash(s*34,32,26,6,'#4c2018bb');wash(s*42,-42,19,20,'#9150347b')
 for(let j=0;j<22;j++)wash(s*(14+j*.61),-27-j,2,4,'#843e301e')
}
for(let i=0;i<16000;i++)wash(150*r()-75,200*r()-95,r()*.68+.07,.34,i%3?'#70362524':'#ffe1b334',true)
export const fresh=new OffscreenCanvas(1024,1024);const bare=fresh.getContext('2d');bare.drawImage(dermis,0,0)
// Retain a hint of contour without carrying the distressed shading onto clean skin.
bare.fillStyle='#ce9274e8';bare.fillRect(0,0,1024,1024)
for(let side of [-1,1]){let blush=bare.createRadialGradient(512+side*165,568,0,512+side*165,568,96);blush.addColorStop(0,'#de786521');blush.addColorStop(1,'#de786500');bare.fillStyle=blush;bare.fillRect(0,0,1024,1024)}
for(let [cx,cy,w,h,k] of [[-29,59,25,18,85],[10,48,44,25,60],[38,-28,23,39,85],[-42,-26,20,25,42],[0,-12,20,15,20],[-13,-76,21,9,31]]){
 wash(cx,cy,w,h,'#88352062');for(let j=0;j<k;j++){let a=r()*6.28,x=cx+w*r()*S(a),y=cy+h*r()*C(a),d=.18+2.35*r()**6;wash(x,y,d*1.35,d*1.6,'#72221be6');wash(x,y,d,d*(1+r()*.6),j%3?'#681c16e3':'#481615db',true);if(j%18===0)wash(x,y-3,d*.65,8,'#781811c9')}
}
function spline(p,t){let a=N(p.length-2,Math.floor(t)),b=t-a;return p[a].map((x,i)=>{let u=p[M(0,a-1)][i],y=p[a+1][i],v=p[N(a+2,p.length-1)][i];return x+.5*b*(y-u+b*(2*u-5*x+4*y-v+b*(3*(x-y)+v-u)))})}
const profile=[[-101,1,56,57],[-98,17,71,39],[-88,33,80,15],[-70,49,82,-25],[-53,59,86,-54],[-32,66,85,-78],[-9,73,86,-94],[14,73,82,-100],[32,72,89,-99],[56,71,88,-90],[80,66,82,-79],[102,54,66,-60],[119,29,36,-35],[125,1,2,0]]
function row(y){let i=0;while(i<profile.length-2&&profile[i+1][0]<y)i++;return spline(profile,i+(y-profile[i][0])/(profile[i+1][0]-profile[i][0]))}
function relief(x,y){let a=A(x),b=a-33,G=(u,v,w,h)=>E(-((u/w)**2+(v/h)**2));return 5*G(a-44,y+7,18,16)-6*G(b,y-14,19,11)+3*G(b,y-32,23,9)-1.4*G(a-6,y-41,2,10)+10*G(a,y-8,9,25)+16*G(a,y+12,10,18)+11*G(a,y+20,10,7)+10*G(a-11,y+23,6,6)-4*G(a,y+30,15,4)+2*G(a-4,y+37,2,8)+4*G(a,y+49,19,12)-3*G(a,y+65,20,6)+3*G(a,y+80,18,11)}
function depth(x,y){let [,w,f,h]=row(y),c=Q(M(0,1-(x/w)**2));return f-(f-h)*.5*(1-c**.72)+relief(x,y)*N(1,c*3)}
export function kline(g,i,slot){let ghost=slot===4,office=slot===3;seed=852;g.save().scale(.001,.001,.001).smooth(.85)
function ink(c,q=.58){g.texture(null).color(c).roughness(q)}
function bead(c,x,y,d,w,h,z){ink(c,.37);g.sphere([x,y,-d],[w,h,z],20)}
function curve(c,p,width,n=18,sides=7){ink(c,.48);let a=[],b=[];for(let k=0;k<=n;k++){let v=k/n*(p.length-1);a.push(spline(p,v));b.push(M(.11,spline(width.map(x=>[x]),v)[0]))}g.tube(a,b,sides)}
if(i===1){g.texture(slot===1?'complexion':'clearFace').color(ghost?'#e3e3ea':'#ffffff').roughness(ghost?.34:slot===1?.51:.62);g.parametric((u,v)=>{let y=226*v-101,[,w,f,h]=row(y),a=u*PI*2,x=S(a)*w,d=C(a)>0?depth(x,y):.5*(f+h+(f-h)*C(a));if(ghost){d+=6*S(x*.35+y*.037)*E(-((y-55)**2/1000+x*x/850))+6*E(-x*x/180);x+=5*S(y*.06);if(y<0)y*=1.15}return [x,y,-d,.5+x/256,.5-y/256]},144,163)
for(let s of [-1,1]){bead('#ac6b54',s*72,-7,1,9,19,12);bead('#51201b',s*9.4,-25.1,depth(9.4,-25.1),3.95,1.8,1.5)
 function lid(t,b){let x=18+30*t,y=11+2*t+(b?7:-4.9)*S(PI*t)**.79;return [s*x,y,-depth(x,y)-.85-4.4*S(PI*t)]}
 for(let b of [0,1]){let p=Array.from({length:11},(_,k)=>lid(k/10,b));curve(b?'#301a18':'#985747',p,p.map((_,k)=>.22+S(k*.314)*(b?1.12:.53)));let fold=p.map(([x,y,z],k)=>{y+=(b?4:-3)*S(.314*k);return [x,y,-depth(x,y)-.48]});curve(b?'#754132':'#b07661',fold,p.map((_,k)=>.12+.46*S(k*.314)))}
}
bead('#361011',0,-51,89,22,6,3);curve('#9b493d',[[-23,-52,-85],[-14,-47,-91],[-6,-44,-94],[0,-45,-95],[6,-44,-94],[14,-47,-91],[23,-52,-85]],[.7,2.1,2.8,2.5,2.8,2.1,.7]);curve('#d5b59a',[[-11,-48,-92],[0,-48,-93],[11,-48,-92]],[.55,1.25,.55])}
if(i===5)curve('#bb6956',[[-22,-52,-86],[-14,-55,-91],[0,-57,-94],[14,-55,-91],[22,-52,-86]],[.4,2,3.45,2,.4])
if(i===3&&ghost)for(let s of [-1,1]){bead('#351f27',s*32,12,79,19,14,7);bead('#100d13',s*32,11,84,13,10,6);bead('#efddc7',s*32,12,90,2,2,1)}else if(i===3)for(let s of [-1,1]){ink('#c0ae9d',.27);g.parametric((u,v)=>{let x=18+30*u,y=11+2*u+(-4.9+11.9*v)*S(PI*u)**.79;return [s*x,y,-depth(x,y)-.65-S(PI*u)*(4.3+2.6*S(PI*v))]},36,14);let d=depth(33,13)+8.2;g.save().translate(s*33,13,-d).rotate(0,-s*.24,0);bead('#291d19',0,0,0,6.25,6.05,1.65);bead('#695039',0,0,1,5,5,1);bead('#120e10',0,.4,1.9,3.45,3.6,.9);bead('#fff9e8',1.9,2.6,2.76,1,1,.44);g.restore()}
if(i===4)for(let s of [-1,1])for(let j=0;j<14;j++){let y=r()*5-2.5,p=[[14+r()*4,32+y],[25,33+y],[36,34+y],[47,32+y*.75],[57+r()*3,26+y*.36]].map(([x,h])=>[s*x,h,-depth(x,h)-1.5-r()*.6]);curve(j%3?'#48291f':'#603c2b',p,[.25,.67,.7,.5,.12],14,5)}
if(i===2&&office){
ink('#241614');g.parametric((u,v)=>{let a=2*PI*u,b=(1.69-.89*C(a))*v;return [81*S(a)*S(b),132*C(b),-112*C(a)*S(b)+5]},88,40)
bead('#231614',0,-49,-101,57,51,52)
for(let s of [-1,1])for(let j=0;j<45;j++){let t=j/44;curve(j%3?'#241713':'#39251c',[[s*2,94+35*S(t*PI),-79+158*t],[s*53,84+22*S(t*PI),-64+136*t],[s*77,40+36*t,-27+90*t],[s*69,8+31*t,53+33*t],[s*42,-26,100],[s*24,-56,141],[0,-85,117]],[2,5,6,6,7,5,1],26);if(j<6)curve('#2d1b16',[[s*30,104,-62],[s*62,54,-58],[s*(71+j),0,-46],[s*68,-54,-60],[s*(48+j),-97,-68]],[1,2,2,1,.15])}
}else if(i===2){
// A fitted, continuous scalp follows the cranium even while locks sway.
ink('#1d1311');g.parametric((u,v)=>{let a=(u-.5)*3.86,y=125-220*v,[,w,f,h]=row(y),b=N(1,(1-v)*9),x=M(w,74*N(1,v*3))*S(a),z=(M(-h,92*N(1,v*3))+10)*C(a);return [x*1.086,y+4,z+4]},90,56)
for(let j=0;j<116;j++){
let a=(j%58/57-.5)*3.55,x=S(a),z=C(a),fine=j>=58,k=r()*6,L=202+r()*58,offset=fine?6:0
let p=[[x*5,127,9],[x*32,120,48*z],[x*59,99,82*z],[x*77,61,106*z],[x*82,16,114*z],[x*83,-42,112*z],[x*82,-89,108*z+21],[x*88,-123,142-17*x*x],[x*97,-166,166-21*x*x],[x*103,-L,184-19*x*x]]
for(let l=0;l<p.length;l++){p[l][0]+=x*offset+S(k+l*.76)*(l<4?2:6);p[l][2]+=z*offset+4*C(k+l*.7);p[l][1]+=r()*4}
if(slot===2)for(let l=5;l<p.length;l++)p[l][0]*=1.09;if(ghost)for(let l=4;l<p.length;l++){p[l][0]*=.9+.12*S(k);p[l][1]-=9*S(k)}curve((fine?['#442a1d','#36241c','#1b1110']:['#231614','#1a1210','#2c1c17'])[j%3],p,fine?[.3,.6,.75,.72,.7,.65,.62,.5,.4,.11]:[4,7,9,10,10,10,10,10,7,.2],35,fine?4:7)
}
// Offset part; overlapping sweeps continue from scalp past shoulders.
for(let s of [-1,1])for(let j=0;j<94;j++){
let f=j%47/46,t=f*PI*.55,a=r()*9,b=r()*7,w=S(t),z=-C(t),x=80*w+9,h=215+90*r()+18*S(7*t+s),fine=j>=47,k=r()*6,front=M(0,-z),curl=10*S(k),shift=s*3
let p=[[shift,123-35*z*z,82*z],[28+shift,119-36*z*z,80*z],[54+shift,101-42*z*z,72*z],[69,67-37*z*z,62*z],[76+a,10-22*z*z,58*z],[74+a+curl*.35,-54,60*z],[x*.58+35+a,-103,87*z],[x*.56+43+curl*.55,-154,112*z],[92+curl+20*w,-193,130*z],[98+curl+24*S(k),-h,149*z+15*S(k)] ];
// Bring front locks around temples, close the back down to the nape.
for(let l=0;l<p.length;l++){let q=p[l];if(l<4&&z<0){q[0]-=8*front*l/3;q[1]+=4*z*z}if(l>=3&&fine){q[2]+=9*S(k+l*.6);q[0]+=7*C(k+l*.6)}if(l>=4){q[0]*=1-.9*M(0,z)**4;q[2]+=M(0,z)*19;if(l>=6){q[2]=[0,0,0,0,0,0,-75,-113,-135,-149][l]+8*S(k+l)+12*w;q[0]=M(66,q[0]-8);if(l===9)q[1]+=26*w}}q[0]=q[0]*s+S(k+l)*2;q[1]+=b+(fine?4:0);q[2]+=3*C(k+l)}
if(slot===2)for(let l=5;l<p.length;l++)p[l][0]*=1.09;if(ghost)for(let l=4;l<p.length;l++){p[l][0]*=.9+.12*S(k);p[l][1]-=9*S(k)}curve((fine?['#37241b','#231717','#483027','#201715']:['#1c1312','#291a16','#241815','#161113'])[j%4],p,(fine?[.27,.71,.81,.62,.64,.75,.59,.52,.35,.11]:[4,8,9,10,10,10,9,7,3,.15]),36,fine?4:7)
}
}
g.restore()}
