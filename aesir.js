export function aesir(g,k,n){
 const ceremony=n===1,tee=n===2,assembly=n===3,vana=n===4,dog=n===5,road=n===6,arena=n===7,awake=n===8,dude=n===9,short=awake||arena,long=ceremony||tee||assembly||vana||road||dude,casual=tee||dog||dude,mail=n<5&&!tee,a=k<9?-1:1,S=Math.sin,C=Math.cos,pi=Math.PI
 const black=[.193,.016,260,.55],gun=[.325,.028,256,.39,.64],iron=[.506,.018,254,.36,.75],silver=[.757,.014,247,.3,.8],skin=[.731,.089,53,.62],rose=[.559,.101,36,.59],red=[.486,.17,23,.63],frank=[.565,.201,22,.89],bun=[.792,.127,67,.89],gold=[.736,.102,78,.36,.63],blue=[.481,.111,239,.32,.53],sea=[.425,.087,188,.39,.5],navy=[.265,.047,254,.72],cream=[.894,.039,80,.81],wool=[.243,.014,254,.93],plaid=[.36,.035,121,.97],tan=[.413,.071,52,.56],hide=[.309,.045,49,.54],hair=long?road?[.492,.079,65,.67]:[.673,.094,76,.66]:[.377,.064,57,.71],beard=dude||dog?hide:long?[.512,.081,65,.69]:tan,metal=assembly||ceremony?silver:n===0?gun:iron,body=assembly||tee?navy:dude?cream:dog?frank:mail?gun:black,pants=dude?plaid:tee||assembly?navy:black
 g.scale(.001,.001,.001);g.smooth(1.08)
 function set(c){g.emissive(c[0],c[1],c[2],c[5]||0);g.color(...c.slice(0,3));g.roughness(c[3]);g.metalness(c[4]||0)}
 function line(c,r,...P){set(c);g.tube(P,r,7)}
 function oval(c,x,y,z,w,h,d,a=0){set(c);g.save();g.translate(x,y,z);g.rotate(0,0,a);g.sphere([0,0,0],[w,h,d],16);g.restore()}
 function pad(c,x,y,z,w,h,d,r=0){set(c);g.save();g.translate(x,y,z);g.rotate(0,0,r);g.box([-w/2,-h/2,-d/2],[w/2,h/2,d/2],Math.min(6,w*.24,h*.24,d*.24));g.restore()}
 function plate(c,...P){set(c);for(let i=2;i<P.length;i++)g.tri(P[0],P[i-1],P[i])}
 function loft(c,R,F=0){set(c);let L;for(let [y,w,d,z=0,gap=0] of R){let P=[];for(let i=0;i<=36;i++){let a=gap+(pi*2-gap*2)*i/36,b=F*(S(9*a+y*.05)+.5*S(13*a-y*.06));P.push([(w+b)*S(a),y,z-(d+b)*C(a)])}if(L)for(let i=0;i<36;i++)g.quad(L[i],L[i+1],P[i+1],P[i]);L=P}}
 function band(c,y,w,d,h){loft(c,[[y,w,d],[y+h,w,d]])}
 const sides=[-1,1]
 if(!k){g.translate(0,-56,0);g.scale(1.09,1.09,1.09)
 loft(skin,[[-105,0,0,-54],[-99,39,36,-56],[-78,64,62,-30],[-46,74,85,-10],[-16,83,97,-2],[8,82,91],[21,83,97],[69,80,88],[104,53,59],[118,0,0]])
 loft(skin,[[-39,6,7,-111],[-32,15,13,-109],[-22,12,14,-110],[18,7,8,-95]])
 if(dude)oval(beard,0,-117,-68,72,78,47);let length=dude?95:tee||assembly||ceremony?4:26
 for(let t of sides){let X=(x,y,z)=>[x*t,y,z];oval(skin,...X(81,-9,2),12,27,18);oval(rose,...X(88,-9,-9),5,17,7);oval(skin,...X(13,-32,-105),9,7,10);oval(hide,...X(11,-36,-114),5,2,3)
 if(awake&&t>0){oval([.278,.071,19,.67],...X(36,1,-90),25,19,10);line(rose,[1,5,2],X(62,47,-67),X(38,0,-103),X(27,-36,-99))}
 else{oval(awake?[.917,.083,221,.18,0,4]:cream,...X(35,0,-83),17,6,9,t*.08);if(!awake){oval(blue,...X(34,0,-92),6,6,2);oval(black,...X(34,0,-94),3,4,1);oval(cream,...X(32,2,-95),1,1,1)}line(hide,[1,2,1],X(17,0,-94),X(34,6,-94),X(54,2,-83))}
 line(beard,[4,6,3,1],X(11,10,-99),X(35,17,-95),X(51,17,-83),X(68,11,-65));line(rose,[1,2,1],X(20,-36,-98),X(33,-46,-90),X(38,-62,-83));
 for(let j=0;j<26;j++){let u=j/26,x=u*73,z=-101+x*x*.009;line(j%5?beard:hair,[3,6,8,1],X(x,-68+u*u*51,z),X(x,-84+u*u*45,z+3),X(x*.9,-94+u*u*29-length*.6,z+7),X(x*.82+5*S(j),-104+u*u*29-length*(.91+.13*S(j)),z+14))}
 line(beard,[4,8,4],X(1,-45,-105),X(18,-48,-101),X(36,-66,-87));if(dude){pad(black,...X(42,0,-98),78,46,13,t*.08);pad([.232,.026,265,.18,.3],...X(42,0,-106),68,36,6,t*.08);line(black,5,X(75,10,-93),X(90,10,4))}}
 if(dude)pad(black,0,4,-109,22,7,7);oval(rose,0,-61,-98,21,4,4);line(hide,1.7,[-27,-59,-96],[0,-57,-103],[27,-59,-96]);
 if(dog){loft(frank,[[-155,117,121,0,.51],[-96,112,123,0,.73],[11,110,124,0,.85],[62,103,118],[122,92,94],[157,57,61],[168,0,0]]);return}
 oval(hair,0,80,6,89,52,98);oval(hair,0,34,51,87,79,55)
 for(let t of sides)for(let j=0;j<15;j++){let z=-87+j*10,h=long?130:121,x=t*(83+5*S(j)),shade=j%4?hair:long?gold:tan;line(shade,[6,14,17,13,3],[long?9:-24,77,z],[t*28,h+6*S(j),z],[x*.81,103,z+3],[x,59,z+21],[x*.95,2,z+31]);if(long)line(shade,[12,17,16,14,10,1],[x,61,z+31],[x*1.07,-6,z+52],[x*1.19,-81,z+61],[x*1.11,-146,z+77],[x*1.37,dude?-235:-185,z+95],[x*1.45,(dude?-303:-221)+27*S(j),z+114])}
 if(ceremony||arena){let helm=arena?blue:silver;loft(helm,[[23,104,113],[93,98,103],[135,69,71],[155,0,0]])
 for(let t of sides){let X=(x,y,z)=>[t*x,y,z];line(helm,[8,18,16,9],X(0,24,-114),X(68,39,-90),X(94,3,-54),X(77,-83,-59));for(let j=0;j<5;j++)line(j%2?helm:silver,[9,15,1],X(93,11,-24+j*13),X(116,79,11+j*13),X(136+j*6,213-j*19,48+j*20))}line(silver,[3,9,5],[0,17,-127],[0,106,-84],[0,157,0]);if(arena)line(red,5,[-51,33,-88],[-47,-8,-91],[-31,-48,-99],[-32,-87,-96])}return}
 if(k===1){loft(skin,[[91,98,87],[165,83,77],[236,69,66]])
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
}
