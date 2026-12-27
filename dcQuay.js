// Quay modules face seaward (+Z). Span modules run along Z.
export function harbor(g,i,{C,box:b,p,rod:r,side,iron,stone,lamp,M,S,A,B,G,L,W}){
const steel=()=>C('#486268',M),rust=()=>C('#8d4834',M),oak=()=>C('#694832','oakDC')
if(i===185){C('#554f48',S);b(0,-11,0,30,11,4,.15);stone();b(0,0,0,30,.36,4.4,.08);for(let x=-13;x<15;x+=5){iron();p(x,-8,2.36,.45,8.7);p(x,.68,2.36,.65,.18);g.torus([x,-3,2.94],[0,0,1],.94,.32,14);rust();b(x,-5,.8,.32,5,3)}return}
if(i===186){oak();for(let j=0;j<54;j++)b(0,-.2,j*.66,8,.24,.64);side(s=>{for(let j=0;j<7;j++){oak();p(3.7*s,-11,j*5.7,.33,12);iron();p(3.7*s,.9,j*5.7,.39,.2)}lamp();p(3.7*s,1.1,34.2,.17,.44)});return}
if(i===187){for(let j=-4;j<=4;j++){C(j%2?'#45494a':'#696462',S);let h=3+2*Math.sin(j*17);g.hull([[j*4-4,-3,-4],[j*4+4,-3,-4],[j*4+3,-3,5],[j*4-4,-3,4],[j*4-1,h,-3],[j*4+2,h*.64,-2],[j*4,h*.3,4]])}return}
if(i===188){stone();p(0,-11,0,5,13,4,10);for(let j=0;j<4;j++){C(j%2?'#8c3324':'#d3ccb0',S);p(0,2+j*3,0,3-j*.29,3,2.71-j*.29)}iron();p(0,14,0,3,.54);lamp();p(0,14.54,0,1.52,2);iron();p(0,16.54,0,2.4,2,0);return}
if(i===189){stone();b(0,-10,0,8,10,8,.3);return}
if(i===183){C('#545967','tarDC');b(0,-.89,0,25,.916,25);steel();for(let z of [-11,0,11])b(0,-1.82,z,25,1.14,1.64);side(s=>side(q=>{let x=10.8*s,z=10.8*q;stone();p(x,-19,z,1.65,18,1.38,10);steel();b(x,-3,z,3.41,1.7,3.41,.14)}));return}
// tied suspension and riveted through-truss crossings
let truss=i===182,high=i===181?42:31
side(s=>{let x=12.55*s;steel();b(x,-1.35,0,1.2,1.48,120);b(x,.26,0,.32,1.06,120);b(x,1.35,0,.5,.19,120);for(let j=-59;j<60;j+=3)p(x,.27,j,.086,1.2)
for(let z of [-48,48]){stone();p(x,-19,z,2.1,20,1.64,10);steel();b(x,0,z,1.8,high,2.2,.11);b(x,high-5,z,2.32,1.45,2.68);lamp();p(x,high,z,.32,.78);if(s===1){steel();b(0,high-6,z,26,1.25,1.7);b(0,high-15,z,26,1.25,1.7);for(let a of [-1,1])r([a*12,high-14,z],[0,high-6,z],.5)}}
let y=z=>truss?14:5+(high-6)*(Math.min(48,Math.abs(z))/48)**2
for(let z=-48;z<48;z+=4){steel();r([x,y(z),z],[x,y(z+4),z+4],.27);r([x,1,z],[x,y(z),z],truss?.19:.08);if(truss)r([x,z%8?14:1,z],[x,z%8?1:14,z+4],.22);if(z%16===0){lamp();p(x,1.6,z,.21,.67)}}steel();for(let a of [-1,1])r([x,y(48),48*a],[x,1,60*a],.3)})
}
