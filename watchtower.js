export function watchtower(b){
const oak=26,log=27,birch=28,rock=29,moss=30,iron=23
// Foundation, door through the south wall, open switchback stairwell
b(0,-1,0,11,1.1,11,birch)
for(let s of [-1,1]){b(5*s,0,0,1,6,9,rock);b(s*3.5,0,5,4,6,1,rock)}
b(0,0,-5,11,6,1,rock);b(0,3.8,5,3,2.2,1,moss)
for(let i=0;i<2;i++){let s=i?-1:1,h=i*6.5
for(let j=0;j<10;j++)b(-2*s,h,s*(3.15-j*.7),2,(j+1)*.65,.7,birch)
b(2*s,h+6,0,4, .5,8,birch);b(-3.75*s,h+6,0,1.5,.5,8,birch);b(-.5*s,h+6,0,1,.5,8,birch)
for(let d of [-1,1])b(0,h+6,4.25*d,9,.5,.5,birch)}
for(let s of [-1,1])for(let t of [-1,1]){
 b(s*4,5,t*4,2,8,2,log);b(s*4,13,t*4,1.15,5,1.15,log)
 b(s*6,-.7,t*6,1,5.7,1,log);b(s*5.5,4,t*5.5,2,2,2,moss)
 b(s*6,11,t*6,1,2,1,rock);b(s*6,13,t*6,.52,3,.52,rock);b(s*6,16,t*6,1,1,1,oak)
 b(s*6,17,t*6,.17,.64,.17,2);b(s*6,17.64,t*6,.21,.27,.21,21);b(s*6,17.91,t*6,.14,.19,.14,12)
}
for(let r=0;r<4;r++){
 function f(x,y,z,w,h,d,k){for(let j=0;j<r;j++){[x,z]=[-z,x];[w,d]=[d,w]}b(x,y,z,w,h,d,k)}
 f(0,5,5.52,9,.5,1.02,oak);f(0,6,4.97,6,1,1,moss);f(0,10,4,6,2,1,oak)
 f(0,12.48,5.5,11,.52,2,birch);f(0,12,6,11,.6,1,log);f(0,12,4.5,9,.48,2,oak)
 for(let s of [-1,1]){f(2.5*s,7,4,1,3,1,oak);f(1.5*s,9,4,1,1,1,oak);f(4*s,11,5,1,2,1,log);f(s*5,11.5,5,1,1.5,1,rock)
 for(let j=0;j<3;j++)f(s*(1+j*1.75),13,6,.23,1.22,.23,oak)
 for(let y of [13.39,13.87])f(s*2.8,y,6,3.6,.18,.15,oak)
 for(let j=0;j<3;j++)f(s*(4.5+j*.5),16+j*.46,5,1,.54,2,oak)
 // Ominous standards, gray brow and split green eyes
 let a=3.8*s;f(a,10.42,6.64,1.15,2.4,.12,iron);f(a,11.35,6.72,.88,1.28,.06,25);f(a,10.56,6.72,.61,.81,.06,14);f(a,11.52,6.77,.95,.19,.04,iron);f(a,11.07,6.8,.21,.55,.06,3);for(let t of [-1,1])f(a+t*.29,11.41,6.8,.17,.11,.05,22)
 }
}
// Broad hipped eaves with notched, dropped corners
for(let j=0;j<5;j++){let w=7-j;for(let x=-w;x<=w;x++){let trim=Math.max(0,Math.abs(x)-w+2);b(x,17+j*.68,0,1,.7,2*w+1-2*trim,oak)}}
for(let s of [-1,1])for(let t of [-1,1]){b(s*6,15,t*6,2,1,2,oak);b(s*6,16,t*6,3,1,3,oak)}
b(-2,13,2,1.25,1,1,31);b(-2,13.64,2,1.28,.1,1.03,iron);b(-2,13.5,2.55,.22,.36,.1,25)
for(let x of [11,16]){b(x,-1,4,4,1,4,moss);for(let j=-2;j<=2;j++)for(let s of [-1,1]){b(x+j,0,4+s*2,.29,3,.29,oak);if(Math.abs(j)<2)b(x+s*2,0,4+j,.29,3,.29,oak)}b(x,3,4,4.6,.46,4.6,oak)}
}
