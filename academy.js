import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',bounds=125
export const surfaces={oakHall:'cdn/texture-deep-walnut-stained-oak-fine-grain.png.pbr.json',parquetHall:'cdn/texture-antique-oak-parquet-diamond-inlay-floor.png.pbr.json',rugHall:'cdn/texture-ornate-wine-red-persian-rug-gold-flowers.png.pbr.json'}
export const shader=material(surfaces).replace('return Painted_(color,',`color+=vec3f(.024,.011,.005);return Painted_(color,`)
export function mesh(m){build(m,g=>{
let oak=1,floor=2,rug=3,gold=[.73,.112,78],black=[.21,.023,44],cream=[.8,.047,83],red=[.39,.118,20],green=[.34,.065,155],blue=[.37,.073,251],lamp=[.94,.11,80],glass=[.73,.129,216],stone=[.53,.021,70]
function b(c,x,y,z,w,h,d,n=0){if(w<=0||h<=0||d<=0)return;g.save();if(typeof c==='number')g.surface(['','oakHall','parquetHall','rugHall'][c],c===1?1.7:3);else {g.color(...c);if(c===lamp||c===glass)g.emissive(...c,c===lamp?2:.7);if(c===gold)g.metalness(.46)}let ring=Y=>Array.from({length:n||4},(_,i)=>[x+w*.5*(n?Math.sin(i*6.283/n):i<2?-1:1),Y,z+d*.5*(n?Math.cos(i*6.283/n):i===1||i===2?1:-1)]);let a=ring(y),t=ring(y+h);for(let i=0;i<a.length;i++){let j=(i+1)%a.length;g.quad(a[i],a[j],t[j],t[i]);if(i>1){g.tri(a[0],a[i-1],a[i]);g.tri(t[0],t[i-1],t[i])}}g.restore()}
function at(x,y,z,a,f){g.save();g.translate(x,y,z);g.rotate(0,a,0);f();g.restore()}
function rail(x,y,z,n,dy=0){
 for(let j=0;j<=n;j++){let Y=y+j*dy,Z=z+j*.4;b(oak,x,Y-.045,Z,.088,1.063,.088);b(gold,x,Y+.72,Z,.13,.089,.13,8);if(j===0||j===n||j%5===0){b(oak,x,Y-.04,Z,.23,1.3,.23);b(gold,x,Y+1.26,Z,.24,.12,.24,12)}}
 // One moulding along the whole run, including the brass fillet.
 g.save();g.translate(x,y+1.033,z);g.rotate(-Math.atan2(dy,.4),0,0);let L=n*Math.hypot(.4,dy)
 b(oak,0,-.076,L/2,.167,.119,L+.11);b(gold,0,-.047,L/2,.179,.014,L+.1)
 g.surface('oakHall',1.7);let end=Z=>Array.from({length:24},(_,i)=>[.103*Math.cos(i*Math.PI/12),.046+.058*Math.sin(i*Math.PI/12),Z]);let A=end(-.05),B=end(L+.05);for(let i=0;i<24;i++){let j=(i+1)%24;g.quad(A[i],A[j],B[j],B[i])}g.restore()
}
function chandelier(x,y,z){b(gold,x,y,z,.06,1.4,.06,10);for(let i=0;i<10;i++)at(x,y,z,i*.62832,()=>{b(gold,0,0,.36,.05,.05,.75);b(gold,0,0,.72,.11,.24,.11,10);b(lamp,0,.24,.72,.104,.28,.104,10)});b(gold,x,y-.22,z,.39,.48,.39,16)}
function table(x,z,w=2,h=.78){b(oak,x,h-.12,z,w,.12,1.04);for(let s of [-1,1])for(let t of [-1,1])b(oak,x+s*(w/2-.15),0,z+t*.37,.116,h,.116,8);b(cream,x+.13,h,z,.38,.03,.31);b(red,x+.16,h+.03,z,.37,.028,.31)}
function sofa(x,z,c){b(oak,x,.12,z,2.81,.24,1);b(c,x,.37,z-.42,2.8,.82,.29);for(let i=-1;i<2;i++)b(c,x+i*.82,.36,z,.799,.23,.84);for(let s of [-1,1])b(c,x+s*1.32,.35,z,.31,.53,1);for(let i=0;i<10;i++)b(gold,x-1.16+i*.257,.87,z-.26,.037,.038,.03)}
function books(x,z){b(oak,x,0,z,3.06,3.32,.42);for(let j=0;j<7;j++){b(oak,x,.21+j*.43,z+.31,3.1,.07,.36);for(let k=0;k<20;k++)b([red,black,green,blue,cream][(k*7+j*j)%5],x-1.38+k*.144,.28+j*.43,z+.28,.132,.24+.09*Math.sin(k+j)**2,.25)}}
function fire(x,z){b(stone,x,0,z,3.4,2.34,.52);b(black,x,0,z+.29,2.36,1.75,.17);for(let i=-6;i<=6;i++)b(i%2?red:lamp,x+.153*i,.11,z+.41,.13,.16+.36*Math.cos(i)**2,.14,7);b(cream,x,2.29,z,3.72,.21,.95);for(let s of [-1,1])b(stone,x+s*1.39,0,z+.4,.38,2.28,.35)}
// gallery floors
// Set the edges inside the masonry. Separate stair void and projecting bays.
for(let Y of [.91,5.58,10.91]){
 function slab(l,r,a,bz){b(floor,(l+r)/2,Y-.26,(a+bz)/2,r-l,.26,bz-a)}
 if(Y===5.58){slab(-31.03,-8,-13.31,9.31);slab(8,31.03,-13.31,9.31);slab(-8,8,-13.31,-4.5);slab(-8,8,8,9.31)}else slab(-31.03,31.03,-13.31,9.31)
 slab(-6.8,6.8,-17.25,-13.31)
 for(let side of [-1,1]){
 let bay=(l,r,a,z)=>side>0?slab(l,r,a,z):slab(-r,-l,a,z)
 bay(18.41,27.59,-16.81,-13.31);bay(18.41,27.59,9.31,12.81)
 if(Y<10){bay(5.28,9.69,9.31,15.98);bay(0,5.28,9.31,14.31)}
 }
}
for(let s of [-1,1]){rail(s*8,5.58,-4.4,3);rail(s*8,5.58,-.8,22);if(s<0)continue;for(let Z of [-4.48,8])at(0,5.58,Z,Math.PI/2,()=>{rail(-0,0,-8,Z<0?28:40);if(Z<0)rail(0,0,7.6,1)})}
for(let i=0;i<25;i++){let h=(i+1)*4.67/25,z=5.3-i*.4;b(oak,5.72,.91,z,3.7,h-.03,.408);b(rug,5.72,.91+h-.03,z,2.99,.036,.407)}for(let x of [3.96,7.47])rail(x,5.58,-4.3,24,-.1868)
for(let x of [-8,8])for(let z of [-4.55,7.95]){b(oak,x,.91,z,.43,9.79,.43);for(let y of [1,4.9,5.42,10.1])b(gold,x,y,z,.65,.21,.65)}
chandelier(0,9.34,1);for(let j=-3;j<=3;j++){b(oak,j*2,10.36,0,.17,.32,20);b(oak,0,10.36,j*2,15,.32,.17)}
for(let j=-3;j<=3;j++)for(let k=0;k<8;k++)b([blue,glass,gold,green,glass,red][(j*j+k*5)%6],j*.79,5.83+k*.53,-13.04,.74,.49,.09);b(oak,0,.91,-13.28,18,9.75,.32);at(0,.91,-12.7,0,()=>fire(0,0));at(-4,.91,0,0,()=>{b(rug,0,0,0,5,.03,6);sofa(0,-1.47,red);table(0,.16)})
function partition(x,y,z,w,a){at(x,y,z,a,()=>{for(let s of [-1,1]){b(oak,s*(w/4+.64),0,0,w/2-1.28,4.49,.24);b(gold,s*1.36,0,0,.09,3.29,.34);for(let j=2;j<w/2;j+=1.03)b(black,s*j,0,0,.054,4.35,.29)}b(oak,0,3.2,0,2.62,1.29,.29);b(cream,0,3.16,0,2.96,.11,.4)})}
for(let s of [-1,1])for(let Y of [.91,5.58]){
partition(s*9,Y,-2,23,1.5708);for(let j of [-1,1]){for(let X of [14,25])partition(X*s,Y,-2+j*2.33,11,0);b(oak,s*19.4,Y,-2+j*6.87,.21,4.44,9.13)}
for(let x of [11,17,22,29]){for(let j of [-1,1]){b(gold,x*s,Y+2.29,-2+j*2.07,.09,.62,.26);b(lamp,x*s,Y+2.72,-2+j*1.96,.32,.29,.32,12)}b(gold,x*s,Y+3.64,-2,.53,.06,.53,12);b(lamp,x*s,Y+3.34,-2,.27,.3,.27,12)}
for(let i=0;i<4;i++){let x=s*(i%2?25:14),z=i<2?-8.72:4.7;at(x,Y,z,0,()=>{b(rug,0,0,0,7,.03,5.44);chandelier(0,3.02,0);if(Y>2&&i!==0){for(let r of [-1,1]){b(oak,r*3,.09,0,1.86,.37,3.24);b(cream,r*3,.46,0,1.82,.24,3.17);b(s<0?red:blue,r*3,.7,.31,1.81,.09,2.42);b(cream,r*3,.7,-1.2,1.27,.18,.56,12)}table(0,-2.56);books(2,-3.6)}else if(i===0&&s<0&&Y<2){for(let k of [-1,1])books(k*3.38,-3.89);sofa(0,-.77,green);table(0,.34);table(2.6,2.52);b(black,2.6,.8,2.52,1.29,.94,.7);b(blue,2.6,.91,2.14,1,.67,.11)}else if(i===0||i===1){for(let r=-1;r<=1;r++)for(let k=-1;k<=1;k++){table(r*2.44,k*1.94,1.54);b(oak,r*2.44,.22,k*1.94+.86,.62,.31,.61);b(oak,r*2.44,.48,k*1.94+1.17,.62,.56,.09)}b(green,0,1.33,-3.72,5,1.86,.19);for(let k=0;k<6;k++)b(cream,-1.31,1.6+k*.21,-3.61,1.23+.52*Math.sin(k),.033,.02)}else{sofa(0,-1.17,s<0?green:red);table(0,.57);books(3,2.82);at(-4.35,0,0,1.57,()=>fire(0,0));if(i===3)for(let k=0;k<64;k++)b((k+Math.floor(k/8))%2?cream:black,k%8*.092-.36,.84,.21+Math.floor(k/8)*.092,.092,.024,.092);else table(-1,2.8,2.95)}})}
}
// tower landing and loft
for(let s of [-1,1])for(let y of [.91,5.58])at(s*7.49,y,12,0,()=>{table(0,0);sofa(0,-1.5,green);chandelier(0,3,0)})
for(let y of [.91,5.58])for(let x of [-6,6]){b(oak,x,y,-12.95,.53,4.67,.56);b(gold,x,y+2.36,-12.55,.33,.28,.35);b(lamp,x,y+2.64,-12.55,.25,.52,.25,12)}
b(oak,0,18.36,-4,13.6,.23,26.45);at(0,10.91,3,0,()=>{b(rug,0,0,0,8,.04,7);table(0,0,3.4);sofa(0,-1.33,green);for(let i=-1;i<=1;i++)books(i*3.21,-15);chandelier(0,3.64,0)})
for(let s of [-1,1]){for(let z of [-3.97,.48])b(oak,6.84*s,10.91,z,.61,3.55,.25);b(oak,6.84*s,14.27,-1.75,.61,.35,4.74);for(let x of [14,23])at(x*s,10.91,1,0,()=>{table(0,0);at(-2.6,0,-2,1.57,()=>books(0,0));sofa(0,3,blue)});b(oak,s*6.21,5.58,-9,2.14,3.61,1.13);b(gold,s*6.21,7.25,-8.4,.21,.26,.12);b(oak,s*5.76,10.91,-9,1.49,3.61,1.13)}
},surfaces)}
