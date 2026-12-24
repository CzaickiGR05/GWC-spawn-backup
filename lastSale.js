import {standX} from './afterHours'
import {build,material} from 'lib/mesh'
import {textures,paper} from './closingArt'
export {attributes} from 'lib/mesh'
export {textures}
export const schema='u8',local=true,bounds=42
export const surfaces={stucco:'cdn/texture-stone.png.pbr.json',counter:'cdn/texture-walnut.png.pbr.json',felt:'cdn/texture-fabric.png.pbr.json'}
export const shader=material(surfaces,textures,.46)
export function mesh(m,l,t){build(m,g=>{
 const kind=t.lastSale,pi=Math.PI,pair=[-1,1],ivory='#e7e1d4',frost='#c4eee8',teal='#0a919e',red='#9c2323',ink='#181d21',steel='#545354',brass='#ac895e',oak='#573628',mint='#77978c',carton='#ab774b',coal='#222628',box=['#81472f','#a5865b','#8e765e','#98623f'],jackets=[red,ivory,ink,teal,brass,oak,'#374258','#955948']
 let state=54;function rand(){return (state=state*16807%2147483647)/2147483647}
 function C(c,e=0){g.color(c);g.emissive(c,e)}
 function b(x,y,z,w,h,d,c,r=0,e=0){C(c,e);g.box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],r)}
 function line(p,q,r,c,e=0){C(c,e);g.cylinder(p,q,r,r,9)}
 function at(x,y,z,r,fn){g.save();g.translate(x,y,z);g.rotate(0,r,0);fn();g.restore()}
 function print(i,x,y,z,w,h,e=.09){let [X,Y,W,H]=paper[i],a=(X+1)/2048,u=(X+W-1)/2048,v=(Y+1)/2048,d=(Y+H-1)/2048;g.save();g.surface(null);g.texture('cassInk');C('#ffffff',0);g.quad([x-w/2,y,z,a,d],[x+w/2,y,z,u,d],[x+w/2,y+h,z,u,v],[x-w/2,y+h,z,a,v]);g.restore()}
 if(kind===2){for(let x of [.03,1.55])b(x,.04,0,.065,2.55,.085,steel);for(let y of [.04,.96,2.5])b(.79,y,0,1.51,y===.04?.23:.092,.087,steel);for(let s of pair){line([1.38,.81,.113*s],[1.38,1.33,.113*s],.024,'#aaa998');for(let y of [.86,1.28])line([1.38,y,.113*s],[1.38,y,0],.021,'#aaa998')}
 print(8,.72,1.47,.055,.46,.46);b(.72,1.465,.048,.47,.47,.008,ink);return}
 if(kind===0){
 // Street: painted block, recessed corner and the long folded aluminum fascia.
 b(0,3.18,-.25,20,2.2,.52,ivory,.025,.38);g.surface('stucco',2.7);b(-9.91,0,-9.2,.22,5.31,9.6,ivory);b(-9.91,3.15,-2.2,.22,2.22,4.6,ivory,.01,.16);b(9.86,0,-7,.23,5.36,14,ivory);b(-7.03,0,-13.91,5.94,5.38,.24,ivory);b(3.91,0,-13.91,12.18,5.38,.24,ivory);b(-3.12,2.5,-13.91,1.88,2.88,.24,ivory);g.surface(null)
 for(let y=.22;y<5.32;y+=.225){b(-10.03,y,-9.2,.013,.009,9.6,'#acaca0');if(y>3.32)b(-10.03,y,-2.2,.013,.009,4.6,'#acaca0')}
 b(0,5.38,-.22,20.09,.07,.61,'#848c8d');b(-9.93,5.37,-7,.3,.09,14,'#939ea0');b(0,3.97,-7,19.9,.27,14,'#817e72');b(0,3.94,-7,19.55,.045,13.4,'#807969');b(0,3.16,-.6,20,.84,.21,ivory)
 for(let i=0;i<2;i++)b(-10.04,2.97+.44*i,-9.2,.029,.235,9.69,i?red:teal,0,.19)
 b(-.75,3.12,.31,21.5,.2,3.17,ivory,.036);b(-.75,3.09,1.85,21.53,.337,.156,teal,.022,.38);b(-11.44,3.09,.29,.134,.337,3.19,teal,.01,.35);b(-.75,3.406,1.85,21.5,.039,.2,'#3f9398')
 for(let x of [-9.56,.87,9.44]){line([x,0,1.48],[x,3.17,1.48],.056,teal,.23);b(x,0,1.48,.19,.09,.19,teal)}
 print(0,.72,3.92,.046,12.27,1.13,.24);print(3,-8.26,3.94,.042,.88,1.31,.18);print(4,-10.79,3.103,1.943,1.03,.3,.13)
 at(-10.047,0,-2.09,-pi/2,()=>{print(0,0,3.84,0,4.24,1.11,.21)})
 for(let i=-4;i<=4;i++){let x=i*2.13;b(x,3.07,.41,1.75,.049,.07,ink);for(let s of pair){let u=x+s*.65;line([u,3.08,.41],[u,2.93,.41],.042,ink);line([u,2.93,.41],[u,2.911,.41],.036,'#fff4c9',2.1)}line([x,3.42,.12],[x,3.65,.48],.019,steel);line([x,3.65,.48],[x,3.59,.34],.061,steel)}
 function pier(x,z){b(x,0,z,.72,3.14,.55,'#635a4e');g.surface('stucco',1);for(let j=0;j<10;j++){let h=j*.312,w=.23+rand()*.28;for(let a of [0,1])b(x+(a?w*.5:w*.5-.36),h,z,a?.714-w:w-.012,.306,.586+rand()*.05,['#b1a295','#dcc5aa','#957d66','#988678','#c1b5a3'][Math.floor(rand()*5)],.027)}g.surface(null)}
 pier(-9.65,-.58);pier(.85,-.58);pier(9.46,-.58);pier(-9.65,-4.45)
 for(let x of [-9.19,-8.39,-6.81,-5.05,-3.28,-1.51,.26,1.34,3.3,5.26,7.22,9.18])b(x,.04,-.64,.074,3.08,.11,steel)
 for(let y of [.06,1.01,2.55,3.06]){b(-8.83,y,-.64,.94,.066,.108,steel);b(1.28,y,-.64,16.15,.065,.108,steel);b(-9.65,y,-2.54,.082,.066,3.61,steel)}
 for(let z of [-1,-2.61,-4.12])b(-9.65,0,z,.115,3.1,.08,steel)
 b(-8.01,.016,.26,3.73,.049,2.84,'#722c30');b(-7.6,.066,-.63,1.6,.027,.31,steel)
 print(1,-2.75,1.16,-.529,4.49,1.18,.23);print(2,-5.41,1.46,-.52,.56,.94,.18);print(2,-8.83,.15,-.515,.6,.87,.16);print(2,.02,2.17,-.521,.46,.69,.1);print(5,-2.63,.38,-.54,5.57,.34,.21);print(6,-5.99,.43,-.491,1.09,.47,.46);print(7,-6.23,1.46,-.48,.74,.89,.41)
 at(-9.76,0,-2.45,-pi/2,()=>{print(7,.5,1.11,0,1.07,1.33,.34);for(let j=0;j<2;j++)print(2,.51+j*.74,.1,.02,.68,.92,.12)})
 for(let j=0;j<22;j++){let x=1.3+j*.35;for(let s of pair)line([x,.08,-.71],[x+s*.63,3.08,-.71],.011,'#686966')}
 for(let j=0;j<3;j++){let x=4+j*1.96;print(11+j,x,1.31,-.554,1.18,.82,.15)}
 for(let [x,z] of [[6,-7],[-4,-10]]){b(x,4.27,z,2.36,1.16,2.28,'#737877',.05);for(let n=0;n<9;n++)b(x,4.38+n*.106,z+1.154,2,.047,.048,ink)}
 for(let j=0;j<15;j++)b(8.52,j*.326,-14.22,1,.065,.47,steel);for(let s of pair)b(8.52+s*.5,0,-14.39,.068,4.84,.1,steel)
 return}
 // Inside: pegboard, wire slatwall, dusty carpet, old stock packed for clearance.
 g.surface('felt',1.65);b(0,0,-7.3,19.52,.061,13.37,'#564941');g.surface(null)
 for(let j=0;j<11;j++)b(0,3.914,-1.3-1.2*j,19.5,.03,.031,'#4d4a46');for(let j=-8;j<=8;j++)b(j*1.15,3.908,-7,.026,.038,13,'#595953')
 for(let x of [-6,0,6])for(let z of [-3,-7,-11]){b(x,3.798,z,2.35,.113,.34,'#4b5757',.025);for(let s of pair)line([x-1.09,3.772,z+s*.085],[x+1.09,3.772,z+s*.085],.037,'#cff8ef',3.7)}
 for(let [x,w] of [[-6.93,5.74],[3.81,11.98]]){b(x,0,-13.69,w,3.9,.11,'#807559');for(let j=0;j<24;j++)b(x,.09+j*.153,-13.622,w,.015,.018,'#494236')}b(-3.12,2.5,-13.69,1.88,1.4,.11,'#807559')
 for(let x of [-9.72,9.69]){b(x,0,-8.81,.11,3.94,9.6,'#776050');for(let i=0;i<8;i++)at(x*.992,0,-5.22-i*1.11,-Math.sign(x)*pi/2,()=>{print(11+i%4,0,1.78,.012,.87,1.22)})}
 function amp(x,y,z,w,h){b(x,y,z,w,h,.55,ink,.025);print(10,x,y+.05,z+.28,w-.08,h-.19);b(x,y+h-.12,z+.28,w-.07,.084,.02,brass);for(let j=0;j<6;j++)line([x+w*.32-j*.052,y+h-.077,z+.29],[x+w*.32-j*.052,y+h-.077,z+.32],.017,ink);for(let s of pair)for(let a of [y+.04,y+h-.04])b(x+s*(w*.5-.049),a-.035,z+.28,.066,.063,.02,steel,.008);b(x,y+h,z,.23,.038,.072,coal,.01)}
 for(let j=-10;j<=10;j++){let x=standX(j);amp(x,.06,-13.22,j<=-4?.719:.794,.73);if(j%4===0)amp(x,.79,-13.17,.69,.48);line([x,2.61,-13.67],[x,2.61,-13.22],.033,ink);line([x+.12,1.61,-13.17],[x+.16,1.48,-13.14],.004,ink);b(x+.16,1.34,-13.135,.105,.15,.012,ivory);for(let i=0;i<3;i++)b(x+.16,1.366+.028*i,-13.126,.065,.01,.005,ink)}
 function crate(x,y,z,r=0,open=false){at(x,y,z,r,()=>{b(0,0,0,.72,open?.09:.52,.57,carton,.012);if(open)for(let s of pair){b(.341*s,0,0,.031,.5,.57,carton);b(0,0,s*.274,.709,.5,.023,carton);g.save();g.translate(0,.498,s*.27);g.rotate(s*1.03,0,0);b(0,0,0,.713,.268,.018,'#bf9367');g.restore()}else b(0,.519,0,.72,.006,.085,'#ceac79');print(9,-.14,.077,.293,.3,.32);b(.223,.22,.291,.153,.066,.013,'#e4d0a5')})}
 function stack(x,z,n){for(let j=0;j<n;j++)crate(x,.062+.52*j,z,j*.082,j===n-1&&n%2===0)}
 for(let [x,z,n] of [[-8.9,-8.5,2],[-8.7,-9.21,3],[-8,-8.79,1],[-7.94,-9.59,2],[-8.95,-10.12,1],[6.71,-6.51,2],[7.5,-6.18,1],[6.65,-7.24,3],[5.88,-6.99,1],[6.44,-1.46,2],[7.26,-1.57,3],[8.11,-1.76,2],[7.31,-2.34,1],[8.16,-2.47,1],[-3.89,-1.44,2],[-3.13,-1.42,1],[-2.21,-1.6,1]])stack(x,z,n)
 for(let j=0;j<6;j++)at(9.22,0,-5-j*1.17,-pi/2,()=>{amp(0,.06,0,.96,1.13);amp(0,1.19,0,.83,.74)})
 for(let j=0;j<5;j++)at(-9.19,0,-4.91-j*.62,pi/2,()=>{b(0,.06,0,.48,1.23,.24,j%2?ink:oak,.075);for(let s of pair)b(.227*s,.7,.125,.032,.112,.015,brass)})
 function rack(x,z){at(x,.06,z,0,()=>{g.surface('counter',1.3);b(0,0,0,1.99,.81,.96,oak,.019);g.surface(null);for(let s of pair)b(0,.81,s*.459,1.98,.135,.046,oak);for(let i=-2;i<=2;i++){let a=i*.379;for(let j=0;j<17;j++)b(a,.81,j*.049-.398,.345,.306+rand()*.056,.041,jackets[Math.floor(rand()*8)]);print(11+(i+2)%4,a,.866,.414,.33,.27);b(a,1.08,-.29,.233,.13,.018,ivory);b(a,1.153,-.276,.156,.02,.009,ink)}})}
 for(let z of [-4.38,-6.37])for(let x of [-1.51,1.33])rack(x,z)
 // Cash wrap and glass-topped case.
 b(3.94,.061,-8.45,3.6,.92,.91,oak,.04);b(3.94,.98,-8.45,3.73,.092,.98,ink,.013);b(3.33,1.07,-8.46,.67,.12,.51,'#4b4841');b(3.34,1.19,-8.48,.58,.32,.135,ink,.023);b(3.34,1.26,-8.405,.49,.154,.015,'#598d7d',0,.27)
 for(let j=0;j<7;j++)b(4.12+j*.015,1.07+j*.008,-8.19,.28,.006,.31,ivory)
 b(4.91,1.07,-8.56,.25,.4,.25,'#ac8059',.036);b(4.91,1.47,-8.56,.27,.035,.27,ivory,.01)
 b(-.02,.061,-10.98,3.67,.35,.92,oak);for(let s of pair)for(let a of pair)b(-.02+s*1.78,.37,-10.98+a*.427,.06,.74,.055,brass)
 for(let j of [0,1]){let y=.4+j*.33;b(0,y,-10.98,3.56,.028,.86,'#60827d');for(let n=-5;n<=5;n++){b(n*.295,y+.027,-10.91,.214,.115,.29,jackets[(n+6+j)%8],.017);b(n*.295,y+.058,-10.754,.118,.043,.011,ivory)}}b(0,1.095,-10.98,3.68,.04,.924,'#819e95',.013);b(.38,1.14,-10.88,.33,.045,.45,ivory)
 // Damask rug under drums; piano bench; coiled patch lead.
 b(5.53,.064,-11.14,4,.021,2.84,'#632d27');for(let s of pair){b(5.53+s*1.91,.085,-11.14,.045,.007,2.69,brass);b(5.53,.085,-11.14+s*1.32,3.83,.007,.038,brass)}
 b(-5.32,.49,-7.43,1,.12,.38,'#382924',.044);for(let s of pair)for(let a of pair)b(-5.32+s*.415,.06,-7.43+a*.119,.061,.43,.061,oak)
 for(let j=0;j<3;j++){C(ink);g.torus([7.58,.086+.019*j,-11.03],[0,1,0],.36-j*.044,.013,20)}
 for(let x of [-5.23,-2,.29,3.8,6.99]){b(x,2.98,-13.536,1.1,.74,.07,ink);print(11+[-5.23,-2,.29,3.8,6.99].indexOf(x)%4,x,3.02,-13.49,1.03,.66)}
})}
