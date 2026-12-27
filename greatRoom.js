import {casements} from './manorGlass'
export function rooms(g,i,l,{C,box:b,p,rod:r,side,M,S}){
const oak=()=>C('#733c24','oakDC'),dark=()=>C('#351c17','oakDC'),gold=()=>C('#ba8847',M,.008),light=()=>C('#ffcd82',null,1.32),velvet=()=>C('#87212a'),orb=(x,y,z,a,h,d)=>g.sphere([x,y,z],[a,h,d],12),loop=(x,y,z,a,t)=>g.torus([x,y,z],[0,1,0],a,t,20)
function frame(x,y,z,w,h,t){for(let a of [-1,1]){b(x+a*w/2,y,z,t,h,t);b(x,y+(a+1)*h/2,z,w+t,t,t)}}
if(i!==195){let x=i===196?1:-1;dark();b(x,.08,0,2,4.64,.22,.04);side(s=>{for(let y of [.32,1.74,3.16]){oak();b(x,y,s*.11,1.57,1.26,.1,.04);gold();frame(x,y+.1,s*.166,1.38,1.04,.055)}gold();p(x*1.77,1.08,s*.25,.068,.69);for(let y of [1.11,1.72])r([x*1.77,y,0],[x*1.77,y,s*.25],.07);for(let y of [.7,3.7])b(x*.41,y,s*.2,.79,.09,.06)});return}
casements(g,{C,box:b,M,S},true)
C('#191821',S);b(0,-.06,0,44,.15,28);for(let x=-22;x<22;x++)for(let z=-14;z<14;z++)if((x+z)%2===0){C('#d6c6ac',S);g.quad([x,.097,z],[x+1,.097,z],[x+1,.097,z+1],[x,.097,z+1])}
side(s=>{oak();b(s*3,0,15,2,8,1);dark();b(s*2.1,0,15.55,.29,5.1,.45);gold();b(s*2.1,0,15.81,.05,5,.06)})
oak();b(0,4.72,15,4,3.3,1);gold();frame(0,4.82,15.56,4.16,2.82,.15);for(let a=-4;a<=4;a++)r([0,5,15.6],[2*Math.sin(a*.37),5+2.25*Math.cos(a*.37),15.6],.045)
function lamp(x,y,z){gold();p(x,y,z,.09,.7);light();p(x,y+.54,z,.32,.45,.2,10);gold();loop(x,y+.55,z,.34,.03)}
for(let j=0;j<4;j++){g.save();g.rotate(0,j*Math.PI/2,0);let w=j%2?14:22,z=-(j%2?22:14)+.15;for(let x=2-w;x<w;x+=4){if(j===2&&Math.abs(x)<4)continue;dark();b(x,0,z,4,12,.26);oak();b(x,0,z+.22,.34,12,.41);for(let y of [.2,2.6,5.2,10.8,11.54])b(x,y,z+.22,4,.23,.42);if(j===2&&Math.abs(x)>4)lamp(x,3.4,z+.57)}g.restore()}
for(let x=-20;x<=20;x+=4){if(x===12||x===16)continue;dark();b(x,11.45,0,.46,.56,28);gold();b(x,11.43,0,.08,.08,28)}for(let z=-12;z<=12;z+=4){if(z>=-3&&z<=7)continue;oak();b(0,11.42,z,44,.58,.41);gold();b(0,11.4,z,44,.06,.08)}
for(let z of [7,-3]){gold();p(0,7,z,.075,5);for(let j=0;j<10;j++){let a=j*.6283,x=1.64*Math.cos(a),u=z+1.64*Math.sin(a);gold();r([0,9,z],[x,7.2,u],.053);r([0,7,z],[x,7.2,u],.079);lamp(x,7.17,u)}gold();loop(0,7.2,z,1.69,.1);orb(0,6.84,z,.4,.5,.4)}
// gallery
function rail(x,X,z){oak();b((x+X)/2,6.43,z,X-x,.18,.22);for(let u=x;u<=X;u+=.38){dark();p(u,5.38,z,.073,1.11);gold();p(u,5.8,z,.115,.21,.08)}}
dark();b(0,4.94,-11,44,.46,5);rail(-9.6,-9,-8.5);rail(-5,-4,-8.5);rail(4,5,-8.5);rail(9,9.6,-8.5)
side(s=>{let x=s*7;for(let j=0;j<27;j++){let z=2.1-j*.4,y=(j+1)*.2;oak();b(x,0,z,4,y,.41);velvet();b(x,y-.19,z+.012,3,.21,.42);gold();b(x,y,z+.2,3.05,.035,.04);for(let a of [-1,1]){dark();p(x+a*1.88,y,z,.077,1);gold();p(x+a*1.88,y+.5,z,.12,.2,.075)}}for(let a of [-1,1]){oak();r([x+a*1.88,1.2,2.1],[x+a*1.88,6.53,-8.61],.125)}
for(let u of [4,10,16,20]){let a=s*u;oak();p(a,0,-8.85,.31,11.6);gold();for(let y of [.16,4.38,5.35,10.6])p(a,y,-8.85,.47,.3,.39)}
// book bays
for(let u=0;u<4;u++){let a=s*(3.4+u*4.5);dark();b(a,0,-13,4.4,4.83,.88);for(let j=0;j<7;j++){let y=.32+j*.62;oak();b(a,y,-12.55,4.27,.094,.63);for(let n=0;n<16;n++){let X=a-1.98+n*.26;C(['#993b2c','#28504c','#ad7440','#364565','#713926'][(n*n+u+j*3+n*j)%5]);b(X,y+.09,-12.45,.23,.44+.06*Math.sin(n+j),.32);gold();b(X,y+.21,-12.275,.21,.022,.02)}}}
// tournament harness
for(let j=0;j<3;j++){let x=s*(4.9+j*.62),z=10-j*3;dark();b(x,0,z,1.54,.83,1.52,.06);gold();b(x,.79,z,1.6,.08,1.6);C('#8891a0',M);for(let a of [-1,1]){p(x+a*.21,.91,z,.14,.95,.19);orb(x+a*.21,.98,z+.11,.19,.13,.29);orb(x+a*.47,2.38,z,.26,.24,.28);r([x+a*.51,2.32,z],[x+a*.62,1.74,z+.25],.145)}orb(x,2.08,z,.48,.58,.32);orb(x,2.85,z,.31,.38,.32);C('#16121b');b(x,2.85,z+.29,.46,.08,.1);velvet();orb(x,3.3,z-.14,.11,.37,.25);gold();p(x+s*.65,.86,z+.33,.038,2.69);p(x+s*.65,3.54,z+.33,.13,.39,0);C(j===1?'#1e3c59':'#801f27',M);orb(x-s*.46,1.86,z+.49,.46,.7,.1);gold();b(x-s*.46,1.28,z+.6,.087,1.18,.05);b(x-s*.46,1.92,z+.6,.84,.09,.05)}})
// Side rooms: pocket portals at z=4, upper office opens at both stairheads.
function partition(x,y,z,d,h){dark();b(x,y,z,.32,h,d);for(let t of [.18,1.2,h-.35]){oak();b(x,y+t,z,.45,.14,d)}for(let j=.18;j<d;j+=1.42){oak();b(x,y,z-d/2+j,.42,h,.095)}}
side(s=>{let x=s*9.6;partition(x,0,-5.85,16.3,5.4);partition(x,0,9.9,8.2,5.4);dark();b(x,3.65,4,.44,1.75,3.7);b(s*15.8,5.06,2.75,12.4,.34,22.5);for(let z of [2.2,5.8]){oak();p(x,0,z,.34,3.75);gold();p(x,3.54,z,.43,.21);lamp(x-s*.45,2.35,z)}
// balustrade on the upper loggias
for(let j=0;j<44;j++){dark();p(x,5.23,-8.35+j*.51,.069,1.09)}oak();b(x,6.3,2.7,.18,.17,22.4)
partition(s*4,5.4,-4.2,8.8,6.25);partition(s*4,5.4,-13,1.5,6.25);dark();b(s*4,9.25,-10.42,.36,2.54,3.68);gold();b(s*4,9.23,-10.42,.47,.12,3.7);lamp(s*4.33,7.55,-8.75)
})
dark();b(0,4.94,-4.12,8,.46,8.8);b(0,5.4,.18,8,6.3,.4);oak();for(let j=-3;j<=3;j++)b(j,5.4,.41,.15,6.24,.15);gold();frame(0,6.48,.47,5,3.8,.11);C('#286073',M);orb(0,8.4,.51,1.35,1.62,.13);gold();for(let j of [-1,1])r([0,7.3,.72],[j*.7,9.38,.72],.09);lamp(0,8,.74)
// Carry the study walls to the checkerboard through two transverse arches.
side(s=>{
 partition(3.91*s,0,-4.13,8.79,4.95)
 for(let z of [0,-4.1]){
 let x=s*3.46
 dark();b(x,0,z,1.13,5.05,.89,.035)
 oak();b(x,.12,z+.46,.88,4.75,.17,.04)
 for(let dx of [-.32,0,.32]){dark();p(x+dx,.51,z+.56,.115,2.34);gold();p(x+dx,.54,z+.56,.14,.082);p(x+dx,2.77,z+.56,.14,.08)}
 for(let y of [.1,.39,2.86,3.08,4.77]){oak();b(x,y,z,1.27,.18,1.38,.04);gold();b(x,y+.155,z,1.3,.044,1.41)}
 if(!z){gold();r([x,2,.48],[x,2.15,1],.064);lamp(x,2.02,1)}
 }
})
for(let z of [0,-4.1]){
 for(let j=0;j<24;j++){
 let arc=(k,t)=>{let a=Math.PI*k/24;return [(2.9+t)*Math.cos(a),3+(1.31+t)*Math.sin(a)]}
 let a=arc(j,0),d=arc(j+1,0)
 dark();g.save();g.translate(0,0,z);g.extrude([a,[a[0],5.05],[d[0],5.05],d],.81);g.restore()
 oak();g.save();g.translate(0,0,z+.46);g.extrude([a,arc(j,.32),arc(j+1,.32),d],.24,.015);g.restore()
 gold();for(let t of [.02,.32])r([...arc(j,t),z+.6],[...arc(j+1,t),z+.6],.034)
 }
 oak();b(0,4.85,z,8.4,.46,1.17,.04);gold();b(0,5.19,z,8.54,.08,1.29);b(0,4.38,z+.59,.45,.72,.24,.06)
}
side(s=>{oak();b(s*3.59,5.22,.51,.69,6.4,.54,.03);gold();b(s*3.59,5.32,.8,.063,6.18,.06)})
// Office: clock alcove, telephone desk, piano with a raised lid
velvet();b(0,5.403,-5.8,7.45,.035,10);gold();frame(0,5.48,-12.68,3.45,4.7,.15);dark();b(0,5.4,-12.69,3.34,4.68,.24);for(let x of [-1.55,1.55])lamp(x,7.4,-12.36)
oak();b(1.8,6.28,-3.3,3.4,.16,1.38,.06);for(let x of [.62,3])b(x,5.42,-3.3,.7,.87,1.24);lamp(3,6.45,-3.3);C('#aa281c');orb(1.18,6.59,-3.3,.32,.17,.23);r([.87,6.79,-3.3],[1.49,6.79,-3.3],.075);C('#1f473e');b(1.8,5.56,-2,1.2,.53,1.08,.1);b(1.8,5.85,-1.53,1.2,1.21,.26,.1)
g.save();g.translate(-2,5.45,-6);g.rotate(0,Math.PI,0);C('#17111b');b(0,.73,0,2.66,.43,1.94,.12);for(let x of [-1.12,1.12])for(let z of [-.7,.7])p(x,0,z,.084,.78);gold();b(0,.86,1,2.53,.08,.54);for(let j=0;j<30;j++){let x=j*.08-1.16;C('#fff3d6');b(x,.91,1,.074,.055,.51);if(j%7!==2&&j%7!==6){C('#131116');b(x+.038,.965,.93,.044,.06,.27)}}gold();r([1,.99,.46],[1,1.97,.46],.035);g.translate(0,1.68,0);g.rotate(0,0,.39);C('#241622');b(0,0,0,2.83,.09,1.84,.04);g.restore()
}