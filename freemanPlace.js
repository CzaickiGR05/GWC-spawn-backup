import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=material()
export function mesh(m){build(m,g=>{
const wall='#73848c',trim='#c6c7bd',roof='#343e48',shadow='#313739',wood='#534337',glass='#353333',door='#f0dfbf',stone='#aba69d'
function b(x,y,z,w,h,d,c){g.color(c);g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2])}
b(0,0,0,11,.5,10,wall);b(0,3.52,0,11,.22,10,wall);for(let s of [-1,1])b(s*5.47,.5,0,.06,3.15,10,wall);b(0,0,6,11,.48,2.22,shadow)
for(let j=0;j<17;j++){let y=.5+j*.18;for(let s of [-1,1]){let x=-5.5;for(let [u,w] of [...(j>=4&&j<=13?s>0?[[-4.53,1],[-2.43,1],[2.43,1],[4.53,1]]:[[-2.64,2.82],[2.66,1.82]]:[]),[5.5,0]]){let a=u-w/2;b((x+a)/2,y,5.02*s,a-x,.176,.064,wall);b((x+a)/2,y,5.06*s,a-x,.013,.03,'#475865');x=u+w/2}}}
for(let j=0;j<17;j++)b(0,.47,5+j*.13,11,.05,.127,'#827770')
for(let j=0;j<3;j++){b(0,0,7.26+j*.34,2.23,.39-j*.12,.34,stone);b(0,.36-j*.12,7.26+j*.34,2.28,.034,.37,trim)}
b(0,3.15,6.3,11.4,.34,2.7,trim);b(0,3.36,7.43,11.6,.53,.27,wall)
for(let s of [-1,1]){
for(let a of [1.21,5.33]){b(s*a,.49,6.96,.163,2.77,.18,trim);b(s*a,3,6.96,.41,.16,.36,trim);b(s*a,.49,6.96,.23,.2,.25,trim)}
for(let h of [.63,1.39])b(s*3.26,h,6.96,4.13,.082,.14,trim);for(let j=0;j<25;j++)b(s*(1.38+j*.155),.7,6.96,.054,.7,.054,trim)
for(let x of [s*2.43,s*4.53]){for(let side of [-1,1]){b(x+side*.565,1.19,5.1,.13,1.75,.14,trim);b(x,1.21+(side+1)*.832,5.1,1.25,.094,.14,trim)}b(x,2,5.24,1.05,.056,.05,trim);b(x,1.16,5.17,1.31,.084,.24,trim)}
for(let k=0;k<8;k++){let x=s*(1.6+k*.53);g.color(k%2?'#2a4232':'#375032');g.sphere([x,.36,7.61],[.54,.42+.07*Math.cos(k*2),.45],9)}
b(s*5.46,.42,5.09,.17,2.79,.17,trim)
}
b(0,.5,5.11,1.41,2.58,.16,trim);b(0,.51,5.21,1.17,2.4,.08,door);for(let y of [.68,1.57]){b(0,y,5.26,.93,y<1?.72:1.18,.04,'#c8b598');b(0,y+.036,5.29,.855,y<1?.65:1.11,.03,door)}b(.485,1.49,5.32,.085,.13,.1,'#906531');b(.94,2.25,5.26,.21,.29,.23,shadow);g.emissive('#ffd884',3);b(.94,2.28,5.32,.16,.18,.18,door);g.emissive(door,0)
let seq=32
function shingles(span,top,run,pos){
 let rows=Math.ceil(run/.185)
 for(let i=0;i<rows;i++){
 let u=i/rows,v=(i+1)/rows,a=span+(top-span)*u,c=span+(top-span)*v
 for(let j=-Math.ceil(span/.41)-1;j<=Math.ceil(span/.41);j++){
 let p=(j+.5*(i%2))*.41,q=p+.405;if(q<=-a||p>=a)continue
 let pt=(x,r,t,h)=>pos(Math.max(-r,Math.min(r,x)),t,h)
 seq=seq*16807%2147483647;g.color(['#58606a','#69707a','#646a72','#515965','#606771','#747679'][seq%6]);let A=pt(p,a,u,.024),B=pt(q,a,u,.024)
 g.quad(A,B,pt(q,c,v,.005),pt(p,c,v,.005));g.color('#252933');g.quad(A,B,pt(q,a,u,0),pt(p,a,u,0))
 }}
}
function cap(a,b,r=.09){g.color('#83848a');g.cylinder(a,b,r,r,8)}
function hip(x,y,z,w,d,h){let k=w*.38
 b(x,y-.17,z,w*2,.17,d*2,'#474e55');cap([x-k,y+h,z],[x+k,y+h,z]);
 for(let s of [-1,1]){
 shingles(w,k,d,(j,t,e)=>[x+j,y+h*t+e,z+s*d*(1-t)])
 shingles(d,0,w-k,(j,t,e)=>[x+s*(w-(w-k)*t),y+h*t+e,z+j]);
 for(let r of [-1,1])cap([x+s*w,y,z+r*d],[x+s*k,y+h,z]);
 b(x+s*w,y-.13,z,.12,.18,2*d,trim);b(x,y-.13,z+s*d,2*w,.18,.12,trim)
 b(x+s*(w+.07),y-.134,z,.14,.117,2*d,'#7d888d');b(x,y-.134,z+s*(d+.07),2*w+.18,.117,.14,'#7d888d');
 for(let i=-4;i<=4;i++)b(x+s*(w+.08),y-.15,z+i*d*.22,.16,.16,.04,trim)
 g.color('#919999');g.tube([[x+s*w,y-.13,z-d+.37],[x+s*w,y-.37,z-d+.37],[x+s*(w-.95),y-.86,z-d+1.97],[x+s*(w-.95),.27,z-d+1.97],[x+s*(w-.76),.12,z-d+1.97]],.059,8)
 }}
// weathered chimney shoulders and galvanized vent stacks
for(let j=0;j<14;j++){b(-2.87,4.69+j*.12,-1,.91,.12,.74,'#96857b');for(let k=0;k<3;k++)b(-3.17+k*.3,4.696+j*.12,-1,.29,.107,.755,(j+k)%3?'#81534a':'#946457')}
b(-2.87,6.37,-1,1.06,.14,.87,stone);for(let x of [-3.07,-2.67]){b(x,6.5,-1,.29,.26,.39,'#703c30');b(x,6.77,-1,.37,.05,.47,shadow)}
for(let x of [1.87,3.54]){cap([x,4.22,-2.9],[x,5.1,-2.9],.104);cap([x,5.11,-2.9],[x,5.16,-2.9],.18)}
hip(0,3.84,1,6.34,6.85,1.62);b(0,3.77,7.85,12.74,.13,.16,trim);for(let j=-9;j<=9;j++)b(j*.65,3.64,7.74,.079,.16,.53,trim)
// Cross-gable cut back to the two valleys in the main hip.
let valley=x=>1+(.10+.31*x)*6.85/1.62
cap([0,5.38,valley(0)],[0,5.38,7.72],.066)
b(0,3.94,7.04,3.04,.87,.14,wall);b(0,4.065,7.18,3.26,.11,.23,trim)
g.color(wall);g.tri([-1.55,4.78,7.11],[0,5.33,7.11],[1.55,4.78,7.11]);
for(let s of [-1,1]){
 let edge=valley(1.5);g.color(wall);g.tri([s*1.5,4.85,edge],[s*1.5,4.85,7.1],[s*1.5,3.95,7.1]);
 for(let j=0;j<5;j++){let end=edge+.74*j;b(s*1.51,4.73-.17*j,(7.1+end)/2,.054,.155,7.1-end,wall)}
 b(s*.7,4.15,7.14,1.25,.61,.09,shadow);for(let j=0;j<6;j++)b(s*.7,4.18+j*.099,7.2,1.2,.03,.05,roof)
 b(s*1.42,4.06,7.22,.11,.83,.26,trim)
 let z0=valley(0),z1=valley(1.94),far=7.72
 g.color(roof);g.quad([0,5.36,z0],[s*1.94,4.759,z1],[s*1.94,4.759,far],[0,5.36,far]);
 shingles((far-z1)/2,(far-z0)/2,2,(j,t,e)=>[s*1.94*(1-t),4.759+.601*t+e,(far+z1+(z0-z1)*t)/2+j]);
 cap([0,5.385,z0],[s*1.94,4.784,z1],.061);cap([s*1.5,4.882,edge],[s*1.5,4.055,7.15],.052)
 b(s*1.92,4.65,(far+z1)/2,.108,.119,far-z1,trim)
 g.save();g.translate(s*.97,5.003,7.69);g.rotate(0,0,-s*.301);b(0,-.024,0,2.05,.14,.16,trim);g.restore()
}b(0,4.12,7.23,.105,1.15,.35,trim)
b(-11,0,-6,6,3,8,wall);hip(-11,3,-6,3.45,4.53,1);b(-11,0,-1.96,5.39,2.61,.1,trim);for(let i=0;i<8;i++)b(-11,.31*i,-1.87,5.09,.296,.11,'#627278')
// scored concrete, from garage and stair to the dropped kerb
function slab(x,z,Z,w,W,h,H){g.color(stone);g.quad([x-w,h,z],[x+w,h,z],[x+W,H,Z],[x-W,H,Z]);for(let s of [-1,1])g.quad([x+s*w,0,z],[x+s*w,h,z],[x+s*W,H,Z],[x+s*W,0,Z])}
for(let j=0;j<7;j++)slab(-11,-2+j*2.66,-2+(j+1)*2.66,2.53,2.53,.04,.04)
for(let j=0;j<6;j++)slab(0,8+j*1.437,8+(j+1)*1.437,.91,.91+(j===5?.26:0),.04,.04)
for(let j=0;j<5;j++){let a=j/5,d=a+.2;slab(-11,16.62+2*a,16.62+2*d,2.53+a*a,2.53+d*d,.04-.036*a,.04-.036*d)}
for(let j=0;j<5;j++){let a=j/5,d=a+.2;for(let s of [-1,1]){let edge=q=>-11+s*(2.53+q*q),outer=-11+s*3.58;g.color(stone);g.quad([edge(a),.04-.036*a,16.62+2*a],[outer,.04,16.62+2*a],[outer,.04,16.62+2*d],[edge(d),.04-.036*d,16.62+2*d])}}
for(let [a,bx] of [[-17.5,-14.58],[-7.42,9]]){let n=Math.ceil((bx-a)/2),w=(bx-a)/n;for(let j=0;j<n;j++){let x=a+w*(j+.5);slab(x,16.62,18.6,w/2,w/2,.04,.04);b(x,0,18.51,w,.065,.17,trim)}}
g.color(wood);g.tube([[3.96,-.18,10],[4,.68,10],[3.9,2.75,10],[4.18,4.2,9.94],[3.98,6.8,10]],[.68,.44,.36,.32,.16],12);for(let s of [-1,1]){g.tube([[3.94,2.42,10],[4+s*.66,3.72,10],[4+s*2,5.11,10.5],[4+s*3,7,11]],[.27,.25,.18,.08],9);g.tube([[4,.3,10],[4+s*.65,.11,10.24],[4+s*1.26,0,10.44]],[.23,.13,.04],8)}
})}
