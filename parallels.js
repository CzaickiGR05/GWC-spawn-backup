export function parallels(g,k,n){
 const z=n===7,m=n===8,d=n===9,l=n===10,c=n===11,b=n===12,p=n===13,e=n===14,u=n===15,h=n===16,a=k<9?-1:1,S=Math.sin,C=Math.cos,pi=Math.PI
 const black=[.178,.019,268,.61],coal=[.31,.026,260,.66],iron=[.692,.031,250,.34,.64],gold=[.846,.165,91,.37,.51],red=[.547,.211,21,.47],ruby=[.622,.246,22,.25,.2,b||c?2:.36],fire=[.78,.164,56,.28,0,1.5],orange=[.701,.201,43,.47],cyan=[.921,.064,207,.31,0,1.4],white=[.935,.019,231,.57],brass=[.526,.097,45,.47],teal=[.489,.088,196,.51],olive=[.738,.113,99,.74],bone=[.788,.088,78,.55],plum=[.327,.065,316,.53],flesh=[.551,.056,322,.66],blood=[.394,.146,21,.45],navy=[.253,.063,267,.65],scale=[.483,.037,128,.58],skin=z||d?[.745,.022,308,.65]:m?[.804,.066,100,.6]:l?gold:c?flesh:[.711,.095,48,.63],hair=[.298,.053,48,.69],suit=z?navy:m?teal:l?gold:c?plum:u?coal:black,boot=z?gold:m?brass:b?iron:e?orange:suit,mitt=z?gold:b||d||h?skin:e?orange:u?black:suit
 g.scale(.001,.001,.001);g.smooth(1.08)
 function set(c){g.emissive(c[0],c[1],c[2],c[5]||0);g.color(...c.slice(0,3));g.roughness(c[3]);g.metalness(c[4]||0)}
 function line(c,r,...P){set(c);g.tube(P,r,7)}
 function oval(c,x,y,z,w,h,d,a=0){set(c);g.save();g.translate(x,y,z);g.rotate(0,0,a);g.sphere([0,0,0],[w,h,d],16);g.restore()}
 function pad(c,x,y,z,w,h,d,r=0){set(c);g.save();g.translate(x,y,z);g.rotate(0,0,r);g.box([-w/2,-h/2,-d/2],[w/2,h/2,d/2],Math.min(6,w*.24,h*.24,d*.24));g.restore()}
 function plate(c,...P){set(c);for(let i=2;i<P.length;i++)g.tri(P[0],P[i-1],P[i])}
 function loft(c,R,F=0){set(c);let L;for(let [y,w,d,z=0,gap=0] of R){let P=[];for(let i=0;i<=36;i++){let a=gap+(pi*2-gap*2)*i/36,b=F*(S(9*a+y*.05)+.5*S(13*a-y*.06));P.push([(w+b)*S(a),y,z-(d+b)*C(a)])}if(L)for(let i=0;i<36;i++)g.quad(L[i],L[i+1],P[i+1],P[i]);L=P}}
 function band(c,y,w,d,h){loft(c,[[y,w,d],[y+h,w,d]])}
 function cross(x,y,z,r,c,d,e){oval(c,x,y,z,r,r,10);oval(d,x,y,z-8,r*.79,r*.79,8);for(let b of [-1,1])pad(e,x,y,z-17,r*.24,r*1.54,5,b*.78)}
 const sides=[-1,1]
 if(k===0){g.translate(0,-59,0);g.scale(1.08,1.08,1.08)
 loft(skin,[[-104,0,0,-56],[-98,34,29,-60],[-81,60,56,-33],[-49,72,81,-12],[-17,83,96,-2],[31,82,97],[70,76,85],[99,56,61],[118,0,0]])
 if(!c){loft(skin,[[-39,7,5,-107],[-31,17,13,-108],[-21,10,12,-109],[16,7,9,-96]]);for(let t of sides){oval(skin,t*81,-14,1,12,23,16);oval(black,t*10,-35,-116,4,2,2);line(b||l?black:brass,[2,1],[t*26,-38,-91],[t*40,-67,-79])}}
 if(c||z){let w=c?1.58:1;oval(c?plum:blood,0,-64,-87,47*w,37,22);oval(black,0,-61,-99,43*w,33,14);for(let t of sides)for(let j=-5;j<=5;j++){if(z&&j%4===0)continue;let x=j*7*w,y=-62+t*(29-0.42*j*j);set(bone);g.cylinder([x,y,-114+j*j*.47],[x*.93,y-t*(c?21+7*S(j*4):12),-117+j*j*.47],4*w,c?.3:2,6)}
 if(c){oval(plum,0,48,7,108,97,109);for(let t of sides)for(let j=0;j<4;j++)line(flesh,[11,16,4],[t*17,34+j*20,-98+j*8],[t*85,7+j*16,-64],[t*71,-59,19]);oval(black,0,6,-97,61,38,23);oval(ruby,0,7,-119,26,23,10);oval(fire,0,7,-128,6,17,4);return}
 }else{line(l?black:brass,3,[-26,-58,-90],[0,-56,-98],[26,-58,-90]);line(black,1.6,[-28,-59,-90],[0,-59,-100],[28,-59,-90]);oval(b?coal:brass,0,-71,-91,15,2,2)}
 if(z||e||m){let cap=z?navy:e?coal:brass;loft(cap,[[m?-177:-94,m?140:74,m?127:86,6,.97],[-25,93,106,0,.88],[24,96,110],[81,83,86],[116,56,63],[131,0,0]])}
 else if(!d){oval(l?gold:hair,0,75,16,88,55,95);oval(l?gold:hair,0,22,62,84,79,51);for(let t of sides)for(let j=0;j<13;j++){let x=t*j*6;line(l?gold:p&&j>8?iron:j%4?hair:brass,[6,13,15,11,1],[x,72-j*1.6,-89+j*2],[x*1.1,103-j*2,-71],[x*1.17,125-j*4,-19],[x*1.19,121-j*5,54],[x*1.14,l?148-j*5:28,104]);if(l)line(black,2,[x,79,-92+j*2],[x*1.15,118-j*2,-60],[x*1.3,139-j*4,28])}}
 if(m){oval(black,0,24,-103,52,52,24);oval(brass,0,24,-122,46,46,20);oval(fire,0,24,-138,30,30,13);oval(gold,0,24,-149,16,16,5);return}
 for(let t of sides){if(b||z)for(let i=0;i<45;i++){let x=t*(i%10)*6,y=-86+S(i*7)*10+Math.abs(x)*.55;line(z?blood:hair,1.9,[x,y,-94+x*x*.006],[x,y-8,-93+x*x*.006])}
 if(h){pad(black,t*42,0,-97,79,35,12,t*.09);pad(blood,t*42,0,-105,69,26,6,t*.09);line(white,1.4,[t*48,-7,-109],[t*60,8,-109]);line(black,4,[t*76,4,-98],[t*86,6,7]);continue}
 let rim=z||u||l?gold:d?brass:b?iron:black,H=d||b||l?31:z?23:13
 for(let [col,r,off] of [[p?red:rim,H+3,0],[rim,H,4],[d?fire:black,H*.58,10],[d?gold:l?black:ruby,d?8:4,15]])line(col,r,[0,1,-108-off],[t*51,0,-99-off],[t*86,5,-59-off],[t*91,6,-1]);
 if(b){plate(iron,[t*16,-16,-125],[t*54,-54,-111],[t*89,-7,-87]);for(let y of [-22,24])line(black,8,[t*88,y,-21],[t*88,y,49],[0,y,99])}
 if(l)line(black,6,[t*58,-20,-111],[t*53,-58,-86],[t*32,-63,-97],[t*29,-91,-94]);if(z)line(blood,4,[t*39,34,-105],[t*51,58,-88],[t*46,98,-55])}
 if(h)pad(black,0,5,-111,21,6,5);return}
 if(k===1){loft(suit,[[-298,128,99],[-217,155,116],[-127,164,126],[-54,192,140],[33,224,155],[94,217,135],[139,134,94],[166,84,79],[231,66,66]])
 if(m||c){for(let j=0;j<20;j++){let last;for(let r=0;r<=18;r++){let row=[j,j+1].map(i=>{let f=r/18,x=i/10-1;return [x*(163+169*f),118-f*(c?480+262*S(i*1.64):885-90*x*x),92+f*313+32*S(i*1.92)+63*S(f*3)]});set(c?j%3?bone:flesh:j%4?teal:[.416,.082,196,.53]);if(last)g.quad(...last,row[1],row[0]);last=row}}}
 if(u||d)for(let j=0;j<10;j++)band(coal,129+j*9,98-j,96-j,7)
 if(h){plate(white,[0,-181,-159],[-96,143,-130],[0,173,-119],[96,143,-130]);pad(blood,0,-14,-166,42,286,16);pad(red,0,123,-153,40,40,23,.785)}
 for(let t of sides){let X=(x,y,w)=>[t*x,y,w];
 if(h){plate(black,X(0,-210,-161),X(91,143,-133),X(192,104,-82),X(167,-226,-52));plate(coal,X(6,-171,-171),X(75,144,-147),X(142,102,-126),X(109,83,-143),X(153,69,-132));plate(white,X(4,143,-165),X(78,167,-128),X(47,71,-164));line(coal,4,X(54,-161,-143),X(138,-146,-89))}
 if(m||e){line(e?coal:teal,e?62:31,X(163,108,-82),X(92,65,-141),[0,14,-163],X(-131,-82,-108),X(-164,-99,-50));line(e?orange:cyan,e?52:24,X(163,108,-99),X(92,65,-159),[0,14,-183],X(-131,-82,-126),X(-164,-99,-68));if(m){plate(brass,X(42,97,-151),X(99,162,-78),X(226,99,-88),X(183,-8,-142),X(128,69,-151));plate(brass,[0,-39,-165],X(139,-154,-101),X(154,-245,-92),[0,-259,-144])}}
 if(c)for(let i=0;i<6;i++)line(i%2?bone:flesh,[11,22,17,6],X(3,41-i*42,-158+i*6),X(83,59-i*41,-149+i*6),X(165,101-i*41,-94+i*8),X(182,92-i*41,25));
 if(d||u){line(u?olive:black,[44,65,61,41],X(88,177,-11),X(144,98,-79),X(131,-13,-116),X(106,u?-110:-226,-93));line(u?coal:iron,5,X(80,189,-57),X(85,71,-154),X(78,u?-109:-221,-136));if(d)for(let i=0;i<8;i++)oval(iron,...X(114,100-i*42,-150+4*i),9,9,12)}
 if(p||b){plate(coal,X(1,92,-142),X(160,103,-98),X(198,21,-77),X(108,-33,-143),X(1,-14,-161));if(p)line(red,8,X(191,23,-86),X(139,-79,-104),X(159,-137,-41),X(148,-232,-42))}}
 if(u)cross(0,16,-165,47,gold,black,gold);if(z)for(let j=0;j<6;j++)line(j%2?blood:skin,[2,8,1],[-121+j*25,67,-142],[-78+j*23,12,-157],[-64+j*20,-65,-142]);return}
 if(k===2){loft(z?gold:suit,[[-112,91,81],[-51,168,119],[74,163,119]]);let belt=u?iron:z?gold:m?brass:suit;band(belt,17,177,133,65);if(u||b)for(let j=1;j<12;j++){g.save();g.rotate(0,j*pi/6,0);pad(belt,0,51,-141,72,84,42);pad(u?white:coal,0,69,-165,65,33,9);g.restore()}if(u)cross(0,49,-146,43,gold,black,gold);if(h||b)pad(iron,0,49,-137,84,43,13);return}
 let q=(k-3)%6
 if(q===0){g.translate(-12*a,-25,0);loft(d?scale:suit,[[-341,51,59],[-242,68,78],[-149,85,95],[-68,97,101],[-18,92,99],[39,61,69],[52,0,0]],u?5:0)
 if(b||m||u||c){g.rotate(0,0,a*.23);loft(b?iron:m?brass:u?olive:bone,[[-111,125,120],[-31,113,117],[36,89,93],[62,0,0]]);band(coal,-122,124,120,16);if(u){g.rotate(0,-a*pi/2,0);cross(0,-153,-97,36,gold,black,gold)}}
 if(e||d)for(let j=0;j<8;j++){band(d?scale:coal,-137+j*17,99,104,12);if(d){set(iron);g.cylinder([a*79,j*20-127,-42],[a*135,j*20-108,-69],14,1,7)}}return}
 if(q===1){loft(b?iron:d?black:z?gold:suit,[[-301,45,52],[-204,61,69],[-104,76,84],[-45,74,79],[37,51,59]]);if(b||m||u)band(b?iron:m?brass:olive,-285,68,70,47);if(b)for(let j=0;j<4;j++){set(iron);g.torus([a*(68+10*j),-278-j*25,0],j%2?[1,0,0]:[0,0,1],17,5,12)}
 if(d||c)for(let j=0;j<6;j++){band(c?bone:coal,-253+j*32,64+j*4,69+j*4,21);oval(iron,0,-243+j*32,-69-j*4,9,9,9)}
 }else if(q===2){oval(mitt,0,-33,0,45,64,55);for(let j=0;j<4;j++){let y=j*25-37;line(m||z?skin:mitt,[16,15,11],[0,-51,y],[0,-100,y],[-a*32,-118,y]);if(c)line(bone,[13,9,1],[a*11,-85,y],[0,-131,y],[-a*50,-149,y])}oval(mitt,-a*32,-44,-41,19,44,24,a*.5);return}
 else if(q===3){loft(suit,[[-468,63,72],[-339,77,89],[-193,95,110],[-77,99,115],[0,88,99],[48,0,0]]);if(b){band(coal,-206,99,117,36);pad(black,a*96,-207,0,51,158,122);pad(coal,a*116,-182,0,22,70,128)}if(m)pad(brass,0,-100,-116,166,255,37);if(p)line(red,9,[a*94,-21,-29],[a*98,-169,-36],[a*69,-441,-27]);if(z)line(blood,[3,17,1],[11,-38,-112],[-45,-144,-99],[-21,-279,-99]);return}
 else if(q===4){loft(suit,[[-443,53,62],[-122,78,87,9],[12,68,76],[52,44,49]]);loft(boot,[[-445,m?100:61,79],[-281,73,82],[-143,84,94,9],[-119,79,86,8]]);if(m||b)cross(0,-19,-81,61,boot,m?brass:coal,m?black:iron);if(c)for(let j=0;j<6;j++)band(bone,-381+j*53,75+j*3,85+j*3,30);if(p)line(red,8,[a*69,9,-18],[a*76,-162,-29],[a*59,-429,-27]);if(z)band(gold,-177,94,102,71)}
 else{loft(black,[[-98,0,0,-59],[-98,68,133,-59],[-73,74,144,-59]]);loft(h?[.213,.02,268,.25]:boot,[[-75,74,144,-59],[-44,71,142,-59],[-10,61,111,-41],[52,57,64]]);return}
 if(e)for(let t of sides)line(orange,23,[t*52,-115,-74],[-t*42,-258,-72]);if(z)line(blood,[1,10,2],[-58,-144,-73],[0,-180,-89],[37,-237,-69])
}
