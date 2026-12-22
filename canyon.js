import {build,material} from 'lib/mesh'
import {west,routeZ} from './pacific'
export {attributes} from 'lib/mesh'
export const schema='u8',bounds=54
export const shader=material({}).replace('return Painted_(',`let uvCA=vec2f(c.at.x+c.at.z,c.at.y);let patchCA=grained(uvCA*.071);color*=.88+.18*patchCA.x+.07*grained(uvCA*2.).y;if(c.metalness>.36){let ref=reflect(normalize(c.at-camera.at),normal);color=color*.38+mix(vec3f(.027,.039,.032),vec3f(.24,.41,.53),smoothstep(-.14,.37,ref.y+.16*patchCA.x));}else{color*=.91+.09*fract(c.at.y*4.);color*=.7+.3*smoothstep(35.,36.3,c.at.y);}return Painted_(`.replace('c.metalness','metalness'))
export function village(){let seed=12;function r(){seed=seed*16807%2147483647;return seed/2147483647}
function put(k,x,z,a=0,s=1){if(Math.abs(x+6840)<65&&z>914&&z<1019)return;x+=400;z-=240;let y=west(x,z);if(y<.5)return;spawn({ny:true,canyon:k,at:[7,x,y,z],rotation:[0,a,0],size:[s,s,s],passable:k>=10,...k<10?{'physics/body':{kinematic:true,shape:'mesh'}}:{}})}
for(let i=0;i<380;i++){let x=-6930-r()*338,z=540+r()*454,d=x< -7050?Math.hypot(x+7050,z-773):Math.abs(z-773);if(Math.abs(d-87)<24||x> -7050&&z<942)continue;put(i%6===0?12:11,x,z,r()*6,.65+r()*2)}
for(let j=0;j<30;j++){let a=j*Math.PI/29;put(15,-7050-99*Math.sin(a),773+99*Math.cos(a),-a);if(j%3===1)put(10,-7050-109*Math.sin(a),773+109*Math.cos(a),a,.7+r()*.44)}
for(let i=0;i<16;i++){let x=-6610-i*28;if(Math.min(Math.abs(x+6710),Math.abs(x+6950))<17)continue;let z=850+30*Math.sin((-x-6580)*.014),a=.38*Math.cos((-x-6580)*.014);put(i%4+5,x,z-32,a);if(i<5||i>10)put(i%4,x,z+37,a+Math.PI);put(10,x-8,z-18,a,.68+r()*.42)}
for(let i=0;i<16;i++){let x=-6612-i*28,z=692+19*Math.sin(x*.018);for(let s of [-1,1]){if(s===1&&(Math.abs(x+6710)<19||Math.abs(x+6950)<19))continue;put((i+(s+1))%5,x,z+s*(29+r()*6),-.32*Math.cos(x*.018)+(s>0?Math.PI:0),.87+r()*.24);put(10,x+10,z+s*17,0,.8+r()*.6)}}
for(let i=0;i<11;i++){let x=-6605-i*32;if(Math.abs(x+6840)<60||Math.abs(x+6750)<22)continue;put(i%5,x,936+5*Math.sin(i),.13*Math.sin(i*5));put(10,x+12,935)}
for(let i=0;i<8;i++)put(i%3+1,-6320-i*46,606+12*Math.sin(i),r()*.6-.3)
for(let i=0;i<12;i++)put(9,-6350-i*29,1039+6*Math.sin(i),.1*Math.sin(i))
for(let i=0;i<38;i++){let x=-6600-i*11;if(Math.min(Math.abs(x+6710),Math.abs(x+6950))<14)continue;put(13,x,692+19*Math.sin(x*.018)-12,r()*6,.72+r()*.3);if(i%3===0)put(14,x,850+30*Math.sin((-x-6580)*.014)-11.3,0)}
for(let j=0;j<180;j++){let x=-6610-r()*417,z=741+r()*104;if(Math.min(Math.abs(x+6710),Math.abs(x+6950))<11||z>850+30*Math.sin((-x-6580)*.014)-51)continue;put(j%4?11:12,x,z,r()*6,.6+r()*.9)}
for(let j=0;j<90;j++){let x=-6610-r()*410;if(Math.min(Math.abs(x+6840),Math.abs(x+6750))>25)put(j%4?11:10,x,900+r()*22,r()*6,.45+r()*.62)}
for(let i=0;i<950;i++){let x=-4920-r()*2110,z=routeZ(x+400)+240+(r()-.5)*830;if(x> -5260||Math.abs(z-240-routeZ(x+400))<32||x< -6030&&z>570&&z<980||z>1012||Math.abs(x+6240)<25)continue;put(i%4?11:12,x,z,r()*6,.48+r()*1.6)}
for(let i=0;i<100;i++){let x=-6200-r()*820;if(Math.abs(x+6750)>9&&Math.abs(x+6580)>32)put(11,x,969+r()*24,r()*6,.6+r())}
}
export function mesh(m,l,t){build(m,g=>{let k=t.canyon,W=[.91,.021,77],R=[.56,.119,40],T=[.55,.079,61],K=[.32,.024,246],G=[.44,.05,217],P=[.49,.102,129],S=[.72,.11,179],V=[.77,.08,77],{sin,cos,PI}=Math
function c(a){g.color(...a);g.metalness(a===G?.6:0);g.roughness(a===G?.17:.8)}function b(a,x,y,z,w,h,d){c(a);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2])}function f(a,x,y,z,w,h,d){c(a);g.sphere([x,y,z],[w,h,d],9)}function line(a,u,v,r){c(a);g.cylinder(u,v,r,r,8)}
if(k===15){b(K,0,.5,0,.19,1.3,.22);b(V,0,1.25,0,.24,.23,.25);b([.62,.008,80],0,.8,0,10.91,.32,.14);return}
if(k===14){line(K,[0,0,0],[0,5.9,0],.086);line(K,[0,5.9,0],[0,6.3,1.6],.07);b(W,0,6.27,1.8,.42,.17,.9);b(T,0,4,0,.1,1.7,.05);b(S,.47,4,0,.79,1.79,.08);f(V,.47,4.3,.05,.24,.24,.05);return}
if(k===13){for(let i=0;i<8;i++)f(i%2?P:[.38,.09,136],cos(i)*3,.7,sin(i)*3,2.1,1.2,2);return}
if(k===10){for(let i=0;i<24;i++)line(i%2?T:V,[i/24,i*.44,0],[i/24,i*.44+.12,0],.255);line(T,[0,-.6,0],[1,11,0],.23);for(let i=0;i<16;i++){g.save();g.translate(1,11,0);g.rotate(0,i*2.4,0);let h=1+sin(i*1.7);c(i%3?P:T);for(let j=0;j<11;j++){let u=j/10,y=h*4*u*(1-u)-u*u*1.7;for(let s of [-1,1])g.tri([0,y,4*u],[0,y+.22-.72*u,4*u+.39],[s*(.21+.56*sin(u*PI)),y-.32,4*u+.52])};g.restore()}return}
if(k>=11){if(k===12){line(T,[0,-3,0],[0,6,0],.37);for(let i=0;i<6;i++)f(P,2*sin(i),6+sin(i*3),2*cos(i),3,2,3)}else for(let i=0;i<6;i++)f(i%3?P:T,sin(i)*1.4,.4,cos(i)*1.4,1.7,1.3,1.2);return}
let hut=k===9,shop=k>=5&&!hut,tile=k===0||k===3||k===6,h=hut?3.2:shop?4.6:k===1?4:7.2,w=hut?6:16+k%3*1.6,wall=[W,V,W,[.86,.05,49],K,W,V,W,S,W][k],roof=tile?R:K
let trim=[.34,.048,53],sage=[.41,.064,145],stone=[.71,.032,72];
if(!hut){let side=k%2?1:-1;
 b(stone,0,-.15,0,w+5,.46,24);b(stone,0,.1,11,5,.17,7);
 for(let s of [-1,1]){b(wall,s*(w*.5+1.8),.48,-1,.31,1.14,19);for(let j=0;j<5;j++)f(j%2?sage:P,s*(w*.5+1.7),1.1,-8+j*3.3,1.1,1.1,1.96);for(let i=0;i<3;i++)b(K,s*(w*.5+.17),1.5+i*.56,-1,.24,.1,8.2)}
 if(!shop){let x=side*(w*.5-2);b(stone,x,h*.42,-4,5.4,h*.86,10);b(K,x,h*.86,-4,5.9,.29,10.7);b(G,x,1.8,-9.05,4.8,2.6,.18);for(let i=0;i<12;i++)b(T,x-2.3+i*.42,1.8,-9.18,.13,2.9,.18);
 b(wall,-x,h*.55,-2,1.77,h*1.1,1.44);b(trim,-x,h*1.1,-2,2,.3,1.8);
 for(let j=0;j<10;j++)b(trim,-side*4+j*.39,h>6?6.72:3.82,8,.18,.25,4.4);
 for(let i=0;i<3;i++){b(W,-side*4,.49,8+i*.47,2,.25,.45);b(T,side*4,3.87,8+i*.47,1.6,.18,.45)}
 for(let j=0;j<6;j++){f(sage,x,1,10+j*.6,1.2,.73,.83);f(j%2?[.65,.17,355]:[.77,.13,30],x,1.42,10+j*.6,.77,.45,.62)}
 }else{b(trim,0,4.09,6.14,w,.86,.31);for(let s of [-1,1]){b(T,s*3.2,.69,11,2.6,.13,1.6);line(K,[s*3.2,0,11],[s*3.2,2.75,11],.064);c([R,S,V,K][k-5]);g.cylinder([s*3.2,2.44,11],[s*3.2,2.93,11],1.82,.08,12);for(let i=0;i<3;i++)b(trim,s*3.2+i-.95,.4,12,.72,.8,.55)}}
}else{for(let s of [-1,1]){b(T,s*2.8,1.65,9,.21,3.3,.21);b(S,s*2,1,9,1.6,.13,.12)}b(W,0,3.2,8,7,.3,4)}
b(T,0,-2,0,w,4,12);b(wall,0,h*.5,0,w,h,12);b(W,0,.08,7.6,w+.8,.2,3.4)
for(let i=0;i<(h>6?2:1);i++){let y=1.74+i*3.45;for(let s of [-1,1]){b(G,0,y,s*6.03,w-1.55,2.53,.12);for(let j=0;j<=6;j++)b(k%2?W:T,(w-1.55)*(j/6-.5),y,s*6.12,.14,2.7,.13);b(G,s*w/2,y,0,.09,2.2,8);for(let z of [-3,0,3])b(wall,s*(w/2+.1),y,z,.24,2.5,.35)}}
b(T,0,1.44,6.19,1.7,2.88,.19);b(K,.6,1.4,6.33,.06,.64,.09)
if(tile){for(let s of [-1,1]){g.save();g.translate(0,h+.7,s*3.3);g.rotate(s*.24,0,0);b(R,0,0,0,w+2,.32,7);for(let x=-w/2;x<w/2;x+=.42)line(R,[x,.16,-3.5],[x,.16,3.5],.085);g.restore()}b(T,0,h+.46,0,w,1.3,5)}else{b(W,0,h,0,w+1,.35,13.5);b(K,0,h+.24,0,w+.6,.15,13);for(let i=0;i<4;i++)b(G,i*1.7-3,h+.4,-2,1.56,.16,3);b(W,w*.31,h+.63,2,1.6,.93,2)}
if(shop){for(let j=0;j<24;j++)b(j%2?W:[R,S,K,P][k-5],w*(j/24-.48),3.3,7.2,w/24,.25,2.6);for(let s of [-1,1]){b(T,s*5,.6,8.6,2,.22,1.1);b(K,s*5,.3,8.6,.24,.6,.24);for(let j=0;j<3;j++){b(W,s*5,.33,7.6+j,2,.53,.27)}}}else if(!hut){b(W,0,3.44,7.7,w+.6,.3,3.6);for(let s of [-1,1])b(T,s*(w/2-.5),1.7,9,.27,3.4,.27);b(K,0,4.6,9.45,w,.09,.08);for(let x=-w/2;x<w/2;x+=1.6)b(K,x,4,9.45,.069,1.2,.07)}
for(let s of [-1,1]){b(W,s*w*.43,.45,9.7,2,.92,1.4);f(P,s*w*.43,1.16,9.7,1.08,.59,.73)}
})}
