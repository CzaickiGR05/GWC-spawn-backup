import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',bounds=920
export const shader=material()
export function mesh(m){build(m,g=>{
const G=[.363,.06,170],W=[.84,.012,247],M=[.601,.029,247],D=[.286,.02,225],R=[.56,.163,38],Y=[.827,.14,78],B=[.456,.062,229],P=[.638,.013,85],pi=Math.PI
function c(k){g.color(...k);g.metalness(k===P?0:k===W?.16:.47);g.roughness(k===P?.88:.37)}
function join(a,b){for(let i=0;i<a.length;i++){let j=(i+1)%a.length;g.quad(a[i],a[j],b[j],b[i])}}
function rot(x,y,z,a,b,d,fn){g.save();g.translate(x,y,z);g.rotate(a,b,d);fn();g.restore()}
function box(k,x,y,z,w,h,d){c(k);let r=t=>[[x-w/2,t,z-d/2],[x+w/2,t,z-d/2],[x+w/2,t,z+d/2],[x-w/2,t,z+d/2]],a=r(y),b=r(y+h);join(a,b);g.quad(...a);g.quad(...b)}
function cyl(k,x,y,z,r,h,R=r,n=32){c(k);let row=(t,s)=>Array.from({length:n},(_,i)=>[x+s*Math.sin(i*2*pi/n),t,z+s*Math.cos(i*2*pi/n)]),a=row(y,r),b=row(y+h,R);join(a,b);for(let i=1;i<n-1;i++){g.tri(b[0],b[i],b[i+1]);g.tri(a[0],a[i],a[i+1])}}
function pipe(k,x,y,z,L,r,across=true){rot(x,y,z,across?0:pi/2,0,across?-pi/2:0,()=>cyl(k,0,0,0,r,L,r,12))}
// porcelain enamel logotype and diamond grid
function mark(x,y,z,s){rot(x,y,z,0,0,0,()=>{g.scale(s,s,s);for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(Math.abs(i)+Math.abs(j)<=2&&(i+j)%2===0)rot(i*.53,j*.77,0,0,0,-.48,()=>box(G,-2*Math.cos(.48),-1,0,.43,.62,.13));})}
// hemispherical storage vessels, welded courses and regulators
function tank(x,z,s){rot(x,.35,z,0,0,0,()=>{g.scale(s,s,s);cyl(D,0,0,0,7.4,1);cyl(W,0,1,0,7,5,7,56);for(let j=0;j<15;j++){let a=j*pi/32,b=(j+1)*pi/32;cyl(W,0,6+7*Math.sin(a),0,7*Math.cos(a),7*(Math.sin(b)-Math.sin(a)),7*Math.cos(b),56)}for(let y of [1,5.4,6])cyl(M,0,y,0,7.09,.135);for(let j=0;j<24;j++)rot(0,0,0,0,j*pi/12,0,()=>box(M,0,1,7,.042,5,.04));cyl(G,0,12.67,0,2.3,1.35);for(let i=-1;i<=1;i++){cyl(M,i,14,0,.42,2.4);cyl(D,i,16.4,0,.53,.36)}cyl(M,-4,0,6.3,.25,5);pipe(M,-4,5,6.3,2,.26);box(G,0,2.3,6.98,5.8,.22,.16)})}
function rack(x,z,L,a=0){rot(x,0,z,0,a,0,()=>{for(let i=0;i<=L;i+=12){for(let s of [-1,1])box(G,i,0,s*1.17,.39,6,.39);box(G,i,6,0,.47,.29,3);for(let j of [-1,0,1])pipe(j?M:Y,i,6.94,j,.26,.5)}for(let s of [-1,1]){for(let y of [5,6.2])box(G,L/2,y,s*1.22,L,.17,.17);for(let i=0;i<L/2;i++)rot(i*2+1,5.6,s*1.22,0,0,i%2?.54:-.54,()=>box(G,0,-.066,0,2.38,.132,.14))}for(let i of [-1,0,1])pipe(M,0,6.95,i,L,.39)})}
for(let [x,z] of [[-70,-97],[31,-44],[30,-98],[-121,-184],[108,-145],[87,-148]]){box(W,x,.35,z,18,7,13);box(G,x,5.82,z,18.7,1.53,13.7);box(D,x,7.36,z,17,.24,12);box(B,x,3.4,z+6.52,17,1.67,.1);for(let i=-8;i<=8;i+=2)box(M,x+i,3.38,z+6.63,.15,1.78,.17);for(let i=-1;i<=1;i++){cyl(M,x+5*i,7.6,z,2,.65);cyl(D,x+5*i,8.25,z,1.74,.08);for(let k=0;k<6;k++)rot(x+5*i,8.36,z,0,k*pi/3,0,()=>box(M,.84,0,0,1.45,.13,.33))}}
// primary boiler house, fluted cladding, turbine gallery
// Bent boiler house: a shallow circular curtain over a skewed footprint.
function front(x){return -228+.005*(x+8)**2-.19*(x+8)}
function panel(x,y,z){return [x,y,front(x)+z]}
for(let j=0;j<76;j++){
 let a=-65+1.5*j,b=a+1.5
 for(let [k,y,h,d] of [[W,.15,86,0],[M,86,87.42,.55],[D,87.42,87.77,-.4]]){
 c(k);let row=t=>[panel(a,t,d),panel(b,t,d),panel(b,t,-69),panel(a,t,-69)];let A=row(y),L=row(h);for(let i of [0,1,2,3]){if(i===1&&j!==75||i===3&&j!==0)continue;let e=(i+1)%4;g.quad(A[i],A[e],L[e],L[i])}g.quad(...L);g.quad(...A)}
 if(a>=-26&&a<34){c(G);g.quad(panel(a,48,.74),panel(b,48,.74),panel(b,48.7,.74),panel(a,48.7,.74))}
 
}
for(let x of [-65,49]){box(M,x,0,front(x),1.9,87,2);for(let i=0;i<34;i++)box(M,x,2*i+16,front(x)-34,.27,.24,68)}
rot(-33,56,front(-33)+1.1,0,.415,0,()=>mark(0,0,0,5.42))
for(let j=0;j<10;j++){let x=-59+j*11.4;rot(x,0,front(x),0,Math.atan(.19-.01*(x+8)),0,()=>{box(G,0,0,1,10,17,3);box(D,0,0,3,8,10,2);for(let a=0;a<13;a++)box(M,0,.7+a*.67,4.1,7.6,.54,.36);for(let k=0;k<2;k++){cyl(M,-5+k*1.6,5,7,.66,20);pipe(M,-5+k*1.6,25,-1,8,.65,false)}})}
for(let j=0;j<6;j++){let x=56+j*14;box(D,x,0,-258,14,42,66);box(G,x,36,-258,14,4,67);cyl(M,x,0,-223,1.22,51);pipe(M,x,51,-223,14,1.22);for(let a=0;a<16;a++)box(M,x,12+a*1.35,-225,13,.38,.64);rot(x,18,-216,.51,0,0,()=>box(M,0,-16,0,2,32,2))}
for(let i=0;i<12;i++)cyl(i%2?R:W,147,10.66*i,-270,7-i*.244,10.66,7-(i+1)*.244,64)
for(let y of [18,64,124,128])cyl(D,147,y,-270,8-y*.023,.57);cyl(D,147,128.57,-270,4.18,.26)
for(let j=0;j<3;j++){tank(-112+j*36,-54,2);tank(-112+j*36,-19,2);tank(59+j*36,-66,2);tank(59+j*36,-28,2)}
for(let j=0;j<7;j++){tank(-145+j*23,-160,1.32);tank(-145+j*23,-136,1.32)}
for(let j=0;j<5;j++)tank(32+j*23,-184,1.35)
for(let z of [-77,-111,-201])rack(-151,z,300);rack(-19,-7,204,pi/2);rack(13,-7,204,pi/2);rack(-153,-12,216,pi/2);rack(153,-12,216,pi/2)
for(let i=0;i<4;i++){let x=-153+i*23;box(G,x,0,-260,21,19,60);for(let j=0;j<4;j++){let z=-238-j*14;cyl(M,x,19,z,6.4,1.7);cyl(D,x,20.7,z,5.8,.24);for(let k=0;k<8;k++)rot(x,21,z,0,k*pi/4,0,()=>box(M,3,0,0,5,.17,.97))}}
// dispatch, protected loading bays, fuel transports
function truck(x,z,a){rot(x,.32,z,0,a,0,()=>{box(D,0,.57,0,2.42,.63,16);box(W,0,1,-6.6,2.53,2.64,3.4);box(B,0,2.06,-6.73,2.56,1.05,3.23);box(M,0,1,-8.32,1.54,.92,.13);pipe(W,0,2.41,-4.6,12.46,1.21,false);for(let k=0;k<5;k++)pipe(M,0,2.41,-4.4+3*k,.096,1.235,false);for(let s of [-1,1]){box(G,1.2*s,2.09,1.6,.075,.64,12);for(let b of [-7,-4,-2.76,5.41,6.77]){pipe(D,1.04*s-.26,.55,b,.52,.55);pipe(M,1.04*s-.29,.55,b,.58,.315)}}})}
truck(-5,-73,0);truck(5,-150,pi);truck(-96,-116,pi/2);truck(48,-127,-pi/2)
for(let s of [-1,1]){box(G,s*91,.3,7,160,.61,.42);for(let j=0;j<40;j++)box(M,s*(11+j*4),.88,7,.12,2.1,.14);box(M,s*91,2.98,7,160,.1,.1);box(W,s*17,0,3,9,5,9);box(B,s*17,2,3,9.2,2,9.2);box(G,s*17,5,3,10,.62,10);for(let j=0;j<10;j++){let z=-j*22;cyl(M,s*10,.3,z,.118,12);pipe(M,s*10-1.6,12,z,3.2,.11);box(D,s*10,11.7,z,3.6,.32,.58)}}
for(let j=0;j<8;j++){let x=-118+j*33;cyl(W,x,0,-315,14,14);cyl(G,x,12,-315,14.1,1);cyl(M,x,14,-315,14,2,7)}
})}
