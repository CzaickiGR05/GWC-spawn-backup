export function aesir(g,k,n){
 const ceremony=n===1,tee=n===2,assembly=n===3,vana=n===4,dog=n===5,road=n===6,arena=n===7,awake=n===8,dude=n===9,short=awake||arena,long=n>=10||ceremony||tee||assembly||vana||road||dude,casual=tee||dog||dude,mail=n<5&&!tee,a=k<9?-1:1,S=Math.sin,C=Math.cos,pi=Math.PI
 const black=[.193,.016,260,.55],gun=[.325,.028,256,.39,.64],iron=[.506,.018,254,.36,.75],silver=[.757,.014,247,.3,.8],skin=[.731,.089,53,.62],rose=[.559,.101,36,.59],red=[.486,.17,23,.63],frank=[.565,.201,22,.89],bun=[.792,.127,67,.89],gold=[.736,.102,78,.36,.63],blue=[.481,.111,239,.32,.53],sea=[.425,.087,188,.39,.5],navy=[.265,.047,254,.72],cream=[.894,.039,80,.81],wool=[.243,.014,254,.93],plaid=[.36,.035,121,.97],tan=[.413,.071,52,.56],hide=[.309,.045,49,.54],hair=n===19||n===16?[.89,.157,92,.66]:long?road?[.492,.079,65,.67]:[.673,.094,76,.66]:[.377,.064,57,.71],beard=dude||dog?hide:long?[.512,.081,65,.69]:tan,metal=assembly||ceremony?silver:n===0?gun:iron,body=assembly||tee?navy:dude?cream:dog?frank:mail?gun:black,pants=dude?plaid:tee||assembly?navy:black
 g.scale(.001,.001,.001);g.smooth(1.08)
 function set(c){g.emissive(c[0],c[1],c[2],c[5]||0);g.color(...c.slice(0,3));g.roughness(c[3]);g.metalness(c[4]||0)}
 function line(c,r,...P){set(c);g.tube(P,r,7)}
 function oval(c,x,y,z,w,h,d,a=0){set(c);g.save();g.translate(x,y,z);g.rotate(0,0,a);g.sphere([0,0,0],[w,h,d],16);g.restore()}
 function pad(c,x,y,z,w,h,d,r=0){set(c);g.save();g.translate(x,y,z);g.rotate(0,0,r);g.box([-w/2,-h/2,-d/2],[w/2,h/2,d/2],Math.min(6,w*.24,h*.24,d*.24));g.restore()}
 function plate(c,...P){set(c);for(let i=2;i<P.length;i++)g.tri(P[0],P[i-1],P[i])}
 function loft(c,R,F=0){set(c);let L;for(let [y,w,d,z=0,gap=0] of R){let P=[];for(let i=0;i<=36;i++){let a=gap+(pi*2-gap*2)*i/36,b=F*(S(9*a+y*.05)+.5*S(13*a-y*.06));P.push([(w+b)*S(a),y,z-(d+b)*C(a)])}if(L)for(let i=0;i<36;i++)g.quad(L[i],L[i+1],P[i+1],P[i]);L=P}}
 function band(c,y,w,d,h){loft(c,[[y,w,d],[y+h,w,d]])}
 const sides=[-1,1]
 const Q=n===10,E=n===11,W=n===12,G=n===13,R=n===14,T=n===15,P=n===16,K=n===17,M=n===18,B=n===19,H=Q||E||W
 const sun=[.904,.18,94,.42,.31],au=[.78,.148,79,.31,.72],azure=[.46,.166,260,.32,.59],sky=[.781,.127,231,.42],ice=[.918,.107,212,.27,0,3.4],snow=[.926,.009,247,.36,.21],racing=[.57,.205,24,.32,.49],night=[.16,.024,264,.46],indigo=[.342,.105,269,.74],slate=[.561,.012,253,.83],rune=M?ice:B?sky:E?gun:R?iron:au,trim=R||P||K?au:M?ice:B?sun:Q?snow:iron
 function coin(c,x,y,z,r){oval(black,x,y,z,r+5,r+5,15);oval(c,x,y,z-10,r,r,16);set(c);g.torus([x,y,z-21],[0,0,1],r*.83,3,24)}
 if(!k){g.translate(0,-56,0);g.scale(1.09,1.09,1.09)
 loft(skin,[[-105,0,0,-54],[-99,39,36,-56],[-78,64,62,-30],[-46,74,85,-10],[-16,83,97,-2],[8,82,91],[21,83,97],[69,80,88],[104,53,59],[118,0,0]])
 loft(skin,[[-39,6,7,-111],[-32,15,13,-109],[-22,12,14,-110],[18,7,8,-95]])
 if(dude||H)oval(beard,0,-117,-68,72,78,47);let length=E?52:H?107:dude?95:tee||assembly||ceremony?4:26
 for(let t of sides){let X=(x,y,z)=>[x*t,y,z];oval(skin,...X(81,-9,2),12,27,18);oval(rose,...X(88,-9,-9),5,17,7);oval(skin,...X(13,-32,-105),9,7,10);oval(hide,...X(11,-36,-114),5,2,3)
 if(awake&&t>0){oval([.278,.071,19,.67],...X(36,1,-90),25,19,10);line(rose,[1,5,2],X(62,47,-67),X(38,0,-103),X(27,-36,-99))}
 else{oval(awake?[.917,.083,221,.18,0,4]:cream,...X(35,0,-83),17,6,9,t*.08);if(!awake){oval(blue,...X(34,0,-92),6,6,2);oval(black,...X(34,0,-94),3,4,1);oval(cream,...X(32,2,-95),1,1,1)}line(hide,[1,2,1],X(17,0,-94),X(34,6,-94),X(54,2,-83))}
 line(beard,[4,6,3,1],X(11,10,-99),X(35,17,-95),X(51,17,-83),X(68,11,-65));line(rose,[1,2,1],X(20,-36,-98),X(33,-46,-90),X(38,-62,-83));
 if(!P&&!B)for(let j=0;j<26;j++){let u=j/26,x=u*73,z=-101+x*x*.009;line(j%5?beard:hair,[3,6,8,1],X(x,-68+u*u*51,z),X(x,-84+u*u*45,z+3),X(x*.9,-94+u*u*29-length*.6,z+7),X(x*.82+5*S(j),-104+u*u*29-length*(.91+.13*S(j)),z+14))}
 if(!P&&!B)line(beard,[4,8,4],X(1,-45,-105),X(18,-48,-101),X(36,-66,-87));if(dude){pad(black,...X(42,0,-98),78,46,13,t*.08);pad([.232,.026,265,.18,.3],...X(42,0,-106),68,36,6,t*.08);line(black,5,X(75,10,-93),X(90,10,4))}}
 if(dude)pad(black,0,4,-109,22,7,7);oval(rose,0,-61,-98,21,4,4);line(hide,1.7,[-27,-59,-96],[0,-57,-103],[27,-59,-96]);
 if(dog){loft(frank,[[-155,117,121,0,.51],[-96,112,123,0,.73],[11,110,124,0,.85],[62,103,118],[122,92,94],[157,57,61],[168,0,0]]);return}
 if(n>=10&&!P&&!B)oval(beard,0,-90,-67,66,40,35);if(E)for(let j=0;j<8;j++)oval(j%2?tan:beard,8*S(j*3),-124-12*j,-115,28-j*2,19,21,j%2?.67:-.67)
 if(M)for(let t of sides)oval(ice,t*35,0,-94,19,6,6)
 if(R||M||K||B){let c=B?silver:M?night:K?au:azure,d=B?snow:M?gun:au
 loft(c,[[19,101,115],[74,102,109],[126,79,87],[153,41,49],[163,0,0]])
 for(let t of sides){let X=(x,y,z)=>[t*x,y,z];line(d,[5,13,11,7],X(0,17,-115),X(66,32,-95),X(94,1,-49),X(81,-69,-66));for(let j=0;j<6;j++){line(d,[10,20,2],X(85,14,-41+j*11),X(116+j*5,65,-28+j*16),X(135+j*8,(B?243:188)-j*20,34+j*18));line(B?iron:d,3,X(13*j,26,-116+j*j*1.8),X(11*j,108,-100+j*j*1.4),X(5*j,161,0))}for(let j=0;j<10;j++)line(j%3?hair:gold,[17,19,18,12,2],X(80,31,-25+j*10),X(96,-62,j*10),X(109,-121,-17+j*13),X(129,-186,-41+j*17),X(121,-226+18*S(j),-65+j*22))}return}
 if(W){loft(red,[[47,108,125],[111,103,112],[149,64,76],[157,0,0]]);oval(red,0,45,-123,103,10,87);pad(snow,0,92,-118,170,82,15);lettering();}
 oval(hair,0,80,6,89,52,98);oval(hair,0,34,51,87,79,55)
 for(let t of sides)for(let j=0;j<15;j++){let z=-87+j*10,h=long?130:121,x=t*(83+5*S(j)),shade=j%4?hair:long?gold:tan;line(shade,[6,14,17,13,3],[long?9:-24,77,z],[t*28,h+6*S(j),z],[x*.81,103,z+3],[x,59,z+21],[x*.95,2,z+31]);if(long){g.save();if(P)g.scale(1,.54,1);line(shade,[12,17,16,14,10,1],[x,61,z+31],[x*1.07,-6,z+52],[x*1.19,-81,z+61],[x*1.11,-146,z+77],[x*1.37,dude?-235:-185,z+95],[x*1.45,(dude?-303:-221)+27*S(j),z+114]);g.restore()}}
 if(ceremony||arena){let helm=arena?blue:silver;loft(helm,[[23,104,113],[93,98,103],[135,69,71],[155,0,0]])
 for(let t of sides){let X=(x,y,z)=>[t*x,y,z];line(helm,[8,18,16,9],X(0,24,-114),X(68,39,-90),X(94,3,-54),X(77,-83,-59));for(let j=0;j<5;j++)line(j%2?helm:silver,[9,15,1],X(93,11,-24+j*13),X(116,79,11+j*13),X(136+j*6,213-j*19,48+j*20))}line(silver,[3,9,5],[0,17,-127],[0,106,-84],[0,157,0]);if(arena)line(red,5,[-51,33,-88],[-47,-8,-91],[-31,-48,-99],[-32,-87,-96])}return}
 if(n>=10)return second();if(k===1){loft(skin,[[91,98,87],[165,83,77],[236,69,66]])
 if(dog){oval(frank,0,-118,0,184,393,203);for(let t of sides){oval(bun,t*153,-147,5,104,349,176);oval(cream,t*144,-145,-75,81,311,115);for(let j=0;j<14;j++)oval([.587+.101*S(j),.132,126,.79],t*(134+6*S(j)),103-j*39,-151+55*C(j*.46),38,41,41,.57*j)}line([.878,.178,91,.83],19,...Array.from({length:47},(_,j)=>[49*S(j*.53),147-j*13,-211+99*((j-21)/24)**2]));return}
 if(dude){loft(cream,[[-339,164,151,-22],[-271,228,199,-37],[-144,247,217,-38],[8,235,185,-12],[95,212,147],[146,133,111],[171,85,79]],5);loft(wool,[[-359,244,203,-8,.62],[-149,265,246,-11,.68],[57,255,191,0,.53],[146,191,122,0,.51],[174,107,97,0,.48]],4);for(let t of sides){line(wool,18,[t*49,156,-94],[t*112,59,-181],[t*153,-128,-211],[t*144,-343,-178]);for(let j=0;j<9;j++)pad(cream,t*(164+39*S(j*.38)),66-j*39,-134,23,23,14,.78)}for(let j=0;j<4;j++)oval(tan,0,111-j*27,-148-j*16,6,6,5);return}
 loft(body,[[-306,152,112],[-206,166,121],[-101,183,133],[-27,222,151],[50,241,161],[101,223,138],[147,157,105],[163,91,88]],tee?2:0)
 if(!tee)band(body,128,112,101,43);if(tee){band(navy,148,112,103,17);return}
 for(let t of sides){let X=(x,y,z)=>[x*t,y,z];oval(body,...X(104,40,-91),130,88,79);for(let j=0;j<4;j++)line(gun,7,X(0,-59-j*53,-152+j*7),X(96,-28-j*54,-142+j*8),X(171,2-j*56,-83));line(metal,[9,17,14,6],X(86,139,-99),X(29,67,-165),X(15,-41,-158),X(34,-195,-129));
 for(let j=0;j<(mail?3:1);j++){let x=j?89:144,y=88-j*159,z=j?-149+15*(j-1):-161,r=j?35:49;oval(black,...X(x,y,z),r+7,r+7,16);oval(metal,...X(x,y,z-11),r,r,18);set(metal);g.torus(X(x,y,z-22),[0,0,1],r*.88,3,24)}}
 if(!mail){line(tan,29,[-159,121,-91],[-81,34,-178],[29,-87,-149],[153,-213,-73]);if(road){for(let j=0;j<17;j++){let f=j/16;set(iron);g.torus([166-289*f,112-204*f-83*S(pi*f),-94-91*S(pi*f)],j%2?[0,0,1]:[.54,-.84,0],18,5,12)}oval(hide,0,8,187,111,86,54);for(let t of sides)line(hide,[38,30,18,1],[64*t,2,192],[133*t,16,212],[202*t,87,193],[224*t,167,181])}}return}
 if(k===2){loft(pants,[[-119,95,91],[-49,dude?222:178,dude?172:128],[91,dude?222:171,dude?171:124]]);if(!casual){band(mail?gun:hide,16,184,142,69);pad(iron,0,47,-141,93,52,14);if(vana||road||arena)for(let t of sides)pad(vana?gun:tan,82*t,-61,-136,156,215,33,t*.15)}return}
 let q=(k-3)%6,arm=dude?wool:dog?frank:mail?metal:skin,shoe=tee?tan:black
 if(q===0){g.translate(-a*14,-22,0);loft(arm,[[-344,55,63],[-264,73,78],[-172,89,98],[-76,105,109],[-11,102,105],[39,73,78],[61,0,0]])
 if(tee)loft(navy,[[-163,98,105],[-64,112,117],[4,107,111],[58,74,76],[68,0,0]])
 if(mail)for(let j=0;j<13;j++)for(let i=0;i<16;i++){let r=71+36*S(j*.17),w=(i+j*.5)*pi/8;g.save();g.rotate(0,w,0);pad(j%2?metal:gun,0,-269+j*23,-r-5,33,33,9,.785);g.restore()}
 if(short&&a<0){g.rotate(0,0,-.26);loft(arena?blue:sea,[[-117,132,136],[-45,128,132],[41,106,111],[73,0,0]]);band(iron,-126,137,142,13);line(red,8,[-62,24,-93],[-29,-47,-131],[-11,-112,-142])}return}
 if(q===1){loft(casual||!mail?arm:gun,[[-303,46,52],[-184,69,75],[-89,83,87],[-20,76,83],[39,55,61]])
 if(!casual){loft(assembly?red:hide,[[-286,56,61],[-102,86,92],[-76,82,86]]);for(let j=0;j<6;j++)band(j===0&&vana?red:mail?gun:black,-272+j*34,61+j*6,66+j*6,20);if(mail)pad(assembly?silver:gun,0,-166,-78,107,193,37)}return}
 if(q===2){let glove=dude?bun:ceremony&&a>0?red:skin;oval(glove,0,-33,0,47,65,56);for(let j=0;j<4;j++){let z=j*26-39;line(skin,[16,14,12],[0,-62,z],[0,-103,z],[-a*35,-119,z]);oval(glove,a*7,-69,z,15,23,14)}oval(skin,-a*37,-48,-41,21,43,26,a*.47);return}
 if(q===3){loft(pants,[[-469,dude?101:69,86],[-334,dude?114:86,99],[-163,107,121],[-52,108,119],[12,94,102],[49,0,0]],casual?4:1);if(arena)line(red,9,[61*a,-37,-103],[71*a,-261,-79],[49*a,-407,-64]);return}
 if(q===4){loft(pants,[[-445,dude?99:61,77],[-198,dude?108:84,94],[-77,dude?107:85,92],[38,dude?96:65,69]],casual?4:1);if(!casual){let color=arena&&a>0?blue:assembly?silver:gun;oval(color,0,-17,-76,71,87,29);loft(black,[[-444,65,76],[-129,91,99],[-102,88,93]]);if(road||arena&&a<0)for(let j=0;j<9;j++)band(hide,-403+32*j,73+j*3,83+j*3,17);else{pad(color,0,-253,-85,107,303,37);line(arena?red:vana?gold:iron,6,[-46,-137,-106],[0,-174,-109],[42,-137,-106]);line(color,9,[0,-142,-106],[0,-405,-91])}}return}
 loft(black,[[-99,0,0,-53],[-99,76,145,-53],[-71,77,149,-53]]);loft(shoe,[[-73,76,147,-54],[-42,74,141,-56],[-8,65,116,-38],[63,60,76]]);if(tee)for(let j=0;j<5;j++)for(let t of sides)line(hide,4,[t*39,21-j*13,-91-j*13],[-t*37,7-j*13,-103-j*13])

 function lettering(){let fonts={S:'111100111001111',T:'111010010010010',R:'110101110101101',O:'111101101101111',N:'101111111111101',G:'111100101101111',E:'111100110100111',A:'010101111101101',V:'101101101101010'};['STRONGEST','AVENGER'].forEach((word,i)=>{for(let j=0;j<word.length;j++)for(let f=0;f<15;f++)if(fonts[word[j]][f]==='1')pad(i?navy:red,((word.length-1)/2-j)*17-4*(f%3-1),117-i*31-5*Math.floor(f/3),-128,4.3,5.3,3)})}
 function second(){let q=(k-3)%6,leg=T?skin:B?[.55,.203,248,.69]:G?navy:W?[.28,.014,256,.84]:night,base=Q?black:E?gun:W?slate:G?cream:R?azure:T?skin:K?black:night,arm=W||G||T||B||P?skin:K?navy:R?au:Q?snow:gun
 if(k===1){loft(skin,[[88,95,85],[162,82,79],[240,68,66]])
 loft(base,[[-318,H?203:155,H?159:116],[-224,H?235:166,H?199:121,H?-23:0],[-109,H?236:186,H?195:135,H?-16:0],[0,H?248:232,H?173:160],[69,248,158],[115,206,127],[160,105,88]],W||G?3:0)
 for(let t of sides){let X=(x,y,z)=>[x*t,y,z];if(!W&&!G)oval(base,...X(100,39,-91),131,85,H?91:79)
 if(Q){plate(snow,X(0,92,-187),X(121,143,-145),X(225,92,-154),X(199,4,-178),X(60,-91,-222),X(0,-98,-216));line(racing,12,X(210,43,-170),X(151,-28,-208),X(60,-88,-222));line(silver,8,X(0,63,-201),X(77,134,-146),X(190,119,-120));line(snow,[23,49,37],X(210,-45,-113),X(191,-162,-155),X(163,-270,-156));coin([.66,.22,30,.3,0,2],...X(176,-218,-171),21);if(t<0){set(black);g.torus(X(110,55,-207),[0,0,1],47,5,28);line(black,9,X(148,-4,-211),X(92,118,-211),X(92,0,-211));line(black,6,X(130,36,-214),X(79,36,-214))}continue}
 if(W||G){line(base,17,X(0,65,-178),X(61,81,-182),X(95,141,-114),X(119,130,81));if(W)continue
 if(t<0)loft(red,[[-315,193,150,0,.47],[-139,211,174,0,.53],[42,264,203,0,.48],[124,231,154,0,.56],[153,158,119,0,.57]],2);plate(black,X(72,147,-131),X(213,91,-138),X(99,-41,-185));line(hide,6,X(79,137,-142),X(115,3,-191),X(84,-305,-142));for(let j=0;j<5;j++)oval(silver,...X(132+20*j,143-j*5,-91),7,8,8)
 oval(red,0,-42,-175,80,71,9);for(let j=1;j<5;j++){line(hide,4,X(0,-72,-187),X(15*j,-43,-187),X(11*j,11-j*9,-186));line(hide,4,X(0,-141,-169),X(11*j,-166,-157),X(19*j,-204,-142))}line(hide,10,[0,-41,-188],[0,-155,-165]);continue}
 if(T){for(let j=0;j<3;j++)oval(skin,...X(51,-74-65*j,-112+j*8),49,34,32);continue}
 if(!B){line(trim,11,X(71,141,-113),X(0,64,-199),X(60,-33,H?-223:-165),X(0,-168,H?-239:-151));line(trim,9,X(204,101,-106),X(135,30,-191),X(43,-44,H?-210:-167));if(R)line(silver,20,X(191,43,-139),X(118,0,-183),X(42,33,-184));if(E||R||M)for(let j=0;j<3;j++)line(E?black:trim,6,X(173,-76-64*j,H?-167:-78),X(44,-109-65*j,H?-221:-134),X(32,-158-64*j,H?-235:-140))}
 for(let j=0;j<(P||K?2:3);j++)coin(rune,...X(j?97:148,86-j*151,j?H?-224:-145+j*6:H?-185:-168),j?36:46)
 if(P||K)oval(red,...X(196,112,0),79,47,132)
 }
 if(K){for(let j=0;j<34;j++){let u=j*pi/17;oval(snow,134*S(u),126,-143*C(u),21,34,23,u)}for(let j=0;j<6;j++)oval(au,0,36-j*49,-176+j*8,7,7,6)}
 if(T)for(let j=0;j<9;j++)line(j%3?indigo:navy,14,[-176+15*j,149,-121],[-154+15*j,109,-178],[-137+15*j,51,-192],[-29+15*j,-89,-164],[113+10*j,-244,-111],[129,-221,91],[-105,116,115],[-176+15*j,137,-72]);return}
 if(k===2){loft(T?indigo:leg,[[-117,93,91],[-52,H?226:183,H?181:132],[94,H?224:178,H?174:127]])
 if(T){loft(indigo,[[-247,324,236],[-127,305,213],[-39,288,199],[71,187,144]],10);for(let j=0;j<4;j++)line(navy,14,[-171,53-j*31,-82],[12,-33-j*36,-176],[173,33-j*16,-94]);return}
 if(!W){band(G?hide:trim,8,H?232:191,H?187:143,58);pad(B?sun:G?au:trim,0,34,H?-192:-148,91,69,17);if(B){pad(black,0,52,-161,65,11,7);pad(black,0,31,-161,12,49,7)}}
 if(R)for(let j=-2;j<=2;j++){pad(au,j*82,-91,-157+14*j*j,85,268-36*Math.abs(j),24,j*.08);pad(azure,j*82,-91,-172+14*j*j,64,239-36*Math.abs(j),16,j*.08)}return}
 if(q===0){g.translate(-a*13,-23,0);loft(arm,[[-344,59,62],[-254,80,82],[-175,94,97],[-71,111,115],[0,103,112],[54,61,71],[66,0,0]]);if(arm===skin)oval(skin,0,-187,-48,76,113,59)
 if(E||R)for(let j=0;j<13;j++)for(let i=0;i<16;i++){let u=(i+j*.5)*pi/8;g.save();g.rotate(0,u,0);pad(R?au:j%2?gun:black,0,-273+j*23,-83-34*S(j*.17),34,34,10,.78);g.restore()}
 if(K){oval(navy,0,-76,0,142,151,146);for(let j=0;j<12;j++){let u=j*pi/6;line(au,9,[0,61,0],[125*S(u),9,125*C(u)],[146*S(u),-89,146*C(u)],[91*S(u),-201,91*C(u)])}}
 if(R||Q||M&&a<0){loft(R?azure:M?night:snow,[[-105,134,141],[-11,129,134],[59,87,92],[78,0,0]]);band(Q?racing:trim,-119,135,143,16)}if(Q)line(black,15,[0,-105,-113],[0,-241,-100],[0,-312,-69]);if(M)grid(-25,103);return}
 if(q===1){loft(arm,[[-307,47,51],[-191,66,74],[-104,84,91],[-41,81,87],[44,56,59]])
 if(W||B){band(red,-279,69,74,87);if(B)for(let j=0;j<3;j++)band(black,-282+39*j,71,76,12)}else if(!G&&!T){loft(R?azure:Q?snow:black,[[-291,61,65],[-127,88,97],[-81,84,90]]);for(let j=0;j<4;j++)band(P?red:Q?racing:trim,-279+52*j,65+j*9,70+j*10,10);if(Q&&a<0)coin(ice,0,-225,-81,35);if(R)line(au,10,[-75,-96,-56],[0,-251,-85],[72,-96,-56])}return}
 if(q===2){let c=Q||M?night:R?au:skin;oval(c,0,-38,0,48,69,57);for(let j=0;j<4;j++){let z=j*26-39;line(R?skin:c,[16,15,13],[0,-63,z],[0,-106,z],[-a*35,-118,z])}oval(c,-a*36,-49,-42,22,44,27,a*.44);return}
 if(q===3){if(T){loft(indigo,[[-217,116,133],[-128,122,135],[-21,118,129],[17,99,108]],4)}loft(leg,[[-473,74,84],[-293,H?113:92,105],[-137,H?129:T?89:111,T?105:125],[-39,T?89:112,T?102:121],[50,57,69]],W?4:0);if(Q||P)line(trim,[41,36,16],[a*87,-31,-78],[a*92,-228,-63],[a*51,-391,-64]);if(G)for(let j=0;j<7;j++)band(navy,-373+j*19,96,112,9);if(M)grid(-121,119);return}
 if(q===4){loft(leg,[[-446,T?47:62,69],[-248,72,83],[-119,85,94],[35,68,79]],W?4:0);if(W||T)return;let c=B?sun:R?azure:Q?snow:night;loft(c,[[-447,69,79],[-160,91,103],[-88,97,103]]);oval(B?black:c,0,-47,-73,81,91,41);if(B||K)band(black,-119,115,121,94);if(B||M)for(let j=0;j<5;j++)for(let t of sides)line(B?black:ice,6,[t*68,-411+j*55,-42],[t*39,-393+j*55,-85-j*4],[0,-379+j*55,-93-j*4],[-t*39,-364+j*55,-85-j*4],[-t*68,-348+j*55,-48]);else if(!G)line(trim,10,[-63,-101,-87],[0,-182,-112],[0,-419,-86]);return}
 if(T){oval(skin,0,-45,-31,64,60,119);for(let j=0;j<5;j++)oval(skin,-a*(46-j*24),-78,-154+j*5,16,21,41-j*3);return}
 loft(W?snow:black,[[-99,0,0,-53],[-99,76,145,-53],[-71,77,149,-53]]);loft(B?sun:Q?snow:W?slate:night,[[-72,76,147,-54],[-42,74,141,-56],[-8,65,116,-38],[63,60,76]]);if(W||G)for(let j=0;j<5;j++)pad(W?cream:hide,0,13-j*13,-103-j*12,85,7,9)
 function grid(y,r){for(let j=0;j<4;j++)for(let t of sides)line(ice,3,[-t*75,y-49*j,-r],[t*75,y-115-j*49,-r])}
 }
}
