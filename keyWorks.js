// All dimensions from the arrival court. The same plan builds the walkable volumes.
export function keyWorks(g,wall,add,f){
 const rust='oceanSteel:#ab5635',iron='#56392f',sand='oceanCast:#c8ac89',tile='#cfdbd3',black='#192431',blue='#405a76',white='+#fff3cf',red='+#fc3221',brass='#db994d',wood='oceanWood:#6b3521',rock='oceanRock:#746454',side=[-1,1],{sin,cos,PI}=Math
 function paint(c){let s=c.split(':');return g.surface(s.length>1?s[0]:null,4).color(s.pop().replace('+','')).metalness(c===brass?.75:.14).roughness(c===brass?.24:.54).emissive(c[0]=='+'?c.slice(1):'#000',c[0]=='+'?1.1:0)}
 function b(c,x,y,z,w,h,d,r=0){if(g)paint(c).box([x-w/2,y,z-d/2],[x+w/2,y+h,z+d/2],f?r:0)}
 function B(c,...a){b(c,...a);if(wall)wall(...a.slice(0,6))}
 function t(c,a,b,r,n=8){if(g)paint(c).cylinder(a,b,r,r,n)}
 function o(c,x,y,z,w,h=w,d=w){if(g)paint(c).sphere([x,y,z],[w,h,d],16)}
 function lamp(x,y,z,hue,power=165){if(add)add(x,y,z,{color:[.88,.102,hue],'light/lamp':{intensity:power*.19,range:15,castShadow:false}})}
 // Ore jetty, return conveyors and battered concrete piles
 B(sand,0,-9,126,134,1,18);B(rust,0,-8,126,106,10,6)
 for(let s of side){
 for(let j=0;j<2;j++){let x=s*(54+j*3);B(rust,x,-8,126,3,11,7)}
 if(g){g.save().translate(0,2,126+s*1.8).rotate(s*.29,0,0);b('oceanSteel:#d28056',0,0,0,114,.3,4.04);g.restore()}
 for(let x=-55;x<=55;x+=5){let z=126+s*3.45;B(sand,x,-16,z+s*4,.78,7,.87);b(iron,x,-8,z,.19,10,.22);if(x<55){for(let h of [-8,-3]){t(iron,[x,h,z],[x+5,h+5,z],.12);t(iron,[x+5,h,z],[x,h+5,z],.12)}b(brass,x+2.5,-3,z,5,.18,.22)}}
 let x=s*54
 B(sand,x,-9,94,9,1,48)
 if(g){g.save().translate(x,-4.5,52).rotate(.219,0,0);b(sand,0,-1,0,9,1,37.1);for(let k of side)b(iron,k*4.2,0,0,.25,.55,37);g.restore()}
 if(wall)wall(x,-5.48,52,9,1,37.1,.219)
 for(let z=72;z<117;z+=6)for(let k of side){B(sand,x+k*3.8,-16,z,.82,7,.8);b(iron,x+k*4,-8,z,.16,1,.16);t(iron,[x+k*4,-7,z],[x+k*4,-7,z+6],.09)}
 x=s*34;for(let i of side)for(let j of side)t(iron,[x+i*2,-8,132+j*2],[x+i*1.1,6,132+j],.32)
 B(rust,x,-8,132,3,14,2);B(rust,x,5,132,7,3,5,.14);b(black,x,6,132,7.08,1.42,5.1)
 for(let i of side){let a=x+i*1.07;t(iron,[a,7,132],[a,21,144],.21);t(iron,[a,8,130],[a,22,142],.21);for(let k=0;k<8;k++){let y=7+k*1.75,z=132+k*1.5;t(rust,[a,y,z],[a,y+2.75,z-.5],.16);t(rust,[a,y+2.75,z-.5],[a,y+1.75,z+1.5],.14)}t(black,[a,21,144],[a,7,126],.062)}t(rust,[x,21,143],[x,15,147],.8,16)
 for(let j=0;j<6;j++){let X=s*(60+j%2*2.6),Z=121+Math.floor(j/2)*3;B(blue,X,-8,Z,2.4,2.4,2.4,.1);for(let k of side)b(iron,X+k*.89,-8,Z,.12,2.45,2.48)}
 }
 // main works, corrugated ore shed front and two glazed watch stations
 B(sand,0,0,-57,84,14,1);B(iron,0,14,-32,86,.65,53)
 for(let s of side){B(sand,s*42,0,-32,1,14,50);B(rust,s*22,0,-7,40,14,.8);B(iron,s*45,0,-10,6,17,7);B(rust,s*45,17,-10,9,1,10);B(black,s*45,18,-10,8,3,9);B(sand,s*45,21,-10,10,.6,11)
 for(let j=-4;j<5;j++)b(brass,s*45+j,18,-5.4,.12,3,.18)
 for(let j=0;j<20;j++){let x=s*(2.1+j*2);b(iron,x,0,-6.5,.16,14,.2);b(black,x+s,8,-6.54,1.85,3,.16);b(brass,x+s,7.9,-6.3,2,.12,.44)}
 for(let j=0;j<6;j++){let x=s*(7+j*6),h=16+7*sin(j*2)**2;B(rock,x,0,-66,6,h,16);o(rock,x,h,-66,5,6,8);o('#365625',x,h+4,-66,5,3,7)}
 }
 B(rust,0,4,-7,4,10,.8);b(white,0,3.8,-6.3,4,.2,.5)
 // tiled intake and split side passages
 function cross(z,x,w,c){for(let s of side)B(c,x+s*(w/4+1),0,z,w/2-2,14,.5);B(c,x,4,z,4,10,.5)}
 cross(-23,0,20,tile)
 for(let s of side){B(tile,s*10,0,-15, .5,14,16);B(blue,s*13,0,-25,.6,14,4);B(blue,s*13,0,-46,.6,14,22);B(blue,s*13,4,-31,.6,10,8);B(tile,s*11.5,0,-23,3,14,.5);cross(-23,s*27.5,29,black)}
 B(tile,0,5,-15,20,.3,15);for(let z of [-10,-16,-21]){b(white,0,4.88,z,13,.1,.3);lamp(0,3.6,z,185)}
 for(let s of side){for(let j=0;j<5;j++){let z=-9-j*2.8;B('#deb779',s*6.5,0,z,5,2.25,.12);b(black,s*4,2.2,z-1.4,.22,.44,2.8);b(red,s*3.85,2.3,z-1.4,.1,.21,.62);t('#999999',[s*6,4.9,z-1],[s*6,3,z-1],.065);o('#555555',s*6,3,z-1,.36,.08,.36);if(f)for(let k=0;k<8;k++)t('#94dbe0',[s*6,3,z-1],[s*6+.47*sin(k),.15,z-1+.5*cos(k)],.012)}
 for(let j=1;j<10;j++)b('#78918e',s*9.71,j*.5,-15,.08,.016,15)}
 B('#788484',0,-.2,-32,84,.25,50)
 {for(let x=-41;x<42;x++)b('#4b555d',x,.05,-32,.018,.003,50);for(let z=-56;z<-7;z++)b('#4b555d',0,.05,z,84,.003,.018)}
 for(let s of side){for(let z of [-39,-45])b(wood,-28+s,.06,z,.24,.76,.24);for(let j=0;j<9;j++){let x=-28+s*(9.3+.16*sin(j));b(wood,x,.1,-54.3,.4,6,.36)}
 for(let z of [-38,-44,-50]){b('#832f23',s*8,3.5,z,4,1.2,.14);for(let k=-2;k<=2;k++){o(tile,s*8+k*.7,4,z+.1,.25,.25,.05);t(black,[s*8+k*.7,4,z+.16],[s*8+k*.7+.12,4.15,z+.16],.027)}}}
 o(brass,-28,1.08,-42,.59,.13,.59);for(let j=0;j<12;j++)o(j%2?'#a93219':'#ebad38',-28+.34*sin(j*4),1.23+.13*sin(j),-42+.29*cos(j*4),.116)
 // reactor, overhead rails and analog consoles
 B('#177785',0,.02,-45,11,.29,15);b('+#168ead',0,.32,-45,10.7,.02,14.7);lamp(0,3,-45,210,430)
 for(let s of side){for(let i=0;i<4;i++){let z=-36-i*5;t(blue,[s*11,0,z],[s*7,12,z],.65);B(blue,s*9,0,z,2,1.2,4,.14);B(black,s*9.7,1,z,.6,2,4);for(let k=0;k<7;k++){let Z=z-1.5+.5*k;o(tile,s*9.36,2,Z,.1,.2,.2);o(k%2?red:white,s*9.33,1.5,Z,.08);b(brass,s*8.8,1.21,Z,.45,.08,.15)}lamp(s*6,5,z,213)}B(blue,s*8,10,-42,4,1,28);b(white,s*6,9.85,-42,.18,.17,28);for(let j=0;j<12;j++)b(blue,s*5.4,.3,-38-j*1.25,.07,1,.07);t(blue,[s*5.4,1.3,-38],[s*5.4,1.3,-52],.05)}
 for(let i=-5;i<=5;i++)b('+#b1cbef',i*2,5,-56.42,1.84,8,.1)
 B(black,0,0,-35,2.3,.5,2);o('#fee5a2',0,1.88,-35,1.37);if(g)for(let i=0;i<6;i++)paint(brass).torus([0,1.88,-35],[cos(i),0,sin(i)],1.4,.025,36)
 // west salon: aquarium, gilt cabinet, leather banquette, silver service
 B(rock,-28,6,-40,27,.4,33);B(wood,-27.5,0,-40,28,.075,33);B(wood,-28,.8,-42,2.8,.19,9,.06);B('#074969',-28,0,-55,18,6,1);lamp(-28,3,-52,202,450)
 for(let i=0;i<17;i++){let x=-36+i; o('#72c6ca',x,3+sin(i*3),-54.38,.46,.17,.12);o(brass,x+.46,3+sin(i*3),-54.38,.13,.18,.12);o(rock,-40,2,-25-i*1.84,2,4,2)}
 for(let s of side)for(let i=0;i<5;i++){let z=-45+i*1.5;B(wood,-28+s*1.85,0,z,.8,.56,.86,.09);b(black,-28+s*2.2,.5,z,.15,.84,.84,.09);t(tile,[-28+s,1,z],[-28+s,1.04,z],.29,20);t(brass,[-28+s*.65,1,z],[-28+s*.65,1.36,z],.035);o('#ece0c8',-28+s*.65,1.4,z,.112)}
 for(let z of [-39,-44]){lamp(-28,2.3,z,54,130);for(let k=-2;k<=2;k++){let x=-28+k*.26;t(brass,[-28,1,z],[x,1.7,z],.045);t(tile,[x,1.7,z],[x,2,z],.045);o('+#ff9e30',x,2.1,z,.053,.13,.05)}}
 B(black,-34,0,-32,5,.72,1.4,.16);b(black,-34,.6,-32.6,5,.75,.3,.13);B(wood,-18,0,-46,4,3,1);for(let i=0;i<7;i++)b(brass,-18,.22+i*.4,-45.46,3.9,.067,.09);lamp(-31,4,-32,55);lamp(-19,4,-42,56)
 // east pressure lock and spillway
 B(black,28,0,-44,14,.35,18);b('#255869',28,.35,-44,13.9,.03,17.8);B(black,28,0,-55,19,12,1);t(iron,[28,4,-55],[28,4,-53],3,36);t(black,[28,4,-53],[28,4,-52.9],2.64,36);for(let j=-4;j<5;j++)b(iron,28+j*.56,1,-52.8,.09,6,.12);for(let j=0;j<28;j++)t('#719dad',[27+j*.07,2,-53],[27+j*.07,.36,-50+sin(j)],.091);lamp(28,5,-49,197);lamp(24,4,-30,50)
 for(let x of [-32,23]){t(brass,[x,2.2,-23],[x,2.2,-22.47],2.22,36);if(g)paint(black).torus([x,2.2,-22.22],[0,0,1],.68,.078,24);for(let j=0;j<6;j++)t(black,[x,2.2,-22.22],[x+.68*sin(j*PI/3),2.2+.68*cos(j*PI/3),-22.22],.044)}
 for(let s of side)for(let x of [19,28,36]){lamp(x*s,5,-15,58);B(iron,x*s,0,-12,5,2,4);b(rust,x*s,2,-12,5.1,.22,4.1)}
 // Structural and set dressing pass
 const chrome='#9da6a7',coal='#232526',ox='#703529',oak='oceanWood:#45251e',steel='oceanSteel:#455361'
 function rail(x,z,X,Z,y,n){for(let j=0;j<=n;j++){let u=j/n;t(chrome,[x+(X-x)*u,y,z+(Z-z)*u],[x+(X-x)*u,y+1,z+(Z-z)*u],.039)}for(let h of [.46,1])t(chrome,[x,y+h,z],[X,y+h,Z],.044)}
 for(let s of side){
 // pool service gallery with suspended gauges, conduits and overhead bridge
 for(let z of [-38,-44,-50]){b(steel,8*s,3.38,z,4.24,1.48,.47,.06);b(ox,8*s,3.46,z+.245,4.06,1.32,.04);for(let k of [-1.65,1.65])t(steel,[8*s+k,4.78,z],[8*s+k,14,z],.072)
 for(let k=-2;k<=2;k++){let x=8*s+k*.7;t(coal,[x,4,z+.26],[x,4,z+.37],.321,24);t('#e8dcb9',[x,4,z+.38],[x,4,z+.39],.27,24);for(let i=-5;i<=5;i++){let a=i*.31;t(coal,[x+.195*sin(a),4+.195*cos(a),z+.4],[x+.25*sin(a),4+.25*cos(a),z+.4],.012)}t(ox,[x,4,z+.41],[x+.2*sin(x*z),4+.16*cos(x*z),z+.41],.019);o(red,x,4.52,z+.29,.049)}}
 for(let i=0;i<4;i++){let z=-36-i*5;for(let j=0;j<6;j++){let Z=z-1.55+j*.6;b(coal,s*8.52,1.23,Z,.81,.04,.51);for(let k=0;k<3;k++){let x=s*(8.23+k*.26);o(k===0?red:chrome,x,1.3,Z,.069);b(tile,x,1.26,Z+.16,.14,.016,.057)}}
 for(let j=0;j<3;j++)t(j===0?ox:chrome,[s*(10.5+j*.43),8,-24],[s*(10.5+j*.43),8,-56],.13)
 t(steel,[s*6,12,z],[s*6,14,z],.16);b(steel,0,12,z,25,.39,.48);b(white,0,11.94,z,7,.066,.25)}
 for(let z of [-37,-42,-47]){let x=s*6.9;t(coal,[x,.06,z],[x,.63,z],.086);b(coal,x,.56,z,.66,.14,.71,.06);b(coal,x-s*.32,.66,z,.12,.62,.68,.04);for(let k of side)t(steel,[x,.16,z],[x+k*.27,.1,z+.28],.049)}
 for(let i=0;i<4;i++){let X=s*(2+i*.7);t(chrome,[X,6,-50],[X,10,-50],.12);t(black,[X,6,-50],[X,1,-50],.055);o(chrome,X,1,-50,.19,.55,.19)}
 // intake: duckboards, drain channels, shower valves, backlit louvers
 for(let j=0;j<5;j++){let z=-10.32-j*2.8;b(steel,s*5.95,.06,z,4,.05,2.6);for(let k=0;k<14;k++)b('#a6abaa',s*5.95,.11,z-1.18+k*.18,3.9,.027,.134);t(chrome,[s*8,.15,z],[s*8,4.91,z],.055);t(chrome,[s*8,3.55,z],[s*6,3.55,z],.062);for(let k of side){o(k>0?red:blue,s*7.93,1.25,z+k*.21,.099);t(chrome,[s*8,1.25,z],[s*8,1.25,z+k*.22],.049)}
 b(steel,s*4,2.6,z,.12,1.75,.1);for(let k=0;k<7;k++)b('#adbcb7',s*4,2.83+k*.19,z,.12,.084,2.73);b(chrome,s*4,.05,z+1.32,.09,4.84,.1)}
 for(let i=0;i<3;i++)t(i===1?ox:chrome,[s*(2+i*.28),4.41,-7],[s*(2+i*.28),4.41,-23],.083)
 // spillway vanishing ribs
 for(let j=0;j<6;j++){let z=-25-j*5;t(steel,[15,3,z],[25,11,z],.45);t(steel,[40,3,z],[31,11,z],.45);b(steel,27,11,z,28,.58,.64);b(white,27,10.65,z,2,.12,.32);for(let k=0;k<3;k++)t(k===0?ox:steel,[28+s*(10+k*.66),4,-24],[28+s*(10+k*.66),4,-56],.31);b(chrome,28+s*10.5,3.6,z,3,.18,.19)}
 rail(28+s*7,-35,28+s*7,-53,.37,12)
 }
 b(steel,0,5.7,-50,16,.37,2.8);rail(-8,-48.67,8,-48.67,6,15);rail(-8,-51.33,8,-51.33,6,15)
 for(let z=-53;z<=-38;z+=.62)b('#367f90',0,.346,z,10,.012,.022)
 // salon: built-in wainscot and coffers, carpet, rock strata, occasional lighting
 for(let i=0;i<8;i++){let z=-25-i*4.2;b(oak,-27.5,5.58,z,28,.42,.38);b(brass,-27.5,5.56,z,28,.04,.05);if(z< -35){b(oak,-13.52,.07,z,.39,5.9,4.18);b(wood,-13.77,.42,z,.14,4.7,3.72);for(let y of [.4,5.1])b(brass,-13.87,y,z,.07,.08,3.78)}
 for(let k=0;k<3;k++){let x=-38+.61*sin(i*8+k);if(g)paint(rock).hull(Array.from({length:22},(_,q)=>[x+1.5*sin(q*72+i),1+k*2+1.58*cos(q*23),z+3.52*sin(q*13+k)]))}}
 for(let i=0;i<7;i++)b(oak,-40+i*4.2,5.65,-40,.4,.4,33)
 b('#732920',-28,.084,-42,9,.025,14);for(let s of side){for(let d of [.15,.28,.61]){b(brass,-28+s*(4.5-d),.11,-42,.056,.008,14);b(brass,-28,.11,-42+s*(7-d),9,.008,.056)}
 for(let i=0;i<5;i++){let z=-45+i*1.5;for(let k of side){let x=-28+s;t(chrome,[x,1.03,z+k*.38],[x+s*.5,1.03,z+k*.38],.019);o(brass,x,1.036,z+k*.38,.08,.018,.052)}b(oak,-28+s*2.29,.17,z,.06,1.25,.93,.024);b('#672920',-28+s*2.25,.64,z,.09,.69,.72,.034)}
 for(let z of [-29,-50]){let x=-28+s*6.2;t(brass,[x,.09,z],[x,1.72,z],.046);o(oak,x,.16,z,.43,.09,.43);if(g)paint('+#ebbd7b').cylinder([x,1.6,z],[x,2.23,z],.53,.36,24);lamp(x,2.44,z,62,64)}
 for(let i=0;i<3;i++){let x=-28+s*(6+i);b(oak,x,0,-54,.18,6,.27)} }
 for(let j=0;j<38;j++){let x=-36+j*.44;o(rock,x,.33,-54,.52,.41+.28*sin(j),.57);for(let k=0;k<3;k++)t('#226654',[x,.28,-54],[x+.21*sin(j+k*3),.86+.24*k+.37*cos(j*11),-54],.038)}
 for(let x of [-34,-33,-32,-31,-30,-29,-28,-27,-26,-25,-24,-23,-22])b(oak,x,.11,-54,.99,.46,.41)
 for(let j=0;j<5;j++)for(let k=0;k<6;k++){let x=-19.57+k*.62,y=.24+j*.46;b(oak,x,y,-45.38,.58,.42,.17,.021);o(brass,x,y+.21,-45.26,.047)}
 for(let i=0;i<6;i++){b(coal,-36+i*.8,.69,-32,.79,.14,1,.06);b(coal,-36+i*.8,.73,-32.46,.79,.72,.28,.09)}

 for(let s of side){
 for(let z of [-23.28,-22.72]){let a=z< -23?-1:1
 for(let i=0;i<5;i++){let x=s*(2.94+i*1.85);b(steel,x,.08,z,1.84,5,.09);b('#849596',x,.32,z+a*.067,1.74,4.52,.085,.035);b(black,x,.52,z+a*.12,1.44,.72,.04);for(let k=0;k<7;k++)b(chrome,x,.56+k*.096,z+a*.15,1.4,.033,.036);b(brass,x,1.36,z+a*.13,1.74,.097,.05);b(black,x,3.76,z+a*.13,1.74,.15,.05)
 if(i%2){b(steel,x,1.72,z+a*.16,1.22,1.68,.16,.05);b(coal,x,1.89,z+a*.25,1,1.33,.08);for(let k of side){let X=x+k*.24;o(tile,X,2.87,z+a*.32,.18,.18,.038);t(black,[X,2.86,z+a*.37],[X+.07,2.96,z+a*.37],.015);for(let j=0;j<4;j++)o(j===0?red:chrome,X,2.04+j*.148,z+a*.34,.052)}}}
 b(steel,0,3.82,z,4.62,1.2,.3);b(red,0,4.1,z+a*.165,1.6,.21,.06);b(white,0,3.84,z+a*.18,3.8,.09,.06)
 for(let j=0;j<4;j++)t(j===1?ox:steel,[0,5.35+j*.37,z+a*.18],[s*13,5.35+j*.37,z+a*.18],.132)}
 for(let z of [-27,-35]){b(steel,s*13,0,z,1,4.22,.42);b(brass,s*12.47,.16,z,.1,3.93,.25)}b(steel,s*13,4,-31,1,.53,8);b(white,s*12.46,4.07,-31,.1,.11,6)
 }
}