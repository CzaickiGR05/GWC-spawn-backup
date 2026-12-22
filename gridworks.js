import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',bounds=260
export const shader=material()
export function mesh(m){build(m,g=>{
const G=[.363,.06,170],W=[.84,.012,247],M=[.601,.029,247],D=[.286,.02,225],R=[.56,.163,38],Y=[.827,.14,78],B=[.456,.062,229],P=[.638,.013,85],pi=Math.PI
function c(k){g.color(...k);g.metalness(k===P?0:k===W?.16:.47);g.roughness(k===P?.88:.37)}
function join(a,b){for(let i=0;i<a.length;i++){let j=(i+1)%a.length;g.quad(a[i],a[j],b[j],b[i])}}
function rot(x,y,z,a,b,d,fn){g.save();g.translate(x,y,z);g.rotate(a,b,d);fn();g.restore()}
function box(k,x,y,z,w,h,d){c(k);let r=t=>[[x-w/2,t,z-d/2],[x+w/2,t,z-d/2],[x+w/2,t,z+d/2],[x-w/2,t,z+d/2]],a=r(y),b=r(y+h);join(a,b);g.quad(...a);g.quad(...b)}
function cyl(k,x,y,z,r,h,R=r,n=32){c(k);let row=(t,s)=>Array.from({length:n},(_,i)=>[x+s*Math.sin(i*2*pi/n),t,z+s*Math.cos(i*2*pi/n)]),a=row(y,r),b=row(y+h,R);join(a,b);for(let i=1;i<n-1;i++){g.tri(b[0],b[i],b[i+1]);g.tri(a[0],a[i],a[i+1])}}
function pipe(k,x,y,z,L,r,across=true){rot(x,y,z,across?0:pi/2,0,across?-pi/2:0,()=>cyl(k,0,0,0,r,L,r,12))}
box(P,-32,.01,-39,124,.33,132)
for(let j=-9;j<=2;j++)box(M,j*10,.34,-39,.047,.012,132)
for(let j=-10;j<=2;j++)box(M,-32,.34,j*10,124,.013,.045)
for(let s of [-1,1]){box(Y,s*4,.35,-10,.15,.014,73);box(W,-32,.35,-26+s*4,122,.016,.14)}
for(let j=-4;j<3;j++)box(W,0,.35,j*7,.16,.02,3)
// porcelain enamel logotype and diamond grid
function mark(x,y,z,s){rot(x,y,z,0,0,0,()=>{g.scale(s,s,s);for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(Math.abs(i)+Math.abs(j)<=2&&(i+j)%2===0)rot(i*.53,j*.77,0,0,0,-.48,()=>box(G,-2*Math.cos(.48),-1,0,.43,.62,.13));box(G,6.66,-1.89,0,12.77,.16,.13)})}
box(W,-4,.34,-70,50,46,32);box(G,-4,.37,-70,50.8,9,32.7);box(M,-4,45,-70,50.6,1.8,32.6);box(D,-4,46.82,-70,48,.24,30)
for(let j=0;j<44;j++){let y=9+j*.82;for(let s of [-1,1])box(M,-4+s*25,y,-70,.13,.09,32.1);box(M,-4,y,-53.98,50,.044,.06)}
mark(-15,30,-53.81,2.22)
for(let j=0;j<6;j++){let x=-26+j*8.3;box(D,x,.4,-53.41,6.4,7,.72);for(let k=0;k<14;k++)box(M,x,.71+k*.44,-53,5.84,.28,.14);box(Y,x-3,.35,-52.5,.18,2,.18);cyl(M,x-3,5,-53,.44,11);pipe(M,x-3,16,-53,4,.44)}
for(let i=0;i<5;i++){let x=-62+i*7;box(D,x,0,-73,6.94,21,25);box(G,x,19,-73,7,1,26);cyl(M,x,5,-59,.74,20);pipe(M,x,25,-59,7,.74);for(let j=0;j<7;j++)box(M,x,10+j,-60.5,6,.33,.26)}
for(let i=0;i<10;i++)cyl(i%2?R:W,24,7*i,-91,3.31-i*.142,7,3.31-(i+1)*.142,48)
for(let i of [13,42,67,70])cyl(D,24,i,-91,3.96-i*.02,.45);cyl(D,24,70.45,-91,1.89,.18)
// hemispherical storage vessels, welded courses and regulators
function tank(x,z,s){rot(x,.35,z,0,0,0,()=>{g.scale(s,s,s);cyl(D,0,0,0,7.4,1);cyl(W,0,1,0,7,5,7,56);for(let j=0;j<15;j++){let a=j*pi/32,b=(j+1)*pi/32;cyl(W,0,6+7*Math.sin(a),0,7*Math.cos(a),7*(Math.sin(b)-Math.sin(a)),7*Math.cos(b),56)}for(let y of [1,5.4,6])cyl(M,0,y,0,7.09,.135);for(let j=0;j<24;j++)rot(0,0,0,0,j*pi/12,0,()=>box(M,0,1,7,.042,5,.04));cyl(G,0,12.67,0,2.3,1.35);for(let i=-1;i<=1;i++){cyl(M,i,14,0,.42,2.4);cyl(D,i,16.4,0,.53,.36)}cyl(M,-4,0,6.3,.25,5);pipe(M,-4,5,6.3,2,.26);box(G,0,2.3,6.98,5.8,.22,.16)})}
for(let j=0;j<3;j++){tank(-81+j*17,11,1);tank(-81+j*17,-8,.86);tank(-80+j*13,-45,.74);tank(12+j*6,-36,.39)}
function rack(x,z,L,a=0){rot(x,0,z,0,a,0,()=>{for(let i=0;i<=L;i+=12){for(let s of [-1,1])box(G,i,0,s*1.17,.39,6,.39);box(G,i,6,0,.47,.29,3);for(let j of [-1,0,1])pipe(j?M:Y,i,6.94,j,.26,.5)}for(let s of [-1,1]){for(let y of [5,6.2])box(G,L/2,y,s*1.22,L,.17,.17);for(let i=0;i<L/2;i++)rot(i*2+1,5.6,s*1.22,0,0,i%2?.54:-.54,()=>box(G,0,-.066,0,2.38,.132,.14))}for(let i of [-1,0,1])pipe(M,0,6.95,i,L,.39)})}
rack(-89,21,72);rack(-89,-18,108);rack(-89,-33,72);rack(-18,21,72,pi/2);rack(21,-19,36,pi/2)
for(let [x,z] of [[-31,10],[16,12],[16,-7],[-78,-84]]){box(W,x,.35,z,18,7,13);box(G,x,5.82,z,18.7,1.53,13.7);box(D,x,7.36,z,17,.24,12);box(B,x,3.4,z+6.52,17,1.67,.1);for(let i=-8;i<=8;i+=2)box(M,x+i,3.38,z+6.63,.15,1.78,.17);for(let i=-1;i<=1;i++){cyl(M,x+5*i,7.6,z,2,.65);cyl(D,x+5*i,8.25,z,1.74,.08);for(let k=0;k<6;k++)rot(x+5*i,8.36,z,0,k*pi/3,0,()=>box(M,.84,0,0,1.45,.13,.33))}}
// security barriers and perimeter rails
for(let s of [-1,1]){box(G,s*17,.34,24,23,.62,.36);for(let j=0;j<12;j++)box(M,s*(6+j*2),.84,24,.12,1.66,.14);box(M,s*17,2.49,24,23,.1,.1);cyl(Y,s*5,.34,24,.29,1.92)}
})}
