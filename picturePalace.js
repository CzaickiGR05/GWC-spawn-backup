import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const local=true,schema='bool',shader=material({}, {},0)
export function mesh(m){build(m,g=>{
const cream=[.84,.034,87],navy=[.24,.035,247],blue=[.85,.102,225],brass=[.74,.112,72],white=[.96,.02,226],glass=[.35,.054,235]
function b(c,x,y,z,w,h,d,e=0){g.color(...c);g.emissive(...c,e);g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2])}
b(cream,0,3.42,.32,30,4.38,.16);for(let s of [-1,1]){b(cream,s*9,0,.32,12,3.42,.16);b(navy,s*2.32,0,.47,1.42,3.42,.18)}
for(let s of [-1,1]){
for(let i=0;i<6;i++){let h=13.6-i*1.02,x=s*(.84+i*1.68);b(cream,x,3.45,1-i*.096,1.69,h-3.45,1.39);b(white,x,h,1-i*.096,1.77,.14,1.53);b(brass,x+s*.72,5.55,1.74-i*.096,.13,h-5.7,.15);b(blue,x+s*.72,5.68,1.84-i*.096,.048,h-5.99,.05,1.1)}
for(let j=0;j<4;j++){let x=s*(7+j*2.05);b(navy,x,.6,.52,1.65,2.77,.25);b(brass,x,.74,.66,1.47,2.48,.07);b(glass,x,.82,.72,1.32,2.32,.08);b(white,x,1,.78,.96,1.62,.05,.44);for(let y of [1.2,2.35])b(navy,x,y,.82,1,.055,.08);b(cream,x,.49,.68,1.88,.18,.52)}
for(let y of [4.31,4.62,4.93,7.38])b(navy,s*10.1,y,.58,9.85,.11,.27)
b(navy,s*4.1,0,.79,1.7,3.45,1.11);b(brass,s*4.1,.87,1.42,1.37,1.86,.24);b(glass,s*4.1,1,1.58,1.22,1.65,.12);b(brass,s*4.1,.93,1.61,1.6,.12,.62);for(let j=-2;j<=2;j++)b(brass,s*4.1+j*.19,1,1.68,.025,1.64,.04)
for(let j=0;j<6;j++)b(brass,s*(1.79+j*.23),0,.63,.12,3.4,.24)
b(blue,s*5.54,3.57,2.45,.12,1.93,4.45,.95)
}
b(navy,0,7.18,1.87,7.87,2.44,.36);b(white,0,3.5,4.64,11.05,2.06,.13,1.05);b(navy,0,3.29,2.4,11.36,.23,4.8);b(navy,0,5.56,2.4,11.36,.24,4.8);b(white,0,5.8,3.28,11.42,.12,3.1)
for(let y of [3.33,5.62]){b(blue,0,y,4.84,11.42,.08,.09,2);for(let i=-22;i<=22;i++)b(white,i*.248,y+.11,4.84,.09,.09,.08,2)}
for(let i=-12;i<=12;i++)for(let j=1;j<=5;j++)b(white,i*.42,3.23,j*.85,.115,.08,.115,1.8)
})}
