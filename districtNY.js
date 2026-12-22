import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',bounds=90,shader=material()
export function mesh(m,l,t){build(m,g=>{
let n=t.districtNY,h=4.61+n*3.35,iron=[.29,.017,244],rim=[.69,.035,80],tile=[.45,.092,34],shade=[[.38,.08,164],[.46,.139,25],[.35,.073,248],[.69,.112,73]][n%4]
function b(c,x,y,z,w,H,d){g.color(...c);let f=(i,a)=>[x+(i===0||i===3?-w:w)/2,a,z+(i<2?-d:d)/2];for(let i=0;i<4;i++){let j=(i+1)%4;g.quad(f(i,y),f(j,y),f(j,y+H),f(i,y+H))}for(let a of [y,y+H])g.quad(f(0,a),f(1,a),f(2,a),f(3,a))}
for(let s of [-1,1]){b(rim,0,h+.36,s*10.9,24.5,.67,.44);b(rim,12*s,h+.36,0,.44,.67,22);for(let x of [-10.6,-4.7,4.7,10.6])b(rim,x,0,s*11,.41,h,.31);for(let y=4.45;y<h;y+=3.35)b(rim,0,y,s*11,24.4,.17,.42);b(tile,-7,h,s*6,1.41,2.6,1.7);b(iron,-7,h+2.6,s*6,1.67,.3,2)}
for(let s of [-1,1]){b(shade,s*7.6,3.51,11.82,4.96,.38,1.65);b(iron,s*1.68,.22,11.62,.24,3.3,.31);for(let i=0;i<3;i++)b(rim,0,.31+i*.15,12.73-i*.33,3.62,.15,.41)}
for(let j=0;j<n-1;j++){let y=4.68+j*3.35;b(iron,-7,y,11.72,5.46,.16,1.42);b(iron,-7,y+1.09,12.41,5.46,.08,.08);for(let i=-5;i<=5;i++)b(iron,-7+i*.53,y,12.41,.046,1.1,.046);g.save();g.translate(-7,y+1.66,12);g.rotate(0,0,j%2?.72:-.72);b(iron,0,-2.23,0,.14,4.46,.45);g.restore()}
for(let j=0;j<6;j++)b(iron,3,h+.32+j*.21,-5.06,5.8,.08,.1)
b(iron,-11,.3,14,.14,4.74,.14);b(iron,-11,4.95,14,.56,.21,.56);b([.94,.08,82],-11,4.55,14,.41,.42,.41)
})}
