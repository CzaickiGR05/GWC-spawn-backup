// The market's axis points north from the fast travel point. The gate and
// every stall are open to the street, not a single solid site proxy.
import {sign} from './saigon'
export function cho(g,near){
 const cream='#f4db9e',ivory='#fff5da',dark='#252f36',red='#a63e2b',jade='#197461',gold='#efae40',sides=[-1,1]
 function b(c,x,y,z,w,h,d,r=0){g.color(c).surface(null).roughness(.69).emissive('#000',0).box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],near?r:0)}
 function glow(x,y,z,c,r){g.color(c).emissive(c,1.48).sphere([x,y,z],[r,r*1.19,r],9).emissive('#000',0)}
 function post(x,z,h){g.color('#554136').cylinder([x,0,z],[x,h,z],.097,.077,7)}
 function shade(x,z,c){let w=2.16;post(x,z,3.24);for(let n=0;n<10;n++){let p=(j,r,y)=>[x+r*Math.sin(j*.62832),y,z+r*Math.cos(j*.62832)];g.color(n%2?ivory:c).tri([x,3.66,z],p(n,w,2.87),p(n+1,w,2.87));g.quad(p(n,w,2.87),p(n+1,w,2.87),p(n+1,w,2.62),p(n,w,2.62))}}
 b('#c9ae8b',0,-.59,-26,82,.68,72)
 for(let s of sides){
  b('#c06849',s*5,.09,-23,.52,.013,59);b('#f7e0b5',s*5.49,.09,-23,.35,.015,59)
  for(let k=0;k<8;k++){let z=-2-6*k;b('#bc8963',s*15,.09,z,18,.015,.25)}
  b(cream,s*21,0,-63,32,8.5,24);b(cream,s*4,0,-56,2,9,10)
  for(let k=0;k<7;k++){let x=s*(7.3+k*4.51);b(dark,x,0,-50.91,3.51,4.65,.21);b(ivory,x,5.3,-50.82,3.45,1.74,.17);for(let j=0;j<4;j++)b(jade,x,5.41+j*.4,-50.72,3.02,.21,.13);b(ivory,x+2*s,0,-50.72,.46,8,.61)}
  b(ivory,s*21,7.69,-50.87,32.1,.49,.78);b(cream,s*22,8,-63,30,1,24)
  for(let k of sides){g.save().translate(s*21,10,-63+k*6.2).rotate(.26*k,0,0);b(red,0,0,0,33,.56,13.44);if(near)for(let j=-15;j<16;j++)b('#c85830',j,.54,0,.13,.12,13.3);g.restore()}
  for(let k=0;k<4;k++){let z=-9-k*10;for(let n of [0,1]){let x=s*(10+12*n),c=[jade,red,gold,'#42809a'][(k+n+(s+1))%4];shade(x,z,c);b('#7d4b32',x,.09,z,3.7,1.01,1.84,.07);b(cream,x,1.1,z,3.84,.12,1.94);if(near)for(let a=-1;a<=1;a++){b('#bd8d58',x+a*1.22,1.21,z,1.18,.17,1.49);for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++)g.color(['#fc9b19','#b33416','#70a52c','#ffcf46'][(k+n+a+1)%4]).sphere([x+1.22*a+u*.34,1.44+.095*Math.cos(u+v),z+v*.42],.199,6)}}
   post(s*16,z,6);b(dark,s*16,5.63,z,.44,.25,.44);glow(s*16,6,z,'#ffd17e',.29)
  }
 }
 b(cream,0,7,-56,11.7,13,11);b(cream,0,6,-56,11.8,2.1,11);b(ivory,0,9.1,-56,12.7,.56,12.02);b(ivory,0,19.32,-56,12.7,.68,12.12)
 sign(g,12,0,7.14,-50.23,11.55,1.94)
 for(let n=0;n<4;n++){
  g.save().translate(0,0,-56).rotate(0,n*1.570796,0);g.color(red).quad([-7,20,6.4],[7,20,6.4],[2.6,25,2.6],[-2.6,25,2.6]);b('#ae462b',0,25,0,5.46,.41,5.46)
  g.color(ivory).cylinder([0,14.8,5.4],[0,14.8,5.99],3.62,3.62,32);g.color('#694533').torus([0,14.8,6],[0,0,1],3.47,.18,32)
  for(let j=0;j<12;j++){g.save().translate(0,14.8,6.08).rotate(0,0,j*Math.PI/6);b(dark,0,2.56,0,.18,.62,.12);g.restore()}
  for(let a of [-.97,1.55])g.color(dark).cylinder([0,14.8,6.2],[Math.sin(a)*2.48,14.8+Math.cos(a)*2.48,6.2],.19,.083,7)
  g.restore()
 }
 b('#e2bb7b',0,0,-75,75,8,1.1);b('#8c5739',0,7,-63,7,.54,22)
 for(let z of [-9,-19,-29,-39]){let y=x=>4.5+.0054*x*x;for(let i=-8;i<=8;i++){let x=i*2;if(i<8)g.color(dark).cylinder([x,y(x),z],[x+2,y(x+2),z],.027,.027,5);if(i%2===0)continue;glow(x,y(x)-.44,z,i%3?'#ff5734':'#ffd044',.31);b(gold,x,y(x)-.94,z,.09,.32,.09);b(dark,x,y(x)-.16,z,.22,.18,.22)}}
}
export function carver(g,near){
 const stone='#cab5a0',glass='#29353a',black='#1c262d',trim='#867a67',gold='#d8b687'
 function block(c,x,y,z,w,h,d,r=0){g.color(c).surface(null).roughness(c===glass?.19:.58).metalness(c===glass?.52:.18).box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],r)}
 block(stone,0,-2,0,65,26,49,.75);block(glass,0,0,0,66,7,50);block(black,0,6,20,59,1,19);sign(g,13,0,7.44,24.72,29,2.8)
 for(let i=-15;i<=15;i++)for(let s of [-1,1])block('#ead5b7',i*2.1,0,24.7*s,.49,23,.76)
 block(gold,0,23.8,0,66,.88,50)
 let ring=(y,r)=>[[-r*.69,y,r],[r*.69,y,r],[r,y,r*.69],[r,y,-r*.69],[r*.69,y,-r],[-r*.69,y,-r],[-r,y,-r*.69],[-r,y,r*.69]]
 function hull(c,y,r,h,q){let a=ring(y,r),b=ring(y+h,q);for(let j=0;j<8;j++){let k=(j+1)%8;g.color(c).roughness(c===glass?.22:.51).metalness(.38).quad(a[j],a[k],b[k],b[j])}}
 hull(glass,24,21,142,20);hull(black,166,20,15,13);hull(glass,181,13,8,1.5)
 for(let i=0;i<41;i++){let y=25+i*3.43,r=21.28-i*.024;hull(i%6===0?black:trim,y,r,.63,r)}
 for(let i=0;i<8;i++){let a=ring(24,21.35)[i],b=ring(166,20.35)[i],c=ring(181,13.3)[i];g.color(black).tube([a,b,c,[0,190,0]],.67,8);g.color(trim).tube([ring(166,20.3)[(i+1)%8],c,ring(166,20.3)[(i+7)%8]],.49,6)}
 for(let s of [-1,1]){block(black,s*18,24,5,4,124,32,.18);for(let j=0;j<36;j++)block(trim,s*18,25+j*3.4,5,4.2,.4,32.3)}
 for(let j=0;j<4;j++){g.save().rotate(0,j*Math.PI/2,0);block(black,0,133,19.7,28,4,3);block(gold,0,133,21.2,28,.32,.23)
 if(near)for(let k=-10;k<=10;k++)block('#444845',k*1.23,25,20.5,.11,106,1.3)
 block('#813529',0,84,21.73,17,43,.48);block('#212023',0,84,21.99,16.2,14,.21);g.color('#ae4125').sphere([0,94,22.25],[5.51,5.51,.32],24);g.color(gold).torus([0,94,22.39],[.08,-.3,1],5.95,.28,28);g.color('#e9b594').sphere([0,113,22.11],[6,10,.4],22);g.color('#392f2d').sphere([0,120,22.28],[6.23,4.12,.35],16);for(let s of [-1,1]){block(black,2.9*s,113,22.62,5.32,2.63,.32);g.color(black).tri([0,100,22.61],[s*7.7,106,22.61],[s*8,98,22.61])}g.restore()}
 g.color(black).cylinder([0,183,0],[0,221,0],.98,.16,12);g.color('#ff5146').emissive('#ff3021',3).sphere([0,221,0],.45,8)
}
