// Each set uses the same floor elevations as the stair landings. Keep the central lift and stair wells clear.
export function household(g,i,{C,box:b,p,side,rod:r,M,S}){
const oak=()=>C('#784429','oakDC'),deep=()=>C('#392019','oakDC'),gold=()=>C('#d39a4d',M,.035),china=()=>C('#f5e5c8'),steel=()=>C('#8893a0',M),red=()=>C('#711c26'),ball=(x,y,z,w,h=w,d=w)=>g.sphere([x,y,z],[w,h,d],10),at=(x,y,z,a,f)=>{g.save();g.translate(x,y,z);g.rotate(0,a,0);f();g.restore()},pi=Math.PI
function rug(x,z,w,d){red();b(x,.01,z,w,.036,d);gold();side(s=>{b(x+s*(w/2-.17),.05,z,.044,.014,d-.3);b(x,.05,z+s*(d/2-.17),w-.3,.014,.044)})}
function lamp(x,y,z){gold();p(x,y,z,.21,.08);p(x,y,z,.048,.66);C('#ffcb82',null,1.23);p(x,y+.59,z,.31,.36,.16,10);gold();p(x,y+.95,z,.07,.12)}
function table(x,z,w,d){oak();b(x,.8,z,w,.12,d,.035);deep();side(s=>side(t=>p(x+s*(w/2-.14),0,z+t*(d/2-.14),.079,.8,.11,7)))}
function chair(x,z,a){at(x,0,z,a,()=>{deep();side(s=>side(t=>b(.31*s,0,.3*t,.08,.54,.08)));C('#294444');b(0,.45,0,.83,.16,.77,.06);b(0,.55,-.35,.8,.85,.14,.06);gold();b(0,1.32,-.35,.86,.06,.18)})}
function casework(x,z,w,h){oak();b(x,0,z,w,h,.78);for(let j=0;j<Math.floor(w);j++){let q=x-w/2+j+.5;deep();b(q,.1,z+.4,.91,h-.17,.06);gold();p(q+.3,h*.51,z+.47,.047,.17)}gold();b(x,h,z,w+.1,.08,.93)}
function books(x,z){casework(x,z,3,3.85);for(let j=0;j<6;j++){let y=.27+j*.61;oak();b(x,y,z+.53,3,.1,.53);for(let n=-6;n<=6;n++){C(['#96361f','#a1713b','#244144','#4c2834'][(n+6+j*j)%4]);b(x+n*.21,y+.09,z+.55,.19,.41+.08*Math.sin(n+j),.32)}}}
function divide(x,z,w,h=5){oak();b(x,0,z,w,h,.23);deep();for(let y of [.08,1.11,h-.23])b(x,y,z,w,.15,.32);for(let j=.16;j<w;j+=1.54)b(x+j-w/2,0,z,.16,h,.31)}
function sofa(x,z,a){at(x,0,z,a,()=>{C('#703427');b(0,.13,0,3,.41,1.2,.1);b(0,.39,-.52,3,1.01,.29,.12);for(let q=-1;q<=1;q++)b(q*.91,.52,.08,.88,.25,.96,.11);side(s=>b(s*1.44,.3,0,.25,.69,1.25,.1))})}
function fire(x,z){C('#70645b',S);b(x,0,z,3.8,4.9,.92);deep();b(x,0,z+.5,2.4,1.87,.22);oak();b(x,2,z,4.16,.24,1.86);for(let j=-4;j<=4;j++){C('#ff822e',null,1.54);p(x+j*.2,.21,z+.71,.139,.61+.3*Math.cos(j*2),0,6)}for(let a of [-1,1])lamp(x+a*1.34,2.24,z+.6)}
function bath(){rug(0,0,2.4,2);china();b(0,.16,-3,3.2,.64,1.48,.21);C('#5e9096');b(0,.8,-3,2.83,.025,1.12,.012);gold();p(-1.37,.77,-3,.043,.45);r([-1.37,1.2,-3],[-1.02,1.2,-3],.055);china();b(-1.12,.09,2.98,.87,1.11,.36,.09);ball(-1.12,.4,2.56,.47,.34,.61);C('#31434a');ball(-1.12,.69,2.51,.32,.06,.38);china();p(.99,0,2.63,.21,.83);ball(.99,.88,2.65,.63,.19,.43);gold();p(.99,.99,2.95,.04,.27);b(.99,1.24,3.16,1.25,1.46,.1);C('#6f92a1',M,.13);b(.99,1.31,3.09,1.13,1.32,.05);lamp(.03,1.36,3)}
if(i===198){g.translate(0,.11,0)
// West: kitchen, scullery, pantry and dining room
side(s=>{divide(16.94*s,-1,9.4);divide(10.06*s,-1,.92)})
casework(-16,-10.95,9,1);china();b(-16,1.09,-10.95,9.2,.093,1.18);steel();b(-13.29,1.19,-10.95,1.4,.04,.77);p(-13.3,1.19,-11.23,.058,.63);r([-13.3,1.8,-11.23],[-13.3,1.8,-10.84],.055)
deep();b(-17,0,-10.46,2.65,1.24,.89);gold();for(let x of [-17.85,-17,-16.15]){p(x,1.24,-10.5,.32,.32,.34,10);p(x,1.56,-10.5,.37,.055);p(x,1.6,-10.5,.08,.12)}steel();b(-17,3,-10.65,3.18,.37,1.39);b(-17,3.37,-10.65,1.53,1.46,1)
table(-15.8,-6,2.38,4.56);for(let j=0;j<7;j++){china();p(-16.44,.92,-7.36+j*.42,.17,.21);C('#bd6738');ball(-15,.99,-7+j*.33,.18,.12,.23)}gold();side(s=>p(-15+s,1,-6,.04,1.78));r([-16,2.77,-6],[-14,2.77,-6],.05);for(let j=0;j<4;j++){C('#b46b3f',M);p(-15.8+j*.48,2.16,-6,.213,.5,.24,9)}
at(-20.41,0,-6,pi/2,()=>{casework(0,0,6,2.74);for(let y of [1,1.6,2.2]){oak();b(0,y,.64,5.89,.076,.57);for(let j=-6;j<=6;j++){C(j%2?'#819571':'#e3caa5');p(j*.42,y+.08,.64,.146,.32,.17,8)}}})
rug(-15.8,6.5,7,11);table(-15.8,6.5,2.66,8);for(let j=0;j<5;j++){let z=3.45+j*1.52;side(s=>{chair(-15.8+s*1.96,z,-s*pi/2);china();p(-15.8+s*.92,.93,z,.31,.04,.338,14);gold();p(-15.8+s*.49,.92,z+.34,.035,.16);p(-15.8+s*.49,1.08,z+.34,.07,.13,.105)})}lamp(-15.8,.92,4.8);lamp(-15.8,.92,8.2);casework(-16,-.39,6,1.3)
// East: hearth lounge, breakfast and library
fire(16,-.26);rug(16,6,8,9);side(s=>sofa(16+3*s,6,-s*pi/2));table(16,6,1.63,3);lamp(16,.92,5);sofa(16,9.4,pi);for(let x of [12,16,20])books(x,-11.49);table(15.6,-6.4,4,1.5);for(let x of [14.4,16.8]){chair(x,-5,pi);lamp(x,.92,-6.4)}at(20.42,0,-6,-pi/2,()=>{books(-1.7,0);books(1.7,0)})
for(let s of [-1,1]){table(s*6,-5,2,1);lamp(s*6,.92,-5);casework(s*2,-10,3,1.13);china();ball(s*2,1.63,-10,.29,.41,.29)}
// Second: billiards, music, linen room and study reading alcove
 g.translate(0,5.12,0);rug(-15,1,8,10);table(-15,1,3,5.5);C('#174639');b(-15,.92,1,2.77,.042,5.22);for(let j=-1;j<=1;j++)side(s=>{deep();p(-15+1.27*s,.97,1+2.46*j,.127,.018)});for(let j=0;j<8;j++){C(['#f3dbb7','#38151b','#a84625','#a98a3a'][j%4]);ball(-15+.69*Math.sin(j*24),1.05,1+j*.44-1.8,.089)}sofa(-19,1,pi/2);table(-15,9,2.4,1.56);lamp(-15,.92,9);side(s=>chair(-15+s*1.87,9,-s*pi/2));for(let x of [-19,-15])books(x,-7.74)
for(let z of [-4,0,4,8])at(20.53,0,z,-pi/2,()=>casework(0,0,3,2.75));table(18,2,1.37,4);for(let j=0;j<6;j++){china();b(18,.93+j*.125,1,1,.11,.91,.04)}rug(15,10,7,4);sofa(18,10,-pi/2);chair(12.8,10,pi/2);table(15,10,1.6,1.2);lamp(15,.93,10)
return}
// Third: four suites with dressing cabinets, paired baths beyond the landing.
g.translate(0,12,0);side(s=>{for(let z of [-7,7]){rug(s*7.6,z,6,10);table(s*5.05,z-1.66,.91,.91);lamp(s*5.05,.92,z-1.66);at(s*7.25,0,z+4.9,pi,()=>casework(0,0,4,2.87))}at(s*18.83,0,0,0,bath);for(let z of [-4.7,4.7])divide(s*18.88,z,5.68,6);at(s*16.27,0,0,pi/2,()=>{divide(-2.94,0,3.45,6);divide(2.94,0,3.45,6);oak();b(0,3.39,0,2.53,2.61,.25)});at(s*18.7,0,-10,0,()=>{table(0,0,2.46,1);chair(0,1,pi);lamp(.81,.92,0)});at(s*18.7,0,10,pi,()=>casework(0,0,4,2.6))})
// Attic: staff bunks, sewing bench, trunk racks and the family archives.
g.translate(0,6,0);for(let j=0;j<4;j++){let z=j*5-8;oak();b(17,.11,z,4,.56,1.7);china();b(17,.67,z,4,.25,1.63,.092);b(18.36,.92,z,.77,.21,1.22,.083);C('#375461');b(16.45,.92,z,2.86,.11,1.66);lamp(19,.09,z+1.2)}divide(15,-10,11,4);at(12,0,-2,pi/2,()=>divide(0,0,16,4));for(let j=-1;j<=1;j++)at(-20,0,j*4,pi/2,()=>books(0,0));table(0,9,4,1.44);chair(0,10.36,pi);lamp(-1.52,.92,9);steel();b(.55,1.45,9,1.22,.24,.32,.05);p(1,.92,9,.15,.55);p(.07,1.06,9,.03,.41);for(let x of [-7,0,7])casework(x,-11.46,5,1.6)
}
