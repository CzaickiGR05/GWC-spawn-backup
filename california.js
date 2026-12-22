import {build,material} from 'lib/mesh'
import {west,routeZ} from './pacific'
import {sound} from 'lib/sound'
export {attributes} from 'lib/mesh'
export const schema='u8',bounds=250
export const surfaces={caRock:'cdn/texture-weathered-golden-desert-limestone.png.pbr.json',caSteel:'cdn/texture-faded-old-cracked-asphalt-with-gravel.png.pbr.json'}
export const shader=material(surfaces).replace('return Painted_(',`let partCA=california(c.thing);let panelCA=vec2f(c.at.x+c.at.z,c.at.y);let fleck=grained(panelCA*.33).x;color*=.91+.11*fleck+.065*grained(panelCA*5.).x;
if(roughness<.2){let refl=reflect(normalize(c.at-camera.at),normal);color=color*.46+mix(vec3f(.032,.048,.043),vec3f(.21,.36,.47),smoothstep(-.15,.44,refl.y+.09*fleck));if(normal.y>.8){color+=vec3f(.04,.16,.17)*(.71+.29*sin(c.at.x*3.+camera.time*2.+fleck*6.));}}
if(partCA<=3.&&roughness>.4){let seamCA=abs(fract(panelCA/vec2f(3.,1.48))-.5);color*=1.-.22*smoothstep(.489,.499,max(seamCA.x,seamCA.y));color*=.62+.38*smoothstep(35.,37.,c.at.y);}
if(california(c.thing)==3.&&color.b>color.r*2.){color*=1.+.32*sin(camera.time*4.+c.at.y*2.);}return Painted_(`)
import {village} from './canyon'
export function coastBuild(){village();
function put(california,x,z,y=west(x+400,z-240),s=1,a=0,solid=true){spawn({ny:true,california,at:[7,x+400,y,z-240],rotation:[0,a,0],size:[s,s,s],passable:!solid,...solid?{'physics/body':{kinematic:true,shape:'mesh'}}:{}})}
function text(x,y,z,t,f=72,r=0,bg='transparent',col='#ffefd3'){spawn({ny:true,passable:true,at:[7,x+400,y,z-240],rotation:[0,r,0],style:`white-space:pre;font:900 ${f}px Arial;letter-spacing:2px;text-align:center;color:${col};background:${bg};padding:6px`,text:t})}
for(let [k,x,y,z] of [[1,-6840,35.24,976],[2,-6370,35.21,682]])spawn({ny:true,coastGlass:k,at:[7,x+400,y,z-240],passable:false,'physics/body':{kinematic:true,shape:'mesh'}})
put(1,-6840,964,35.24);put(2,-6430,766);put(3,-6370,682);put(4,-6810,1086,-2);put(5,-6750,944,35.21)
for(let x of [-6520,-6470]){put(6,x,710);put(6,x,904)}for(let x of [-6320,-6340])for(let z of [765,795,825])put(7,x,z)
text(-6382,46,782.42,'STARK',415,0,'transparent','#123143');text(-6370,53,712.4,'SECTOR   16',195);for(let i=0;i<4;i++)text(-6372.25+i*1.5,37.29,698.56,'TR-'+(i+1),23,0,'transparent','#0e2230')
for(let z of [760,805,877,932])for(let x of [-6554,-6288])put(8,x,z)
for(let i=0;i<38;i++){let x=-6650-i*7;if(Math.abs(x+6840)<23||i%3!==0)continue;put(8,x,906+12*Math.sin(i),35, .7+i%5*.1,i,false)}
for(let i=0;i<20;i++){let x=-6720-i*13;if(Math.abs(x+6750)<10)continue;put(10,x,1006+6*Math.sin(i*4),4,1+i%4*.35,i,false)}
for(let i=0;i<370;i++){let x=-5000-i*3.04,z=240+routeZ(x+400)+(i%2?-1:1)*(32+(i*67%117)),y=west(x+400,z-240);if(x> -5160||y<0||x< -6010&&z>590||Math.abs(x+6240)<36||Math.abs(z-240-routeZ(x+400))<54)continue;put(x> -5420?9:10,x,z,y-1,x> -5420?.8+i%5*.34:.46+i%7*.36,i,false)}
for(let x of [-4830,-5320,-5730,-6100,-6640]){let z=240+routeZ(x+400)+(x===-6640?22:0),y=west(x+400,z-240);put(11,x,z,y,1,0,false);text(x+.36,y+7,z,x===-6640?'  PACIFIC COAST HWY   •   MALIBU  ':x===-6100?'  STARK INDUSTRIES   ↗  ':'  I-80    WEST     ↑    CALIFORNIA  ',63,Math.PI/2,'#126049')}
for(let i of [-1,1])spawn({ny:true,passable:true,at:[7,-6440+i*6,39,739],color:[.92,.09,70],'light/lamp':{range:24,intensity:62,castShadow:false}})
for(let s of [-1,1])spawn({ny:true,passable:true,at:[7,-5970+7*s,42,445],color:[.85,.13,213],'light/lamp':{range:26,intensity:460,castShadow:false}})
}
export function mesh(m,l,t){build(m,g=>{let k=t.california,{sin:S,cos:C,PI}=Math,A=2*PI,W=[.91,.017,83],B=[.29,.026,250],G=[.46,.056,214],D=[.57,.022,243],R=[.51,.134,38],L=[.9,.14,210],Y=[.88,.17,86],P=[.44,.103,129],T=[.74,.088,60],U=[.68,.128,199];function paint(c){g.color(...c);g.surface(c===T?'caRock':null,4);g.roughness(c===G||c===U?.13:.56);g.metalness(c===R||c===D?.58:.03);g.emissive(...c,c===L?5:0)}function b(c,x,y,z,w,h,d,r=0){paint(c);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],r)}function o(c,x,y,z,r,h,q=r,n=48){paint(c);g.cylinder([x,y,z],[x,y+h,z],r,q,n)}function line(c,a,d,r){paint(c);g.cylinder(a,d,r,r,10)}function ring(c,y,r,d,x=0,z=0){paint(c);g.torus([x,y,z],[0,1,0],r,d,64)}function turn(a,f){g.save();g.rotate(0,a,0);f();g.restore()}let sides=[-1,1];
let sand=[.75,.033,72],wood=[.5,.073,60],ink=[.21,.018,260],light=[.92,.09,84];
if(k===1){
// offset penthouse and a ribbon wing sweeping to the pool
b(W,-16,7.24,1,39,.68,17,.25);b(G,-15,9.04,1,34,3.33,14);b(W,-16,10.82,1,39,.59,16,.22);for(let i=0;i<21;i++)b(B,-31+i*1.65,9,8.07,.11,3.7,.19);
for(let j=0;j<46;j++){let a=(j-22)*.058;g.save();g.translate(0,0,25);turn(a,()=>{b(D,0,.62,21.8,.084,1.29,.092);b(W,0,1.24,21.8,1.32,.09,.11);b(B,0,-.54,21.8,1.36,.33,.46);b(W,0,-.93,21.58,1.34,.49,.81);b(G,0,-4.6,20.94,1.27,6.74,.19);b(B,0,-4.57,21.09,.19,7,.17);b(W,0,-8.12,20.93,1.33,.58,1.7)});g.restore()}
for(let r of [27,26.5,26,25.5,25])ring(r===27?B:wood,6.04,r,.11,0,12);ring(W,11.68,19,.31,0,10);ring(B,10.97,17.45,.19,0,10);ring(B,7,17.17,.16,0,10);
for(let j=0;j<4;j++){b(W,-27,.36,5+j*6,4,.59,2,.15);b(wood,-25.4,.89,5+j*6,.54,1,2,.09);o(wood,-27,0,8+j*6,.66,.59)}
for(let j=0;j<36;j++){b(wood,-28,.027,j*.85,4,.05,.79)}b(sand,-36,-1.2,15,23,1.74,37);b(G,-38,-.46,34,16,.79,.13);for(let j=0;j<4;j++)b(W,-45+5*j,-4,28,1.1,7,9);
for(let i=0;i<16;i++){b(wood,-17+i*.42,2.94,1,.26,5.93,.4);b(D,18,-4.7,21+i*.81,.14,6,.14)}
b(sand,0,.053,19,21,.09,10);for(let j=0;j<5;j++){o(wood,-4+j*2,.6,21,.39,.2);line(B,[-4+j*2,6,20],[-4+j*2,4,20],.029);o(light,-4+j*2,3.74,20,.41,.37,.22)}
b(W,-3,-.2,9,50,.4,40);b(W,25,-.2,2,6,.4,26);b(W,25,-.2,32,6,.4,6);b(W,29,-.2,15,2,.4,40);b(D,22.1,.47,20,.15,.9,15);b(Y,25,.025,30,4,.03,.24);o(W,0,-.39,25,22,.4);o(W,0,6,12,27,.65);o(W,0,6.65,12,26,.26,25);o(W,0,11,10,20,.6);o(G,0,7,10,17,4);for(let i=0;i<48;i++){let a=A*i/48;line(B,[17*S(a),7,10+17*C(a)],[17*S(a),11,10+17*C(a)],.11);if(i>21&&i<27||i<4||i>44)continue;let x=22*S(a),z=12+22*C(a);line(D,[x,0,z],[x,6,z],.11);g.save();g.translate(x,3,z);turn(a,()=>{b(G,0,2.33,0,2.92,1.34,.1);b(G,0,-2.6,0,2.92,.8,.1);b(G,1.27,0,0,.24,6,.1)});g.restore()}
for(let i=-4;i<=4;i++){let x=i*4;line(W,[x*.79,-19,38-.025*x*x],[x,-8,45-.025*x*x],1.12);b(D,x,-2,38-.031*x*x,3,1.2,4)}
b(W,-36,-.23,15,24,.44,38);b(U,-38,.03,16,16,.12,30);b(B,0,1.1,6,9,2.2,1);for(let j=0;j<5;j++){b(W,-9+j*4.5,.46,17,3.8,.92,1.7,.19);b(T,-9+j*4.5,.93,16.4,3.8,1,.42,.13)}b(D,0,.27,21,9,.54,2,.18);for(let s of sides){b(T,14*s,1,11,1.6,2,8,.12);for(let j=0;j<9;j++)b(B,14*s,3,7+j,1.35,2,.13);o(W,s*9,.02,13,1,1.7,.72);for(let i=0;i<15;i++)line(P,[s*9,1.6,13],[s*9+S(i),3+S(i*4),13+C(i)],.12)};b(B,0,1.3,5.45,6,1.8,.1);
// ramp along eastern edge to the undercroft
b(D,2,-8.23,29,49,.45,22);b(B,0,-4,18,47,8,.45);b(W,-24,-4,29,.7,8,22);for(let i=0;i<50;i++)b(D,25,-.16*i-.14,28.8-i*.23,5,.3,.26);for(let i=0;i<6;i++){b(Y,-19+i*6,-7.98,29,.11,.02,12);b(B,-16+i*6,-5,19,4,6,1);b(L,-16+i*6,-2.3,19.55,3,.07,.12);b(D,-16+i*6,-6.8,21,3,2.4,1);b(U,-16+i*6,-5,21,2.8,1,.09);for(let n=0;n<5;n++)b(L,-17+i*6,-5.32+n*.14,21.06,.54+n*.12,.024,.03);b(L,-16+i*6,-.56,26,3,.1,.31)}return}
if(k===2){
for(let s of sides){b(B,-18,17.75,s*16.16,145,.35,.32);for(let j=0;j<4;j++){b(D,-19,4.35+j*4,s*16.44,144,.24,.93);for(let i=0;i<54;i++)b(B,-89+i*2.67,3+j*4,s*16.23,.09,2.73,.13)}for(let i=0;i<12;i++)b(D,47,5+i*.98,s*16.37,40,.052,.12);for(let i=0;i<10;i++)b(B,67.58,3+i*1.47,-4,.21,.68,18)}
for(let j=0;j<20;j++){b(D,-86+j*5,18.32,-1,.18,.6,30);b(ink,-87+j*5,18.16,12,3.6,.25,4)}
for(let i=0;i<12;i++){let a=i*A/12;o(Y,47+14*C(a),20.61,14*S(a),.18,.24)}
b(D,4,5.5,31,23,.52,9);b(ink,4,5.04,31,22,.4,8);b(sand,4,.08,39,23,.16,20);for(let s of sides){o(D,4+s*10,0,34,.31,5.3);b(B,4+s*4,2.49,30,7.9,5,.92);b(G,4+s*3,2.29,30.55,5.66,4.5,.19);for(let i=0;i<9;i++)b(Y,4+s*12,.087,30+i*2,.17,.08,1.1)}
for(let i=0;i<6;i++){b(sand,-64+i*9,.14,31,1.4,.21,22);for(let j=0;j<3;j++){paint(P);g.sphere([-61+i*9,1.2,23+j*1.6],[1.36,1.4,1.4],10)}}
// dimensional rooftop wordmark
let rows=['11110111110111101111010001','10000001001000101001010010','11110001001111101111011100','00010001001000101010010010','11110001001000101001010001'];for(let j=0;j<5;j++)for(let i=0;i<26;i++)if(rows[j][i]==='1')b(B,-76+i*1.75,18.2,7-j*-1.6-8,1.77,.4,1.61);
b(W,-18,9,0,145,18,32);for(let i=0;i<4;i++){b(G,-18,3+i*4,0,145.2,2.65,32.2);for(let j=0;j<36;j++)b(W,-88+j*4,3+i*4,16.14,.22,3,.2)}b(W,47,10,0,41,20,32.7);o(G,4,0,14,16,21);o(W,4,21,14,16.6,.9);for(let j=0;j<32;j++){let a=j*A/32;line(D,[4+16*S(a),0,14+16*C(a)],[4+16*S(a),21,14+16*C(a)],.17)}for(let j=0;j<8;j++)ring(D,2.5*j,16,.12,4,14);o(D,47,20,0,15,.6);ring(W,20.65,12,.2,47);for(let x of [44,50])b(W,x,20.66,0,1.6,.06,14);b(W,47,20.66,0,6,.06,1.7);b(P,-40,.05,31,53,.1,22);for(let i=0;i<17;i++)for(let z of [43,99,119])b(W,i*3.5-77,.04,z,.1,.04,6);for(let i=0;i<10;i++)b(D,-80+i*6,19,-7,4,2,4);return}
if(k===3){for(let s of sides){for(let j=-4;j<=4;j++){let x=j*6;b(D,x,13,-30.65,.64,26,.9);b(D,x,26.64,-25,.26,.69,9);b(D,s*30.63,13,x,.85,26,.69);b(B,s*30.59,19,x,.19,4.8,5.9);b(G,s*30.72,19,x,.21,3.8,5.15);if(Math.abs(j)>1){b(B,x,13,30.47,.67,26,.82);b(G,x,21,30.41,5.31,4.3,.17);b(D,x,26.63,25,.28,.67,9)}}
for(let j=0;j<4;j++){b(D,s*30.82,6+j*5,0,.66,.31,61);b(D,s*18,6+j*5,30.86,25,.3,.57);line(j%2?D:R,[s*27,6+j*1.6,-29],[s*27,6+j*1.6,29],.37)}b(Y,s*6.27,5,30.6,.39,10,.39);b(L,s*7.1,6,30.52,.17,6,.2)}
b(B,0,11,31,17,.69,3);ring(D,26.63,21.4,.47);ring(B,27,21,.33);
for(let i=0;i<24;i++)turn(i*A/24,()=>{b(R,0,6.44,7.72,1.87,.81,.8,.09);b(D,0,6.45,8.16,.38,.53,.23);b(R,0,14,7.95,1.85,.7,.68);if(i%3===0){line(B,[0,7,8],[0,10,8.73],.18);line(B,[0,10,8.73],[0,14,8],.18)}b(ink,0,.122,13,.41,.05,.73);b(D,0,17,4.98,.48,12,.27)});
b(D,0,-.1,0,60,.3,60);for(let s of sides){b(B,s*30,13,0,1,26,60);b(D,s*18,13,30,24,26,.6);b(B,s*25,26,0,10,.6,60);b(B,0,26,s*25,40,.6,10);for(let j=-4;j<=4;j++){b(D,s*29,13,j*6,.66,26,.75);b(Y,s*28,12,j*6,.18,8,.21)}}b(B,0,13,-30,60,26,1);b(B,0,18,30,12,16,1);
for(let i=0;i<64;i++){let a=i*A/64,d=(i+1)*A/64;function roof(t,r){return [r*S(t),26,r*C(t)]}paint(B);g.quad(roof(a,20.9),roof(d,20.9),roof(d,29),roof(a,29))}
for(let i=0;i<32;i++){let a=i*A/32;turn(a,()=>{line(D,[0,26,21],[0,31,0],.15);if(i%2===0){line(B,[0,0,11],[0,8,6],.74);line(D,[0,3,9],[0,8,6],.47);line(R,[0,6,8],[0,15,7],.29)}if(i>1&&i<31){b(Y,0,.08,13,1.3,.04,.7);line(D,[0,0,12],[0,1.4,12],.07)}})}for(let i=0;i<7;i++)ring(D,31-i*.77,i*3.2+.5,.1);ring(D,1.4,12,.085);o(B,0,0,0,4,18);for(let j=0;j<8;j++){o(j%2?R:B,0,5+j*.31,0,7+j*.18,.32);ring(L,8+j*.68,6+.63*S(j*.46),.19)}o(R,0,13.4,0,8.5,2.4,7);for(let i=0;i<26;i++)ring(i%4?D:R,16+i*.38,4.7,.22);for(let j=0;j<9;j++)b(D,0,.08*j,20-j*.4,8,.18,.44);b(D,0,.36,15,9,.72,4);for(let i=0;i<4;i++){let x=i*1.5-2.25;b(W,x,1.45,16,1.47,1.5,.91);b(B,x,2.25,16,1.46,.2,1);b(U,x,2.6,15.6,1.25,.56,.09);for(let j=0;j<6;j++)b(j%3?L:R,x-.54+j*.2,2.38,16.3,.11,.08,.11)}return}
if(k===4){for(let j=0;j<26;j++){let x=j*1.52-19,h=17+S(j*.83)+C(j*2.41),bottom=Math.max(0,13-.066*x*x);paint(T);g.hull([[x-2,bottom,-3],[x+1,bottom,-4],[x,bottom,4],[x+2,bottom+2,5],[x-2,h,-4],[x+2,h-1,-5],[x,h,5+S(j)],[x-2,h-1,5]]);paint(P);g.sphere([x,h,1],[2,.43,2],9)}for(let i=0;i<28;i++){let x=29+10*S(i*.9),z=-13+7*C(i*.9);paint(T);g.sphere([x,2,z],[1.6,1.4,1.8],8)}for(let j=0;j<31;j++){let a=PI*j/30;paint(T);g.sphere([16*C(a),14*S(a),S(j)*.7],[4+S(j*6),4+S(j*3),5+C(j)],9);if(j>4&&j<27){paint(T);g.sphere([16*C(a),14+S(j*.45),0],[4,4+S(j*.5),4],8);paint(P);g.sphere([16*C(a),17+S(j*.45),0],[3,.68,2],8)}}return}
if(k===5){for(let j=0;j<184;j++){let z=j*.49,y=-j*.177;b(W,0,y,z,4,.23,.51);for(let x of sides)if(!(j%6))b(D,x*2,y+.5,z,.1,1,.1)}for(let x of sides)line(D,[x*2,1,0],[x*2,-31.6,90],.08);return}
if(k===6){for(let s of sides){for(let i=0;i<12;i++){b(D,s*21.61,7,i*5-27,.32,14,.33);b(G,s*21.54,11,i*5-27,.14,2.39,4.55);b(D,i*3.55-19,7,s*28.15,.28,14,.29)}for(let j=0;j<11;j++)b(B,0,1+j,s*28.26,35,.078,.17);b(Y,s*17.6,5,28.4,.24,10,.24)}for(let i=0;i<10;i++){b(B,0,20,i*6-27,6,.52,2.4);b(G,0,20.29,i*6-27,5.64,.13,2)}b(W,0,7,0,43,14,56);b(D,0,6,28,35,12,.2);for(let i=0;i<18;i++){let a=i*PI/18;b(D,21*C(a),14+6*S(a),0,4,1.4,57)}return}
if(k===7){for(let j=0;j<20;j++)turn(j*A/20,()=>{b(D,0,26.71,7.78,.11,1.52,.11);b(B,0,1,7.91,.7,2,.68)});ring(B,27.42,7.78,.088);o(B,0,26,0,3,.64);for(let i=0;i<34;i++)b(Y,0,.74*i,8.2,1.36,.09,.17);for(let s of sides)b(B,s*.68,13,8.18,.1,26,.14);o(D,0,0,0,8,26);for(let i=0;i<6;i++)ring(W,i*5,8,.25);line(R,[0,25,0],[0,25,30],.6);return}
if(k===8||k===9){o(T,0,0,0,.46,12,.21,9);for(let i=0;i<15;i++)turn(i*2.4,()=>{if(k===9)o(P,0,2+i*.62,0,3.6-i*.21,4,0,9);else{paint(P);let h=13+S(i);g.tri([0,12,0],[-.73,h,2],[.73,h,2]);g.tri([-.73,h,2],[.73,h,2],[0,h-2,5])}});return}
if(k===10){for(let i=0;i<6;i++){paint(T);let ps=[];for(let j=0;j<9;j++)for(let s of sides){let a=j*A/9;ps.push([4*S(i)+C(a)*(3+S(j*4))+s*1.6,s*(3+2*C(i))+S(j*3+i)*1.8,4*C(i)+S(a)*3+s*1.2])}g.hull(ps);paint(P);g.sphere([4*S(i),4+2*C(i),4*C(i)],[1.8,.54,1.47],9)}return}
for(let s of sides)b(D,0,4,s*16,.33,8,.33);b(D,0,7,0,.52,.61,32)
},surfaces,undefined,l)}
let sounds
export function step(dt){let a=mainCamera?.at,ca=a?.space===7&&a.x< -5650&&a.x> -6750&&a.z>240&&a.z<1400;if(!ca&&!sounds)return;if(!sounds)sounds=['cdn/sfx-pacific-surf-coastal-breeze-loop.mp3','cdn/sfx-distant-freeway-rumble-loop.mp3','cdn/sfx-deep-electric-reactor-hum-loop.mp3'].map(s=>sound(s,null,{gain:0,loop:true}));let core=ca&&Math.hypot(a.x+5970,a.z-442)<34&&a.y<62,surf=ca?Math.min(1,Math.max(0,(a.z-565)/165)):0;sounds.forEach((s,i)=>s.gain+=((ca?[surf*.47,core?0:.23*(1-surf),core?.54:0][i]:0)-s.gain)*Math.min(1,dt*2))}
