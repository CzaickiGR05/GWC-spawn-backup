import {regatta} from "./regatta"
import {lookout} from './lookout'
import {wind} from './breeze'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',bounds=56
export const surfaces={oakCape:'cdn/texture-weathered-gray-brown-salt-stained-oak-grain.png.pbr.json',redCape:'cdn/texture-old-new-england-red-brick-white-mortar.png.pbr.json',canvasCape:'cdn/texture-woven-natural-white-canvas.png.pbr.json'}
const sheet=new OffscreenCanvas(1024,512),ctx=sheet.getContext('2d');ctx.fillStyle='#12485a';ctx.fillRect(0,0,1024,512);['AMITY ISLAND','WELCOMES YOU','TOWN HALL','BEACH CLUB'].forEach((t,i)=>{ctx.font='bold 98px serif';ctx.fillStyle=i===1?'#f7bc55':'#fffadf';ctx.textAlign='center';ctx.fillText(t,512,101+i*128,990)})
const face=new OffscreenCanvas(256,96),f=face.getContext('2d');f.font='bold 85px sans-serif';f.fillStyle='white';f.fillText('STOP',5,80,246)
export const textures={regattaPrint:{source:regatta},stopFace:{source:face},capeSigns:{source:sheet}},shader=wind(material(surfaces,textures),'cape')
export const lods=[360,128,48]
export function mesh(m,lod,t){let k=t.cape;build(m,g=>{
const W=[.94,.01,80],D=[.23,.03,208],R=[.56,.21,30],O=[.72,.18,45],Y=[.87,.16,90],T=[.54,.12,170],B=[.53,.11,233],M='oakCape',F='redCape',P=Math.PI,C=Math.cos,S=Math.sin
function set(c){if(typeof c==='string')g.surface(c,2);else g.color(...c)}
function loft(c,a,b){g.save();set(c);for(let i=0;i<a.length;i++){let j=(i+1)%a.length;g.quad(a[i],a[j],b[j],b[i]);if(i>1){g.tri(a[0],a[i-1],a[i]);g.tri(b[0],b[i-1],b[i])}}g.restore()}
function b(c,x,y,z,w,h,d){let u=w/2,v=d/2,e=Math.min(.035,u*.22,v*.22),r=[[-u+e,-v],[u-e,-v],[u,-v+e],[u,v-e],[u-e,v],[-u+e,v],[-u,v-e],[-u,-v+e]],row=a=>r.map(([i,j])=>[x+i,a,z+j]);loft(c,row(y-h/2),row(y+h/2))}
function tube(c,x,y,z,r,h,f=r,n=20){n=Math.max(n,Math.min([96,64,36,20][lod],Math.ceil(Math.sqrt(r)*[68,43,29,14][lod])));let row=(a,w)=>Array.from({length:n},(_,i)=>[x+w*C(2*P*i/n),a,z+w*S(2*P*i/n)]);loft(c,row(y,r),row(y+h,f))}
function sign(i,y,z,w,h){b(M,0,y,z,w+.14,h+.16,.15);g.save();g.texture('capeSigns');g.quad(...[[0,0],[1,0],[1,1],[0,1]].map(([u,v])=>[(u-.5)*w,y+(.5-v)*h,z+.081,u,(i+v)/4]));g.restore()}
if(k===0){for(let [c,y,r,h,f] of [[F,-2,4,18,2.46],[D,16,2.55,.7,3],[W,16.7,3,.45,3],[D,17.15,2,.65,2],[Y,17.8,1.83,2,1.83],[D,19.8,2.4,1.9,.14],[D,21,.13,2,.1]])tube(c,0,y,0,r,h,f,48);for(let i=0;i<24;i++){let a=i*P/12;tube(D,2.85*C(a),17,2.85*S(a),.05,1.25);tube(D,1.86*C(a),17,1.86*S(a),.08,3)}for(let i=0;i<4;i++)b(D,0,2+i*3,3.75-i*.25,.85,1.54,.37);for(let s of [-1,1]){b(M,s*5,.49,5,.12,.13,15);for(let j=0;j<8;j++)b(M,s*5,0,j*2-2,.15,1.4,.16)}}
if(k===1){
 const gold=[.846,.135,89],edge=[.705,.11,78],paint=[.83,.028,82],bolt=[.37,.019,66]
 for(let x of [-4.42,-1.48,1.48,4.42]){
 b(M,x,2.65,-.17,.228,7.1,.235)
 b(paint,x,2.64,-.05,.205,7.02,.018)
 g.save();g.translate(x,1.68,-1.09);g.rotate(.49,0,0);b(M,0,0,0,.16,4.03,.15);b(paint,.081,0,0,.008,4,.136);g.restore()
 b(M,x,.07,-1,.23,.15,2.24)
 for(let h of [.19,1.17,3.48,5.88]){b(bolt,x,h,-.18,.244,.089,.26);b(D,x,h,-.327,.051,.051,.04)}
 }
 for(let y of [1.64,3.93,6.23])b(M,0,y,.035,10.92,.148,.162)
 for(let j=0;j<11;j++)b(M,j-5,3.94,.163,.996,4.91,.092)
 for(let a of [-1,1]){
 b(gold,a*5.4,3.94,.243,.2,4.88,.126);b(edge,a*5.491,3.94,.298,.027,4.88,.044)
 b(gold,0,3.94+a*2.45,.243,11.04,.24,.147);b(edge,0,3.94+a*2.56,.314,11.06,.04,.039)
 b([.94,.113,92],0,3.94+a*2.34,.313,10.63,.035,.035)
 for(let x of [-5.4,-4.42,-1.48,1.48,4.42,5.4]){g.save();g.translate(x,3.94+a*2.45,.317);g.rotate(P/2,0,0);tube(bolt,0,0,0,.031,.014,.022,6);g.restore()}
 }
 g.save();g.texture('regattaPrint');g.quad([-5.31,1.60,.218,.032,.944],[5.31,1.60,.218,.967,.944],[5.31,6.28,.218,.967,.065],[-5.31,6.28,.218,.032,.065]);g.restore()
}
if(k>=2&&k<=5){let cab=k===2,r=cab?1.34:1.48,h=cab?2.43:1.85;for(let i=0;i<24;i++){let a=i*P/12,q=a+P/12,c=i%2?"canvasCape":[O,O,B,T][k-2];g.save();set(c);let A=[r*C(a),h,r*S(a)],L=[r*C(q),h,r*S(q)];g.tri(A,L,[0,h+(cab?1.38:.62),0]);let y=cab?-.3:h-.14;g.quad(A,L,[L[0],y,L[2]],[A[0],y,A[2]]);g.restore()}tube(M,0,-.35,0,.045,cab?4.75:2.89);if(!cab){b([R,Y,B][k-3],0,.055,0,1.22,.06,2.6);for(let j of [-1,1])b(W,0,.09,j,1.22,.02,.09)}}
if(k===6)lookout(g,b,(c,x,y,z,r,h)=>tube(c,x,y,z,r,h),'oakCape',false)
if(k===7||k===8){let w=k===7?9:4;b(M,0,-.24,0,w,.46,4);for(let i=0;i<12;i++)b(M,0,0,i/3-1.835,w,.05,.32);for(let s of [-1,1]){tube(M,s*(w/2-.13),-6,0,.14,7);for(let y of [.49,.96])b(M,s*(w/2-.13),y,0,.15,.12,4)}}
if(k===9){b(F,0,-.15,0,10,.5,2);b(W,0,.04,1,.19+9.8,.16,.21)}
if(k===10){tube(M,0,-1,0,.17,10,.106);b(M,0,8.5,0,2,.16,.15);for(let u of [-.8,0,.8])tube(D,u,8.5,0,.06,.24)}
if(k===11){b(T,0,.03,0,3,.03,8);for(let s of [-1,1])b(W,s*1.54,.035,0,.22,.05,8)}
if(k===12){for(let i=-2;i<=2;i++)tube(W,i*1.4,0,4,.22,5);b(W,0,5,4,8,.46,2.4);sign(2,5,5.23,6,.67);b(W,0,8,0,2.8,5,2.7);tube(D,0,10,0,2.25,4,0,4)}
if(k===13)sign(3,3,3.52,5,.69)
if(k===14){tube(R,0,-.7,0,1.17,1.2,.93);for(let i=0;i<4;i++)tube(R,.61*C(i*1.57),.48,.61*S(i*1.57),.07,2);tube(R,0,2.4,0,.8,.4,.29);tube(Y,0,1,0,.42,.66,.17)}
if(k===15){for(let s of [-1,1])b(Y,s*.48,.22,0,.31,.38,2.54);b(Y,0,.14,0,1,.21,2.49);for(let s of [-1,1])b(Y,0,.24,s*1.14,1,.37,.36)}
if(k===16){for(let i=-6;i<=6;i++)b(M,i*.32,.38,0,.14,1.22,.07);for(let y of [.24,.76])b(D,0,y,0,4,.026,.035)}
if(k===17){for(let s of [-1,1]){set(W);g.tri([0,0,0],[s*.5,.22,0],[s,.13,-.24]);g.tri([0,0,.18],[s*.5,.22,0],[0,0,0])}}
if(k>=18&&k<=20){set([R,Y,T][k-18]);g.tri([0,0,0],[0,-.45,0],[.91,-.1,.18])}
if(k>=21&&k<=23){tube(M,0,-.82,0,.205,8.86,.035,12);let seed=k*151,rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);for(let j=0;j<58;j++){let a=j*2.4+rand()*.46,y=1.15+j*.117,r=(8.5-y)**.82*.52*(.64+rand()*.59),drop=r*(.13+rand()*.22);for(let n=0;n<6;n++){let d=n/6,e=(n+1)/6,w=r*(.09+.11*S(d*3)),h=y-drop*d+.14*S(4*d);let X=r*d*C(a),Z=r*d*S(a),xx=r*e*C(a),zz=r*e*S(a);set([.27+rand()*.09,.048,126+rand()*31]);g.tri([X,h+.11,Z],[xx,h-.125,zz],[X-.108*S(a),h,Z+.108*C(a)]);for(let side of [-1,1]){let u=a+side*(.62+rand()*.68),v=w*(.65+rand());let x=X+v*C(u),z=Z+v*S(u),H=h-.16*rand()+.05;set([.29+rand()*.16,.038+rand()*.038,116+rand()*42]);g.tri([X,h+.09,Z],[x,H,z],[xx,h-.07,zz]);g.tri([x,H,z],[xx,h-.07,zz],[x+.16*C(a),H-.15,z+.16*S(a)])
 if(lod<2){for(let j=0;j<(lod===0?8:4);j++){let f=j*.125+.05,ang=u+side*(.46+.49*S(j*17+n)),L=.054+.078*(1-f),A=X+(x-X)*f,B=h+(H-h)*f,D=Z+(z-Z)*f;set([.35+.093*S(j*5+a),.066,129+15*C(a)]);g.tri([A,B,D],[A+.028*C(a),B+.019,D+.028*S(a)],[A+L*C(ang),B+.055*C(3*j)-.037,D+L*S(ang)])}}}}}}
if(k===28){tube(M,0,-.6,0,.16,8.5,.095);for(let y of [6.44,7.38]){b(M,0,y,0,2.5,.14,.14);for(let x of [-1,-.57,0,.57,1]){tube(D,x,y,0,.053,.31);tube(T,x,y+.17,0,.093,.1)}}for(let y of [1,1.23])tube(Y,0,y,0,.155,.13)}
if(k===29){b(M,0,.34,0,.12,1.6,.12);b(M,0,1,0,.29,.1,.58);b(D,0,1.16,0,.28,.26,.55);for(let i=0;i<10;i++){let a=(i-5)*.314;g.save();g.translate(.13*S(a),1.26+.13*C(a),0);g.rotate(0,0,-a);b(T,0,0,0,.055,.04,.56);g.restore()}b(R,.16,1.39,0,.02,.31,.04);b(R,.16,1.52,.06,.025,.08,.15)}
if(k>=30&&k<=32){tube(D,0,-.5,0,.042,2.9);g.save();g.rotate(0,0,k===32?.785:.3927);g.restore();let n=k===32?4:8;for(let [z,r,c] of [[0,.535,D],[.022,.52,W],[.033,.487,k===32?Y:R]]){let row=a=>Array.from({length:n},(_,i)=>[r*C((i+(n===4?0:.5))*2*P/n),2+r*S((i+(n===4?0:.5))*2*P/n),a]);loft(c,row(z),row(z+.01))}if(k===32){b(D,0,2,.05,.38,.084,.01);b(D,0,2,.05,.084,.45,.01)}else{g.save();g.texture('stopFace');g.quad(...[[0,0],[1,0],[1,1],[0,1]].map(([u,v])=>[(u-.5)*.84,2+(.5-v)*.34,.05,u,v]));g.restore()}}
if(k===33){for(let i=0;i<3;i++){b(M,(i-1)*1.75,.34,0,.15,1.55,.14);b(W,(i-1)*1.75,.96,0,.155,.11,.145)}for(let y of [.37,.81])b(M,0,y,0,3.55,.126,.087)}
if(k===24)b(Y,0,0,0,.13,.022,2.8)
if(k===27){b(M,0,3,0,.12,.14,2);for(let i of [-.48,.48])b(D,i,2.72,.76,.035,.61,.035);sign(3,2.43,.85,1.8,.41)}
if(k===26){b(M,0,-.3,0,1.7,.6,1.64);b(M,0,.04,0,1.83,.09,1.66)}
if(k===25){b(M,0,-.15,0,2,.27,4);for(let i=-6;i<=6;i++)b(M,0,.01,i*.302,2,.043,.295)}
},surfaces,textures)}
