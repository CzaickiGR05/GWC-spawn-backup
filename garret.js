// Stairwell in the east gallery, west stair from the bedrooms to the loft.
export function upper(g,{box:b,C,M,S,p,rod,side}){
let oak=()=>C('#66402b','oakDC'),beam=()=>C('#39251d','oakDC'),brass=()=>C('#bb8746',M),linen=()=>C('#dcc99f')
for(let [y,x,base] of [[12,14,5.23],[18,-14,12]]){
 oak();for(let [a,h] of [[-22,x-2],[x+2,22]])b((a+h)/2,y-.32,0,h-a,.32,28)
 b(x,y-.32,-8.5,4,.32,11);b(x,y-.32,10.5,4,.32,7)
 let steps=32,dy=(y-base)/steps;for(let j=0;j<steps;j++){let z=-6.78+j*.4375,H=base+dy*(j+1);oak();b(x,H-.25,z,3.98,.25,.445);C('#693032');b(x,H-.18,z-.012,2.7,.195,.445);for(let s of [-1,1]){beam();p(x+s*1.89,H,z,.073,1.08);brass();p(x+s*1.89,H+.64,z,.091,.12)}}
 side(s=>{oak();rod([x+s*1.89,base+1.14,-6.8],[x+s*1.89,y+1.1,6.8],.12);b(x+s*2,y+1,2,.14,.14,10);for(let j=-3;j<7;j+=.5)p(x+s*2,y,j,.07,1.04)})
 beam();b(x,y,-3,4,1.04,.15);for(let h of [-1,1]){b(22*h,y,0,.38,6,28);b(0,y,14*h,44,6,.38)}
}
// family suites flanking a long runner
C('#702837');b(0,12,-.1,5,.046,27.5);side(s=>{brass();b(s*2.35,12.05,0,.065,.018,27);for(let z of [-7,7]){oak();b(s*3.6,12,z, .33,6,5.4);b(s*3.6,12,z-5.1,.33,6,2.5);b(s*3.6,15.6,z-3.85,.33,2.4,2.8);let x=s*7.45;beam();b(x,12.1,z,3.6,.65,4.9,.1);b(x,12,z-2.5,3.8,2.25,.3,.08);linen();b(x,12.74,z,3.45,.32,4.84,.14);for(let d of [-1,1])b(x+d*.81,13.06,z-1.78,1.52,.29,.87,.13);C(s>0?'#2a4548':'#7c3940');b(x,13,z+.68,3.55,.24,3.55,.09);for(let a of [-1,1])for(let d of [-1,1]){beam();p(x+a*1.82,12,z+d*2.48,.09,3.75);brass();p(x+a*1.82,15.74,z+d*2.48,.13,.28,.02)}oak();b(x,15.56,z,3.88,.15,5.14);b(s*7.5,12,0,8,6,.32)}})
for(let x=-20;x<=20;x+=5){beam();b(x,23.54,0,.34,.44,28);side(s=>{rod([x,20,13.78*s],[x,23.6,0],.25);p(x,18,12.86*s,.21,2.36)})}
for(let j=0;j<26;j++){let x=Math.sin(47*j)*10,z=Math.cos(j*7)*10;if(Math.abs(x)<3)continue;oak();let h=.66+(j%4)*.28;b(x,18,z,1.54,h,1.09,.06);beam();for(let a of [-1,1])b(x+a*.55,18,z,.102,h+.04,1.13);brass();b(x,18+h*.68,z+.56,.2,.2,.058)}
}
