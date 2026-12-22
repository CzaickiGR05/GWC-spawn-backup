import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',bounds=38,shader=material()
export function mesh(m,l,t){build(m,g=>{
let k=t.coppice,s=k+71,r=()=> (s=s*16807%2147483647)/2147483647
if(k<4){
g.color(.315,.041,62);g.cylinder([0,-1,0],[0,9,0],.31,.08,7)
for(let i=0;i<10;i++){let a=i*2.4,y=3+i*.86,d=(12-y)*.29+.55
for(let j=0;j<3;j++){a+=2.094;let x=Math.sin(a)*d*.48,z=Math.cos(a)*d*.48;g.color(.317+i*.013+r()*.044,.062+k*.007,136+k*5);g.cylinder([x,y-r()*.55,z],[x*.53,y+2.9,z*.53],d*.78,.05,6)}}
}else if(k<8){for(let i=0;i<10;i++){let x=r()*4-2,z=r()*2-1,h=.42+r()*.68;g.color(.39+r()*.16,.093,108+k*4);g.sphere([x,h*.45,z],[.84,h,.76],7);for(let j=0;j<10;j++){let a=r()*6.28,b=x+.59*Math.cos(a),d=z+.59*Math.sin(a);g.color(.49+r()*.15,.098,111+r()*34);g.tri([b-.19,h,d],[b+.16,h,d+.19],[b+.27*Math.cos(a),h*1.53,d+.39*Math.sin(a)])}}}
else for(let i=0;i<32;i++){let x=r()*5-2.5,z=r()*2-1,h=.24+r()*.49;for(let j=0;j<9;j++){let a=r()*6.28;g.color(.47+r()*.24,.089,82+r()*42);g.tri([x-.067,-.15,z-.033],[x+.067,-.15,z+.045],[x+.32*Math.cos(a),h*(.62+r()*.52),z+.27*Math.sin(a)])}if(k===9&&i%2){g.color(.85,.103,86);g.sphere([x,h*.87,z],.071,5)}}
})}
