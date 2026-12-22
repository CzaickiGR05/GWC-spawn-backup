export function strand(box,sign,tree){
const red=[.58,.19,28],sea=[.54,.1,211],lemon=[.85,.154,84],milk=[.91,.022,76],navy=[.29,.06,253],steel=[.47,.033,231],oak=[.59,.069,62],palette=[red,sea,lemon,navy]
function b(x,y,z,w,h,d,c,k=3,roll=0){box(x-3000,y,z,w,h,d,c,k,0,roll)}
// Riegelmann Boardwalk, open on both sides for walk-on access
for(let i=0;i<54;i++){
 let x=-50+20*i;b(x,.316,1113,20,.25,19,oak);b(x,.414,1122.3,20,.19,.23,milk)
 if(i%3!==1){for(let h of [.86,1.47])b(x,h,1122.3,20,.083,.085,sea);for(let j=-9;j<=9;j+=3)b(x+j,1,1122.3,.1,1.16,.1,sea)}
 b(x,2.72,1105,.17,4.72,.17,navy);b(x,5.05,1105,1.2,.21,.53,milk);b(x+.54,4.17,1105,.91,1.5,.08,palette[i%4]);if(i%3===0){b(x+3,.82,1121,3,.16,.64,sea);b(x+3,1.13,1121.3,3,.68,.11,sea)}
}
for(let i=0;i<18;i++){let z=1127.5+i*10;b(320,.292,z,9,.29,10,oak);for(let s of [-1,1]){b(320+s*4, -.96,z,.44,3.45,.44,steel);b(320+s*4,1.35,z,.12,.13,10,milk);b(320+s*4,.87,z,.14,1.08,.15,sea)}}b(320,.292,1308,42,.29,11,oak)
for(let j=0;j<13;j++){let x=40+j*80
 for(let s of [-1,1]){let a=x+s*15,h=7.96+((j*7+s+4)%6)*3.35;b(a,h/2,1027,26,h,24,j%2?milk:oak,1);b(a,h+.24,1027,27,.48,25,steel);b(a,2.2,1039,5,4,.4,navy);tree(a+9-3000,1040,1.22)}
 if(j>=3&&j<=7)continue
 for(let i=0;i<3;i++){let u=x-19+i*19,c=palette[(j+i)%4];b(u,3.7,1077,18.5,7.4,21,milk,1);b(u,3.5,1088,18.9,.65,3,c);b(u,1.6,1087.64,14,2.8,.28,navy);b(u,1,1088,14,.99,1,c);sign(u-3000,5,1087.9,['COLD DRINKS','PIZZA','SALT WATER TAFFY','HOT DOGS','ARCADE','ICE CREAM'][(j*3+i)%6],69)} }
// timber coaster hills and braced trestle
for(let j=0;j<55;j++){let x=458+2.6*j,h=i=>7+19*Math.exp(-((i-13)**2)/54)+8*Math.exp(-((i-36)**2)/32)+3*Math.sin(i*.3),a=h(j),d=h(j+1)-a
 for(let z of [1072,1083]){b(x,a/2,z,.34,a,.38,milk);b(x+1.3,a+d/2,z,Math.hypot(2.6,d)+.16,.45,.68,red,3,Math.atan2(d,2.6));if(j%2===0)b(x+1.3,a/2,z,Math.hypot(2.6,a-1),.26,.23,milk,3,Math.atan2(a-1,2.6))}b(x,a-.51,1077.5,.36,.4,11,milk)}sign(-2485,7,1084,'C Y C L O N E',126)
// Parachute Jump lattice
for(let j=0;j<14;j++)for(let s of [-1,1]){let w=5.6-j*.23;b(279+s*w,2.5+j*5,1077,.44,5.3,.55,red);b(279,2.5+j*5,1077,Math.hypot(2*w,5),.29,.39,red,3,s*Math.atan2(5,2*w))}
for(let j=0;j<24;j++){let a=j*Math.PI/12;b(279+7*Math.sin(a),71,1077+7*Math.cos(a),1.92,2,1.91,red);b(279+7*Math.sin(a),72.16,1077+7*Math.cos(a),2,.25,2,lemon)}
for(let i=0;i<170;i++){let x=20+(i*67.5)%987,z=1136+(i*31.4)%47;if(Math.abs(x-320)<8)continue;b(x,1.45,z,.063,2.6,.063,milk);b(x,2.61,z,2.6,.14,2.6,palette[i%4]);b(x,2.79,z,1.7,.22,1.7,milk);b(x,.32,z+1.6,1.77,.07,.72,palette[(i+1)%4])}
}
