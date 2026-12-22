import {coastZ as Z,coastY as Y} from './crownRoad'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
import {surfaces} from './fief'
export {surfaces}
export const schema='u8',bounds=340,shader=material(surfaces)
export function port(add,lamp){for(let i=0;i<=10;i++){let x=102+i*120;spawn({ny:true,quayEast:i,at:[7,x-9000,0,0],passable:false})}
for(let i=0;i<6;i++)add(4+i%3,1309+21*(i%3),2,i<3?79:163,i<3?0:Math.PI)
for(let x=134;x<1360;x+=92){add(7,x,Y(x),Z(x)+8);lamp(x,Y(x)+4,Z(x)+8,16)}lamp(1442,24,61,35);for(let z of [77,117,165])lamp(1380,7,z,21)}
export function mesh(m,l,t){build(m,g=>{let i=t.quayEast,O=102+i*120,S=[.64,.025,241],T=[.39,.061,51],D=[.28,.025,235],W=[.87,.02,84],R=[.55,.16,32],L=[.95,.16,81],A=[.73,.135,70],B=[.41,.08,213];function c(a){g.surface(a===S?'royalStone':null,3);g.color(...a);g.emissive(...a,a===L?4:0)}function b(a,x,y,z,w,h,d,r=0){c(a);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],r)}function cy(a,x,y,z,r,h,q=r){c(a);g.cylinder([x,y,z],[x,y+h,z],r,q,20)}function rod(a,x,y,z,u,v,w,r){c(a);g.cylinder([x,y,z],[u,v,w],r,r,8)}
for(let j=0;j<30;j++){let x=O+j*4;if(x>=1350)break;let u=x+4,z=Z(x),v=Z(u),h=Y(x),k=Y(u),d=Math.hypot(4,v-z);g.save();g.translate(x-O+2,(h+k)/2,(z+v)/2);g.rotate(0,Math.atan2(4,v-z),0);g.rotate(-Math.atan2(k-h,d),0,0);b(S,0,-.49,0,14,1.24,d+.36);for(let s of [-1,1]){b(W,s*5.95,.14,0,.14,.024,d+.34);if(x>166&&x<1274){b(S,s*6.85,-.72,0,.65,3,d+.36);b(D,s*6.85,.82,0,.75,.16,d+.36);if(j%3===0)b(L,s*6.57,1,0,.21,.21,.24)}}if(j%2===0)b(A,0,.145,0,.13,.025,2.6);g.restore()}
if(i!==10)return;g.translate(-O,0,0);b(S,1367,-1.95,120,42,8.2,130);b(S,1414,-2,61,64,8,12);b(S,1403,-2,179,36,7,9)
for(let z of [91,135]){for(let j=0;j<78;j++)b(T,1388+j*.62,1.76,z,.59,.44,5);for(let j=0;j<=8;j++)for(let s of [-1,1]){cy(T,1389+j*6,-6,z+s*2.5,.32,8.7);cy(W,1389+j*6,2.55,z+s*2.5,.34,.22)}}
for(let j=0;j<3;j++){g.save();g.translate(1400+j%2*18,-1.38,j===2?142:84);c(j===1?R:B);g.hull([[-7,-.6,-2],[-7,-.6,2],[5,-.6,0],[-7,1.6,-2.6],[-7,1.6,2.6],[4,1.6,2.5],[4,1.6,-2.5],[9,2.3,0]]);b(T,-1,1.62,0,12,.17,4.9);b(W,-1,3,0,4,3,4,.14);b(D,-1,4.05,0,4.1,.77,4.08);b(W,-1,4.6,0,4.6,.24,4.6);cy(D,2,1,0,.13,9);rod(T,2,8,0,-6,6,0,.12);cy(L,2,10,0,.23,.3);g.restore()}
for(let j=0;j<4;j++)cy(j%2?R:W,1442,2+j*5,61,5-j*.55,5,4.45-j*.55);cy(D,1442,22,61,4,.69);cy(L,1442,22.69,61,2.45,3);cy(D,1442,25.69,61,3.65,3,.25);for(let k=0;k<10;k++)cy(D,1442+2.56*Math.cos(k*.628),22,61+2.56*Math.sin(k*.628),.14,4)
for(let z of [69,112,166]){cy(D,1381,2,z,1.32,2);cy(A,1381,4,z,.54,10);rod(A,1381,14,z,1395,17,z,.44);rod(D,1381,7,z,1394,17,z,.18);cy(D,1395,6,z,.06,11);b(A,1395,6,z,.65,.84,.65);for(let j=0;j<7;j++){let x=1361+j%4*2.3,y=j>3?5.2:3.15;b(T,x,y,z,2,2,2,.06);for(let s of [-1,1])b(D,x+s*.7,y,z,.11,2.05,2.05)}}
},surfaces)}
