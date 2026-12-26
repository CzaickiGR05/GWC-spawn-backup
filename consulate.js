import {patina} from './patina'
import {institute} from './institute'
import {cho,carver} from './cho'
import {textures as market} from './saigon'
export const textures=market
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true
export const surfaces={gateTar:'cdn/texture-faded-old-cracked-asphalt-with-gravel.png.pbr.json',sultan:'cdn/texture-weathered-golden-desert-limestone.png.pbr.json',delta:'cdn/texture-weathered-gray-brown-salt-stained-oak-grain.png.pbr.json',relaySteel:'cdn/texture-steel.png.pbr.json',bosphorus:'cdn/texture-old-new-england-red-brick-white-mortar.png.pbr.json',ghat:'cdn/texture-stone.png.pbr.json'}
export const shader=material(surfaces,textures,0,{fragment:patina(.063,.25),recolor:Object.keys(surfaces)})
export function mesh(m,l,t){build(m,g=>{
const i=t.consulate,near=l<2,n=near?20:10,W='#fff0d2',Y='#e3a94f',D='#182530',A='#426268',R='#b95032',T='#168787',F='#ff417c',S='#c1ced1',B='#835340',sides=[-1,1],pi=Math.PI,{sin,cos}=Math
function paint(c){g.surface(null).roughness(.79).metalness(0).emissive('#000',0).color(c)
 if(c===D||c===A||c===T)g.roughness(.19).metalness(.48)
 else if(c===Y||c===S)g.surface('relaySteel',3).roughness(.32).metalness(.6)
 else if(c===F||c==='#58fdff')g.emissive(c,3)
 else if(c===B)g.surface('delta',3)
 else if(c===R)g.surface('bosphorus',4)
 else if(c===W)g.surface(i===14||i===24?'ghat':'sultan',4).roughness(i===14?.3:.75)
 return g}
function box(c,x,y,z,w,h,d,b=0){paint(c).box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],near?b:0)}
function rod(c,p,q,r=.1,b=r,N=6){paint(c).cylinder(p,q,r,b,N)}
function col(c,x,y,z,r,h,b=r,N=n){rod(c,[x,y,z],[x,y+h,z],r,b,N)}
function dome(c,x,y,z,r,h,onion=false){g.save().translate(x,y,z).scale(r,h,r);paint(c).lathe(onion?[[.82,0],[1,.31],[.97,.53],[.79,.71],[.27,.91],[.02,1]]:[[1,0],[.957,.3],[.8,.6],[.57,.82],[.31,.95],[0,1]],n*2);g.restore();col(Y,x,y+h-.12,z,.11,r*.37,.02,6);if(near)paint(Y).sphere([x,y+h+.16,z],.22,8)}
function arch(c,x,y,z,w,h){let r=w*.5,H=h-r;box(c,x,y,z,w,H,.25);let p=a=>[x+r*cos(a),y+H+r*sin(a),z+.126];for(let k=0;k<10;k++)paint(c).tri([x,y+H,z+.126],p(.31416*k),p(.31416*(k+1)));if(near&&H>0){for(let s of sides){box(W,x+r*s,y,z+.15,.2,H,.48);box(Y,x+r*s,y+H-.14,z+.2,.31,.2,.52);box(B,x+s*r*.63,y+.14,z+.15,.12,H,.12)}for(let j=0;j<12;j++){let a=pi*j/12,b=pi*(j+1)/12;rod(W,[x+r*cos(a),y+H+r*sin(a),z+.22],[x+r*cos(b),y+H+r*sin(b),z+.22],.121)}box(Y,x,y+H-.19,z+.14,w,.12,.09);box(B,x,y,z+.14,.085,H,.07)}}
function palace(x,y,z,w,h,d,c=W,floors=3){box(c,x,y-.4,z,w,h+.4,d,.19);let f=z+d/2;for(let j=0;j<floors;j++){let a=y+j*h/floors,count=Math.floor(w/3.5);box(j?W:Y,x,a+.17,z,w+.55,.32,d+.55);for(let k=0;k<count;k++){let u=x+w*((k+.5)/count-.5);arch(j?A:D,u,a+.52,f,1.87,h/floors-.94);if(near)box(W,u,a+.46,f+.14,2.25,.16,.54)}if(near)for(let s of sides)for(let u=2;u<d;u+=4)box(A,x+s*w/2,a+.84,z-d/2+u,.14,h/floors-1.58,1.84)}box(D,x,h+y-.2,z,w+.72,.3,d+.72);box(W,x,h+y+.06,z,w+1,.35,d+1);box(Y,x,h+y+.4,z,w+.6,.14,d+.6)}
function stall(x,z,j){let c=[R,T,Y,F][j%4];box(B,x,.18,z,3,.84,1.4,.08);for(let s of sides)col(B,x+1.42*s,0,z,.058,2.6,.058,5);for(let k=0;k<7;k++){let u=x+(k-3)*.48;box(k%2?W:c,u,2.56,z,.48,.14,2.2);box(k%2?W:c,u,2.33,z+1.08,.48,.3,.07,.03)}if(near)for(let k=-1;k<=1;k++){col(B,x+k*.9,1,z,.36,.16,.44,8);col([R,'#eda72a','#7ea044'][k+1],x+k*.9,1.16,z,.39,.34,.06,9)}}
function plaza(w,d){box('#c6b39e',0,-.68,0,w,.76,d);if(near)for(let s of sides)box('#6b5753',s*(w/2-1),.08,0,.29,.02,d)}
if(i===5){plaza(76,50);palace(0,0,-5,67,9,32,R,2);for(let j=-4;j<=4;j++)for(let k=0;k<4;k++)dome(A,7*j,9.55,7-k*7,3.35,2.42);palace(0,0,12,17,14,14,W,2);arch(D,0,0,19.25,6,6.4);box(T,0,6.3,20,16,1.9,4,.18);dome('#628785',0,14.54,12,7,5.3);for(let s of sides){for(let j=0;j<6;j++){stall(s*(11+j*3.8),16,j);stall(s*(11+j*3.8),22,j+1)}for(let j=0;j<5;j++)col(Y,s*(12+j*4),3.75,19,.18,.49,.3,8);rod(D,[s*9,4.6,19],[s*32,4.6,19],.034)}}
if(i===22){plaza(108,86);palace(0,0,-4,68,19,60,'#bf795c',3);palace(0,17,-5,40,17,41,'#db9576',2);col(W,0,34,-5,17,4.3);dome('#747b80',0,38,-5,17.3,15);for(let j=0;j<36;j++){let a=j*pi/18;col(D,17*sin(a),34,17*cos(a)-5,.61,3.4,.61,6)}for(let s of sides){dome(A,0,19.5,-5+s*21,15,12);for(let k of sides){let x=39*s,z=32*k;dome('#697c84',s*22,19.4,k*15-5,9,8);col(W,x,0,z,3,13,2);col(k>0?W:R,x,13,z,2,37,1.36);for(let y of [38,47]){col(W,x,y,z,1.6,1.4,2.6);col(Y,x,y+1.4,z,2.6,.63)}col(A,x,50,z,1.7,12,.05);col(Y,x,62,z,.1,2)}}palace(0,0,29,48,10,9,W,2);for(let j=-4;j<=4;j++)dome(A,5*j,10.55,29,2.42,2)}
if(i===21){plaza(35,25);palace(0,0,-2,27,6,15,R,1);box(T,0,4.25,6,19,1.25,6);arch(D,0,0,5.8,4,4.26);for(let s of sides){col(W,5*s,0,8,.36,4.3);for(let j=0;j<4;j++)col(W,5*s,j*1.25,8,.46,.18);paint('#83978a').sphere([s*11,1.07,8],[1.35,1.2,1],10);for(let k=-2;k<=2;k++)rod(A,[11*s+k*.43,1.95,8.7],[11*s+k*.72,1,9],.17)}}
if(i===23){plaza(42,45);palace(0,0,8,39,10,12,R,2);for(let x of [-15,0,15]){box('#e6af78',x,0,10,9,14,11);arch(D,x,0,15.65,6,8);box(A,x,8,16,9,2,2);dome(A,x,14,10,4.6,4);paint(T).torus([x,11.87,15.58],[0,0,1],1.4,.28,14);for(let k=0;k<8;k++)rod(Y,[x,11.87,15.6],[x+1.3*sin(k*pi/4),11.87+1.3*cos(k*pi/4),15.6],.07)}for(let j=-2;j<=2;j++){let z=-7+j*5;for(let s of sides)box(S,0,.12,z+s*.74,39,.14,.14);if(!(j%2)){box('#143048',0,.68,z,19,3.3,3,.32);box(Y,0,1.76,z,19,.12,3.1);box(S,0,3.9,z,19.5,.38,3.2,.18);for(let k=-5;k<=5;k++)box('#edb567',k*1.56,2,z,1.18,1.37,3.06)}}}
if(i===14||i===24){let lake=i===14;plaza(94,lake?46:65);let fort=(z,h)=>{palace(0,h,z,69,13,24);palace(0,h+13,z-3,39,8,16,W,2);for(let j=-1;j<=1;j++)dome(lake?W:Y,j*12,h+21.55,z-3,j?4:6,j?4.5:8,true);for(let s of sides){let x=s*31;palace(x,h,z+3,11,22,13,W,5);for(let k of sides)col(W,x+3*k,h+22.5,z+5,.32,4);dome(W,x,h+26.5,z+4,5,5,true);box(W,x,h+26,z+4,10,.55,10);for(let j=0;j<6;j++)col(W,s*(3+j*4),h,z+15,.32,5);box('#ecba65',s*13,h+5,z+14,25,.45,5)}}
 if(lake){for(let s of sides){palace(s*32,0,-2,16,12,31);for(let j=0;j<5;j++)stall(19*s,14-j*6,j)}box(W,0,-20,-151,91,10,51);fort(-151,-10);for(let j=0;j<65;j++)box(W,0,-.19*j,-23-j*.7,29,.25,.75)}else{fort(-8,0);for(let s of sides){palace(39*s,0,9,13,11,35,W,2);dome('#c78346',39*s,11.55,19,6,7,true)}}}
if(i===6){let P=(a,r,y)=>[sin(a)*r,y,cos(a)*r-155],h=r=>-10+r*r*.0021;for(let k=0;k<64;k++){let a=k*pi/32,b=a+pi/32;for(let j=0;j<10;j++){let r=j*12,q=r+12;paint((j+k)%3?S:'#8799a2').quad(P(a,r,h(r)),P(a,q,h(q)),P(b,q,h(q)),P(b,r,h(r)));if(near)rod(A,P(a,q,h(q)),P(b,q,h(q)),.17)}rod(D,P(a,120,20),P(b,120,20),1);if(k%16===0){let [x,,z]=P(a,119,0);col(S,x,-15,z,4,114,1);for(let t of [-1,1])rod(D,[x,96,z],P(a+t*.86,18,54),.46);col(F,x,98,z,1,1);for(let t of sides)rod(S,P(a+t*.15,119,-10),[x,85,z],1.38)}}col(D,0,49,-155,18,6);col(S,0,43,-155,3,6,13);col('#58fdff',0,47,-155,11,.71);dome(W,0,55,-155,12,6);box(S,0,54,-95,5,1.3,120);for(let s of sides){box(A,s*17,-2,0,9,13,13);box(D,s*17,7,0,9.2,3,13.25);box(S,s*17,10,0,11,.4,15)}box(D,0,5,9,29,2.1,4);box(F,0,5,11,15,.08,.13)}
if(i===8)return institute(g,null,l)
if(i===9){plaza(47,36);palace(0,0,-4,43,12,17,W,3);for(let j=-3;j<=3;j++)col(W,3*j,0,10,.5,8,.39);box(T,0,8,9,22,2,8);dome(T,0,12.55,-3,8,8);for(let s of sides){let x=18*s;box('#7d3641',x,0,9,8,15,12,.38);for(let k=0;k<5;k++)box(Y,x,k*3,9,8.2,.28,12.2);for(let j of sides)box(F,x+j*3,0,15,.14,15,.16);arch(D,x,0,15.12,4,5);for(let k=0;k<4;k++)rod(Y,[x+2*cos(k*pi/2),9+3*sin(k*pi/2),15.2],[x+2*cos((k+1)*pi/2),9+3*sin((k+1)*pi/2),15.2],.11)}}
if(i===10)cho(g,near)
if(i===25)carver(g,near)
if(i===26){box(B,0,.05,0,5,.14,74);for(let j=0;j<38;j++){let x=(8+33*Math.abs(sin(34*j)))*(j%2?1:-1),z=-31+j*1.65,h=3+3*sin(j)**2;for(let k=0;k<5;k++)rod(B,[x+2*sin(k*5),-.4,z+2*cos(k*5)],[x,h,z],.17);paint(j%3?'#557033':'#325d42').sphere([x,h+1,z],[4,2,3],7)}for(let s of sides){box(B,s*9,0,12,11,6,11);box(R,s*9,6,12,13,.5,13);arch(D,s*9,1,17.6,3,4)}}
if(i===27){plaza(84,64);palace(0,0,-12,71,10,18,'#d59b6a',2);for(let s of sides){palace(s*29,0,8,13,6,28,W,1);for(let j=0;j<6;j++)col(W,19*s,0,j*5,.29,4);box(R,s*26,4,10,16,.53,26);for(let j=0;j<3;j++)box(W,s*14,.15,j*5+6,2,.48,4,.2)}box(W,0,.09,13,21,.26,25);box(T,0,.34,13,19,.03,23);for(let j=-4;j<=4;j++)box('#429da3',0,.37,13+j*2,19,.01,.07)}
if(i>=30){box(B,0,1,7,10,.51,46);box(B,0,1,29,34,.56,4);for(let s of sides){for(let j=0;j<9;j++)col(B,4.85*s,-7,j*5-11,.23,9);let x=11*s;box(i===30?W:B,x,-.84,19,5,2.7,15,.85);box(W,x,1.78,18,4,2.4,10,.3);box(A,x,2.79,18,4.13,1,10.12);box(R,x,4,18,4.64,.26,11);col(S,x,4,18,.07,5)}}
},surfaces,textures)}
