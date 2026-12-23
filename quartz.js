export function quartz(g,k,n){
 const day=n===1,classic=n===2,film=n===3,future=n===4,town=n===5,age=n===6,bot=n===7,a=k<9?-1:1,S=Math.sin,C=Math.cos,pi=Math.PI
 const black=[.207,.021,260,.51,.25],dark=[.335,.035,260,.34,.59],iron=[.655,.024,252,.31,.72],white=[.945,.015,236,.29,.32],red=[.499,.183,22,.32,.41],blood=[.343,.123,19,.67],hide=[.347,.062,48,.67],gold=[.775,.103,76,.31,.61],bronze=[.568,.09,59,.39,.69],hair=false?[.793,.093,79,.66]:[.38,.072,54,.76],skin=[.742,.086,50,.59],bone=[.92,.025,74,.53],slate=[.47,.077,240,.5],crease=[.55,.082,39,.68],blue=[.475,.142,249,.27,.57],cyan=[.904,.09,211,.2,0,3],green=[.811,.25,143,.26,0,1.6],ruby=[.629,.232,23,.2,0,2],navy=[.255,.084,262,.59],coal=[.24,.014,265,.36],yellow=[.847,.165,91,.48],tan=[.375,.063,51,.52],suit=day?[.424,.168,257,.72]:bot?blue:film?coal:navy,trim=bot||town?gold:yellow,boot=day?tan:classic?yellow:bot?blue:black,mane=film?[.231,.029,48,.72]:hair
 g.scale(.001,.001,.001);g.smooth(1.08)
 function set(c){g.emissive(c[0],c[1],c[2],c[5]||0);g.color(...c.slice(0,3));g.roughness(c[3]);g.metalness(c[4]||0)}
 function line(c,r,...P){set(c);g.tube(P,r,7)}
 function oval(c,x,y,z,w,h,d,a=0){set(c);g.save();g.translate(x,y,z);g.rotate(0,0,a);g.sphere([0,0,0],[w,h,d],16);g.restore()}
 function pad(c,x,y,z,w,h,d,r=0){set(c);g.save();g.translate(x,y,z);g.rotate(0,0,r);g.box([-w/2,-h/2,-d/2],[w/2,h/2,d/2],Math.min(6,w*.24,h*.24,d*.24));g.restore()}
 function plate(c,...P){set(c);for(let i=2;i<P.length;i++)g.tri(P[0],P[i-1],P[i])}
 function loft(c,R,F=0){set(c);let L;for(let [y,w,d,z=0,gap=0] of R){let P=[];for(let i=0;i<=36;i++){let a=gap+(pi*2-gap*2)*i/36,b=F*(S(9*a+y*.05)+.5*S(13*a-y*.06));P.push([(w+b)*S(a),y,z-(d+b)*C(a)])}if(L)for(let i=0;i<36;i++)g.quad(L[i],L[i+1],P[i+1],P[i]);L=P}}
 function letter(c,x,y,z,f){for(let a of [-1,1])pad(c,x+a*10*f,y,z,10*f,47*f,5*f,a*.406);pad(c,x,y-5*f,z,28*f,8*f,5*f)}
 function band(c,y,w,d,h){loft(c,[[y,w,d],[y+h,w,d]])}
 function star(c,x,y,z,r){function t(j){let l=j%2?.44*r:r;return [x+l*S(j*pi/5),y+l*C(j*pi/5),z]}for(let j=0;j<10;j++)plate(c,[x,y,z-11],t(j),t(j+1))}
 function cross(x,y,z,r,c,d,e){oval(c,x,y,z,r,r,10);oval(d,x,y,z-8,r*.79,r*.79,8);for(let b of [-1,1])pad(e,x,y,z-17,r*.24,r*1.54,5,b*.78)}
 if(!k){g.translate(0,-59,0);g.scale(1.08,1.08,1.08)
 if(bot){loft(blue,[[-93,66,69],[-69,92,99],[31,103,109],[82,93,96],[115,66,73],[137,0,0]]);loft(gold,[[-103,51,55,-27],[-72,76,86,-17],[-30,88,102,-11],[-7,86,108,-7]]);pad(gold,0,-68,-103,102,55,18);line(iron,4,[101,1,5],[121,159,11]);oval(red,121,159,11,7,9,7)}else{
 loft(skin,[[-103,0,0,-62],[-98,31,30,-56],[-84,54,58,-32],[-61,69,79,-12],[-40,72,89,-7],[-17,81,93,-3],[12,79,93],[63,81,91,3],[98,60,67],[117,0,0]])
 loft(skin,[[-37,6,6,-104],[-31,15,12,-106],[-25,12,13,-110],[9,8,10,-97]])
 for(let b of [-1,1]){oval(skin,12*b,-32,-103,9,6,10);oval(crease,10*b,-36,-109,4,2,3);oval(skin,b*81,-13,1,12,27,17);oval(crease,b*87,-12,-11,5,17,5);line(crease,[1,2,1],[b*4,-55,-98],[b*18,-57,-95],[b*30,-59,-89]);if(age)for(let i=0;i<60;i++){let x=i%12*5,y=-74-17*S(i*4)+x*.2;line(hide,.85,[x*b,y,-93+x*x*.007],[x*b,y-4,-92+x*x*.007])}}
 oval(crease,0,-61,-94,20,3,3);line(hide,1.6,[-30,-59,-90],[0,-58,-99],[30,-59,-90])
 if(classic){loft(navy,[[-92,72,82,0,1.01],[-21,91,101,0,.88],[17,93,106],[78,86,91],[116,60,61],[133,0,0]])}
 else{oval(mane,0,74,14,91,58,99);oval(mane,0,21,59,88,88,56);for(let b of [-1,1])for(let j=0;j<14;j++){let x=film?0:future?43:31,z=-88+j*10,c=j%4?mane:film?hide:[.445,.069,54,.72];line(c,[7,15,17,13,3],[x,77+j*2,z],[x*.64+b*35,109+9*S(j*.6),z-4],[b*73,87+8*C(j*.6),z+7],[b*88,47,z+24],[b*79,age?-92:-6,z+38]);if(age)line(c,[13,19,18,11,1],[b*73,52,20+j*5],[b*82,-36,73+j*4],[b*(66+23*S(j)),-153,133+j*4],[b*(70+48*S(j)),-272,192+j*4],[b*(83+62*S(j)),-346+43*S(j),239+j*4])}}}
 let rim=film?dark:day||future?iron:gold,h=film||day?15:future||town?28:22
 for(let b of [-1,1]){oval(rim,b*93,1,0,15,h+6,29);oval(black,b*106,2,0,4,h*.68,15);line(black,11,[b*95,0,-8],[b*92,0,45],[b*54,0,91]);if(age&&b<0)pad(gold,-52,-8,-104,72,45,14,.18)}
 function wrap(c,d,h){set(c);let prev;for(let i=-24;i<=24;i++){let u=i*.061,x=(98+d)*S(u),z=-(114+d)*C(u),P=[[x,h+1,z],[x,1-h,z]];if(prev)g.quad(prev[0],prev[1],P[1],P[0]);prev=P}}
 wrap(rim,4,h);wrap(black,6,h*.58);wrap([.506,.202,16,.14,.42,film?.21:.62],8,film?3:6);wrap([.811,.11,12,.19,.3,.42],9,1.2);for(let b of [-1,1])line(rim,4,[0,b*h,-118],[b*46,b*h,-106],[b*87,b*h,-61],[b*101,b*h,-12]);return}
 if(k===1){loft(suit,[[-303,125,96],[-221,155,119],[-147,161,125],[-65,189,138],[2,222,151],[52,226,154],[101,208,129],[137,144,96],[168,78,81],[234,63,65]])
 band(bot?gold:classic?navy:black,146,95,98,40)
 for(let b of [-1,1]){let m=(x,y,z)=>[x*b,y,z];if(!classic)for(let j=0;j<3;j++)line(film?dark:black,3,m(0,10-j*57,-155+j*8),m(103,37-j*61,-141+j*11),m(191,83-j*56,-75));
 if(day||future||town||bot){let X=future?-58:0,P=[m(128,-188,91),m(181,64,88),m(147,137,0),m(128,99,-113),[X,-10,-167]];if(bot)P.pop();line(future?yellow:black,town?49:32,...P);line(future?black:trim,town?44:future?29:22,...P.map(([x,y,z])=>[x,y+6,z-12]));if(day)pad(dark,...m(138,116,-99),67,66,35,b*.56)}
 if(bot){oval(blue,...m(91,23,-89),138,102,79);oval(black,...m(137,-59,-116),42,42,16);oval(red,...m(137,-59,-132),31,31,8);line(iron,3,m(115,-71,-142),m(155,-49,-142))}}
 if(age){line(yellow,34,[-141,-243,-95],[-32,-91,-155],[112,77,-152],[156,128,-61],[153,119,69],[-95,-221,113]);for(let j=0;j<6;j++)pad(gold,-108+j*47,-196+j*59,-170+Math.abs(j-2)*14,68,49,29,-.65)}
 if(day||future){let x=future?-58:0;line(future?yellow:black,32,[x,-8,-167],[x,-137,-136],[x,-234,-123]);line(future?black:yellow,future?30:22,[x,-8,-179],[x,-137,-149],[x,-234,-135]);cross(x,-9,-204,43,iron,red,future?iron:black)}if(film)line(black,5,[0,149,-104],[0,35,-161],[0,-167,-128],[0,-243,-119]);return}
 if(k===2){loft(classic?yellow:bot?gold:suit,[[-111,91,81],[-51,168,119],[74,163,119]]);band(classic?red:town||age||bot?trim:black,15,178,145,72);if(day||future||bot||age)for(let i=1;i<12;i++){g.save();g.rotate(0,i*pi/6,0);pad(future?black:trim,0,47,-146,69,87,43);pad(future?dark:gold,0,71,-171,67,33,9);g.restore()}if(town)band(gold,-41,171,123,26);cross(0,52,-151,41,film?coal:future||day?iron:trim,film?black:classic||town?yellow:red,bot?gold:film?dark:black);return}
 let p=(k-3)%6,arm=age?a>0?skin:yellow:bot?gold:suit,mitt=bot?gold:classic?yellow:black
 if(p===0){g.translate(-a*12,-25,0);loft(arm,[[-335,51,59],[-254,65,75],[-163,83,93],[-85,95,101],[-26,97,98],[25,67,75],[44,0,0]]);if(age&&a>0)oval(skin,0,-171,-53,65,103,51);if(bot||film||age&&a<0)for(let j=0;j<10;j++)band(film?black:gold,-265+21*j,72+3*j,81+3*j,15);
 if(town||bot||age&&a<0){g.rotate(0,0,a*.29);loft(age?yellow:bot?blue:navy,[[-121,132,131],[-49,128,126],[15,118,119],[62,75,75],[74,0,0]]);band(trim,-128,134,134,28);if(bot)oval(red,0,-52,-126,43,43,13);if(town)band(gold,-222,78,89,32)}return}
 if(p===1){loft(age||bot?trim:mitt,[[-297,44,51],[-210,58,66],[-118,75,83],[-40,72,80],[41,51,58]]);if(day||town)for(let j=0;j<2;j++)band(yellow,-272+j*36,56+j*6,62+j*6,14);if(film||bot||age||future)for(let j=0;j<9;j++)band(bot?gold:film?coal:dark,-263+j*23,58+j*4,65+j*4,17);if(age||future||bot){pad(age||bot?trim:dark,0,-152,-75,121,159,44);pad(black,0,-139,-99,66,99,9)}return}
 if(p===2){oval(mitt,0,-32,0,43,62,54);for(let i=0;i<4;i++){let z=i*25-37;line(mitt,[15,14,11],[0,-48,z],[0,-99,z],[-a*34,-119,z]);oval(bot?bronze:mitt,a*11,-77,z,11,16,11)}oval(mitt,-a*32,-44,-41,18,42,23,a*.5);return}
 if(p===3){loft(suit,[[-465,63,72],[-339,77,89],[-193,95,110],[-77,99,115],[0,88,99],[48,0,0]],day?3:0);if(day){band(yellow,-197,101,118,28);pad(blue,a*89,-239,0,45,156,139);pad(yellow,a*112,-189,0,15,29,135)}if(bot)band(gold,-235,96,111,67);if(film)for(let j=0;j<9;j++)pad(black,a*91,-95-j*20,23,23,16,129);return}
 if(p===4){loft(suit,[[-439,53,62],[-125,77,88,9],[9,68,75],[52,44,49]]);loft(boot,[[-445,61,69],[-306,65,77],[-143,84,92,9],[-124,77,86,8]]);if(classic||bot)band(trim,-186,93,99,77);if(age||bot){pad(trim,0,-269,-80,81,271,32);band(trim,-417,72,81,32)}if(day||film)for(let j=0;j<10;j++)for(let b of [-1,1])line(black,4,[b*36,-168-j*24,-78+j],[-b*36,-192-j*24,-78+j]);return}
 loft(black,[[-98,0,0,-59],[-98,68,133,-59],[-73,74,144,-59]]);loft(bot?gold:boot,[[-75,74,144,-59],[-41,71,142,-59],[-10,61,111,-41],[52,57,64]]);if(day||film)for(let i=0;i<4;i++)line(black,4,[-35,25-i*14,-87-i*17],[35,16-i*14,-87-i*17])
}
