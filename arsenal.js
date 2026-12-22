import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',bounds=460
export const surfaces={carrierTar:'cdn/texture-faded-old-cracked-asphalt-with-gravel.png.pbr.json'}
// Moving turbine shutters shouldn't strobe across Manhattan. Keep the housing and deck shadows.
export const shader=material(surfaces)+`
fn castShadow(c:VertexOutput)->bool {
 return arsenal(c.thing)!=3. || distance(mainCamera.at,c.at)<180.;
}`
export function mesh(m,l,t){build(m,g=>{
let k=t.arsenal,D=[.245,.023,252],M=[.432,.026,243],L=[.605,.026,224],W=[.92,.013,205],B=[.74,.145,225],A=[.84,.16,78],R=[.63,.22,28],P=Math.PI
function ink(c){g.color(...c);g.metalness(c===D||c===M||c===L?.54:.12);g.roughness(.47);g.emissive(...c,c===B?2:c===R?1:0)}
function b(c,x,y,z,w,h,d,r=0){ink(c);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],r)}
function rod(c,a,z,r){ink(c);g.cylinder(a,z,r,r,12)}function drum(c,x,y,z,r,h){ink(c);g.cylinder([x,y-h/2,z],[x,y+h/2,z],r,r,48)}function ring(c,x,y,z,r,h){ink(c);g.torus([x,y,z],[0,1,0],r,h,64)}
function at(x,y,z,a,f){g.save();g.translate(x,y,z);g.rotate(0,a,0);f();g.restore()}
function rail(x,y,z,len,a=0){at(x,y,z,a,()=>{for(let j=0;j<=len;j+=2)b(L,0,.56,j,.07,1.12,.07);for(let h of [.52,1.1])b(h>1?A:M,0,h,len/2,.068,.067,len)})}
function stripes(x,y,z,len){b(D,x,y,z,1,.03,len);for(let i=0;i<len;i++)at(x,y+.02,z-len/2+i,.56,()=>b(A,0,0,0,1,.025,.36))}
function number(x,z,n){for(let i of (n===7?[0,2,5]:n===4?[1,2,3,5]:[0,1,3,4,5,6])){let h=i%3===0;b(W,x+(h?0:i%3===1?-2:2),.034,z+(h?(i-3)*1.5:i<3?-2.25:2.25),h?4.8:.81,.038,h?.82:4.6)}}
const steel=[.51,.017,247],ash=[.365,.015,247],black=[.184,.016,245]
function shell(c,points){ink(c);g.hull(points)}
function panel(c,path,y,h,shrink=.97){let x=0,z=0;for(let a of path){x+=a[0]/path.length;z+=a[1]/path.length}shell(c,path.flatMap(([u,v])=>[[u,y,v],[x+(u-x)*shrink,y-h,z+(v-z)*shrink]]))}
function beam(c,x,y,z,X,Y,Z,w,h){let a=Math.atan2(X-x,Z-z);at((x+X)/2,(y+Y)/2,(z+Z)/2,a,()=>{g.rotate(-Math.atan2(Y-y,Math.hypot(X-x,Z-z)),0,0);b(c,0,0,0,w,h,Math.hypot(X-x,Y-y,Z-z))})}
if(k===1){ // deck and stair cut
function slab(x,z,w,d){g.save();g.surface('carrierTar',8);ink(M);g.box([x-w/2,-1,z-d/2],[x+w/2,0,z+d/2]);g.restore()}
// tapered launch bow and offset recovery stern
slab(10,3,80,274);slab(-42,3,16,274);slab(-32,-47,4,174);slab(-32,105,4,70)
let stations=[[-176,-36,31],[-134,-50,50],[140,-50,50],[176,-31,43]]
for(let i of [0,2]){let [z,l,r]=stations[i],[Z,L,R]=stations[i+1];g.save();g.surface('carrierTar',8);panel(M,[[l,z],[r,z],[R,Z],[L,Z]],0,1,1);g.restore()}
for(let side of [1,2])for(let i=0;i<3;i++){
let z=stations[i][0],Z=stations[i+1][0],x=stations[i][side],X=stations[i+1][side],s=side===1?-1:1
beam(steel,x,-1,z,X,-1,Z,1.1,2);beam(W,x-s*1.5,.022,z,X-s*1.5,.022,Z,.18,.035)
for(let j=0;j<Z-z-6;j+=9){let q=x+(X-x)*(j+4)/(Z-z);b(B,q,.04,z+j+4,.24,.09,.79);if(i===1){b(black,q,-2,z+j+4,2,1.6,8.8);for(let h of [0,1])b(M,q+s,-2+h*.65,z+j+4,.4,.21,8);b(L,q+s,-1.96,z+j+1,.52,1.8,.26)}}}
at(-21,0,-157,Math.PI+.104,()=>{number(-3,0,6);number(3,0,7)})
for(let j=0;j<3;j++){b(ash,-2,-3.5-j*3,-176.1,60-j*2,2.73,.38);for(let i=-3;i<=3;i++)b(black,i*8,-3.5-j*3,-176.32,6,.77,.16)}
for(let x of [-31,-26,22,27]){beam(M,x,-1,-170,x,-1,-192,.65,.62);rod(L,[x,-1,-191],[x,-1,-199],.18)}
for(let x of [-3,3]){b(D,x,.014,-82,.74,.02,179);b(L,x,.03,-82,.14,.014,179)}
for(let j=-16;j<=16;j++){for(let x of [-29,29]){if(x>0&&Math.abs(j)<5||x<0&&j>=-2&&j<=7)continue;b(A,x,.02,j*9,5,.027,.15);b(W,x,.02,j*9,1,.03,.23)} }
for(let [x,z,a,len] of [[-6,0,.104,342],[15,-82,0,176]])at(x,0,z,a,()=>{for(let s of [-1,1]){b(W,10*s,.018,0,.32,.028,len);b(A,11*s,.021,0,.16,.034,len);for(let j=0;j<8;j++)b(W,s*(2+j),.024,len/2-8,.52,.03,11)}for(let j=-len/2;j<len/2-32;j+=9)b(W,0,.022,j,.36,.028,5);number(-3,len/2-23,6);number(3,len/2-23,x<0?7:4)})
for(let s of [-1,1]){stripes(-32+s*2.65,.032,55,30);rail(-32+2*s,0,40,30);for(let j=0;j<15;j++)b(B,-32+1.95*s,-.9-j,41+2*j,.13,.11,1.2)}
for(let j=0;j<80;j++)b(M,-32,-15.65+.1956*j,40.1875+.375*j,4,.391,.38)
for(let x of [-44,-21])stripes(x,.03,-7,24);b(M,-32.5,.019,-7,22,.035,23);for(let j=0;j<12;j++)b(D,-32,.041,-18+2*j,21,.02,.043);ring(A,-32,.062,-7,8,.054)
// ventral armor
// faceted keel, recessed belt, interlocked chine plating
function section(z,w,h){return [-1,1].flatMap(s=>[[s*w,-15.67,z],[s*w*.88,-h*.77-4,z],[s*w*.58,-h,z]])}
let keel=[[-176,30,17],[-135,46,29],[-82,46,35],[33,46,39],[112,46,33],[140,46,28],[176,29,17]]
for(let i=1;i<keel.length;i++)shell(i%2?ash:M,[...section(...keel[i-1]),...section(...keel[i])])
for(let s of [-1,1]){
for(let j=-6;j<=6;j++){if(s<0&&Math.abs(j)<=1)continue;let z=j*20;b(black,45*s,-8,z,3,14,20);b(B,43.4*s,-6,z,.3,.27,14)
for(let h=0;h<5;h++)b(M,s*46.6,-5-h*.79,z,.4,.31,18)
let fin=(u,v)=>[[s*46,-8.7,u],[s*50,-10,u],[s*45,-19,v],[s*34,-27,v]]
shell(j%3?M:steel,[...fin(z-9,z-3),...fin(z+10,z+16)])
for(let h=0;h<4;h++)beam(D,s*49.9,-10,z-6+h*1.2,s*45.6,-18,z+h*1.2,.55,.48)
}
for(let [z,Z,x,X] of [[-176,-130,s<0?36:31,50],[130,176,50,s<0?31:43]]){
let face=(z,x)=>[[s*x,-1,z],[s*(x-7),-16,z],[0,-16,z],[0,-1,z]];shell(M,[...face(z,x),...face(Z,X)])
for(let j=0;j<3;j++)beam(D,s*(x-1),-3-j*1.1,z,s*(X-1),-3-j*1.1,Z,.75,.5)
}
for(let z of [-102,102]){let edge=[[46,z-58],[66,z-44],[105,z-39],[125,z-14],[129,z+16],[115,z+38],[72,z+43],[46,z+58]]
for(let j=0;j<7;j++){let [x,a]=edge[j],[X,A]=edge[j+1];let arc=(u,v)=>{let d=Math.hypot(u-79,v-z);return [s*(79+(u-79)*30/d),z+(v-z)*30/d]};let path=[[s*x,a],[s*X,A],arc(X,A),arc(x,a)];panel(ash,path,-5,6,.84);panel(j%2?M:steel,path,-4.7,.6);beam(D,s*x,-5.3,a,s*X,-5.3,A,.64,1.7);beam(L,s*x,-4.64,a,s*X,-4.64,A,.31,.14)}
for(let h of [-1,1]){let path=[[46,-59],[79,-38],[65,-29],[46,-14]].map(([x,v])=>[x*s,z+v*h]);panel(M,path,-1.6,12,.78);panel(steel,path,-1.35,.4);beam(D,47*s,-1.2,z-53*h,s*68,-1.2,z-35*h,4,.26);for(let i=0;i<7;i++)beam(L,s*(47+i*3),-1,z-h*(51-i*2.55),s*(49+i*3),-1,z-h*(54-i*2.55),.34,.2)}
for(let j=0;j<7;j++)b(D,s*118,-4.62,z-9+j*3,8,.2,1.5)
}}
// hangar ceiling trusses and catwalks
for(let z=-154;z<170;z+=12){b(D,8,-1.65,z,66,1.1,.7);for(let x of [-19,0,19])b(B,x,-2.24,z,12,.12,.45)}
for(let i=-8;i<=8;i++){b(W,0,-15.63,i*17,.32,.04,9);for(let s of [-1,1])b(A,s*17,-15.63,i*17,.18,.04,17)}
b(L,38,-8,36,9,.32,118);rail(33.6,-7.84,-23,118);for(let j=0;j<39;j++)b(M,38,-15.66+.2*j,110.4-j*.4,4,.46,.41)
for(let i=0;i<18;i++){let x=23+i%3*3,z=26+Math.floor(i/3)*4;b(i%4?M:A,x,-14.54,z,2.8,2.2,3.6,.1);for(let s of [-1,1])b(D,x+s,-14.5,z,.15,2.34,3.69)}
}
if(k===2){ // island
// swept island with armored shoulders and visor
function wedge(c,y,h,x,w,z,Z,x2,w2,z2,Z2){shell(c,[[x-w,y,z],[x+w,y,z],[x+w,y,Z],[x-w,y,Z],[x2-w2,h,z2],[x2+w2,h,z2],[x2+w2,h,Z2],[x2-w2,h,Z2]])}
wedge(ash,0,10.7,36,12,-42,15,35,9,-15,11)
wedge(D,9.6,11.72,35,9,-14,10,35,13,-18,14)
b(steel,35,11.8,-2,29,.4,34)
for(let s of [-1,1]){for(let i=0;i<4;i++)beam(i===0?L:M,36+12*s,0,-39+i*6,35+9*s,10,-14+i*5,.5,.51)
for(let i=0;i<7;i++)beam(D,36+s*12,.4,-3+i*1.8,35+s*10,7,-5+i*1.8,.63,1)
for(let i=0;i<6;i++)beam(steel,35+s*10.9,12,-15+i*5.3,35+s*12.5,16.5,-16+i*5.3,.35,.39)}
wedge(steel,16.44,17.18,35,13.6,-19,14,35,13,-18,14)
wedge(M,18,26,35,10,-17,12,36,6,-3,9)
for(let i=0;i<4;i++)beam(D,29+i*4,18.45,-16,31+i*3,26,-2,.51,.26)
for(let s of [-1,1]){for(let j=0;j<6;j++)beam(black,35+s*10,18.4,-6+j*2.5,36+s*6,25,1+j*1.3,.42,1.35);ink(L);g.sphere([35+s*7,21,9],2,16)}
for(let j=0;j<60;j++)b(M,35,.2*j,38.8-.4*j,5,.4,.41)
for(let s of [-1,1]){rail(35+s*14,12,-19,34);for(let j=0;j<=12;j++)b(L,35+s*2.5,1+11.96*j/12,39-2*j,.1,2,.1);g.save();g.translate(35+s*2.5,7.98,27);g.rotate(.46365,0,0);b(A,0,0,0,.11,.11,27);g.restore();b(D,35+s*11,12.52,-2,.47,1.04,28);b(M,35+s*7,14,11.8,8,4,.55);for(let i=0;i<6;i++)b(L,35+s*11,14.4,-16+i*5.5,.32,4.8,.32);for(let x of [3,8])b(M,35+s*x,14,-16,.31,4.4,.31)}
b(D,35,12.52,-16,22,1,.4);b(M,35,16.8,-2,25,1,31,.39);b(D,35,18,-4,18,2,22,.53);for(let i=-3;i<=3;i++)b(B,35,16.26,i*3,14,.06,.22)
for(let [x,z,h] of [[35,0,30],[40,-8,19],[30,4,14]]){drum(M,x,19+h*.5,z,.49,h);for(let j=1;j<5;j++){b(L,x,18+j*h/5,z,11-j*2,.31,1);b(R,x,19+j*h/5,z,.7,.2,.7)}b(R,x,19+h,z,.33,.58,.33)}drum(D,35,33,0,4,1);b(L,35,40,0,12,3,.64);for(let i=-5;i<=5;i++)b(D,35+i,40,.34,.12,3,.12)
for(let s of [-1,1]){b(L,35+8*s,12.13,-2,5,.26,23);for(let j=0;j<5;j++)at(35+8*s,12.26,6-j*4,s*1.571,()=>{b(D,0,.53,0,2.9,1.06,.84,.09);b(M,0,1.31,-.25,2.95,.84,.17);b(B,0,1.31,-.15,2.71,.68,.04);for(let h=0;h<9;h++)b(D,-1.18+h*.3,1.21,-.12,.19,.13+.29*Math.abs(Math.sin(h+j)),.04);b(L,0,.5,1.15,1,.19,.9);b(D,0,.25,1.15,.32,.5,.32)})}
for(let s of [-1,1]){for(let j=0;j<5;j++)at(35+s*8,12.26,6-j*4,s*1.571,()=>{b(D,0,1.34,.35,2.93,.85,.12);for(let i of [-1,0,1]){b(B,i*.91,1.36,.43,.83,.53,.04);for(let n=0;n<5;n++)b(D,i*.91,1.21+n*.08,.46,.72-.09*((n+j)%4),.04,.035)}});for(let j=0;j<8;j++){beam(M,35+s*11,16,-15+j*4,35+s*9,16.2,-15+j*4,.22,.27);b(L,35+s*10.85,15.86,-15+j*4,.31,.5,.28)}}
drum(D,35,12.56,-2,3.4,1.12);ring(B,35,13.14,-2,3.2,.084);for(let i=0;i<5;i++)ring(B,35,13.14,-2,.56*i+.15,.016)
}
if(k===3){for(let i=0;i<32;i++)at(0,0,0,i*P/16,()=>{shell(i%2?steel:M,[[4,0,0],[6,.3,1],[28.4,.55,5],[28,-.6,.25],[8,-.35,0]])});drum(D,0,.22,0,7,3);drum(L,0,2,0,5,1);ring(W,0,2.55,0,4,.13);ink(steel);g.sphere([0,2,0],[4.3,1.55,4.3],32)}
if(k===4){
for(let j=0;j<48;j++)at(0,0,0,j*P/24,()=>{shell(j%2?black:D,[[2,-3,0],[28,-4,-2],[29,-3,3],[7,-4,1]]);b(ash,28.8,-2,0,1,5,3.85)})
for(let r of [10,18,25])ring(D,0,-2,0,r,.28)
for(let r of [29,31,33]){ring(M,0,0,0,r,1.4);ring(D,0,-2,0,r,1.52)}ring(W,0,1.37,0,31,.16);for(let j=0;j<12;j++)at(0,0,0,P*j/6,()=>b(R,31,1.46,0,2,.15,.9));for(let i=0;i<48;i++)at(0,0,0,P*i/24,()=>{b(i%3?steel:M,31,1,0,4,.93,3.95);b(D,32,-4,0,5,4,4);b(M,32,-6,0,3,2,4);if(i%6===0)b(A,31,1.55,0,4,.12,.54)})}
if(k===5||k===6){if(k===6)g.scale(.73,.78,.92);ink(M);g.hull([[-2,1,-6],[2,1,-6],[0,2,-12],[0,4,-4],[-2.5,3,7],[2.5,3,7],[0,1,8]]);ink(D);g.sphere([0,3.06,-4],[1.22,1.33,3.6],20);for(let s of [-1,1]){ink(L);g.hull([[0,2,-6],[s*11,2.6,4],[s*10,2,6],[0,2,6],[s*4,2.88,3]]);rod(M,[s*2.4,2.5,-2],[s*2.4,2.5,7],1.26);rod(D,[s*2.4,2.5,7],[s*2.4,2.5,7.62],1);ink(M);g.hull([[s*2,3,2],[s*4,6,7],[s*4,6,9],[s*2,3,8],[s*2.43,3,6]]);b(W,s*4,5.8,7.75,.23,.15,1.8);b(R,10*s,2.4,5,.4,.36,.5)}for(let x of [0,-2,2]){let z=x?3:-6;rod(L,[x,.4,z],[x,2,z],.12);rod(D,[x-.23,.5,z],[x+.23,.5,z],.5)}}
if(k===7){for(let s of [-1,1]){b(M,s*24,-8,-50,40,16,1);b(L,s*4,-11,-69,.5,9,38);for(let i=0;i<10;i++){b(D,s*3.7,-11,-52-i*3.7,.3,9,.41);b(B,s*3.52,-13,-52-i*3.7,.13,3,.15);b(A,s*3,-15.62,-52-i*3.7,.1,.06,3.7)}}b(M,0,-7,-69,8,.52,38);for(let i=1;i<24;i++)at(0,-10,-104,i*P/12,()=>{b(L,0,0,17,4.62,12,.57);b(D,0,0,16.6,.6,12,.6);b(B,0,4,16.2,4.4,.25,.2)});for(let y of [-15.22,-5]){drum(D,0,y,-104,7,.98);ring(B,0,y+.43,-104,6.4,.15);ring(L,0,y,-104,7,.42)}for(let i=0;i<12;i++)at(0,-10,-104,i*P/6,()=>b(M,0,0,6, .2,10,.21));ring(A,0,-15.59,-104,9,.09)}
if(k===8){b(M,0,-.29,0,36,.58,36);ring(A,0,.04,0,14,.13);for(let s of [-1,1]){b(W,4*s,.04,0,1,.06,14);for(let j of [-1,1])drum(D,15*s,-5,j*15,1,10)}b(W,0,.05,0,9,.06,1);b(L,0,-.35,-38,8,.62,40)}
},surfaces)}
