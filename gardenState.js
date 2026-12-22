import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',bounds=670
export const shader=material()
export function mesh(m,l,t){build(m,g=>{
let k=t.gardenState===22?10:t.gardenState,A=[.82,.029,85],D=[.29,.024,225],B=[.48,.092,39],S=[.56,.028,213],W=[.93,.018,83],G=[.36,.054,159],Y=[.72,.12,80],R=[.52,.17,29],H=[.46,.062,62],V=[.39,.055,229],C=[.68,.017,82]
function b(c,x,y,z,w,h,d){g.color(...c);g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2])}
function rod(c,a,b,r){g.color(...c);g.cylinder(a,b,r,r,8)}
function pole(c,x,z,y,h,r){rod(c,[x,y,z],[x,y+h,z],r)}
function roof(x,y,z,w,h,d){for(let s of [-1,1]){g.save();g.translate(x,y+h,z);g.rotate(0,0,-s*Math.atan2(h,w/2));let r=Math.hypot(h,w/2);b(D,s*r/2,-.17,0,r+.5,.25,d+.85);g.restore();g.color(...A);g.tri([x-w/2,y,z+s*d/2],[x+w/2,y,z+s*d/2],[x,y+h,z+s*d/2])}}
function win(x,y,z,w=1.4,h=1.7,c=W){b(c,x,y,z,w+.23,h+.25,.23);b(V,x,y+.12,z+.125,w,h,.08);b(c,x,y,z+.18,.07,h+.15,.07);b(c,x,y+h*.52,z+.18,w,.07,.07);b(c,x,y,z+.12,w+.34,.12,.38)}
if(k<4){let col=[A,[.63,.046,209],[.67,.051,135],[.77,.061,72]][k],h=6.1+k*.21;b(col,0,-.1,0,11,h+.1,11);roof(0,h,0,11,2.9,11);b(B,3.5,h-1,-2,1,3.71,1);b(C,3.5,h+2.6,-2,1.2,.24,1.25)
for(let j=0;j<36;j++)b(col,0,j*h/36,5.52,11,.041,.07)
for(let s of [-1,1]){for(let j of [0,1]){win(s*3.5,.74+3*j,5.56);for(let a of [-1,1])b(G,s*3.5+a*1.04,.74+3*j,5.61,.36,1.97,.13);g.save();g.rotate(0,s*Math.PI/2,0);for(let x of [-3,2])win(x,.7+j*3,5.5);g.restore()}for(let j=0;j<18;j++)b(A,s*15,.04,j-5,.15,1.25,.23);for(let y of [.23,.92])b(H,s*15,y,3,.09,.11,17)}
win(0,3.8,5.55);b(G,0,.25,5.6,1.48,2.45,.24);win(0,1.52,5.79,.77,.75);b(C,0,0,7,9,.35,3);b(D,0,2.87,7,9.6,.22,3.6);for(let x of [-4,-1.42,1.42,4])b(W,x,.32,8.21,.18,2.57,.18);b(C,0,0,11.7,1.95,.06,6.5);b(C,9,0,7,5.7,.055,16);b(col,9,0,0,5.95,3,8);roof(9,3,0,6,1.53,8);for(let j=0;j<8;j++)b(W,9,.32*j,4.08,4.78,.304,.16);for(let j=0;j<23;j++)b(W,-8+j*.3,0,12,.2,1.04,.11);for(let y of [.21,.78])b(A,-4.7,y,12,7,.1,.14)}
if(k===4){pole(H,0,0,0,10,.19);b(H,0,9,0,4,.22,.21);for(let a of [-1.7,-.5,1.7]){pole(D,a,0,9,.55,.09);for(let j=0;j<8;j++){let p=i=>[a,9.49-.68*Math.sin(i*Math.PI/8),-4.25*i];rod(D,p(j),p(j+1),.032)}}}
if(k===5){for(let i=0;i<6;i++){let p=j=>[4*Math.cos(j*1.047),0,4*Math.sin(j*1.047)],a=p(i),b=p(i+1);pole(S,a[0],a[2],0,35,.32);for(let j=0;j<4;j++)for(let s of [0,8])rod(D,[a[0],8*j+s,a[2]],[b[0],8*j+8-s,b[2]],.072)}pole(S,0,0,31,11,6);pole(D,0,0,32,.35,6.4);pole(C,0,0,32.4,9.5,6.04);g.color(...S);g.cylinder([0,42,0],[0,44,0],6.4,.25,32);for(let i=0;i<19;i++)pole(H,5.89*Math.sin(i),5.89*Math.cos(i),31,3+i%6,.16)}
if(k===6||k===7||k===8){let h=k===6?8:11;b(k===7?A:B,0,0,0,15,h,14);roof(0,h,0,15,k===7?5:1,14);for(let x of [-5,-2,2,5]){win(x,.36,7,2.32,3.1);win(x,5,7)}b(G,0,3.94,7.65,15,.29,1.71);b(H,0,0,7,2,3.43,.5);if(k!==6){b(k===7?W:B,0,9,4,5,14,5);for(let y of [15,22,23])b(A,0,y,4,5.6,.45,5.6);g.color(...D);g.cylinder([0,23,4],[0,k===7?38:29,4],4,0,4);rod(W,[0,19,6.4],[0,19,6.64],1.95);for(let i=0;i<12;i++)b(D,1.61*Math.cos(i*.524),18.9+1.61*Math.sin(i*.524),6.69,.18,.2,.08);rod(D,[0,19,6.8],[.7,20,6.8],.083);rod(D,[0,19,6.8],[-1.4,19,6.8],.072)}}
if(k===9){pole(C,0,0,0,.46,5);for(let j=0;j<8;j++)pole(W,4*Math.cos(j*.785),4*Math.sin(j*.785),0,4,.17);g.color(...G);g.cylinder([0,4,0],[0,7,0],5.4,.24,8)}
if(k===10){for(let s of [-1,1]){let z=s*13;for(let i of [-1,1]){b(S,i*4,-13,z,2.25,103,4);for(let j=0;j<9;j++){let y=j*10;rod(S,[-4,y,z],[4,y+10,z],.69);rod(S,[4,y,z],[-4,y+10,z],.69);b(D,0,y,z,10,.71,4.16)}}b(C,0,-14,z,16,18,9);b(R,0,90,z,1,1,1);function cable(x){let X=x*(t.gardenState===10?1:-1);return [X,x<0?6+82*(1+x/160)**2:36+52*(1-x/160)**2,z]}for(let j=-160;j<160;j+=5){let a=cable(j);rod(S,a,cable(j+5),.51);rod(D,a,[a[0],.35+25*Math.sin(Math.PI*(j+160)/640)**2,z*.79],.11)}}for(let y of [28,47,66,85]){b(S,0,y,0,10,2.8,26);if(y<80)for(let s of [-1,1])rod(S,[0,y,s*12],[0,y+19,-12*s],1)}}
if(k===11){b(C,0,0,0,15,.18,12);for(let s of [-1,1]){b(C,s*7,0,0,.39,.53,12);b(C,0,0,s*6,14,.53,.39)}b(C,0,0,9,2,.1,6)}
if(k===12){b(A,0,0,0,18,5,10);roof(0,5,0,18,2.4,10);for(let x of [-7,-4,4,7])win(x,1.2,5,1.5,2,G);b(G,0,0,5,2.4,3.2,.4);b(G,0,3.4,5.6,5,.16,2)}
if(k===13){for(let j=0;j<32;j++){let p=(i,z)=>[7*Math.cos(i*.098175),7*Math.sin(i*.098175),z];g.color(...S);g.quad(p(j,-12),p(j,12),p(j+1,12),p(j+1,-12));for(let z of [-12,12]){g.tri(p(j,z),p(j+1,z),[0,0,z]);rod(D,p(j,z),p(j+1,z),.11)}}b(G,0,0,12,7,5,.31)}
if(k===15){for(let j=0;j<=4;j++){let x=-10+j*5;pole(D,x,0,0,3.5,.086);rod(D,[x,3.5,0],[x,4,.54],.07)}for(let y of [0,3.4,3.69,4])rod(S,[-10,y,Math.max(0,y-3.45)],[10,y,Math.max(0,y-3.45)],.045);for(let j=0;j<57;j++)for(let s of [-1,1]){let x=j*.36-10;rod(S,[x,0,0],[x+s*1.7,3.4,0],.015)}}
if(k===16){for(let x of [-3.4,3.4])b(H,x,0,0,.32,4.1,.32);b(H,0,3.87,0,7.32,.25,.33);b(A,0,.76,0,6.24,2.81,.32)}
if(k===17){b(A,0,0,0,5,3.9,5);for(let j=0;j<4;j++){g.rotate(0,1.570796,0);win(0,1,2.5,3,2,G)}b(G,0,3.88,0,6,.33,6);b(W,0,4.2,0,6.24,.18,6.24);b(G,-3,0,2,.5,1,.5);for(let i=0;i<16;i++)b(i%2?R:W,-3,.79+i*.39,2,.24,.39,.22)}
if(k===18||k===20){let w=k===18?14:30;for(let s of [-1,1])b(C,s*w/2,0,0,.56,7,16);b(C,0,0,-8,w,7,.5);b(D,0,7,0,w+1,.61,17);b(C,0,0,0,w,.12,16);if(k===18){b(D,0,.12,2,4,.14,4);b(S,0,.26,2,3.6,.04,3.6);for(let j=-1;j<=1;j++)b(H,0,.3,2+j,3,.035,.13);g.color(...R);g.torus([0,.43,2],[0,1,0],.56,.074,16);for(let j=0;j<4;j++)b(G,-5,0,-5+j*3,2,3,2)}else for(let x of [-10,0,10])b(G,x,0,8,.36,7,.39)}
if(k===19){for(let j=0;j<9;j++)b(H,0,0,23-5*j,4,.35+j*.32,2.8);for(let s of [-1,1])for(let j=0;j<13;j++)pole(D,s*6,j*4-24,0,3,.12)}
if(k===21){pole(C,0,0,0,.27,2);pole(S,0,0,0,21,.12);pole(Y,0,0,21,.45,.25)}
})}
