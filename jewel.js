import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,bounds=90,surfaces={ivory:'cdn/texture-warm-ivory-hand-chiseled-castle-masonry.png.pbr.json',leaf:'cdn/texture-stylized-dense-boxwood-leaves.png.pbr.json'},shader=material(surfaces)
export function mesh(m,l,t){let k=t.jewel;build(m,g=>{
let W=[.91,.05,74],G=[.8,.17,72],P=[.46,.17,295],D=[.24,.05,270],R=[.58,.22,20],L=[.56,.16,143],B=[.46,.1,50],C=[.76,.14,203],T=Math.PI*2,{sin,cos}=Math
function ring(c,x,y,z,r,h,u=r,n=24,f=1){g.save();if(c===W&&k<16)g.surface('ivory',3);if(c===L&&k===6)g.surface('leaf',2);g.color(c);let p=(a,b)=>[x+sin(a)*(b?u:r),y+b*h,z+cos(a)*(b?u:r)*f];for(let i=0;i<n;i++){let a=T*(i+.5)/n,b=a+T/n;g.quad(p(a,0),p(b,0),p(b,1),p(a,1));g.tri(p(a,1),p(b,1),[x,y+h,z]);g.tri(p(b,0),p(a,0),[x,y,z])}g.restore()}
function ball(c,x,y,z,r,h=r,d=r){for(let i=-5;i<5;i++){let a=i*T/20,b=a+T/20;ring(c,x,y+h*sin(a),z,r*cos(a),h*(sin(b)-sin(a)),r*cos(b),14,d/r)}}
function block(c,x,y,z,w,h,d){ring(c,x,y,z,w*.707,h,w*.707,4,d/w)}
if(k===0){ring(W,0,-4,0,4,19,3.5,44);for(let [y,r,c,h,u] of [[0,4.3,G,.4,4],[2,4.1,W,.6,4],[12,3.6,G,.28,3.8],[13,3.8,W,2,4.45],[15,4.55,G,.35,4.55]])ring(c,0,y,0,r,h,u,44);for(let i=0;i<11;i++)ring(i%2?P:[.51,.15,278],0,15.32+i*.83,0,4.86-i*.43,.93,4.28-i*.43,36);ball(G,0,24.6,0,.38);ring(G,0,24,0,.08,3);for(let i=0;i<12;i++){g.save();g.rotate(0,i*T/12,0);block(W,0,11.9,3.78,.57,2.2,.7);if(!(i%2)){block(G,0,7,3.79,1,2.86,.22);block(D,0,7.2,3.94,.72,2.54,.1);ball(D,0,9.7,3.89,.36,.52,.13)}g.restore()}}
if(k===1){block(W,0,-5,0,10,14,4);block(G,0,7.94,0,10,.28,4.22);for(let i=-4;i<=4;i+=2)block(W,i,9,-1.52,1.2,1.2,.85)}
if(k===2){for(let i=0;i<27;i++)block(W,0,i*.375-2,7-i*.59,4,1.38,.68)}
if(k===3||k===4){for(let s of [-1,1]){block(W,3*s,-1,0,1.3,4.5,1.8);block(G,3*s,3,0,1.58,.45,2);for(let j=0;j<9;j++){g.save();g.translate(s*3*cos(j*.19),3.5+3*sin(j*.19),0);g.rotate(0,0,s*j*.19);block(W,0,-.34,0,1.22,.74,1.63);block(G,0,-.35,.85,.69,.72,.15);g.restore()}}ball(G,0,6.5,0,.88,1,.51);ball(C,0,6.5,.48,.47,.63,.23)}
if(k===5){for(let i=0;i<5;i++)ring(i%2?G:W,0,i*.36,0,3-i*.3,.38,2.84-i*.3);ball(G,0,3,0,1.25,1.72,1);ball(G,0,4.8,.55,.8,1.66);ball(G,0,6,1,.96,.85,1);ball(G,0,5.8,1.9,.78,.48,.8);for(let s of [-1,1]){ball(C,s*.54,6.21,1.72,.17);ring(G,s*.58,6.3,.6,.32,1.45,.01);ball(G,s*.94,2.35,.34,.66,.84,1);for(let j=0;j<7;j++){let x=s*(1+j*.43);ring(G,x,3.2+.28*j,-.3,.36,2+sin(j*.55)*1.46,.025,9);ball(G,x,3.32+j*.28,-.3,.41)}}for(let j=0;j<17;j++)ball(G,1.5*sin(j*.21),2,-1.4*cos(j*.21),.49-j*.024)}
if(k===6){block(L,0,-3,0,6,6,1.6);block([.62,.17,133],0,3,0,5.96,.16,1.52)}
if(k===7){ring(B,0,-.2,0,.35,6,.16);for(let i=0;i<4;i++)ring(i%2?L:[.44,.13,150],0,1+i*1.55,0,2.15-i*.35,4.5,0)}
if(k===8){ring(W,0,-4,0,5,4.3);for(let i=0;i<8;i++)ring(W,4*cos(i*T/8),0,4*sin(i*T/8),.28,5);ring(P,0,5,0,5.6,4,.1);ring(G,0,5,0,5.7,.3)}
if(k===9){ring(B,0,0,0,1.6,1.9,1.95,12);for(let i=0;i<8;i++)ring(G,1.7*cos(i*T/8),1,1.7*sin(i*T/8),.062,6);for(let i=0;i<18;i++){let a=i*T/18,b=a+T/18;g.color([R,G,P,W][i%4]);function p(a,j){let r=1+4.3*sin(j*T/32);return [r*sin(a),5+j*.77,r*cos(a)]}for(let j=0;j<16;j++)g.quad(p(a,j),p(b,j),p(b,j+1),p(a,j+1))}ball(G,0,17,0,1.32,.7)}
if(k===10){for(let j=-14;j<=14;j++){let y=2.25-j*j*.01;block(W,0,y-1.35,j*.71,6,1.35,.76);for(let s of [-1,1])block(G,s*2.84,y,j*.71,.33,.67,.73)}}
if(k===11){ring([.41,.096,282],0,-20,0,25,72,1,8);ring([.73,.08,278],0,34,0,7,19,0,8)}
if(k===12){ring(B,0,-2,0,10,17,8,13);ring(L,0,15,0,8,.55,8.4,13)}
if(k===13){for(let j=0;j<12;j++){let x=sin(j*37)*1.2,z=cos(j*13);ring(L,x,-.25,z,.065,.66,.02,5);ball([R,W,G,P][j%4],x,.37,z,.15,.13);for(let i=0;i<4;i++)ball([R,W,G,P][j%4],x+.12*sin(i*1.57),.36,z+.12*cos(i*1.57),.087,.065);ball(G,x,.47,z,.067)}}
if(k===14){ring(W,0,-2.3,0,13.17,2.32,12.98,80);ring(G,0,0,0,13,.08,13,80);ring(W,0,.08,0,12.7,.035,12.7,80);for(let i=0;i<12;i++){g.save();g.rotate(0,i*T/12,0);block(G,0,.115,6,.18,.012,8);ring(G,0,.115,10,.87,.03,.87,4,1.6);g.restore()}}
if(k===15){ring(B,0,-.4,0,.13,1.8);block(B,0,.9,0,4,.15,.16)}
if(k===16||k===17){if(k===16){ring(B,0,0,0,.39,.68,.59);ring(P,0,.54,0,.6,.16);ring(G,0,.7,0,.56,.21,.2);ball(G,0,.95,0,.14)}else{block(R,0,0,0,1.6,.92,1);ball(R,0,.88,0,.8,.45,.51);for(let s of [-1,1])block(G,.59*s,0,0,.16,1.18,1.08);block(G,0,.74,0,1.8,.16,1.14);ball(C,0,.83,.61,.2)}}
if(k===18){ring(W,0,0,0,.6,1.2,.31);ring(G,0,1.2,0,.4,.45,.84)}
if(k===19){ball(W,0,.81,0,.66,.65,.79);for(let i=0;i<15;i++)ball(W,.49*sin(i*7),.7+.42*cos(i*4),.53*cos(i*7),.27);ball(D,0,.93,.69,.33,.42,.31);ball(G,0,.48,.72,.12);for(let s of [-1,1]){ball(D,.39*s,1,.64,.12,.29,.09);for(let j of [-1,1])ring(D,s*.26,0,.37*j,.055,.58);ball(W,s*.14,1.06,.94,.12);ball(D,s*.14,1.06,1.03,.058)}}
if(k>=20&&k<=22){ball(L,0,1,0,.79,.86,.66);ball([.74,.13,123],0,1,.34,.58,.59,.4);ball(L,0,1.97,0,.56,.62,.49);ball(k===22?G:R,0,2.42,0,.62,.32,.55);ball(D,0,1.78,.47,.3,.09,.08);for(let s of [-1,1]){ball(L,s*.74,1.24,0,.26,.6,.3);ball(L,s*.39,.28,0,.28,.3,.43);ball(W,s*.19,2.12,.45,.17);ball(D,s*.17,2.1,.59,.09);ring(W,.26*s,1.71,.52,.08,.25,0);if(k===22)ring(W,s*.44,2.51,0,.17,.72,0)}ring(B,.85,.81,.47,.1,1.72,.3);if(k>20){ball(D,-.26,1.2,.89,.86,.96,.22);ball(G,-.26,1.2,1.08,.34,.35,.13)}}
if(k===24){for(let s of [-1,1])ball(G,.2*s,0,0,.24,.18,.06)}
},surfaces)}
