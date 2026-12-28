import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true
export const surfaces={paper:'cdn/texture-canvas.png.pbr.json',felt:'cdn/texture-fabric.png.pbr.json',rock:'cdn/texture-stone.png.pbr.json'}
const tag=new OffscreenCanvas(768,256), ink=tag.getContext('2d')
ink.fillStyle='#f7efdc';ink.fillRect(0,0,768,256);ink.fillStyle='#221c1c';ink.font='bold 124px Arial';ink.textAlign='center';ink.fillText('Studiobregón',384,166,718);ink.fillStyle='#8a4136';ink.fillRect(65,196,638,5)
export const textures={studioTag:{source:tag}}
export const shader=material(surfaces,textures,0,{recolor:Object.keys(surfaces),normalScale:.32})
const {sin:S,cos:C}=Math
export function mesh(m,l,t){build(m,g=>{let i=t.effigy,n=3,R=()=>((n=n*16807%2147483647)/2147483647),b=(c,p,r)=>g.color(c).sphere(p,r,18),line=(c,p,r)=>g.color(c).tube(p,r,9),skin='#975041',black='#17151a'
function drape(rows,f){g.parametric((u,v)=>{let a=u*6.2831853,k=v*(rows.length-1),j=Math.min(rows.length-2,Math.floor(k)),[y,w,d,z]=rows[j].map((x,h)=>x+(rows[j+1][h]-x)*(k-j)),r=1+f*(S(15*a+v)+.52*C(23*a-v*3)+.35*S(8*a+4*v));return [w*S(a)*r,y,d*C(a)*r+z]},96,40)}
g.surface('felt',.38).color(black).roughness(.94)
if(i===1){drape([[.51,.36,.31,0],[.84,.427,.36,0],[1.74,.55,.37,0],[2.42,.682,.372,0],[2.58,.64,.31,0],[2.7,.26,.24,0],[2.71,0,0,0]],.045);g.save().translate(0,1.787,-.427).rotate(0,0,.055)
for(let side of [-1,1]){let x=.112*side;line('#423835',[[x,.038,0],[side*.19,.386,.01],[side*.25,.7,.044],[side*.246,.844,.21]],.005);b('#69584a',[x,.044,-.009],.006)}
g.surface(null).color('#c8bba2').box([-.146,-.05,-.004],[.146,.05,.014],.003);g.color('#ffffff').texture('studioTag').quad([.144,.048,-.005,0,0],[-.144,.048,-.005,1,0],[-.144,-.048,-.005,1,1],[.144,-.048,-.005,0,1]);g.restore();g.color('#393338');drape([[.056,.349,.331,0],[.15,.345,.32,0],[.67,.29,.3,0]],.035)}
if(i===2){g.surface('paper',.59).color(skin).roughness(.72);drape([[-.43,.05,.12,-.11],[-.32,.192,.211,-.068],[-.08,.254,.238,-.021],[.125,.262,.238,0],[.31,.223,.206,0],[.416,.097,.11,0],[.433,0,0,0]],.009)
for(let s of [-1,1]){g.save().translate(.124*s,.077-.017*s,-.211).rotate(0,-s*.36,-s*.19);b('#78392e',[0,0,0],[.113,.084,.043]);g.surface(null).roughness(.085);b('#251816',[0,0,-.026],[.085,.058,.05]);b('#0c090b',[-s*.013,-.009,-.056],.041);b('#fff2da',[.005,.004,-.096],.008);g.surface('paper',.55).roughness(.76);for(let h of [-1,1]){let path=[];for(let k=-9;k<=9;k++){let a=k/9,r=1-a*a;path.push([a*.099,h*.05*r-.006,-.036-r*.026]);if(h>0)line('#32201e',[[a*.091,.047*r,-.063],[a*.105,.071*r+.008,-.077]],.0025)}line(h>0?'#8d4839':'#ba6951',path,.014);if(h<0)line('#994d3b',path.map(([x,y,z])=>[x,y-.041,z+.035]),.011)}line(black,[[-.1*s,.103,-.014],[-.036*s,.131,-.023],[.053*s,.128,-.011],[.113*s,.092,.014]],[.018,.019,.016,.004]);g.restore()}
g.color('#a05543');drape([[-.152,.025,.03,-.32],[-.119,.059,.076,-.31],[-.064,.044,.065,-.282],[.14,.034,.022,-.219]],.008);for(let s of [-1,1]){b(skin,[s*.056,-.132,-.299],[.049,.036,.049]);b('#491f1a',[s*.048,-.148,-.338],[.026,.013,.011])}b('#351518',[0,-.276,-.294],[.129,.06,.028]);for(let s of [-1,1])line(s<0?'#bb514f':'#882d33',[[-.13,-.265,-.277],[-.067,-.273+s*.042,-.31],[0,-.278+s*.042,-.324],[.074,-.28+s*.039,-.31],[.13,-.28,-.28]],[.008,.025,.031,.022,.008]);g.surface('felt',.25);b(black,[0,.13,.077],[.29,.321,.241]);for(let s of [-1,1])for(let k=0;k<14;k++)line('#181418',[[0,-.158-R()*.044,-.359],[s*.09,-.19-R()*.045,-.343],[s*.174,-.31+R()*.076,-.292]],[.018,.028,.008])}
if(i===2){
// Torn ribbons follow the skull across the part, then fall beside the cheeks.
g.surface('felt',.21).roughness(.97)
for(let side of [-1,1])for(let k=0;k<84;k++){
 let theta=-.92+2.53*(k%28)/27+.045*R(), r=.283+.018*Math.floor(k/28)+.013*R(), w=.015+.021*R(),end=.25+.28*R(),phase=R()*6.28
 g.color(['#100f13','#19181b','#252327','#151517','#1f1e21'][k%5]);g.parametric((u,v)=>{
 let q=u*2-1,t=Math.min(1,v/.5),a=t*1.57,f=Math.max(0,2*v-1),d=r*S(a)+.006*C(q*4)+.008*S(17*v+phase)+.048*f,edge=q*w*(1-.6*f),z=.012+.047*Math.max(0,S(theta))
 return [side*(C(theta)*d-edge*S(theta))-.016*(1-t),.11+(.336+.021*S(k*8.12))*C(a)-end*f+.011*q*f,z+S(theta)*d+edge*C(theta)-.046*(1-t)]
 },4,19)
}}
if(i===3){for(let k=0;k<310;k++){let a=k*2.4,h=k<170,x=.284*S(a),z=.274*C(a),y=h?.38-.28*R():-.175-R()*.105;if(h&&C(a)<-.61)continue;if(!h&&C(a)<-.85)y=-.37;let end=h?-.36-R()*.24:-.611-.24*R()+.13*Math.abs(x),w=.013+.019*R();g.color(['#121115','#1c191d','#232025'][k%3]);g.parametric((u,v)=>[x*(h?.74+.61*Math.sqrt(v):1-.26*v)+w*(u*2-1)+.009*S(v*12+a),y+(end-y)*v,z*(h?.69+.55*Math.sqrt(v):1.29)+.011*C(u*5+v*19+a)+.022*S(a*87)],4,11)}}
if(i===4||i===5){let s=i===4?-1:1;g.parametric((u,v)=>{let a=u*6.283185,r=(.23+.048*S(v*5))*(1+.053*S(a*13+v));return [s*(.063+.651*v+r*C(a)*C(v*3)),.07-.68*S(2.66*v)+r*C(a)*S(v*3),-.59*v+r*S(a)]},58,41)}
if(i===6||i===7){let s=i===6?-1:1;g.surface(null).roughness(.72);for(let j=-2;j<=2;j++){let X=.73-.057*j*j,Y=.12+j*.224;line('#48502c',[[0,0,0],[s*.26,.11,0],[s*X,Y,-.1]], [.092,.055,.017]);for(let k=0;k<52;k++){let v=R(),x=X*v*s+.056*(R()-.5),y=Y*v+.053*(R()-.5),z=-v*.1+.21*(R()-.5);g.save().translate(x,y,z).rotate(R()*2,R()*3,R()*6);g.color(k%2?'#46502b':'#637438').sphere([0,0,0],[.024,.071,.01],7);if(k%3===0){g.color(['#da3248','#f5bd38','#656196','#bd81ad','#e5d2aa'][Math.floor(R()*5)]);for(let h=0;h<6;h++){g.rotate(0,0,1.047).sphere([0,.026,-.019],[.018,.03,.012],7)}g.color('#b98936').sphere([0,0,-.029],.023,7)}g.restore()}}}
if(i===8)g.surface(null).metalness(.68).roughness(.42).color('#645f55').cylinder([-.04,0,0],[.04,0,0],.081,.081,18)
if(i===9){g.surface('rock',2).color('#dad4c4').box([-6,0,-2],[6,.8,2],.06);g.color('#3c3939').box([-6,-.26,-2],[6,.05,2]);for(let j=-6;j<=6;j++)line('#635c54',[[j,.8,1.8],[j,1.8+.22*S(j),1.83]],.046);line('#454447',Array.from({length:13},(_,k)=>[k-6,1.8+.22*S(k-6),1.83]),.064);g.surface(null).roughness(.4);for(let j of [-1,1]){g.save().translate(j*1.76,j<0?.42:.94,2.16).rotate(0,0,j<0?-.69:0);line('#ba2026',Array.from({length:26},(_,k)=>[.63*C(.52+k*.21),.63*S(.52+k*.21),0]),.155);if(j<0)line('#ba2026',[[.57,.31,0],[.57,-.66,0]],.149);g.restore()}for(let s of [-1,1])line('#ba2026',[[0,.34,2.17],[0,1.25,2.17],[s*.36,1.56,2.17],[s*.71,1.32,2.17],[s*.71,.34,2.17]],.15)}
if(i===10){g.surface('rock',.54).color('#bba585').box([-.32,-.16,-.21],[.32,.15,.24],.035);line('#403838',[[-.4,.25,0],[.14,.13,0],[.29,-.32,0]],.034);for(let j=0;j<6;j++)line('#435426',[[-.29,.19,j*.04],[.23,.18,-.25],[.32,-.4,R()*.3]],.013)}
if(i===11||i===12)g.surface(null).color(i===11?'#c43847':'#bbe2e8').sphere([0,0,0],[.046,.009,.067],7)
if(i===13)g.color('#615442').box([-.036,0,-.28],[.036,.003,.28]);if(i===14)for(let j=0;j<13;j++)line('#322e29',Array.from({length:10},(_,k)=>[S(j*2.4)*k*.5+.18*R(),0,C(j*2.4)*k*.5+.18*R()]),.017)
})}
