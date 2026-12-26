import {patina} from './patina'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true
export const surfaces={vein007:'cdn/texture-white-marble-with-fine-grey-gold-veins.png.pbr.json',mason007:'cdn/texture-warm-creamy-gold-limestone-cobblestone.png.pbr.json',cloth007:'cdn/texture-fabric.png.pbr.json',oak007:'cdn/texture-walnut.png.pbr.json',gold007:'cdn/texture-brass.png.pbr.json'}
export const shader=material(surfaces,{},0,{fragment:patina(.069,.14),recolor:['vein007','mason007','cloth007','oak007','gold007'],vertex:`if(royale(k)==2. && v.at.y>.75 && v.at.x*v.at.x+v.at.z*v.at.z>2.6){c.at.y+=.055*sin(camera.time*4.+v.at.x*5.+v.at.z*3.);}`})
export function mesh(m,l,t){build(m,g=>{
 const near=l<2,id=t.royale,pi=Math.PI,T=2*pi,{sin,cos}=Math,S=[-1,1],w='#fff1d2',iv='#e2c198',sl='#193649',gold='#efb34c',red='#731227',blue='#28475a',aqua='#64dcdf',blk='#151823',jade='#086e58',lit='#ffe3a4',wood='#6d2c24'
 function paint(c,e=0){let ore=c===gold;g.color(c).surface(ore?'gold007':c===w?'vein007':c===iv?'mason007':c===red||c===jade?'cloth007':c===wood?'oak007':null,c===w?3.4:2).roughness(ore?.22:c===blue||c===aqua?.13:c===w?.34:.69).metalness(ore?.74:c===blue?.48:0).emissive(c,e)}
 function b(c,x,y,z,X,Y,Z,r=0,e=0){paint(c,e);g.box([x-X/2,y,z-Z/2],[x+X/2,y+Y,z+Z/2],r)}
 function p(c,x,y,z,r,h,r2=r,n=18,e=0){paint(c,e);g.cylinder([x,y,z],[x,y+h,z],r,r2,n)}
 function ball(c,x,y,z,r,e=0){paint(c,e);g.sphere([x,y,z],r,12)}
 function rod(c,A,B,r,e=0){paint(c,e);g.cylinder(A,B,r,r,7)}
 function ring(c,x,y,z,r,s,e=0){paint(c,e);g.torus([x,y,z],[0,1,0],r,s,36)}
 function arch(x,y,z,r,h){let a=[];for(let j=0;j<=22;j++){let u=pi*j/22;a.push([x+r*cos(u),y+h+r*sin(u),z])}paint(w);g.tube(a,.185,7);for(let s of S)b(w,x+s*r,y,z,.37,h,.38);b(gold,x,y+h+r-.25,z,.46,.64,.46,.03)}
 function pillar(x,z,h){p(w,x,.12,z,.54,h-.65,.4);for(let [r,y,k] of [[.84,.03,.31],[.73,.33,.21],[.58,.54,.22],[.5,h-.72,.17],[.61,h-.56,.21],[.78,h-.35,.32]])p(y===.54||y===h-.56?gold:iv,x,y,z,r,k);b(w,x,h-.1,z,1.62,.25,1.62,.04)}
 function dome(x,y,z,r){p(w,x,y,z,r,.85);p(sl,x,y+.85,z,r*1.05,.48);ball('#247274',x,y+.96,z,[r,r*1.13,r]);for(let i=0;i<14;i++){let a=i*T/14,A=[];for(let k=0;k<=10;k++){let f=pi*k/20;A.push([x+r*1.006*cos(f)*sin(a),y+.96+r*1.14*sin(f),z+r*1.006*cos(f)*cos(a)])}paint(gold);g.tube(A,.079,5)}p(gold,x,y+1+r*1.13,z,.48,2.4,.035);ball(gold,x,y+2+r*1.13,z,.4)}
 if(id===0){
 if(near)for(let s of S){
 for(let j=0;j<6;j++){let x=s*(19+j*10),z=11;p(blk,x,.05,z,.23,.28);p(blk,x,.3,z,.137,3.42,.073);for(let h of [.42,.63,3.34,3.78])p(gold,x,h,z,.145,.075);p(blk,x,3.78,z,.17,.24,.32);p(lit,x,4,z,.227,.59,.3,6,2);p(blk,x,4.59,z,.39,.37,.045,6);ball(gold,x,5,z,.068);for(let a=0;a<6;a++){let t=a*T/6;rod(blk,[x+.227*sin(t),4,z+.227*cos(t)],[x+.305*sin(t),4.59,z+.305*cos(t)],.025)}
 if(j===0)continue;let u=x-4*s;p(gold,u,0,6,.11,.85);p(w,u,.84,6,.72,.09);p(wood,u,.9,6,.045,2.1);p(j%2?jade:red,u,2.47,6,1.97,.59,.07,10);for(let a of S){p(wood,u+a*1.17,.04,6,.069,.46);p(red,u+a*1.17,.49,6,.36,.11);b(wood,u+a*1.47,.48,6,.1,.61,.59,.046)}for(let a of S){p(w,u+a*.31,.93,6,.119,.029);p(w,u+a*.31,.95,6,.068,.102,.08);p(wood,u+a*.31,1.052,6,.062,.005)} }
 for(let k=-3;k<=3;k++){let x=8*s+k*.86;b(gold,x,1,-6.64,.052,3.77+Math.sqrt(10.4-k*k*.74),.09);if(Math.abs(k)>1)for(let a=0;a<3;a++)p(a===1?red:'#771324',x+.2*(a-1),1,-6.52,.127,3.38,.101,8)}
 for(let h of [1.4,4.71])b(gold,s*8,h,-6.46,6.48,.08,.13);b(w,s*8,.53,-6.46,6.7,.49,.91,.07)
 for(let j=0;j<7;j++)ball(lit,8*s+.38*(j-3),3.94-.18*Math.abs(j-3),-6.31,[.055,.21,.055],1.05)
 let X=s*4.4;b(wood,X,.06,3,1.04,1.12,.65,.04);b(gold,X,1.14,3,1.11,.06,.72,.016);b(red,X,.2,3.326,.81,.83,.032);p(gold,X,.4,3.35,.06,.46);b(w,X,1.2,3,.56,.04,.38);p(gold,X+.37,1.19,3,.087,.1,.024)
 for(let j=0;j<8;j++){let x=s*(15+j*5.45);for(let y of [1.36,8.71]){for(let k of S){for(let u=0;u<4;u++)p(u%2?red:'#78152a',x+k*(1.16+u*.126),y+.07,-11.39,.092,3.63,.077,7);b(gold,x+1.42*k,y+1.74,-11.3,.52,.12,.19)}for(let u=-2;u<3;u++)ball(lit,x+u*.26,y+3.31-.23*Math.abs(u),-11.29,[.05,.16,.06],1.4)}}
 for(let j=0;j<5;j++){let y=1+j*.83;b(gold,s*3.03,y,-8,.084,.066,2.7)}b(gold,s*3.02,1,-6.83,.093,1.15,.099)
 for(let j=0;j<3;j++)b(w,s*8,.06,-4.56-j*.43,6,.14*(1+j),.46,.036)
 }
 // South front. Axial ballroom with twin conservatories, mansards and lanterns.
 b(w,0,-.17,-21,171,.21,118);for(let x=-78;x<=78;x+=6)b(iv,x,.04,-1,.085,.016,46)
 for(let z=-6;z<20;z+=5)b(iv,0,.04,z,152,.016,.076)
 for(let s of S){b(iv,s*34,0,-31,44,17,38,.22);b(w,s*34,0,-11.8,44,1.18,.89);b(w,s*34,8.2,-11.8,44,.56,1);b(w,s*34,16.45,-31,45,1.1,39,.21);b(sl,s*34,17.4,-31,43,4,36,.38);b(gold,s*34,21.18,-31,43,.32,36);b(w,s*34,21.53,-31,42,.34,35)
 for(let j=0;j<8;j++){let x=s*(15+j*5.45);for(let f=0;f<2;f++){let y=f*7.35+1.36;b(blue,x,y,-11.82,3.5,5.43,.56);arch(x,y,-11.43,1.79,3.71);for(let k of [-1,0,1])b(gold,x+k*1.01,y,-11.47,.074,5.14,.088);for(let k of [1.25,3.71])b(gold,x,y+k,-11.42,3.45,.085,.09);b(w,x,y-.31,-11.4,4,.32,1.1,.04);if(f){b(w,x,y+.81,-10.87,4,.16,.24);for(let h=-4;h<=4;h++)p(w,x+h*.43,y,-10.87,.07,.9)}}pillar(x-2.67*s,-11.13,8.2);b(red,x,6.76,-10.72,4.42,.29,2.1,.06);b(red,x,6.36,-9.74,4.39,.44,.19);b(w,x,17.7,-12.55,2.46,2.41,1.34,.18);b(blue,x,17.9,-11.85,1.71,1.85,.18);p(gold,x,20.04,-12.38,.8,.7,.01)}
 b(iv,s*48,0,-17,13,22,16,.35);b(blue,s*48,2,-8.93,8,14,.32);arch(s*48,2,-8.61,4,10);for(let j of [-1,1])pillar(s*48+j*5,-8.4,18);for(let y of [1,17,18,21])b(w,s*48,y,-17,14,.62,17,.1);dome(s*48,22,-17,6.9)
 b(iv,8*s,0,-9,9,9,4);b(blue,8*s,1,-6.91,6.48,6.7,.2);arch(8*s,1,-6.67,3.25,3.74);for(let x of [4.2,11.85])pillar(s*x,-6.2,9.8);for(let x of [3.47,10.94]){b(gold,s*x,0,-6.29,.24,9,.31);ball(lit,s*x,3.9,-5.84,.38,2)}
 b(gold,s*3.24,.07,-8,.25,5,3);b(blue,s*3.24,.18,-8,.28,4.68,2.69);b(iv,s*12,0,-29,.75,11,40)
 for(let i=0;i<5;i++){let x=s*(15+i*9);b(w,x,.04,2,6.3,.57,3,.11);b('#245137',x,.49,2,6,1,2.6,.24);for(let h=0;h<15;h++)ball(h%2?red:'#ff8085',x-2.5+(h*67%17)*.3,1.58,1+.12*(h*7%16),.19)}
 }
 b(iv,0,9,-25,26,12,37);b(w,0,9,-7,28,1.36,5,.18);b(w,0,20,-25,28,.95,39,.12);b(sl,0,21,-25,26,2,37);dome(0,22,-19,9.1)
 for(let i=-2;i<=2;i++){let x=i*4.86;if(near){for(let s of S)for(let j=0;j<4;j++)p(j%2?red:'#511320',x+s*(1.11+j*.133),11.12,-5.98,.099,5.61,.13,7);for(let h of [12.1,16.7])b(gold,x,h,-5.81,3.68,.092,.17);for(let u=-2;u<=2;u++)ball(lit,x+.25*u,15.14-.23*Math.abs(u),-5.72,[.07,.17,.06],1.13)}b(blue,x,11,-6.36,3.71,7.76,.35);arch(x,11,-6.04,1.9,5.8);b(gold,x,11,-5.99,.09,7.52,.12);b(w,x,15.8,-6.07,3.9,.12,.19)}
 b(blk,0,7.61,-5.39,20,2.2,1.24,.12);for(let y of [7.67,9.68])b(gold,0,y,-4.7,20,.121,.13,.02,.32)
 b(red,0,5.47,-4.4,8,.37,6.2,.08);b(gold,0,5.26,-1.41,8.1,.25,.2,.03);for(let i=-9;i<=9;i++)ball(lit,i*.41,5.29,-1.29,.08,3)
 b(red,0,.051,-7,4.33,.025,30);for(let s of S){b(gold,2*s,.08,-7,.055,.021,30);for(let j=0;j<6;j++){p(gold,2.77*s,0,5-j*2,.17,1,.056);ball(gold,2.77*s,1,5-j*2,.11);if(j<5){paint(red);g.tube([[2.77*s,.94,5-j*2],[2.77*s,.72,4-j*2],[2.77*s,.94,3-j*2]],.055,8)}}}
 b(iv,0,0,-42,24,11,1);b(blk,0,8.95,-25,25,.11,34)
 // Hotel on the western terrace
 for(let s of S){b(iv,s*77,0,-42,32,28,43,.45);for(let y=0;y<6;y++){b(w,s*77,y*4.5,-20,32,.52,2);for(let j=-3;j<=3;j++){b(blue,s*77+j*4.31,.7+y*4.5,-20.4,3.12,3.25,.4);b(gold,s*77+j*4.31,1.6+y*4.5,-19.13,3.85,.1,.1)}}b(sl,s*77,27.7,-42,33,2,44,.2);dome(s*77,29.7,-46,8)}
 // fountain apron, circular drive
 p(sl,0,.067,24,18,.05,18,72);p(w,0,.12,24,9,.1,9,72);ring(gold,0,.215,24,8.85,.075);for(let s of S)for(let j=0;j<7;j++){let x=s*(23+j*8);p('#fff1d2',x,.045,15,1.64,.85,1.33);ball('#256735',x,1.7,15,1.45)}return}
 if(id===1){
 for(let j=-4;j<=4;j++){let x=j*2.49;b(wood,x,.15,-41.36,2.43,8.71,.26);b(gold,x,1.34,-41.18,2.35,.059,.17);for(let s of S){b(gold,x+s*1.06,1.32,-41.18,.059,5.8,.17);b(wood,x+s*.99,1.44,-41.17,.085,5.6,.15)}b(gold,x,7.08,-41.18,2.35,.059,.17);b(j%2?jade:red,x,1.53,-41.18,1.77,5.4,.036);ball(lit,x,4.3,-40.91,[.22,.63,.22],1.7);p(gold,x,3,-40.91,.085,1.13);b(gold,x,3,-41,.48,.1,.62)}
 b(wood,0,.025,-25,23.9,.07,32);b(red,0,.1,-25,20,.04,31);for(let s of S){for(let j=0;j<30;j++){let z=-10-j;g.save().translate(8.89*s,.142,z).rotate(0,.785,0);b(gold,0,0,0,.38,.007,.38);b(red,0,.007,0,.28,.004,.28);g.restore()}for(let k=0;k<5;k++){let z=-15-k*6;for(let j=0;j<3;j++)b(wood,s*11.49,.16+j*.41,z,.44,.39,3.25,.028);b(gold,s*11.22,1.37,z,.28,.052,3.4);for(let j=-2;j<=2;j++)b(wood,s*11.43,1.44,z+.61*j,.29,6.91,.083)}}for(let s of S){b(gold,s*9.3,.15,-25,.085,.015,31);for(let z=-12;z>=-39;z-=6){pillar(s*10.6,z,8.96);b(red,s*11.44,.12,z,1,8,2.61,.25);b(gold,s*11.04,4,z,.5,.37,2.71,.1)}}
 for(let z of [-14,-26,-36]){p(gold,0,6.71,z,.08,2.23);for(let k=1;k<=3;k++){ring(gold,0,5.21+k*.47,z,k*.54,.085);for(let j=0;j<k*10;j++){let a=T*j/(k*10);ball(lit,k*.54*sin(a),5+k*.47,z+k*.54*cos(a),[.085,.33,.085],3)}}}
 for(let [x,z] of [[-4,-16],[-4,-26],[4,-30],[0,-36]]){p(wood,x,.12,z,.72,.78);ball(wood,x,.92,z,[2.44,.2,1.36]);ball(jade,x,1.02,z,[2.27,.129,1.21]);for(let j=0;j<7;j++){let a=T*j/7,U=x+3.08*cos(a),V=z+2.01*sin(a);p(gold,U,.14,V,.1,.48);p(red,U,.61,V,.46,.19);ball(red,U+.31*cos(a),1,V+.31*sin(a),[.39,.48,.21]);p(j%2?red:w,x+1.6*cos(a),1.13,z+.77*sin(a),.068,.036*(j+1));b(w,x+1.27*cos(a),1.15,z+.58*sin(a),.12,.018,.2)}}
 b(wood,6.9,.12,-17,2.6,1,11,.06);b(w,6.9,1.12,-17,2.82,.14,11.38,.06);b(blk,11.32,.1,-17,.67,5,11);for(let i=1;i<=4;i++){b(gold,10.88,i,-17,1,.12,11);for(let j=0;j<24;j++){let z=-22+j*.42,c=[jade,gold,blue,red][(j*i)%4];p(c,10.73,i+.13,z,.105,.38,.1,9,.32);p(c,10.73,i+.51,z,.1,.25,.033,9,.32)}}for(let j=0;j<5;j++){p(gold,5,.12,-14-j*1.65,.15,.68);p(red,5,.8,-14-j*1.65,.41,.16)}return}
 if(id===2){p(w,0,.18,0,7,.54,7,64);p('#269db1',0,.68,0,6.86,.05,6.86,64,.32);ring(iv,0,.71,0,6.9,.18);p(iv,0,.4,0,1.9,3,.55);for(let j of [1,2]){p(w,0,1.65*j,0,.68,.5,3.5/j,38);ring(gold,0,1.65*j+.5,0,3.5/j,.087)}ball(gold,0,4.64,0,.68);for(let j=0;j<32;j++){let a=T*j/32,A=[];for(let i=0;i<=14;i++){let t=i/14,r=6.2-t*5;A.push([r*cos(a),.77+10*t*(1-t)+1.49*t,r*sin(a)])}paint('#8bdbe7',.52);g.tube(A,.051,6)}return}
 if(id===3){p(w,0,0,0,.13,.03);p(w,0,0,0,.017,.28);p(aqua,0,.27,0,.015,.18,.16);p('#fffad0',0,.449,0,.157,.008);rod(wood,[-.12,.42,0],[.23,.58,0],.009);ball('#5c7e24',.14,.54,0,.035);return}
 if(id===4){b(blk,0,0,0,1.5,.88,.85,.07);b(sl,0,.81,0,1.62,.23,1,.06);b(aqua,0,1.05,0,1.24,.026,.66,0,1.5);for(let i=-3;i<=3;i++)b(blk,i*.154,1.08,0,.11,.02,.13);return}
 if(id===5||id===6){p(blk,0,0,0,.42,.11);p(gold,0,0,0,.066,1.3);b(blk,0,.78,0,.84,.99,.16,.074);ball(blk,0,1.95,0,.24);for(let j=0;j<3;j++)ball(j%2?w:red,0,1.3,.1+j*.017,[.32-.095*j,.32-.095*j,.043],.21);return}
 if(id===7){b(gold,0,0,0,2,4,.28,.08);b('#8cb6cf',0,.1,0,1.79,3.75,.29);for(let s of S)b(lit,s*.92,.07,0,.044,3.9,.31,0,.8);return}
 if(id===8){p(sl,0,-14,0,1.2,14);ball(gold,0,0,0,[8,8,.7]);ball('#d1e5ed',0,0,.23,[7.65,7.65,.75],.42);for(let j=-7;j<=7;j++){let r=sqrtSafe(56-j*j);rod(gold,[j,-r,1],[j,r,1],.044)}return}
 function sqrtSafe(x){return Math.sqrt(x)}
 if(id===9){rod('#ffd460',[0,0,0],[0,0,270],.18,6);return}
 if(id===10){b(wood,0,0,0,3.5,1,1.57,.07);for(let s of S)for(let k of S)p(wood,s*1.64,0,k*.64,.06,2.51);for(let j=-4;j<=4;j++){b(j%2?red:w,j*.435,2.4,0,.44,.16,2.26);b(j%2?red:w,j*.435,2.14,1.07,.44,.36,.14,.04)}for(let j=0;j<43;j++)ball([gold,red,'#74af26'][j%3],sin(j*71)*1.53,1.1+.1*cos(j),.64*cos(j*2.8),.14);return}
 if(id===11){b(wood,0,0,0,1.24,1.13,1.16,.04);for(let y of [.08,.93])b(iv,0,y,0,1.28,.11,1.21);return}
 if(id===12){p(sl,0,0,0,.14,.86);p(w,0,.85,0,.84,.09);p(gold,0,.92,0,.04,1.4);p(red,0,2.23,0,1.66,.53,.08,12);return}
 if(id===13){b(sl,0,-.39,0,7,.39,12,.11);for(let s of S){b(gold,3*s,0,0,.2,.04,12);b(lit,3.26*s,.1,0,.12,.13,11,.03,2)}return}
 if(id===14){for(let j=-5;j<=5;j++){let x=j*8,h=12+(j*73+420)%12;b(j%2?w:iv,x,-7,0,8,h+7,13);b('#b35334',x,h,0,8.6,1,13.6);for(let y=2;y<h-2;y+=3)for(let k of S)b(blue,x+k*1.56,y,6.58,1.62,2.1,.2)}return}
 if(id===15){if(near)for(let a of S){for(let j=-3;j<=3;j++){let x=4.67*a,z=j*5;p(wood,x,-3,z,.24,4.12);p(blk,x,1.1,z,.29,.13);if(j<3){paint(iv);g.tube([[x,1,z],[x,.78,z+2.5],[x,1,z+5]],.043,7)}b(blk,x,.43,z,.48,.13,.74,.04);b(gold,x,.58,z,.14,.1,.92,.04);if(j%3===0){g.save().translate(x-a*.31,.96,z).rotate(0,0,1.57);ring('#da4315',0,0,0,.39,.117);for(let k of S)b(w,.39*k,-.12,0,.23,.24,.16,.04);g.restore()}}}b(wood,0,0,0,10,.42,38);for(let j=-17;j<=17;j++)b(iv,0,.42,j,10,.014,.035);for(let j=-4;j<=4;j++)for(let s of S)p(wood,4.75*s,-11,j*4,.19,12);return}
 if(id===16){if(near){for(let a of S){for(let j=-5;j<=5;j++){let z=j*2,x=a*Math.sqrt(1-z*z/225)*3.6;rod(gold,[x,1,z],[x,2.24,z],.045);if(j<5)rod(gold,[x,2.24,z],[a*Math.sqrt(1-(z+2)**2/225)*3.6,2.24,z+2],.052);rod(blk,[x*1.16,.48,z],[x*1.16,.48,z+.24],.14);if(Math.abs(j)<3)b(w,a*2.89,2.5,z,.12,1.24,.15)}}p(w,0,4,0,1,1,.58);b(blk,0,7,0,4,.18,.33);ball(red,0,10,0,.11,2)}ball(w,0,0,0,[4.2,2,15]);b(w,0,1,0,6,2,17,.48);b(blue,0,2.51,0,5.75,1.25,12,.26);b(w,0,3.7,0,6,.37,13,.15);p(blk,0,4,0,.12,6);return}
 if(id===17){b(iv,0,0,0,51,16,40);b(blue,0,0,20,45,13,.42);b(sl,0,16,0,53,1,42);for(let j=-3;j<=3;j++)p('#dddddb',j*6,0,-32,2.67,7);return}
 if(id===18){b(blk,0,0,0,.36,.56,.21);for(let j=-2;j<=2;j++){b(w,0,.59+j*.005,0,.32,.006,.19);p(red,.25,.59,0,.075,.13)}return}
},surfaces,{},l)}
