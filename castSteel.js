import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,bounds=5
export const shader=material().replace('return Painted_(',`let grit=fract(sin(dot(floor(c.at*410.),vec3f(19.4,41.6,30.7)))*1347.9);color*=.88+.24*grit;if(castSteel(c.thing)>=128.){color+=vec3f(.34,.64,.86)*pow(1.-abs(dot(normal,normalize(camera.at-c.at))),2.);}let suit=floor((castSteel(c.thing)%128.)/16.);if(suit==1.||suit==3.){let facing=abs(dot(normal,normalize(camera.at-c.at)));let d=dot(normal,vec3f(-.4,.8,.4));let q=select(select(.42,1.,d>.02),1.62,d>.52);var ink=color*q;if(facing<.28){ink=vec3f(.004,.007,.016);}return Painted_(vec3f(0),c.at,normal,1.,0.,ink+c.emissive,c.color.a,false);}return Painted_(`)
export function mesh(m,l,t){build(m,g=>{let k=t.castSteel%16,cut=(t.castSteel%128)>>4,S=.42,D=.21,L=.61;g.scale(.001,.001,.001)
function mat(a){if(cut){let h=army?119:blue?254:frozen?221:252,ch=army?.069:blue?.19:duel?.053:.016;g.color(anime?a===S?.76:a===L?.91:a===D?.31:a:a, a===D?.012:ch,h);if(boss&&a===.69)g.color(.69,.088,47);if(boss&&a===S)g.color(.235,.026,254);if(boss&&a===.46)g.color(.46,.13,260);if(boss&&a===.82)g.color(.84,.07,236);g.roughness(boss&&a!==.17?.81:.39);g.metalness(boss?0:.55);let red=duel||anime&&k===1;if(red&&a===1)g.color(.54,.22,16);g.emissive(red?.62:.95,red?.25:.084,red?14:army?76:202,a===1?(red?1.45:4):0);return}g.color(a,.025,258);g.metalness(.72);g.roughness(a===L?.26:.42);g.emissive(.9,.09,232,a===1?5:0)}
function b(a,x,y,z,w,h,d,r=15){mat(a);g.box([x-w,y-h,z-d],[x+w,y+h,z+d],r)}function o(a,x,y,z,w,h,d){mat(a);g.sphere([x,y,z],[w,h,d],28)}function c(a,p,q,r,f=r){mat(a);g.cylinder(p,q,r,f,20)}function disc(a,x,y,z,r,h){c(a,[x,y,z],[x,y,z-h],r)}
function plate(a,p,d){mat(a);g.extrude(p,d,12)}
const blue=cut===1,frozen=cut===2,anime=cut===3,duel=cut===4,army=cut===5,boss=cut===6
function tube(a,p,r){mat(a);g.tube(p,r,8)}
function face(a,p,z,d=16){g.save();g.translate(0,0,z);mat(a);g.extrude(p,d,3);g.restore()}
if(boss&&k!==6){
 const shirt=.82,flesh=.69,tie=.46,hair=.49
 function stripe(x,y,z,h){c(.36,[x,y,z],[x,y+h,z],1.5)}
 if(k===1){for(let s of [-1,1])c(S,[s*103,831,-72],[s*519,735,0],182,192);o(flesh,0,970,-70,142,206,144);o(S,0,512,0,537,484,292);c(S,[0,-45,0],[0,761,0],308,435);o(S,0,80,0,374,239,260)
 for(let i=-12;i<=12;i++){let a=i*.259;tube(.36,[[310*Math.sin(a),-30,310*Math.cos(a)],[439*Math.sin(a),761,439*Math.cos(a)]],1.6)}
 face(shirt,[[-179,852],[179,852],[0,290]],-442);face(tie,[[-42,837],[42,837],[21,786],[51,476],[0,398],[-51,476],[-21,786]],-462);for(let i=0;i<10;i++)for(let x of [-14,14])disc(.72,x,480+i*31,-474,4,3)
 for(let s of [-1,1]){g.save();g.scale(s,1,1);face(.265,[[0,267],[179,881],[336,768],[241,704],[311,685]],-450);face(shirt,[[0,847],[173,885],[107,711]],-471);tube(.35,[[0,267,-462],[311,685,-462],[241,704,-462]],3);g.restore()}
 for(let y of [120,260])disc(D,0,y,-422,22,24)}
 if(k===2){o(flesh,0,42,0,146,180,156);o(flesh,0,-32,-31,137,145,134);o(hair,0,-100,-53,128,112,119);o(flesh,0,-5,-103,122,101,67);o(flesh,0,-12,-165,24,53,31);o(flesh,0,-43,-182,30,21,23)
 for(let s of [-1,1]){g.save();g.scale(s,1,1);o(flesh,139,-8,0,25,50,25);o(.54,54,10,-154,40,21,11);o(.88,54,7,-164,25,9,6);o(.39,51,7,-169,9,9,4);o(D,51,7,-173,5,6,2);tube(.4,[[16,23,-170],[61,41,-158],[98,36,-134]],9);tube(.55,[[4,-70,-175],[46,-79,-165],[78,-99,-134]],13);tube(.42,[[0,-90,-177],[52,-94,-163]],4);for(let i=0;i<80;i++){let a=i*.19%1.34,y=-103-(i*37%83),r=Math.sqrt(1-((y+100)/112)**2),x=128*r*Math.sin(a),z=-54-119*r*Math.cos(a);c(i%3?.58:.35,[x,y,z],[x-4,y-12,z],3)}g.restore()}for(let y of [68,86,99])tube(.61,[[-60,y,-140],[0,y-3,-156],[60,y,-140]],2)}
 if(k===3||k===4||k===5||k===7||k===8){let leg=k>=7,w=leg?192:169,h=k===8?592:k===7?539:416;c(S,[0,-h,0],[0,0,0],w*.81,w);o(S,0,0,0,w,w,w);for(let i=0;i<23;i++){let a=i*.273;c(.36,[w*.82*Math.sin(a),-h,w*.82*Math.cos(a)],[w*Math.sin(a),0,w*Math.cos(a)],1.7)}
 if(k===8){o(.17,0,-618,-85,180,105,292);b(.14,0,-694,-85,174,19,287,17);for(let i=0;i<5;i++)b(.31,0,-550,-110-i*25,75,6,6,4)}
 if(k===4||k===5){c(shirt,[0,-461,0],[0,-411,0],130);o(flesh,0,-523,0,127,128,111);for(let i=-2;i<2;i++)o(flesh,54*i+27,-609,-42,33,67,55);o(flesh,0,-550,-99,97,37,32)}}return}
if(frozen&&k===1)for(let i=0;i<76;i++){let x=171*Math.sin(i*2.4),y=583+171*Math.cos(i*2.4);c(.86,[x,y,-522],[x+8,y-23-i%6*9,-559],17,2)}
if(frozen&&k!==6){let r=[0,435,147,212,165,165,0,194,206][k],top=[0,838,170,185,-85,-85,0,-60,0][k];for(let i=0;i<82;i++){let a=i*2.4,y=top-(i*31%(k===2?95:362)),x=Math.sin(a)*r,z=Math.cos(a)*r*(k===1?.82:1);if(k===2&&z<0&&(y<121||Math.abs(x)<101))continue;let v=11+i*23%35;c(.93,[x,y,z],[x+Math.sin(a)*v,y-(i%4?47:157),z+Math.cos(a)*v],v,2)}}
if(blue||anime||duel||army){
 if(k===1){for(let s of [-1,1])c(S,[s*90,908,-181],[s*378,970,0],103,167);o(D,0,959,0,204,164,201);c(S,[0,866,0],[0,931,0],265,241);o(S,0,487,0,505,462,351);o(S,0,46,0,359,202,241);for(let y=119;y<334;y+=41)c(D,[0,y,0],[0,y+34,0],329)
 for(let s of [-1,1]){g.save();g.scale(s,1,1);o(S,200,647,0,332,275,376);if(!blue)face(S,[[18,755],[274,829],[461,685],[389,431],[96,371],[12,593]],-353,87);tube(D,[[0,781,-399],[255,824,-399],[421,701,-399]],9);for(let y=312;y<835;y+=67)disc(L,347,y,-393,11,13);b(S,204,567,283,195,302,97,46);for(let i=0;i<7;i++)b(D,204,502+i*35,382,112,8,7,3);g.restore()}
 if(blue||duel){for(let [a,r,z] of [[D,197,-418],[blue?1:L,166,-445],[duel?1:S,139,-468]])face(a,[[-r,614+r*.6],[r,614+r*.6],[32,614-r],[-32,614-r]],z,23);if(blue){c(D,[-412,822,83],[-470,1356,85],10);o(L,-470,1356,85,17,17,17)}}
 if(anime){face(D,[[-78,862],[0,1156],[78,862]],206,210);disc(D,0,514,-398,158,45);disc(1,0,514,-446,117,43)}
 if(army){for(let x of [-226,226]){disc(D,x,424,-404,116,61);disc(L,x,424,-465,91,19);disc(1,x,424,-484,78,8)}for(let y=491;y<713;y+=51)b(D,0,y,-422,94,10,18,4)
 function stamp(str,x,y,z){let glyph={P:'75574',T:'72222',S:'74717','-':'00700',A:'25755',0:'75557',6:'74757'};for(let a of str){for(let j=0;j<5;j++)for(let i=0;i<3;i++)if(+glyph[a][j]&(4>>i))b(.86,x-i*12,y-j*12,z,6,6,3,1);x-=49}}b(S,0,776,-419,200,48,16,7);stamp('PTS-A06',159,801,-437);stamp('A06',271,643,391)}return}
 if(k===2){let w=army?135:160;o(S,0,32,0,w,192,w);c(S,[0,-146,0],[0,58,0],w*.84,w);b(blue?D:S,0,-45,-106,w*.79,103,73,47);b(D,0,13,-170,131,33,22,16);if(duel)b(1,0,14,-193,118,19,7,6);else for(let s of [-1,1]){g.save();g.rotate(0,0,s*.18);b(1,61*s,3,-195,49,10,5,3);g.restore()}for(let i=-3;i<4;i++)b(blue?L:D,i*17,-95,-180,6,16,6,3);return}
 if(k===3){o(S,0,89,0,249,196,253);if(duel)face(S,[[-258,90],[-145,265],[95,279],[251,101],[154,-68],[-83,-44]],-181,122);if(anime)for(let i=-2;i<=2;i++)disc(D,i*51,117,-247,16,12)}
 if(k===8){for(let i=0;i<5;i++)c(blue?L:D,[0,-486-i*27,0],[0,-466-i*27,0],229);if(duel)for(let i=0;i<8;i++)b(D,0,-709,187-i*73,209,13,25,6)}
 if(army&&(k===4||k===5)){for(let x of [-71,71]){c(D,[x,-150,-145],[x,-487,-145],55);c(L,[x,-485,-145],[x,-521,-145],57);c(D,[x,-521,-145],[x,-525,-145],39)}}}

if(k===1){o(D,0,997,0,192,205,183);o(D,0,420,0,456,541,315);o(S,0,70,0,349,219,260);for(let i=0;i<4;i++)c(i%2?D:L,[0,142+i*28,0],[0,165+i*28,0],344-i*8);b(D,0,577,280,339,307,121,62)
for(let s of [-1,1]){g.save();g.scale(s,1,1);o(S,218,579,-83,270,339,288);g.save();g.translate(0,0,-316);g.rotate(0,.29,0);plate(S,[[23,838],[355,820],[472,685],[430,386],[352,324],[154,422],[40,718]],126);g.restore();c(L,[260,789,80],[546,1024,48],29);c(D,[546,1024,48],[710,824,30],54);o(L,546,1024,48,56,57,57);c(S,[62,883,-234],[383,966,-72],92,141);c(D,[s*0+236,366,310],[236,815,310],122);for(let i=0;i<7;i++)b(L,213,500+i*32,435,92,7,10,4);for(let y of [390,742])disc(D,321,y,-338,19,55);g.restore()}
for(let [r,z,a] of [[237,304,D],[211,395,S],[167,425,L],[149,442,D],[121,453,1]])disc(a,0,583,-z,r,94);for(let i=0;i<12;i++)disc(L,190*Math.sin(i*.524),583+190*Math.cos(i*.524),-512,12,18)}
if(k===2){
 // Crown, separate visor band and tapering jaw. Project inlays onto curved face.
 const rows=[[-168,81,149],[-140,103,159],[-98,136,168],[-79,146,171],[0,146,179],[4,146,177],[87,145,172],[126,140,166],[156,128,154],[187,104,130],[208,73,94],[220,41,56],[224,1,2]]
 function point(x,y,d=0){let i=Math.max(1,rows.findIndex(a=>a[0]>=y)),[h,w,z]=rows[i-1],[H,W,Z]=rows[i],f=(y-h)/(H-h),u=x/(w+(W-w)*f);return [x,y,-(z+(Z-z)*f)*Math.sqrt(Math.max(0,1-u*u))-d]}
 function ring(i,j){let [y,w,z]=rows[i],a=j*Math.PI/24;return [w*Math.sin(a),y,-z*Math.cos(a)]}
 for(let i=1;i<rows.length;i++){mat(i===5?D:S);for(let j=0;j<48;j++)g.quad(ring(i-1,j),ring(i,j),ring(i,j+1),ring(i-1,j+1))}
 for(let s of [-1,1]){function band(a,l,r,b,B,t,T,d){mat(a);let edge=(i,v)=>point(s*(l+(r-l)*i),v?t+(T-t)*i:b+(B-b)*i,d);for(let j=0;j<12;j++){let u=j/12,v=(j+1)/12;g.quad(edge(u,0),edge(v,0),edge(v,1),edge(u,1))}}
 band(D,33,123,6,26,52,91,3);band(.54,36,120,9,28,50,87,5);band(.23,39,117,12,31,47,83,7);band(1,44,101,20,35,38,61,9)
 band(.31,78,139,-165,-80,-110,-21,4);band(.51,79,134,-163,-78,-157,-73,7)
 band(D,0,24,-114,-114,-94,-94,4);band(D,39,70,-114,-114,-94,-100,4);band(.59,0,24,-116,-116,-113,-113,6);band(.59,39,70,-116,-116,-113,-113,6)
 band(.28,35,39,203,202,216,215,5);c(D,[133*s,0,0],[150*s,0,0],56)
 }}
if(k===3&&cut&&!frozen){o(D,0,0,0,193,210,186);c(S,[0,-346,0],[0,3,0],142,185);o(D,0,-374,0,162,131,151);return}
if(k===3){o(D,0,0,0,210,210,201);c(S,[0,-337,0],[0,8,0],148,178);o(S,0,82,0,233,175,221);b(S,0,76,-141,165,124,77,44);for(let x=-2;x<=2;x++)for(let i=-1;i<=1;i++)disc(D,x*54,72+i*53,-216,18,6);for(let s of [-1,1]){c(L,[s*126,-353,105],[s*161,-48,105],33);c(D,[s*148,-195,105],[s*161,-48,105],50)}o(D,0,-374,0,162,131,151)}
if(k===4||k===5){c(D,[0,-472,0],[0,0,0],123,135);c(S,[0,-392,0],[0,-87,0],149,189);b(S,0,-506,0,128,105,110,33);for(let i=-2;i<2;i++){b(L,i*57+29,-601,-26,25,68,55);b(D,i*57+29,-647,-70,23,31,49)}for(let i=0;i<7;i++)b(D,0,-126-32*i,-175+i*4,81,8,12,6);if(k===5){b(D,-158,-210,0,83,203,138);for(let z of [-82,0,82]){c(L,[-184,-430,z],[-184,-92,z],36);c(S,[-184,-501,z],[-184,-430,z],4,37)}}}
if(k===6){for(let i=0;i<6;i++){let x=65*Math.cos(i*1.047),z=65*Math.sin(i*1.047);c(L,[x,0,z],[x,-656,z],24);c(D,[x,-657,z],[x,-661,z],17)}for(let y of [-580,-327,-180])c(D,[0,y,0],[0,y+57,0],101)}
if(k===7){c(D,[0,0,0],[0,-540,0],182,138);o(S,0,-214,0,211,266,209);for(let s of [-1,1])c(L,[139*s,-106,116],[139*s,-522,116],32)}
if(k===8){o(D,0,0,0,199,193,181);disc(L,0,0,-141,106,79);c(S,[0,-628,0],[0,-100,0],224,164);b(S,0,-326,-135,143,241,85,61);c(L,[0,-520,189],[0,-138,165],49);b(D,0,-631,-50,205,88,301,42);for(let x of [-1,1])b(S,x*101,-639,-243,94,77,146,36);c(D,[0,-517,196],[0,-698,196],92,123)}
if(k===9)c(1,[0,0,0],[0,-530,0],105,18);if(k===10)o(1,0,0,0,200,200,180);if(k===11)c(.77,[0,0,0],[65,0,0],15);if(k===12)c(1,[0,0,0],[0,0,930],10);if(k===13){for(let i=0;i<8;i++){g.rotate(0,.785,0);mat(D);g.tube([[0,0,0],[153,0,-1100],[-92,0,-1640],[233,0,-3069]],[32,21,13,1],5)}}
},undefined,undefined,l)}
