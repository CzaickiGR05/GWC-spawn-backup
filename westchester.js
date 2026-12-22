import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',bounds=220
const seal=new OffscreenCanvas(1536,800),ctx=seal.getContext('2d')
ctx.fillStyle='#483819';ctx.fillRect(0,0,1536,800);ctx.textAlign='center';ctx.shadowColor='#100b04';ctx.shadowBlur=7;ctx.shadowOffsetY=6;ctx.fillStyle='#f9ce82';for(let [s,y,h] of [["XAVIER’S SCHOOL",316,123],['FOR',407,84],['GIFTED YOUNGSTERS',509,99],['1407 GRAYMALKIN LANE, SALEM CENTER',629,49],['WESTCHESTER COUNTY, NEW YORK',690,49]]){ctx.font=`bold ${h}px Georgia,serif`;ctx.fillText(s,768,y,1260)}
export const textures={salemSeal:{source:seal}}
export const surfaces={quarry:'cdn/texture-weathered-grey-brown-rough-cut-fieldstone-block-wall-lime-mortar.png.pbr.json',welsh:'cdn/texture-charcoal-blue-grey-roof-slate-shingles.png.pbr.json',boxwood:'cdn/texture-small-dense-dark-green-hedge-leaves.png.pbr.json'}
export const shader=material(surfaces,textures).replace('return Painted_(color,',`if(color.g>color.b && color.g>color.r){color*=.5;}else if(color.b>color.r*1.85 && color.r<.04){color*=.84;}else if(color.b>color.r){color*=.42;}else if(color.b>.045 && color.r<color.b*2.75){color=mix(color,vec3f(dot(color,vec3f(.27,.58,.15))),.68)*vec3f(.42,.45,.49);}if(color.b>color.r*1.85 && color.r<.04){let r=reflect(normalize(c.at-camera.at),c.normal);color=mix(vec3f(.012,.015,.012),vec3f(.15,.21,.26),smoothstep(-.08,.23,r.y+sin(r.x*58.)*.027))*.68;}return Painted_(color,`)
export function mesh(m){build(m,g=>{
const stone=1,roof=2,leaf=3,trim=[.66,.024,80],iron=[.215,.012,214],pane=[.28,.053,232],wood=[.27,.045,48],brass=[.795,.119,82],pale=[.78,.025,85],path=[.55,.018,76],light=[.94,.08,82],pi=Math.PI
function paint(c){g.save();if(typeof c==='number')g.surface(['','quarry','welsh','boxwood'][c],[0,3.4,3,1.25][c]);else {g.color(...c);g.metalness(c===brass?.63:.09);g.roughness(c===pane?.1:.69);if(c===light)g.emissive(...light,1.2)}}
function join(a,b){for(let i=0;i<a.length;i++){let j=(i+1)%a.length;g.quad(a[i],a[j],b[j],b[i])}}
function cap(r){for(let i=2;i<r.length;i++)g.tri(r[0],r[i-1],r[i])}
function block(c,x,y,z,w,h,d,n=0){paint(c);let row=Y=>n?Array.from({length:n},(_,i)=>[x+w*.5*Math.sin(i*2*pi/n),Y,z+d*.5*Math.cos(i*2*pi/n)]):[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+a*w/2,Y,z+b*d/2]);let a=row(y),b=row(y+h);join(a,b);cap(a);cap(b);g.restore()}
function turn(x,y,z,a,fn){g.save();g.translate(x,y,z);g.rotate(0,a,0);fn();g.restore()}
function beam(c,x,y,z,X,Y,w,d){g.save();g.translate(x,y,z);g.rotate(0,0,Math.atan2(x-X,Y-y));block(c,0,0,0,w,Math.hypot(X-x,Y-y),d);g.restore()}
function windowBay(x,y,z,n=3,h=2.85){let w=n*.87;for(let i=0;i<=n;i++)block(i&&i<n?trim:pale,x-w/2+.87*i,y,z+.17,i&&i<n?.105:.19,h,.22);for(let Y of [y,y+h,y+h*.63])block(trim,x,Y-.068,z+.17,w+.38,.136,.31);block(pale,x,y-.22,z+.18,w+.59,.16,.44);block(trim,x,y+h+.095,z+.13,w+.56,.135,.42)}
function batt(x,y,z,w,d){for(let [i,t] of [[0,.36],[.25,.67],[.4,.42]])block(trim,x,y+i,z,w+t,.17,d+t);for(let s of [-1,1]){for(let j=0;j<=10;j++)block(stone,x+(w-.86)*(j/10-.5),y+.55,z+s*(d-.65)/2,.86,.95,.67);for(let j=1;j<8;j++)block(stone,x+s*(w-.72)/2,y+.55,z+(d-.65)*(j/8-.5),.72,.95,.77)}}
let wing=1;function gable(x,y,z,w,h,d){let tri=Z=>[[x-w/2,y,Z],[x,y+h,Z],[x+w/2,y,Z]],a=tri(z+d/2),b=tri(z-d/2);paint(stone);if(w>12){if(x===0)cap(a)}else{for(let side of [-1,1]){let Y=w>6?2.62:1.94;let u=w/2*(1-Y/h);let Z=z+side*d/2;g.tri([x-u,y+Y,Z],[x+u,y+Y,Z],[x,y+h,Z]);if(side===-1)g.quad([x-w/2,y,Z],[x+w/2,y,Z],[x+u,y+Y,Z],[x-u,y+Y,Z])}}g.restore();paint(roof);for(let i=0;i<2;i++){if(w<12){g.quad(a[i],a[i+1],b[i+1],b[i]);continue}
let side=i===0?-1:1,front=side===-wing;function patch(l,r,t){let P=(v,z)=>[side*w*.5*v,y+h*(1-v),z];g.quad(P(0,l),P(t,l),P(t,r),P(0,r))}patch(-12.4,-6.25,1);patch(-6.25,-2.17,front?.52:1);patch(-2.17,.04,1);patch(.04,8,.45);patch(8,12.4,1)}g.restore();for(let s of [-1,1])beam(iron,x,y+h,z+d/2,x+s*w*.51,y-.1,.28,.41);block(iron,x,y+h,z,.29,.2,d+.32)}
// keep and gatehouse
batt(0,20.42,-4,14,27);for(let i=-5;i<=5;i++)block(stone,i*1.51,11.12,14.16,.86,.95,.67);block(trim,0,10.89,14.19,16.3,.32,.78);windowBay(0,13.64,9.52,4,4.12);windowBay(0,5.83,14.53,6,3.6)
for(let s of [-1,1]){for(let z of [-17.4,9.4]){block(trim,s*6.86,10.8,z,.44,9.8,.5);block(stone,s*6.63,20.6,z,1.36,1.86,1.28);block(trim,s*6.63,22.4,z,1.47,.17,1.39)}
let x=s*7.56;for(let y of [1,5.2,10.5,11.29])block(trim,x,y,16.25,3.4,.21,.32);block(stone,x,10.62,13,4.74,.7,6.4,8);for(let j=0;j<8;j++)block(stone,x+2*Math.sin(j*pi/4),11.5,13+2.82*Math.cos(j*pi/4),.72,.91,.76);for(let Y of [2.21,6.61])windowBay(x,Y,16.18,1,2.67)
block(stone,s*3.45,0,15.7,1.14,5,2.51);block(trim,s*2.91,0,16.9,.36,3.15,.43);block(iron,s*3.36,1.8,17,.31,.82,.38);block(light,s*3.36,1.93,17.19,.21,.52,.09)}
block(stone,0,4.64,15.71,8.2,.63,2.64);block(trim,0,5.17,15.7,8.68,.26,3.22)
for(let i=-16;i<16;i++){let x=i*.18,y=3.04+1.23*(1-(i/16)**2),Y=3.04+1.23*(1-((i+1)/16)**2);beam(trim,x,y,15.75,x+.18,Y,.37,2.7);block(stone,x+.09,(y+Y)/2+.1,15.76,.182,4.78-(y+Y)/2,2.48);if(i%3===0)block(trim,x,5.39,17.11,.17,.77,.17)}block(trim,0,6.1,17.11,6.47,.16,.24)
for(let s of [-1,1]){
wing=s;turn(19*s,0,-2,s*pi/2,()=>gable(0,10.95,0,24.2,5.86,24.8));gable(23*s,10.78,-2,10.27,5.7,30.7);windowBay(23*s,11.27,13.36,3,1.86)
for(let j of [-1,1])beam(iron,23*s,15.38,13.42,23*s+j*3.8,11,.21,.29)
for(let i=-2;i<=2;i++)block(iron,23*s+i*.69,13.45,13.41,.11,2.6-Math.abs(i)*.65,.16)
for(let y of [1.91,6.46]){for(let x of [12,16,29.6])windowBay(x*s,y,9.51,2);windowBay(23*s,y,13.01,4);windowBay(23*s,y,-17.14,4);turn(s*31.26,0,-2,s*pi/2,()=>{for(let i=-2;i<=2;i++)windowBay(i*4.25,y,0,3)});turn(s*13,0,-13.56,pi,()=>windowBay(0,y,0,4))}
for(let y of [.6,5.52,10.43]){block(trim,s*19,y,9.51,24.5,.22,.26);}
for(let x of [11,20,28]){block(stone,s*x,12,-3,1.1,5.32,1.57);for(let y of [16.8,17.3])block(trim,s*x,y,-3,1.36,.21,1.86);for(let j of [-.42,.42])block(iron,s*x,17.5,j-3,.38,.63,.38,12)}
for(let side of [-1,1])block(stone,14.8*s+side*2.15,10.9,7.12,.22,1.85,5.51);gable(s*14.8,11.13,6.5,4.72,2.69,6.86);windowBay(s*14.8,11.33,9.95,2,1.19)
}
block(iron,0,20,0,.128,7.34,.128,12)
// approach
block(path,0,.28,15.52,5.65,.63,2.42);block(trim,0,5.41,15.71,8.1,.18,2.52);block(stone,0,10.61,11.95,11.05,.32,5.1);for(let i=0;i<5;i++)block(path,0,.3,18.95-i*.51,7.14,.12+i*.125,.53)
for(let s of [-1,1]){
for(let x of [7,18,29])for(let z of [23,34]){let X=x*s;block(leaf,X,.29,z,8,.42,7);for(let j of [-1,1]){block(leaf,X+j*3.79,.55,z,.61,.53,7);block(leaf,X,.55,z+j*3.19,7.23,.53,.63)}for(let [r,y,h] of [[1.91,.7,.45],[1.59,1.15,.53],[1.21,1.68,.57],[.86,2.25,.53],[.48,2.78,.39]])block(leaf,X,y,z,r,h,r,16)}
for(let z of [21,29,39]){let X=s*3.48;block(iron,X,.31,z,.36,.61,.36,12);block(iron,X,.85,z,.11,3.15,.11,12);block(light,X,3.96,z,.34,.65,.34,8);for(let h of [3.9,4.57])block(iron,X,h,z,.53,.09,.53,8);block(iron,X,4.65,z,.21,.24,.21,8)}
for(let z of [29.5,39.3]){let x=s*2.58;block(stone,x,.26,z,.77,1.29,.79);for(let [y,w,h] of [[1.51,.91,.12],[1.63,.61,.11],[1.74,.34,.22],[1.96,.56,.1],[2.06,.72,.14],[2.2,.83,.24],[2.44,.91,.11]])block(trim,x,y,z,w,h,w,24);block(leaf,x,2.55,z,.66,.28,.66,16);block(leaf,x,2.83,z,.48,.17,.48,16)}
for(let j=0;j<14;j++){let z=29.6+j*.73;block(trim,s*2.58,.31,z,.26,1,.26,8)}block(trim,s*2.58,1.28,34.3,.48,.19,10.3);block(trim,s*2.58,.31,34.3,.48,.23,10.3)
for(let j=0;j<7;j++){let x=s*(4.54+j*8);block(stone,x,0,46,j?1:2.65,3.16,1.64);block(trim,x,3.14,46,j?1.3:2.92,.23,1.96);block(trim,x,3.36,46,.68,.57,.68,16);if(j===6)break;for(let y of [.61,2.37,2.61])block(iron,x+s*4,y,46,8,.08,.11);for(let k=1;k<31;k++)block(iron,x+s*k*.26,.45,46,.048,2.52,.06)}
turn(s*3.22,0,46,s*1.49,()=>{for(let j=0;j<15;j++)block(iron,s*j*.202,.44,0,.055,2.36+j*.057,.075);for(let y of [.56,2.32,2.59])beam(iron,0,y,0,s*2.94,y+(y>1?.81:0),.086,.105)})}
turn(-4.54,1.91,46.84,0,()=>{let oval=(w,h,z)=>Array.from({length:96},(_,i)=>[w*Math.sin(i*pi/48),h*Math.cos(i*pi/48),z]);let a=oval(1.2,.625,.089);paint(brass);join(oval(1.25,.67,0),oval(1.25,.67,.089));join(oval(1.25,.67,.089),a);g.restore();g.save();g.texture('salemSeal');cap(a.map(([x,y,z])=>[x,y,z,.5+x/2.4,.5-y/1.25]));g.restore();g.translate(0,.602,.1);paint(brass);join(oval(.25,.25,0),oval(.207,.207,0));g.restore();paint(wood);cap(oval(.21,.21,-.008));g.restore();for(let s of [-1,1])beam(brass,-.114*s,-.153,.01,.114*s,.153,.055,.04)})
function facade(x,z,a,w,holes,y=0,H=10.9){turn(x,y,z,a,()=>{let l=-w/2;for(let [X,n,h=2.85,ys=[1.91,6.46]] of holes){let r=n*.435;block(stone,(l+X-r)/2,0,-.19,X-r-l,H,.38);let t=0;for(let Y of ys){if(Y>t)block(stone,X,t,-.19,r*2,Y-t,.38);t=Y+h}if(t<H)block(stone,X,t,-.19,r*2,H-t,.38);l=X+r}if(w/2>l)block(stone,(l+w/2)/2,0,-.19,w/2-l,H,.38)})}
facade(0,14.5,0,11,[[0,6,3.6,[0,5.83]]]);facade(0,9.5,0,14,[[0,4,4.12,[2.74]]],10.9,9.6);block(stone,0,10.9,-17.31,14,9.6,.38);block(stone,0,0,-17.31,14,10.9,.38);block(roof,0,20.36,-4,14,.28,27)
for(let s of [-1,1]){
block(stone,6.84*s,10.9,-10.75,.32,9.6,13.5);block(stone,6.84*s,10.9,5,.32,9.6,9);block(stone,6.84*s,14.44,-1.75,.32,6.06,4.5);block(stone,6.83*s,0,-15.35,.34,10.9,4.3)
facade(7.56*s,16.18,0,4.74,[[0,1,2.67,[2.21,6.61]]]);block(stone,9.77*s,0,12.79,.32,10.9,6.78);block(stone,5.3*s,0,15.29,.29,10.9,1.78)
facade(14*s,9.5,0,8.5,[[-2,2],[2,2]]);facade(29.5*s,9.5,0,3.5,[[.1*s,2]]);facade(23*s,13,0,9.6,[[0,4]]);facade(23*s,-17,pi,9.6,[[0,4]]);facade(12.6*s,-13.5,pi,11.2,[[-.4*s,4]]);facade(29.5*s,-13.5,pi,3.5,[]);facade(31.25*s,-2,s*pi/2,23,[-2,-1,0,1,2].map(i=>[4.25*i,3]));for(let k of [-1,1])for(let z of [-15.25,11.25])block(stone,23*s+k*4.64,0,z,.32,10.9,3.5)
for(let [X,Z,W,Y,H] of [[23,13.35,2.61,11.27,1.86],[14.8,9.92,1.74,11.33,1.19]]){let x=s*X;block(stone,x,Y+H,Z,W,X===23?.31:.61,.18);block(stone,x,10.75,Z,W,Y-10.75,.18);for(let k of [-1,1]){let w=X===23?5.12:2.36;paint(stone);g.quad([x+k*W/2,10.78,Z],[x+k*w,10.78,Z],[x+k*(X===23?2.8:.87),Y+H+.3,Z],[x+k*W/2,Y+H+.3,Z]);g.restore()}}
}

},surfaces,textures)}
