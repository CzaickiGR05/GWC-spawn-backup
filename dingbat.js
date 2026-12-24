import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=material()
export function mesh(m){build(m,g=>{
let cream='#e7d3ac',stucco='#cfb88e',trim='#faf0dc',iron='#243233',aqua='#36716d',gold='#ffbc6c',brick='#945439'
function b(x,y,z,w,h,d,c,e=0){g.color(c);g.emissive(c,e);g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2])}
function unit(x,y,z,r,k,door=true){g.save();g.translate(x,y,z);g.rotate(0,r,0);let X=door?.71:0,W=door?2.31:2.94;b(X,.84,.05,W+.21,1.67,.14,trim);b(X,.94,.136,W,1.46,.056,k%3?gold:iron,k%3?.44:0);for(let i=0;i<7;i++)b(X,1.73+i*.096,.18,W,.026,.016,'#756858');b(X,.92,.188,.058,1.48,.045,iron);b(X,.76,.116,W+.4,.091,.34,aqua);if(door){b(-1.51,0,.04,1.3,2.48,.14,trim);b(-1.51,0,.138,1.12,2.36,.085,aqua);b(-1.54,.26,.191,.84,1.84,.037,'#295551');b(-1.1,1,.24,.07,.13,.08,gold);b(-.64,1.92,.125,.16,.41,.22,gold,2);b(-.64,2.33,.125,.22,.066,.29,iron)}g.restore()}
function rail(x,z,len){for(let h of [3.35,4.24])b(x,h,z,.075,.064,len,iron);for(let i=0;i<len;i+=.16)b(x,3.21,z-len/2+i,.031,1.06,.031,iron)}
b(0,0,60,39,6.6,8,cream);b(0,6.52,60,40,.29,9,aqua);b(0,3,65,18,.22,2,trim)
for(let k=-3;k<=3;k++)for(let y of [0,3.22]){unit(k*5.45,y,56,Math.PI,k+y,false);if(Math.abs(k)<2)unit(k*5.5,y,64,0,k+y)}
for(let x of [-6.4,6.4]){b(x,3.32,66,5.3,.92,.05,iron);b(x,0,65,.33,3,.33,stucco)}
for(let s of [-1,1]){let x=15*s
b(x,3,86,9,3.6,44,cream);b(x,0,73,9,3,18,stucco);b(x,0,104,9,3,8,stucco);b(x+s*4.29,0,91,.42,3.12,18,stucco)
b(x,6.54,86,10.18,.26,45.25,aqua);b(x,6.39,86,10.17,.14,45.24,trim);b(9.39*s,3,86,2.26,.22,44,trim);b(9.45*s,6.44,86,2.36,.16,44,cream)
for(let k=0;k<9;k++){let z=66.5+4.88*k;for(let y of [0,3.22]){if(!y&&z>82&&z<100)continue;unit(10.5*s,y,z,-s*Math.PI/2,k+s);unit(19.5*s,y,z,s*Math.PI/2,k,false)}}
for(let z of [65,70,75,80,82,88,94,100,107.8]){b(s*8.53,0,z,.29,3,.32,cream);b(s*8.53,3.22,z,.105,3.25,.11,iron);b(s*8.53,0,z,.52,.56,.52,brick)}
for(let z of [82,88,94,100]){b(s*10.86,0,z,.52,3,.52,brick);b(s*15,2.59,z,9,.41,.45,stucco);b(s*14,.01,z,8,.02,.093,trim);b(s*15,2.76,z+1.36,.2,.07,1.2,gold,1)}
b(s*10.7,2.63,91,.63,.38,18,cream);b(s*8.53,2.74,86,.34,.29,44,cream)
rail(s*8.31,83,34);rail(s*8.31,105,6);b(s*7.35,3,101,2.1,.22,2,trim);rail(s*6.36,101,2)
for(let a of [-1,1]){let u=s*7.35+a*.88;g.color(iron);g.tube([[u,4.22,102],[u,1,108.12]],.046,8);for(let k=0;k<18;k++)b(u,k*.179,107.92-k*.34,.042,1.1,.045,iron)}
for(let y of [0,3.22])for(let a of [-1,1])unit(x+a*2.14,y,108,0,a+(y?1:0),false)
b(x,0,108.2,1,6.4,.48,brick);for(let j=0;j<36;j++)b(x,.17*j,108.45,1,.021,.034,'#d19669');b(x,.07,108.79,8.92,.46,1.13,stucco);for(let j=-4;j<=4;j++){g.color('#426344');g.sphere([x+j,.74,108.8],[.54,.42,.52],8)}
for(let j=0;j<4;j++){b(x,6.81,68+j*11,2,.78,2,'#90897f');b(x,7.61,68+j*11,2.17,.1,2.17,iron)}
for(let j=0;j<3;j++)b(s*4.55,.01,89+j*3,.078,.02,2.8,trim)
}
b(0,0,65,3.8,1.72,.6,brick);for(let i=-4;i<=4;i++)for(let j=0;j<4;j++){b(i*.39,.55+j*.28,65.34,.37,.26,.12,'#939389');b(i*.39,.74+j*.28,65.41,.24,.034,.03,iron)}
})}
