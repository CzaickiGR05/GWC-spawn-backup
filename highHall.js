// North headland. Keep the clear axis from the avenue to the clock.
export function hall(g,l,{box:b,C,p,side,M,S,rod,iron,lamp}){
const ash=()=>C('#56535b',S),edge=()=>C('#898082',S),slate=()=>C('#243047',M),near=l<=3
function window(x,y,z,w,h,on){
 ash();b(x,y-.32,z,w+.62,h+.62,.43);C(on?'#ffbf79':'#102234',on?null:M,on?.82:0);b(x,y,z+.23,w,h,.12);edge();b(x,y-.26,z+.24,w+.86,.24,.66);b(x,y+h,z+.2,w+.55,.22,.48);iron();b(x,y,z+.32,.13,h,.13);b(x,y+h*.65,z+.32,w,.13,.14)
 if(near){side(s=>b(x+s*w*.5,y,z+.33,.13,h,.18));if(w>2)side(s=>b(x+s*w*.27,y,z+.32,.1,h,.12))}}
function peak(x,y,z,w,h,back){let tip=[x,y+h,z];ash();g.hull([z,back].flatMap(a=>[[x-w,y,a],[x+w,y,a],[x,y+h,a]]));side(s=>{let a=x+s*(w+.3);slate();g.quad([a,y,z+.25],[a,y,back],[x,y+h+.42,back],[x,y+h+.42,z+.25]);edge();rod([a,y,z+.35],[x,y+h+.44,z+.35],.23);p(a,y-.4,z,.29,2,.04,6)});iron();p(x,y+h,z,.17,3,0);if(w>3)window(x,y+.6,z,w*.54,h*.38,false)}
ash();b(0,12,0,48,13,32);b(0,0,-15,48,12,2);side(s=>{b(23*s,0,0,2,12,32);b(14*s,0,15,20,12,2);b(s*17,0,17,11,26,5,.14)})
slate();g.hull([-1,1].flatMap(s=>[[25*s,24,-17],[25*s,24,17],[20*s,36,0]]));
for(let i=-19;i<=19;i++){iron();p(i,35.9,0,.056,1.48,.036,5);p(i,37.27,0,.14,.5,0,5)}rod([-19,36.98,0],[19,36.98,0],.08)
for(let j=0;j<4;j++){g.save();g.rotate(0,j*Math.PI/2,0);let z=j%2?24:16,w=j%2?16:24
 for(let y of [0,1.3,9,16.8,23.6,24.3]){edge();if(j===0&&y<8)side(s=>b(14*s,y,z,20,.49,.78));else b(0,y,z,w*2+.54,.46,1.1)}
 for(let i=1-w;i<w;i+=4){if(!j&&(Math.abs(i)>10||Math.abs(i)<5))continue;ash();b(i,0,z,.64,24,.83);for(let y of [3,11,19])window(i+1.67,y,z,1.84,3.5,(i*17+y*5+j*3)%13===2)}g.restore()}
side(s=>{let x=s*17;peak(x,25,19.6,5.7,9,-6);for(let dx of [-4.98,4.98]){ash();b(x+dx,0,19.6,1.2,26,1.18);edge();p(x+dx,25,19.65,.6,4,.04,5)}
 for(let y of [0,1.4,9,16.8,24,25]){edge();b(x,y,19.6,11.7,.5,1.2)}for(let y of [3,11,19])for(let j=-1;j<2;j++)window(x+j*2.75,y,19.6,2,3.92,(s<0&&y===19&&j!==0)||(s>0&&j===1&&y===11))
 for(let u of [0,1]){let a=s*(21-u*14),z=u?-5:3,y=u?38:41;C('#433d45','brickDC');b(a,25,z,2.65,y-25,1.96);edge();for(let k of [y-3,y-1.1,y])b(a,k,z,3.14,.4,2.48);iron();for(let j of [-1,0,1])p(a+j*.87,y+.25,z,.32,1.42,.4,8)}
 for(let u of [0,1]){let a=s*(6+u*3.52);ash();b(a,24,13,2.7,4,6);window(a,25,16,1.5,2.32,false);peak(a,28,16,1.75,3,9)}
 for(let j of [-1,1]){let a=s*23,z=j*14;ash();p(a,0,z,1.65,26,1.65,8);edge();for(let y of [1,9,17,24,26])p(a,y,z,1.97,.6,1.86,8);slate();p(a,26.5,z,2.23,9,.08,8);iron();p(a,34,z,.095,6,.02)}
})
ash();b(0,8,17,10,20,5);peak(0,28,19.5,5.44,13,1);iron();p(0,40,19.5,.19,7,.02);window(0,18,19.5,4.8,7.7,false);window(0,10,19.5,4.3,5,false)
side(s=>{for(let z of [16,20,23]){ash();p(s*4,0,z,.69,8,.56,8);edge();for(let y of [.1,1,6,7.6])p(s*4,y,z,.87,.45,.83,8)}ash();b(s*4.49,0,18,1.18,9,5);iron();for(let u=0;u<3;u++)rod([s*3.39,4.7,23+u*.21],[0,8,23+u*.21],.22);lamp();p(s*3.75,3,23.86,.27,.9,.27,6);iron();p(s*3.75,3.91,23.86,.42,.53,0,6)})
edge();b(0,8,21,10.82,.82,6);peak(0,8.8,24,5.28,4.7,19);C('#574c4b',S);b(0,-.12,29,8,.18,38);side(s=>{edge();b(4*s,0,33,.42,.19,29);for(let z of [27,42]){ash();b(5*s,0,z,1.1,1.4,1.1,.07);iron();p(s*5,1.4,z,.18,1.8);lamp();p(5*s,3.2,z,.25,.73,.34,6);iron();p(s*5,3.93,z,.47,.47,0,6)}})
for(let j=0;j<6;j++){C('#ffbd69',null,.68);g.torus([0,11-j*.32,0],[0,1,0],6-j*.7,.1,24)}iron();b(-2,.7,3,3,.55,2,.16);for(let x of [-3,-1])p(x,0,3,.11,1);for(let a=0;a<24;a++){C(a%3?'#ebe3cc':'#182536');b(-3.2+a*.1,1.25,3.85,.09,.055,.45)}
}
export function winter(g,i,l,{C}){let seed=i;function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}C('#352b31','oakDC');function fork(a,t,lean,h,r,d){let b=[a[0]+Math.cos(t)*lean*h,a[1]+h,a[2]+Math.sin(t)*lean*h];g.cylinder(a,b,r,r*.62,d>3?8:4);if(d>0){fork(b,t+rand()*1.7-.85,lean*.57+rand()*.28,h*.79,r*.64,d-1);fork(b,t+2+rand()*2,.48+rand(),h*(.48+rand()*.38),r*.55,d-1)}}fork([0,-.76,0],i,.18,4.4,.63,l>4?4:7);for(let j=0;j<5;j++)fork([.2,2+rand()*4,0],j*1.37,.91,2.6,.23,l>4?2:5)}
