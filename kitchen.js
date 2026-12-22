// Compressed west side street plan. South faces open to cross streets.
export function kitchen(x,z,box,sign,tree){
const iron=[.28,.022,245],sand=[.71,.056,69],red=[.55,.16,28],cream=[.87,.038,89],jade=[.38,.058,166],glass=[.38,.061,229]
const f=(a,y,b,w,h,d,c=iron,k=3,solid=true,r=0)=>box(x+a,y,z+b,w,h,d,c,k,0,r,solid)
const label=(a,y,b,t,size=48,color='#ffe0a4')=>sign(x+a,y,z+b,t,size,color)
let id=x===-3160?0:(-x-3160)/80+3*z/80
function row(a,b,w,H,n){let brick=[.43+n%4*.043,.073+n%3*.012,27+n%5*5];f(a,H/2,b-9,w,H,18,brick,1);f(a,H,b-9,w+.52,.62,18.54,iron);f(a,H-.62,b+.12,w,.24,.47,sand);f(a,H+.56,b-.08,w,.72,.32,brick);f(a-2,H+1,b-12,2,2,2,brick,1)
if(b<0)return;spawn({ny:true,entryBay:true,at:[7,x+a,.31,z+b+.56],passable:true})
let aw=[jade,red,iron][n%3];f(a,2,b+.12,w-.26,3.5,.39,iron);for(let s of [-1,1]){f(a+s*w*.284,2.1,b+.34,w*.325,2.45,.14,glass,2);f(a+s*1.1,1.95,b+.41,.18,3.5,.29,sand);f(a+s*.24,1.63,b+.56,.061,.62,.12,cream)}f(a,4,b+.51,w-.24,.73,1.14,aw);f(a,3.64,b+1.14,w-.23,.15,.15,cream)
if(a!==0||id===0||id===7||id===8)label(a,4,b+1.2,['WESTWAY DELI','LAUNDRY','PIZZA • 99¢','BODEGA','BAKERY','VINYL','BARBER','PHARMACY','HUDSON PRINT'][n%9],38)
for(let y=5;y<H-1;y+=3.5){let A=a+w*.22;f(A,y,b+.91,4.1,.14,1.72);f(A,y+1,b+1.74,4.1,.09,.1);for(let j=-2;j<=2;j++)f(A+j*.97,y+.51,b+1.71,.065,1,.066,iron,3,false);if(y+4<H)f(A,y+1.76,b+1,4.97,.24,.71,iron,3,true,.79)}
if(n%3===0)spawn({ny:true,tankWest:true,passable:false,at:[7,x+a,H+.3,z+b-8]})}
for(let j=-2;j<=2;j++){let a=j*11.5,n=id*5+j+2;row(a,-8,11.25,12+((n*7)%6)*3.5,n);if(id===0&&Math.abs(j)<2||id===5&&j===0)continue;row(a,16,11.35,j===0?[0,19,15,0,12,0,19,22,17][id]:12+((n*13)%5)*3.5,n)}
if(id===0){f(0,.34,9,32,.07,28,[.62,.048,55]);for(let s of [-1,1])for(let j=0;j<3;j++){let a=s*12,b=1+j*9;f(a,.61,b,4,.57,4,sand);tree(x+a,z+b,1.55);f(a,.71,b+2.47,4,.18,.72,iron);f(a,1.06,b+2.14,4,.84,.13,jade)}for(let s of [-1,1])f(s*6,3,4,.28,6,.28);label(0,5.65,4.22,'HELL’S KITCHEN',108,'#ffc482');f(0,5.65,4,12.4,1.7,.32,jade);label(0,4.28,4.23,'NINTH AVENUE   •   MARKET',43)}
if(id===1){label(0,4,17.23,'NELSON & MURDOCK',55);label(0,3.16,16.56,'ATTORNEYS AT LAW',27);for(let s of [-1,1])f(s*4.8,2,16.7,.52,4,.68,sand)}
if(id===2){label(0,4,17.24,'J O S I E ’ S',66,'#ff654f');label(-3,2,16.58,'OPEN',38,'#50ffee');f(5,7,17,1.42,5.7,.74,red);for(let j=0;j<3;j++)label(5,8.7-j*1.64,17.42,'BAR'[j],116,'#ff7264')}
if(id===4){label(0,4,17.22,'FOGWELL’S GYM',69);label(0,10.3,16.32,'B O X I N G',92,'#ffbc82');for(let s of [-1,1])f(s*4.9,7.8,16.32,.36,7,.58,red)}
if(id===5){f(0,7,6,11,14,20,[.45,.049,45],1);for(let s of [-1,1]){f(s*4,10,14,2.86,20,4,sand);f(s*4,21,14,2,3,2,iron);f(s*4,23,14,.22,3,.22,cream);f(s*4,23.55,14,1.6,.21,.21,cream);f(s*2.33,14.7,16.4,6.52,.56,.66,sand,3,true,-s*.78)}f(0,2,16.25,3.42,4,.5,iron);for(let j=0;j<24;j++){let t=j*Math.PI/12;f(2*Math.cos(t),10+2*Math.sin(t),16.23,.36,.55,.44,cream,3,true,t);f(Math.cos(t),10+Math.sin(t),16.14,2,.24,.19,j%2?glass:red,3,true,t)}label(0,5,16.51,'CLINTON CHURCH',45)}
for(let s of [-1,1]){tree(x+s*17,z+25,1.12);f(s*26,3.46,27,.18,6.4,.18);f(s*26,6.68,27,.88,.54,.74,cream);label(s*26,4.35,27.41,'W '+(52-z/20)+' ST',37,'#9cfaca');spawn({ny:true,taxi:(id+2+s)%6,passable:true,at:[7,x+s*22,.18,z+32],rotation:[0,1.57,0]});spawn({ny:true,stoop:4,at:[7,x+s*26,.31,z+23],passable:false})}
}
