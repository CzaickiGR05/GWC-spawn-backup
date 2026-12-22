import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',bounds=244
export const surfaces={ruin:'cdn/texture-weathered-grey-brown-rough-cut-fieldstone-block-wall-lime-mortar.png.pbr.json',ironOx:'cdn/texture-weathered-dark-rusted-industrial-steel-with-peeling-black-paint.png.pbr.json',cementOx:'cdn/texture-cracked-weathered-mossy-concrete.png.pbr.json',ivyOx:'cdn/texture-small-dense-dark-green-hedge-leaves.png.pbr.json'}
export const shader=material(surfaces)
export function mesh(m){build(m,g=>{
let seed=912,r=()=>{seed=seed*16807%2147483647;return seed/2147483647},pi=Math.PI,T=2*pi,S=1,F=2,C=3,M=4,D=[.235,.027,293],R=[.427,.157,13],P=[.35,.123,312],G=[.655,.095,62],L=[.76,.173,330],W=[.85,.14,65],A=[.38,.043,211]
function color(c){if(typeof c==='number')g.surface(['','ruin','ironOx','cementOx','ivyOx'][c],c===4?2:4);else{g.color(...c);g.metalness(.44);g.roughness(.41);if(c===L||c===W)g.emissive(...c,1.8)}}
function turn(x,y,z,a,b,c,f){g.save();g.translate(x,y,z);g.rotate(a,b,c);f();g.restore()}
function join(a,b){for(let i=0;i<a.length;i++){let j=(i+1)%a.length;g.quad(a[i],a[j],b[j],b[i])}}
function b(c,x,y,z,w,h,d,n=0,t=1){g.save();color(c);let row=(Y,s)=>Array.from({length:n||4},(_,j)=>[x+s*w*.5*(n?Math.sin(T*j/n):j<2?-1:1),Y,z+s*d*.5*(n?Math.cos(T*j/n):j===1||j===2?1:-1)]);let a=row(y,1),u=row(y+h,t);join(a,u);for(let i=2;i<a.length;i++){g.tri(a[0],a[i-1],a[i]);g.tri(u[0],u[i-1],u[i])}g.restore()}
function arc(c,x,y,z,r,w,d,a=0,end=T,n=80){g.save();color(c);let row=t=>[[0,-1],[w,-1],[w,1],[0,1]].map(([k,s])=>[x+(r+k)*Math.sin(t),y+(r+k)*Math.cos(t),z+s*d/2]);let q=row(a);g.quad(...q);for(let j=1;j<=n;j++){let u=row(a+(end-a)*j/n);join(q,u);q=u}g.quad(...q);g.restore()}
function plant(x,y,z,w){b(M,x,y,z,w,w*.54,w*.86,9,.58);b(M,x,y+w*.49,z,w*.64,w*.18,w*.59,8,.26)}
function ivy(x,y,z,width,len){for(let j=0;j<width*2;j++){let X=x+(r()-.5)*width,H=len*(.18+.82*r()),n=Math.ceil(H/.41);for(let k=0;k<n;k++){X+=r()*.36-.18;let w=(1-k/n*.72)*(.58+r()*.71);b(M,X,y-k*.41,z+r()*.29,w,.54,w*.72,6,1.22);if(k===0)plant(X,y,z,w*1.32)}}}
// Feeder line: crossarms, porcelain and slack cable
let prev
for(let z of [110,94,80,66,51,33,16]){
 let t=Math.min(1,Math.max(0,(z-49)/58)),x=9.6-40*t*t*(3-2*t)+Math.max(0,z-85)*.104
 b(F,x,.1,z,.45,10,.45,12,.61);b(C,x,.13,z,.79,1.32,.79,8);b(F,x,9,z,4.7,.28,.23);for(let k of [-1,1])turn(x+k*.77,8.36,z,0,0,-k*.88,()=>b(F,0,-1,0,.13,2,.12));
 for(let k of [-1.94,0,1.94]){for(let i=0;i<4;i++)b(A,x+k,9.27+i*.17,z,.32,.16,.32,10,.6);if(prev){let row=u=>{let X=x+k+(prev[0]-x)*u,Y=9.94-5.1*u*(1-u),Z=z+(prev[1]-z)*u;return [[X-.04,Y,Z],[X,Y+.058,Z],[X+.04,Y,Z],[X,Y-.058,Z]]};g.save();color(D);for(let j=0;j<16;j++)join(row(j/16),row((j+1)/16));g.restore()}}
 prev=[x,z]
}
for(let s of [-1,1])for(let j=0;j<88;j++){let z=50+r()*52,t=(z-49)/58,x=-40*t*t*(3-2*t)+s*(10.8+r()*5);if(x>8&&x<13&&z<59)continue;plant(x,.21,z,.7+r()*2.5);if(j%6===0)b(S,x,.18,z,2.3,1.13,1.72,7,.65)}
// Reclaimed generator court
b(C,0,.17,-3,56,.34,35);for(let j=0;j<10;j++)for(let s of [-1,1])b(C,s*1.8,.19,16+j*3.42,3.55,.23+r()*.08,3.36)
for(let s of [-1,1]){
 for(let i=0;i<18;i++){let x=s*(4.5+r()*25),z=16+r()*18;plant(x,.28,z,.7+r()*3.3);if(i%3===0)turn(x,.3,z,0,r(),r()*.37,()=>b(S,0,0,0,2,1.1,1.6))}
 for(let j=0;j<7;j++){let z=17+j*4.6;b(S,6*s,.24,z,1.32,j===4?1:2.54,1.32);if(j===4)turn(s*5,.41,z+.63,.21,.4,.1,()=>b(F,0,0,0,1.38,.19,1.38));else b(F,6*s,2.74,z,1.38,.19,1.38);if(j!==4)plant(6*s,2.88,z,1.48)}
 // tufts pushing through the seams
 let hold=seed
 for(let i=0;i<240;i++){
 let z=14.6+r()*33,x=s*(3.48+r()**2*12);if(i%4===0){z=14.3+Math.floor(r()*10)*3.42;x=s*(.55+r()*3)}
 for(let j=0;j<8;j++){let a=r()*T,X=x+r()*.38,Z=z+r()*.4,H=.28+r()*.76,dx=Math.sin(a),dz=Math.cos(a);g.save();g.color(.39+r()*.24,.093,100+r()*44);let A=[X,.31,Z],B=[X+.093*dz,.31,Z-.093*dx],U=[X+.12*dx,.34+H*.66,Z+.12*dz],V=[U[0]+.066*dz,U[1],U[2]-.066*dx];g.quad(A,B,V,U);g.tri(U,V,[X+.37*dx,.34+H,Z+.37*dz]);g.restore()}}
 seed=hold
 // Side wings, tall broken grid lights
 b(S,s*27.6,.45,-3,.8,9,34);b(S,s*19,.45,-19.7,18,9,.8)
 for(let j=0;j<4;j++){let X=s*(12.5+j*4.3);b(S,X,.44,13,4.32,2.4,.84);b(S,X,7.8,13,4.32,1.6,.84);for(let k=-2;k<=2;k++){let x=X+k*.83;b(F,x,2.8,13,.088,5,.14);for(let l=0;l<4;l++)if(r()>.32)b(A,x,2.9+l*1.21,12.96,.79,1.16,.05)}for(let k=0;k<5;k++)b(F,X,2.85+k*1.22,13,4.33,.09,.22);b(C,X+s*2,.39,13, .68,9.5,1.62);ivy(X,9.58,13.65,4.4,5+r()*5)}
 for(let j=0;j<6;j++){let z=11-j*5.7;b(F,19*s,9.24,z,18,.49,.53);if(j!==2&&j!==3)b(C,s*19,9.47,z-.94,18,.34,5.68);for(let x of [10,26]){b(F,x*s,.45,z,.47,8.9,.5);b(C,x*s,.51,z,1,.97,1)}if(j%2)ivy(26*s,9.7,z,3,4)}
 // oxidized horizontal turbine casings
 for(let z of [-13,-4,6]){let x=s*20;b(C,x,.5,z,6,1.04,5);turn(x,3,z,pi/2,0,0,()=>{b(F,0,-2,0,4,4,4,32);for(let j=-4;j<=4;j++)b(j%4?D:G,0,j*.51,0,4.24,.12,4.24,32);b(D,0,2.1,0,3.95,.14,3.95,36);b(F,0,2.25,0,1.35,.45,1.35,24);for(let j=0;j<14;j++)turn(0,2.27,0,0,j*T/14,0,()=>b(A,0,0,1.16,.18,.13,1.18))});for(let k=0;k<6;k++)plant(x+(r()-.5)*7,.51,z+2+r(),1.6*r()+.41)}
 // paired flues with inspection bands
 let H=s<0?33:24,x=s*22;b(S,x,.51,-17,6,H,6,36,.6);for(let i=1;i<=H;i+=2)b(i>H-7?R:F,x,i,-17,6.3-i*.071,.34,6.3-i*.071,36);b(F,x,H,-17,4.4,1,4.4,36);b(D,x,H+1,-17,3.8,.04,3.8,36);for(let j=0;j<7;j++)ivy(x+(r()-.5)*3,H*r()*.6+10,-14.65,1.3,8)
 // hall side openings and steel ribs
 for(let j=0;j<6;j++){let z=-18+j*6.1;b(S,s*10,.49,z,1.35,15,1.7);b(F,s*10,7,z,1.44,1,1.84);b(C,s*10,.51,z,2,1.64,2);b(F,0,15.4,z,21,.54,.5);for(let k of [-1,1])turn(k*6.9,15.6,z,0,0,k*.56,()=>b(F,0,-.14,0,7,.28,.36));if(j<5){b(S,s*10,9,z+3,.7,6.34,5);b(F,s*9.8,8.7,z+3,1,.3,5);if(j!==2)b(C,s*7,15.94,z+3,6,.31,6)}}
 // buttressed portal
 b(S,s*7.25,.5,13,6.5,15.6,3);b(F,s*4.16,.48,14.54,.54,8.4,.52);b(R,s*7.13,3.32,14.58,2.63,10.41,.14);for(let k of [-1,1])b(G,s*7.13+k*1.19,3.38,14.68,.084,10.22,.04);b(F,s*9.9,.34,14,1.29,17,2);b(W,s*4.87,2.45,14.67,.19,2.3,.21);ivy(s*8,16.41,14.82,4.5,10);ivy(s*5,16.35,14.72,2,5)
 for(let j=0;j<4;j++){let z=5-j*6;plant(s*9,.51,z,2+r());b(F,s*7,.51,z,1.25,2.36,1.25,12,.66);b(P,s*7,2.78,z,1.22,.36,1.22,12);b(L,s*7,3.14,z,.74,.1,.74,12)}
}
for(let s of [-1,1])for(let j=0;j<4;j++)ivy(s*(4.4+j*.56),8.22,15.06,.79,1.7+r()*3);b(S,0,8,13,8,8.1,3);b(F,0,7.8,14.62,12,.61,.86);b(C,0,16,13,21,.47,3.4);b(S,0,.4,-19.6,21,15.8,1)
// broken magnetic yoke and monumental forked M
arc(D,0,12.25,14.64,0,3.45,.43);arc(G,0,12.25,14.92,3.24,.18,.21);for(let s of [-1,1]){turn(s*1.62,12,15,0,0,-s*.25,()=>b(R,0,-1.85,0,.67,3.9,.34));turn(.69*s,12.74,15,0,0,-s*.61,()=>b(R,0,-1.32,0,.63,2.69,.35));b(G,s*2.02,10,15,.83,.43,.43)}
arc(F,0,16.3,5,9.9,1.52,2.4,-1.86,1.73);arc(R,0,16.3,6.31,10.14,.93,.32,-1.87,1.72);for(let j=-9;j<=8;j++)turn(0,16.3,5,0,0,j*.19,()=>{b(D,0,9.72,0,.41,1.92,3.2);b(G,0,10.31,1.59,.21,.65,.085)})
// council table, suspended gyroscope and empty throne
b(F,0,.51,-5,9,.21,9,48);b(D,0,.72,-5,3.6,.68,3.6,40,.69);b(G,0,1.38,-5,5,.12,5,48);b(P,0,1.5,-5,4.84,.08,4.84,48);for(let i=0;i<3;i++)turn(0,4,-5,0,i*1.04,i*.62,()=>arc(i===1?L:G,0,0,0,1.7+i*.27,.086,.1));for(let i=1;i<=8;i++)turn(0,.72,-5,0,T*i/9,0,()=>{b(D,0,0,3.37,1,.53,.98);b(R,0,.53,3.37,1,.12,.97);b(F,0,.54,3.83,1,1.03,.14)})
for(let j=0;j<6;j++)b(C,0,.51,-16-j*.28,9-j*.47,.18*(j+1),5.72-j*.57);b(D,0,1.59,-17,2,.82,2);b(R,0,2.4,-17.7,2,3.41,.47);for(let i=-6;i<=6;i++)b(F,i*.78,1.25,-18.83,.59,12-Math.abs(i)*1.3,.42);arc(L,0,8,-18.44,3.1,.084,.12);ivy(-6,15.72,-18,6,11);ivy(6,15.72,-18,5,9)
},surfaces)}
