import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true
const ink=new OffscreenCanvas(1536,1536),c=ink.getContext('2d'),blue='#1b315d',gold='#ffcf57',sky='#b6dbed'
function rect(col,x,y,w,h){c.fillStyle=col;c.fillRect(x,y,w,h)}
function type(s,x,y,w,h,color=blue,font='Arial'){c.font=`900 ${h}px ${font}`;c.textAlign='center';c.fillStyle=color;c.fillText(s,x,y,w)}
function helmet(x,y,k){c.save();c.translate(x,y);c.scale(k,k);c.fillStyle=blue;c.fill(new Path2D('M-94 0 A94 94 0 0 1 94 0 H68 A68 68 0 0 0 -68 0 Z M-60 5 A60 60 0 0 1 60 5 V90 H8 V28 L-35 15 V31 L-8 41 V85 L-48 56 V15 L-60 37Z'));for(let i=-5;i<=5;i++){c.save();c.rotate(i*.27);rect('#fff',-1,-96,3,25);c.restore()}c.restore()}
rect(gold,0,0,1536,432);rect(sky,18,18,1500,396);rect('#fffae5',1200,18,318,396);helmet(1358,211,1.13);type('HOME OF',1358,81,275,51);type('THE SPARTANS',1358,375,277,52);for(let o of [6,0]){type('METROVILLE',600+o,194+o,1100,173,o?blue:'white','Georgia');type('S T A D I U M',610+o,354+o,920,145,o?blue:'white','Georgia')}
rect('#fff9eb',0,432,1536,300);for(let y of [444,580,718]){rect('#454042',0,y,1536,5);rect('#454042',0,y+8,1536,2)}type('ELEMENTARY SCHOOL',768,559,1380,116,'#191820');type('CITY   TRACK   FINALS',768,697,1380,116,'#191820')
rect(gold,0,732,1536,454);rect(sky,18,863,1500,301);type('SPARTANS',284,834,512,99);type('VISITORS',1250,834,498,99);helmet(768,1020,1.36);for(let x of [290,1246]){rect('#252736',x-155,901,310,150);type('00',x,1028,242,142,'#ffdf78','monospace');type('T I M E   O U T S',x,1128,420,43)}rect('#272735',563,750,410,97);type('0 : 00',768,829,383,90,'#ffcc61','monospace');rect('#d9eafa',0,1186,1536,180);type('GO SPARTANS!',700,1330,1200,159);helmet(1420,1275,.85)
rect('#f3e6c8',0,1366,1536,170);type('WESTERN VIEW',768,1444,740,86,'#463f38');type('JUNIOR HIGH',768,1520,656,86,'#463f38')
export const textures={spartansInk:{source:ink}}
export const shader=material({},textures,0,{})
export function mesh(m){build(m,g=>{
const W='#fbf2d9',D='#2c3443',G='#518ba6',Y='#efbb37',S='#b8ad9b',A='#d6cdbd',T='#174956',B=(col,x,y,z,w,h,d,b=0)=>g.color(col).box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],b),L=(a,b,r=.04,col=D)=>g.color(col).cylinder(a,b,r,r,8),print=(x,y,z,w,h,t,b,u=0,v=1)=>{g.save().color('#fff').texture('spartansInk').quad([x-w/2,y,z,u,(b-1)/1536],[x+w/2,y,z,v,(b-1)/1536],[x+w/2,y+h,z,v,(t+1)/1536],[x-w/2,y+h,z,u,(t+1)/1536]);g.restore()}
// Western View: locally aligned to the front walk
 g.save().translate(-38,0,-23).rotate(0,-.896,0).translate(30,0,0);g.save().translate(-30,0,0)
B('#50743d',0,-.35,-11,67,.44,19);B(A,0,-.27,-2,70,.42,3);B(A,0,-.15,-9,5,.31,12);B('#efe0bf',0,0,-27,65,10,14);B('#a9957d',0,0,-19.96,65,1.95,.15);B(W,0,10,-27,65.5,.24,14.6)
function window(x,y,z,w,h,n){g.save().roughness(.22).metalness(.32);B(G,x,y,z,w,h,.16);g.restore();for(let i=0;i<=n;i++)B('#385867',x-w/2+i*w/n,y,z+.095,.044,h,.06);B(W,x,y-.09,z,w+.2,.1,.38)}
for(let s of [-1,1]){for(let k=0;k<3;k++){let x=s*(11.5+k*8);for(let y of [2.36,6.35])window(x,y,-19.88,6.95,2.22,4)}
for(let i=0;i<14;i++){let x=s*(3.7+i*2.09);for(let j=0;j<4;j++)g.color(['#385128','#597334','#48672d','#719143'][j]).sphere([x+.34*Math.sin(i+j),.55+j*.1,-18.47+.38*Math.cos(i+j)],.54,8)}
for(let x of [s*8,s*21]){for(let j=0;j<5;j++)B('#c28b43',x,.51,-6.6+j*.104,2.45,.066,.093);for(let j=0;j<3;j++)B('#ca9951',x,.75+j*.14,-6.66,2.45,.112,.08);for(let a of [-1,1]){L([x+a,0,-6.36],[x+a,.55,-6.36],.049,T);L([x+a,.5,-6.58],[x+a,1.14,-6.75],.044,T)}}}
B('#f3e6c8',0,0,-19,16,10.08,2.2);B(S,0,0,-17.88,16,1.93,.12);print(-5.34,2.84,-17.88,4.53,1.02,1366,1536,.23,.77);window(0,4.45,-17.79,6.66,4.98,5);B(D,0,6.94,-17.68,6.7,.049,.05);B(W,0,4.25,-17.2,7,.19,1.7);B('#a59380',0,1,-17.83,6.53,3.25,.14)
for(let s of [-1,1]){B(T,s*.72,1.36,-17.7,1.41,2.79,.18);B('#84afbf',s*.38,2.04,-17.59,.42,1.62,.05);B(S,s*.12,2.31,-17.54,.045,.44,.06);L([s*2.52,1,-13.52],[s*2.52,2.31,-16.22]);for(let j of [0,1])L([s*2.52,.15+j*1.19,-13.52-j*2.7],[s*2.52,1+j*1.31,-13.52-j*2.7])}
for(let j=0;j<8;j++)B(A,0,0,-15.56-j*.168,5.6,.17*(j+1),4.43-j*.336);g.restore()
// visitor lot and roadside sign
// Two banks facing a continuous central aisle, on the school side of both curb lines.
B('#505359',15,-.4,-25,20,.52,26);B('#505359',15,-.4,-5.3,7,.52,13.4)
for(let side of [-1,1]){let x=15+side*7
 for(let i=0;i<=6;i++)B(W,x,.121,-36+3*i,5.8,.012,.095)
 for(let i=0;i<6;i++)B(A,15+side*9.1,.12,-34.5+3*i,.17,.13,1.9,.03)
 B(A,15+side*10,.09,-25,.24,.18,26,.04);B(A,15+side*6.8,.09,-12,6.6,.18,.24,.04)
}
B(A,15,.09,-38,20,.18,.24,.04)
g.save().translate(-7,0,-1);for(let x of [7,15])B(D,x,0,-4,.27,8,.33);B('#22222b',11,4,-4,13,.32+3.6,.47);print(11,4.16,-3.75,12.67,3.58,0,432);B(D,11,1.18,-4,12.1,2.55,.41);print(11,1.29,-3.78,11.84,2.32,432,732);g.restore()
g.restore()
// Two 84.39 m straights, concentric turns, physical lane marks
 g.save().translate(-2,0,-116).rotate(0,-.76,0)
const R='#ae462d',F='#447438',q=42.195
B(R,0,-.25,0,2*q,.42,92.52);B(F,0,.17,0,q*2,.02,73)
for(let s of [-1,1]){for(let j=0;j<72;j++){let a=(j/72-.5)*Math.PI,b=a+Math.PI/72,P=(t,r,h)=>[s*(q+Math.cos(t)*r),h,Math.sin(t)*r];for(let [col,r,h] of [[R,46.26,.17],[F,36.5,.19]])g.color(col).tri([s*q,h,0],P(a,r,h),P(b,r,h));for(let k=0;k<=8;k++){let r=36.5+k*1.22;g.color(W).quad(P(a,r,.187),P(b,r,.187),P(b,r-.062,.187),P(a,r-.062,.187))}}
for(let i=0;i<=8;i++)B(W,0,.177,s*(36.5+i*1.22-.031),q*2,.011,.062);B(W,0,.18,s*41.38,.13,.012,9.76);for(let k=0;k<8;k++)B(W,s*(3+k*3.83),.18,s*(37.11+k*1.22),.1,.012,1.22)
for(let i=0;i<13;i++)B(i%2?'#507e40':'#487738',s*(2+i*4),.19,0,4,.009,61)
for(let x of [-38,38]){L([x,0,s*58],[x,23,s*58],.19,S);B(D,x,21,s*58,6,2.5,.32);for(let j=-4;j<5;j++)for(let k=0;k<3;k++)B(W,x+j*.63,21.16+k*.77,s*57.77,.54,.62,.22,.08)}
}
B(Y,0,-.17,-49,85,2.7,.45);for(let j=-1;j<=1;j++)print(j*27,.3,-48.74,17,2,1186,1366)
for(let i=0;i<15;i++){let y=2.52+.47*i,z=-49.7-i*.96;B(S,0,-.3,z,85,y+.3,.96);for(let j=-2;j<=2;j++){B('#504540',j*16.8,y,z,15,.28,.44);B('#936850',j*16.8,y+.28,z,15,.09,.56)}}
for(let [y,z] of [[2.52,-49],[9.55,-64]]){for(let j=-14;j<=14;j++)L([3*j,y,z],[3*j,y+1.18,z]);for(let j=1;j<4;j++)L([-42,y+j*.38,z],[42,y+j*.38,z])}
B(A,0,9.1,-62,24,4.65,6);window(0,10,-58.9,23.4,3,12);B(W,0,13.75,-62,26,.41,8)
g.save().translate(-91,0,0).rotate(0,Math.PI/2,0);for(let x of [-9,9])B(D,x,0,0,.41,12,.42);B(D,0,4,0,30,9.1,.65);print(0,4.16,.34,29.6,8.76,732,1186);g.restore();g.restore()
},{},textures)}
