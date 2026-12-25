export const detailRange=[1,1]
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',bounds=132
export const shader=material().replace('return Painted_(color,',`let p=c.at.xy+c.at.zz*vec2f(.75,.1);color*=.77+.32*grained(p*.021).g+.16*grained(p*.11).r;if(color.r>.26&&fract(c.at.y/.62)<.035&&abs(c.normal.y)<.1){color*=.7;}return Painted_(color,`)
export function mesh(m){build(m,g=>{
let limestone=[.77,.035,83],white=[.87,.032,88],dark=[.23,.021,215],copper=[.49,.07,170],glass=[.36,.07,235],brass=[.76,.129,82]
function b(c,x,y,z,w,h,d){g.color(...c);let f=(i,a)=>[x+(i===0||i===3?-w:w)*.5,a,z+(i<2?-d:d)*.5];for(let i=0;i<4;i++){let j=(i+1)%4;g.quad(f(i,y),f(j,y),f(j,y+h),f(i,y+h))}for(let a of [y,y+h])g.quad(f(0,a),f(1,a),f(2,a),f(3,a))}
function beam(c,x,y,X,Y,z,w,d){g.save();g.translate((x+X)/2,(y+Y)/2,z);g.rotate(0,0,Math.atan2(Y-y,X-x));b(c,0,-w/2,0,Math.hypot(X-x,Y-y)+.04,w,d);g.restore()}
function arc(c,x,y,z,r,R,a,B,w,d){for(let j=0;j<48;j++){let u=a+(B-a)*j/48,v=a+(B-a)*(j+1)/48;beam(c,x+r*Math.cos(u),y+R*Math.sin(u),x+r*Math.cos(v),y+R*Math.sin(v),z,w,d)}}
b(limestone,0,0,-1,62,21,52);b(limestone,0,20,0,45,9,49);b(copper,0,28,0,43,2,48)
for(let s of [-1,1]){g.save();g.translate(0,29,0);g.rotate(0,0,-s*.27);b(copper,11*s,2,0,23,.65,48);for(let j=-11;j<=11;j++)b(dark,s*11,2.66,j*2,23,.1,.09);g.restore();for(let j=-5;j<=5;j++){b(glass,s*31.05,6,j*4.4,.1,11,3.1);b(white,s*31.2,17,j*4.4,.5,.6,3.5)}for(let i=0;i<3;i++){let x=s*(22+i*3.4);b(glass,x,9,25.1,2.41,9,.25);b(white,x,18,25.4,2.64,.46,.7)}}
for(let y of [5,6.3])b(white,0,y,25.4,63,.6,1.44)
for(let x of [-13,0,13]){b(glass,x,7,25.15,10.6,11,.32);for(let j=-24;j<=24;j++){let a=j*.212;b(glass,x+a,17,25.18,.225,1+Math.sqrt(28-a*a),.31)}arc(white,x,18,25.44,5.46,5.5,0,Math.PI,.67,.7);for(let i=-10;i<=10;i++){let a=i*.49;b(dark,x+a,7,25.41,.12,11+Math.sqrt(28-a*a),.16)}for(let y of [9,12,15,18,21])b(dark,x,y,25.5,y===21?8.6:10.6,.14,.18);for(let j=-2;j<=2;j++){b(dark,x+j*2.1,0,25.3,2.04,4.65,.61);b(brass,x+j*2.1,1,25.63,.06,3,.08)}}
for(let x of [-19.5,-6.5,6.5,19.5]){b(limestone,x,0,25.7,2.24,25,2.6);for(let s of [-.69,-.23,.23,.69])b(white,x+s,7,27,.26,16,.3);for(let y of [6,7,23,24])b(white,x,y,25.88,3,.6,3.14)}
b(copper,0,4.6,26.7,43,.51,4);for(let y of [24.8,26.9,27.45])b(white,0,y,25.55,44,.51,3.5);b(limestone,0,25,25.6,43,2,2)
for(let s of [-1,1])beam(white,0,31,21.8*s,27.8,26,.68,2.3)
arc(brass,0,30,27.75,2.47,2.47,0,6.283,.31,.6);for(let j=-23;j<=23;j++){let x=j*.1,r=Math.sqrt(5.4-x*x);b(white,x,30-r,27.7,.11,r*2,.43)}for(let i=0;i<12;i++){let a=i*Math.PI/6;beam(dark,1.87*Math.sin(a),30+1.87*Math.cos(a),2.23*Math.sin(a),30+2.23*Math.cos(a),28,.12,.14)}beam(dark,0,30,1.45,30.8,28,.14,.16);beam(dark,0,30,-1,31.44,28,.12,.16)
for(let s of [-1,1])for(let i=0;i<7;i++)beam(limestone,s*(2+i*.9),30.3-i*.24,s*(3.7+i*.93),33.2-i*.67,26.84,.88,1.18)
// Beaux-Arts attic, bronze mullions and sculpture group
for(let j=-47;j<=47;j++)b(limestone,j*.65,24.45,26.36,.38,.59,.8)
for(let s of [-1,1]){for(let x of [6.49,19.48])for(let j of [-1,1]){let X=s*x+j*.69;for(let h of [6.34,7.38,23.47,24.02])b(white,X,h,27,1.38,.36,1.19);for(let i=-3;i<=3;i++)b(limestone,X+i*.149,7.69,27.12+.23*Math.cos(i*.49),.126,15.8,.38)}
for(let h of [25,27.1,27.61])b(white,s*26,h,25.54,10.3,.42,2.22);b(limestone,26*s,25,25,10,2.56,2);arc(white,s*28,27.2,25.93,2.75,1.87,0,Math.PI,.52,1.56)
for(let j=0;j<3;j++){let x=s*(22.48+j*3.33);b(dark,x,.2,25.37,3,4.36,.66);b(brass,x,3.55,25.77,3,.21,.18);b([.5,.17,22],x,4.2,26,3.24,.32,1.43);for(let k=-1;k<=1;k++)b(brass,x+k*1.29,.22,25.82,.09,3.48,.12)} }
function oval(x,y,z,w,h,d){function p(i,j){let a=i*Math.PI/9,q=j*Math.PI/10;return[x+w*Math.cos(a)*Math.sin(q),y+h*Math.cos(q),z+d*Math.sin(a)*Math.sin(q)]}g.color(.56,.033,76);for(let i=0;i<18;i++)for(let j=0;j<10;j++)g.quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1))}
for(let s of [-1,1]){oval(4*s,31.7,27,.93,1.37,.66);oval(4.3*s,33.07,27,.49,.59,.46);beam(limestone,4*s,31,6*s,30.2,27,.81,.82);beam(limestone,6*s,30.2,7*s,29.1,27,.54,.58);beam(limestone,4*s,32.5,2.55*s,31.6,27.5,.42,.44);beam(limestone,.21*s,34.68,1.12*s,31.63,27,.57,.63);beam(limestone,.4*s,35.98,1.67*s,36.4,27,.41,.43);beam(limestone,1.67*s,36.4,2.59*s,37.21,27,.33,.34);oval(s*2,34.78,26,1.68,.47,.83)}oval(0,35.09,27,.78,1.47,.59);oval(0,36.94,27,.47,.61,.44);for(let i=0;i<60;i++){let t=i*Math.PI/30;beam(brass,2.24*Math.cos(t),30+2.24*Math.sin(t),2.38*Math.cos(t),30+2.38*Math.sin(t),28.18,.055,.12)}
})}
