import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',bounds=50
const surfaces={walnut:'cdn/texture-polished-dark-walnut-parquet.png.pbr.json'}
export const shader=material(surfaces)
export function mesh(m){build(m,g=>{
const ink=[.212,.016,240],iron=[.39,.028,235],silver=[.672,.023,225],linen=[.817,.041,79],brass=[.69,.085,76],nut=[.465,.071,52],gold=[1,.085,72],cyan=[.92,.12,208],white=[.94,.016,84],blue=[.29,.035,235]
function paint(c){g.color(...c);g.metalness(c===iron||c===silver||c===brass?.78:.08);g.roughness(c===linen?.71:.27);g.emissive(...c,c===cyan||c===gold?3:0)}
function join(a,b){for(let i=0;i<a.length;i++){let j=(i+1)%a.length;g.quad(a[i],a[j],b[j],b[i])}}
function B(c,x,y,z,w,h,d,r=.021){paint(c);r=Math.min(w*.2,h*.21,d*.2,r);let last;for(let [Y,k] of [[-h/2,r],[r-h/2,0],[h/2-r,0],[h/2,r]]){let u=w/2-k,v=d/2-k,a=[[u,v-r],[u-r,v],[r-u,v],[-u,v-r],[-u,r-v],[r-u,-v],[u-r,-v],[u,r-v]].map(([X,Z])=>[x+X,y+Y,z+Z]);if(last)join(last,a);if(k)for(let i=2;i<8;i++)g.tri(a[0],a[i-1],a[i]);last=a}}
function D(c,x,y,z,r,h,R=r,n=18){paint(c);let row=(y,r)=>Array.from({length:n},(_,i)=>[x+r*Math.sin(i*6.283/n),y,z+r*Math.cos(i*6.283/n)]),a=row(y,r),b=row(y+h,R);join(a,b);for(let i=2;i<n;i++)g.tri(b[0],b[i-1],b[i])}
function lean(c,x,y,z,w,h,d,t){g.save();g.translate(x,y,z);g.rotate(t,0,0);B(c,0,0,0,w,h,d);g.restore()}
g.save();g.surface('walnut',3);B(nut,26.65,.08,0,16.6,.16,26);B(nut,26,4.04,-10.6,15.4,.32,5.2);g.restore()
B(iron,18.54,6,0,.46,12,28);B(iron,26.8,11.85,0,17.2,.28,27)
for(let i=0;i<9;i++){B(silver,19+i*1.95,11.5,0,.23,.5,26);B(gold,19+i*1.95,11.24,0,.055,.03,23)}
for(let s of [-1,1]){for(let i=0;i<6;i++)B(iron,19+i*2.8,6,s*12.92,.138,12,.19);for(let i=0;i<6;i++)B(silver,26,i*2+.46,s*12.95,14,.05,.08);lean(iron,19.45,6,s*7,.93,14,.82,s*.48)}
// illuminated bar, stepped bottle shelves
B(ink,19.08,2,-3,.58,4,8);B(gold,19.4,2,-3,.08,2.7,7.4)
for(let j=0;j<4;j++){B(brass,19.61,.95+j*.6,-3,.55,.056,7.6);for(let i=0;i<29;i++){let z=-6.48+i*.245,x=19.67,y=1+j*.6,c=[blue,nut,brass,[.38,.065,153]][(i*7+j)%4],h=.21+.049*((i*13+j)%3);D(c,x,y,z,.078,h,.071,8);D(c,x,y+h,z,.071,.072,.025,8);D(c,x,y+h+.072,z,.024,.105,.024,8);D(linen,x,y+.063,z,.08,.089,.08,8)}}
B(iron,21, .78,-3,.78,1.24,7.6);B(gold,21,1.35,-3,1.08,.055,7.8);B(ink,21,1.43,-3,1.24,.12,8)
for(let i=0;i<5;i++){let z=-6+i*1.5;D(silver,22.22,.16,z,.34,.07,.2);D(iron,22.22,.22,z,.086,.66);D(ink,22.22,.88,z,.33,.15);D(brass,22.22,.87,z,.335,.03)}
// lift cab facing east
B(iron,18.94,1.92,6,.2,3.54,4.4);B(silver,20.52,3.69,6,3.45,.21,4.46);B(gold,20.5,3.56,6,2.65,.05,3.65)
for(let s of [-1,1]){B(iron,20.53,1.88,6+s*2.14,3.47,3.46,.14);B(brass,20.57,1.13,6+s*1.97,3.2,.066,.08);B(silver,22.18,1.9,6+s*1.77,.29,3.5,.79);B(cyan,22.34,1.86,6+s*1.42,.042,3.24,.052);B(ink,22.36,1.56,6+s*1.77,.06,.6,.28);D(brass,20, .17,6+s*1.76,.21,.06)}
// white leather sectional and lounge
B(blue,27.72,.184,2.47,7.14,.042,7.6);for(let i=0;i<22;i++)B(iron,27.72,.21,-1.14+i*.34,7,.012,.019)
for(let s of [-1,1]){let x=27.7+s*2.65;B(ink,x,.36,2.5,1.17,.26,5.3);for(let i=0;i<4;i++){let z=.64+i*1.25;B(linen,x,.61,z,1.14,.32,1.238,.13);B(linen,x+s*.48,.97,z,.31,.76,1.23,.14);B(brass,x+s*.312,.98,z,.035,.036,.036)}for(let z of [-.1,5.1])B(linen,x,.76,z,1.16,.61,.24,.11);D(ink,x,.16,6.24,.48,.64);D(brass,x,.8,6.24,.067,.48);D(gold,x,1.28,6.24,.29,.37,.214)}
B(ink,27.72,.73,2.4,1.55,.12,3.34);for(let x of [27.1,28.34])for(let z of [1,3.8])B(silver,x,.44,z,.052,.56,.052);B(silver,27.7,.82,2,.56,.05,.38);B(iron,27.7,1,1.81,.56,.37,.034);B(cyan,27.7,1,1.83,.52,.32,.013);for(let i=0;i<3;i++)B([brass,white,blue][i],27.5,.833+i*.077,3,.38,.075,.56)
// piano, keys and propped lid
D(ink,23,.94,-10,1.04,.39);B(ink,23.7,1.12,-10,1.43,.39,2.09);for(let z of [-10.89,-9.11])D(ink,24,.16,z,.055,.83,.11);D(ink,22.23,.16,-10,.06,.8,.12);B(ink,24.5,.97,-10,.47,.11,2);for(let i=0;i<44;i++){let z=-10.92+i*.042;B(white,24.57,1.047,z,.28,.044,.04);if(i%7!==2&&i%7!==6)B(ink,24.52,1.09,z+.02,.15,.048,.023)}lean(ink,23.16,1.71,-10,2.22,.09,2.18,.36);D(brass,24,1.3,-10.8,.03,.7);B(ink,25.3,.55,-10,.52,.78,1.1)
// stairs & gallery rail
for(let i=0;i<21;i++){let y=.16+(i+1)*4.04/21,z=.2-i*.4;B(iron,31.6,y-.12,z,2.64,.24,.408);B(gold,31.6,y-.062,z+.21,2.56,.041,.023);if(i%4===0)for(let x of [30.27,32.93])B(silver,x,y+.48,z,.054,1,.054)}for(let x of [30.27,32.93])lean(silver,x,3.26,-3.8,.09,.09,9.42,.448)
for(let i=0;i<10;i++)B(silver,19.2+i*1.21,4.76,-8.12,.066,1.12,.065);for(let y of [4.47,4.78,5.29])B(silver,24.65,y,-8.12,11,.069,.07);B(cyan,24.65,3.93,-7.982,11,.037,.03)
B(iron,25.7,4.8,-10.5,3.6,.12,1.16);for(let x of [24.15,27.25])B(ink,x,4.51,-10.5,.12,.62,1);for(let x of [24.8,26.55]){B(ink,x,5.4,-10.8,1.58,.92,.08);B(cyan,x,5.4,-10.75,1.5,.817,.025);for(let i=0;i<8;i++)B(blue,x,5.07+i*.09,-10.728,1.3-i%3*.16,.055,.021)}
// helipad vestibule
for(let s of [-1,1]){B(iron,34.66,1.87,s*1.94,.44,3.72,.33);B(cyan,34.4,1.85,s*1.94,.09,3.49,.07);B(iron,34.78,1.87,s*.91,.16,3.68,1.79)}B(silver,34.61,3.77,0,.6,.26,4.24)
},surfaces)}
