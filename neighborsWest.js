import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,shader=material()
export function mesh(m,l,t){build(m,g=>{
let i=t.neighborsWest,j=i%16,fine=l<3,cream='#e3d6be',iron='#26303b',oak='#774c39',leaf='#3f6038',gold='#ffc07b',wall=['#b38570','#989f8b','#7d9198','#c4af8e','#b7ae9d','#829e96','#e1b27d','#9d746a'][j%8],accent=['#315451','#783e33','#34516a','#7b592f','#545052'][j%5]
function b(x,y,z,w,h,d,c,e=0){g.color(c);g.emissive(c,e);g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2])}
function ball(x,y,z,r,c){g.color(c);g.emissive(c,0);g.sphere([x,y,z],r,7)}
if(i<16){
b(0,0,0,10.8,3.45,10,wall);b(0,0,0,10.86,.41,10.06,oak)
for(let a=0;a<4;a++){
 g.save();g.rotate(0,a*Math.PI/2,0);let d=a%2?5.4:5;g.translate(0,0,d)
 if(fine)for(let k=0;k<16;k++){if(j%3===0)b(-4.6+k*.61,.41,.014,.037,3,.04,wall);else b(0,.45+k*.184,.016,a%2?10:10.8,.169,.04,wall)}
 for(let s of [-1,1]){let x=s*(2.54+.22*((a+j)%4)),w=1.24+.36*((a+j+(s>0?1:0))%4),lit=(a*3+j+(s>0?1:0))%3!==0
 b(x,.94,.065,w+.21,1.72,.13,cream);b(x,1.03,.14,w,1.54,.05,lit?gold:iron,lit?.36:0);b(x,1.8,.19,w,.056,.06,accent);b(x,1,.19,.061,1.59,.06,accent);b(x,.88,.14,w+.37,.1,.28,cream)
 if(fine){for(let k=0;k<8;k++)b(x,1.98+k*.077,.18,w,.022,.023,oak);for(let r of [-1,1]){b(x+r*w*.41,1.03,.172,w*.18,1.54,.015,lit?'#b59179':'#64595a');if(j%2)b(x+r*(w*.5+.28),.98,.089,.31,1.65,.087,accent)}}}
 g.restore()
}
let wide=j%3===0?3.2:4.84
b(0,0,5.1,1.46,2.65,.16,cream);b(0,.06,5.19,1.19,2.45,.09,accent);b(0,1.56,5.25,.85,.66,.03,iron);b(0,.28,5.25,.86,.99,.04,oak);ball(.49,1.14,5.32,.067,gold);b(.95,2,5.18,.18,.32,.22,gold,2);b(.95,2.33,5.18,.26,.09,.28,iron)
b(0,0,5.91,wide*2,.105,2,oak);b(0,2.8,5.93,wide*2+.41,.17,2.52,accent);b(0,2.69,7,wide*2+.41,.15,.17,cream)
for(let s of [-1,1]){for(let x of [1.25,wide-.16]){b(s*x,.1,6.69,.15,2.68,.15,cream);b(s*x,.08,6.69,.35,.66,.35,wall);b(s*x,2.54,6.69,.39,.19,.36,cream)}
 if(j%4!==1){b(s*(wide+1.12)/2,.96,6.69,wide-1,.096,.12,cream);if(fine)for(let x=1.39;x<wide-.26;x+=.164)b(s*x,.1,6.69,.057,.86,.057,cream)}else{b(s*3,.13,5.69,1.6,.36,.68,oak);b(s*3,.49,5.43,1.6,.54,.15,accent)}
}return}
if(i<32){let hip=j%3===0,across=j%3===1,w=5.73,d=5.72,h=1.24+(j%5)*.26,k=hip?1.76:5.73,base=j%2?'#7d4837':'#465061';g.rotate(0,across?1.570796:0,0);b(0,3.39,0,11.45,.19,11.45,cream)
function pitch(span,top,pos){g.color(base);g.quad(pos(-span,0,0),pos(span,0,0),pos(top,1,0),pos(-top,1,0));if(!fine)return
 for(let n=0;n<26;n++){let t=n/26,v=t+1/26,a=span+(top-span)*t,c=span+(top-span)*v
 for(let z=-10;z<10;z++){let x=(z+n%2*.5)*.64;if(x>=a||x+.63<=-a)continue;let pt=(u,r,T,H)=>pos(Math.max(-r,Math.min(u,r)),T,H);g.color((n*5+z*3)%7===0?(j%2?'#925d47':'#586171'):base);let A=pt(x,a,t,.027),B=pt(x+.63,a,t,.027);g.quad(A,B,pt(x+.63,c,v,.002),pt(x,c,v,.002));g.color(iron);g.quad(A,B,pt(x+.63,a,t,0),pt(x,a,t,0))}}}
for(let s of [-1,1]){pitch(w,k,(x,t,e)=>[x,3.58+t*h+e,s*d*(1-t)]);if(hip)pitch(d,0,(x,t,e)=>[s*(w+(k-w)*t),3.58+h*t+e,x]);else{g.color(wall);g.tri([5.38*s,3.51,-d],[5.38*s,3.51,d],[5.38*s,3.58+h,0]);b(5.4*s,3.89,0,.14,.47,1.02,iron)}b(0,3.45,s*d,11.55,.14,.16,'#858581');b(5.38*s,0,s*4.8,.12,3.53,.14,cream)}
b(0,3.53+h,0,k*2,.13,.19,base);let x=j%2?3:-3;b(x,3,-2,.86,2.8,.89,'#8d5744');if(fine)for(let n=0;n<11;n++)b(x,4+n*.16,-2,.875,.015,.90,'#ad9382');b(x,5.78,-2,1,.15,1,cream);b(x,5.93,-2,.49,.24,.5,iron)
if(j%4<2){let peak=3.58+h*.93,low=peak-.46;let valley=x=>d*(1-(peak-.315*x-3.58)/h);let F=5.03
 b(0,3.68,4.49,2.48,low-3.68,.16,wall);b(0,low-.49,4.59,1.93,.46,.1,iron);b(0,low-.5,4.66,.09,.52,.08,cream);b(0,low-.54,4.66,2.19,.08,.14,cream)
 for(let s of [-1,1]){g.color(wall);g.tri([0,peak,4.57],[s*1.24,peak-.39,4.57],[0,low-.04,4.57]);g.tri([s*1.24,peak-.39,4.57],[s*1.24,3.7,4.57],[s*1.24,peak-.39,valley(1.24)])
 g.color(base);g.quad([0,peak,valley(0)],[s*1.55,peak-.488,valley(1.55)],[s*1.55,peak-.488,F],[0,peak,F]);g.save();g.translate(s*.77,peak-.27,F);g.rotate(0,0,-s*.305);b(0,0,0,1.65,.12,.15,cream);g.restore()}}return}
// The last two metres cross the sidewalk to the lane. The rear shop row meets asphalt instead.
let pool=i>=80,edge=i>=96?13:i>=80?14.6:i>=64?15.6:i>=48?14.6:17.6
let walk=edge-1.91
function slab(x,a,z,w,W,h,H,c){g.color(c);g.quad([x-w,h,a],[x+w,h,a],[x+W,H,z],[x-W,H,z]);for(let s of [-1,1])g.quad([x+s*w,0,a],[x+s*w,h,a],[x+s*W,H,z],[x+s*W,0,z])}
for(let path of [false,true]){let x=path?0:-6.47,w=path?.79:1.05,start=path?6.88:-5.98,stop=path?walk+.12:walk,N=Math.ceil((stop-start)/1.85),C=path?'#b8aea0':'#a59d92'
for(let k=0;k<N;k++){let a=start+(stop-start)*k/N,z=start+(stop-start)*(k+1)/N;slab(x,a,z,w,w+(path&&k===N-1?.22:0),.042,.042,C);if(k)slab(x,a,a+.016,w,w,.044,.044,'#756e64')}
if(path)slab(0,stop,stop+.19,1.01,1.07,.042,.006,C)
else for(let k=0;k<5;k++){let a=k/5,z=a+.2;slab(x,walk+1.95*a,walk+1.95*z,w+.79*a*a,w+.79*z*z,.042-.036*a,.042-.036*z,C)}
}
if(!pool)b(0,0,-7,15.22,1.39,.12,oak);b(7.55,0,-.48,.1,1.31,13,oak)
for(let s of [-1,1]){let x=s*(2.56+.15*(j%5));b(x,.01,7.58,2.63,.33,.89,oak);for(let a=-2;a<=2;a++){ball(x+a*.48,.56,7.58,.4,leaf);if(fine)ball(x+a*.48,.91,7.66,.12,j%2?'#da6872':'#e0ae58')}
if(j%3!==2){b(s*3.23,.61,10,4.12,.083,.12,cream);for(let n=0;n<20;n++)b(s*(1.22+.21*n),0,10,.13,.83,.09,cream)}else b(s*3.23,0,10,4.12,.76,.53,leaf)}
b(1.36,0,10.65,.12,1.18,.13,oak);b(1.36,1,10.65,.38,.32,.54,accent);b(1.56,1.19,10.65,.04,.28,.11,'#ce3821');if(j%2){b(-4.52,0,6,.64,.95,.7,leaf);b(-4.52,.94,6,.7,.12,.75,iron)}
})}
