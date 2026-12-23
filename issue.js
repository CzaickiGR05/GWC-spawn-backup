export function issue(g,k,n){
const serum=n===0,cas=n===1,classic=n===2,tank=n===3,ice=n===4,fire=n===5,rot=n===6,ops=n===7,wolf=n===8,spy=n===9,plain=serum||cas,bare=plain||spy,side=k<9?-1:1,pi=Math.PI,S=Math.sin,C=Math.cos,old=false
const black=[.148,.02,274,.6],dark=[.26,.034,253,.68],blue=[.55,.183,249,.56],navy=[.32,.082,256,.73],metal=[.41,.14,264,.28,.67],white=[.96,.008,235,.44],iron=[.755,.02,248,.27,.78],red=[.555,.223,24,.41],gold=[.81,.174,79,.26,.68],skin=[.71,.086,49,.55],crease=[.53,.095,43,.61],bone=[.9,.026,82,.82],slate=[.36,.066,240,.49],hair=[spy?.68:.45,.082,71,.64],hide=[.34,.057,44,.61],fur=[.75,.102,76,.86],coat=[.286,.022,55,.69],khaki=[.525,.052,83,.89],suit=serum?bone:cas?coat:ops?black:fire?[.36,.142,22,.38]:ice||spy||rot?navy:tank?metal:blue,pants=serum?khaki:cas||rot||ops?black:fire?white:ice?blue:suit,mitt=plain?skin:ops||rot||spy?black:red,boot=ice?[.39,.117,24,.53]:spy?hide:cas||rot||ops?black:red,mask=fire?gold:suit
 g.scale(.001,.001,.001);g.smooth(1.08)
 function set(c){g.color(...c.slice(0,3));g.roughness(c[3]);g.metalness(c[4]||0)}
 function line(c,r,...P){set(c);g.tube(P,r,7)}
 function oval(c,x,y,z,w,h,d,a=0){set(c);g.save();g.translate(x,y,z);g.rotate(0,0,a);g.sphere([0,0,0],[w,h,d],16);g.restore()}
 function pad(c,x,y,z,w,h,d,r=0){set(c);g.save();g.translate(x,y,z);g.rotate(0,0,r);g.box([-w/2,-h/2,-d/2],[w/2,h/2,d/2],Math.min(6,w*.24,h*.24,d*.24));g.restore()}
 function plate(c,...P){set(c);for(let i=2;i<P.length;i++)g.tri(P[0],P[i-1],P[i])}
 function loft(c,R,F=0){set(c);let L;for(let [y,w,d,z=0,gap=0] of R){let P=[];for(let i=0;i<=36;i++){let a=gap+(pi*2-gap*2)*i/36,b=F*(S(9*a+y*.05)+.5*S(13*a-y*.06));P.push([(w+b)*S(a),y,z-(d+b)*C(a)])}if(L)for(let i=0;i<36;i++)g.quad(L[i],L[i+1],P[i+1],P[i]);L=P}}
 function letter(c,x,y,z,f){for(let a of [-1,1])pad(c,x+a*10*f,y,z,10*f,47*f,5*f,a*.406);pad(c,x,y-5*f,z,28*f,8*f,5*f)}
 if(!k&&!wolf){g.translate(0,-61,0);g.scale(1.09,1.09,1.09)
 loft(skin,[[-102,0,0,-60],[-98,32,37,-47],[-87,54,56,-32],[-70,71,72,-13],[-54,73,83,-7],[-29,76,90,-3],[-15,81,92],[0,81,86],[13,81,92],[29,82,97],[67,80,91,5],[94,62,75,8],[115,30,37],[119,0,0]])
 loft(skin,[[-38,5,5,-101],[-33,15,12,-103],[-27,13,15,-106],[-8,10,11,-98],[16,9,7,-88]])
 for(let a of [-1,1]){let m=(x,y,z)=>[a*x,y,z];oval(skin,...m(80,-9,1),13,29,16);oval(crease,...m(86,-9,-10),6,16,7);oval(skin,...m(12,-32,-101),8,6,10);oval(crease,...m(10,-36,-108),4,2,4);oval(bone,...m(33,1,-83),16,6,7);oval(slate,...m(32,1,-90),6,6,2);oval(black,...m(32,1,-92),3,4,1);oval(white,...m(30,3,-93),1,1,1);line(hide,[1,2,1],m(16,0,-88),m(31,8,-90),m(51,3,-80));line(old?iron:hair,[2,5,4,1],m(12,13,-93),m(28,18,-94),m(48,21,-83),m(62,15,-67));line(crease,[.5,old?2:1,.4],m(17,-34,-98),m(29,-45,-91),m(36,-61,-81));if(old){for(let j=0;j<3;j++)line(crease,.8,m(21,-6-3*j,-89),m(39,-10-j*3,-83),m(62,-5-5*j,-64));line(crease,1,m(8,14,-91),m(9,35,-97))}
 if(!bare){line(mask,[10,12,14,17,14],m(0,1,-104),m(17,-13,-102),m(44,-20,-89),m(69,-20,-60),m(85,-4,-21));line(mask,[13,14,17,20],m(0,9,-105),m(35,18,-98),m(62,17,-78),m(79,-17,-40));oval(mask,...m(81,18,25),16,61,79)
 if(ops||rot)oval(black,...m(33,1,-95),30,15,8,a*.21)
 if(classic||ice||tank)for(let j=0;j<3;j++)line(tank?iron:white,[7,8,1],m(88,23,-19),m(109,30+j*10,0),m(128+j*5,44+j*18,25))
 if(tank||fire)line(mask,[21,16,12,14],m(80,-3,-36),m(70,-61,-58),m(40,-95,-78),m(0,-102,-89))
 }else{oval(hair,...m(75,56,21),15,52,63);for(let i=0;i<10;i++)line(i%3?hair:fur,[3,7,2],m(84,21+i*5,-17),m(86,48+i*5,23),m(61,44+i*3,78))}}
 if(rot){oval(black,0,-58,-91,39,14,6);for(let j=-5;j<=5;j++)pad(bone,j*6,-59+j*j*.36,-99+j*j*.16,5,14,4,j*.08)}else{oval(crease,0,-60,-90,22,4,4);line(hide,1.5,[-27,-57,-85],[0,-56,-95],[27,-57,-85])}
 if(bare){oval(hair,0,79,17,90,54,100);oval(hair,0,37,60,84,87,52);for(let j=-11;j<=11;j++){let x=j*7;line(j%5?hair:fur,[2,11,14,11,4],[x,64-x*x*.005,-80+x*x*.01],[x*.9-13,105-x*x*.007,-71+x*x*.005],[x*.86+12,129-x*x*.007,-14],[x,105-x*x*.007,61],[x,9,107-x*x*.009]);if(serum&&j<5)line(j%4?hair:fur,[8,9,1],[x,101,-63],[x*.77+24,88,-88],[x*.5+39,38+14*S(j),-92])}return}
 loft(mask,[[10,89,106],[29,96,109],[66,94,107],[101,78,90],[132,41,52],[137,0,0]])
 if(rot){let P=[];for(let j=0;j<50;j++)P.push([j*.79*S(j*.31),62+j*.79*C(j*.31),-114]);g.emissive(.57,.23,25,1);line(red,4,...P);g.emissive(0,0,0,0)}else if(fire){g.emissive(.74,.17,65,.65);for(let a of [-1,1])for(let j=0;j<4;j++)line(gold,[13,15,1],[0,28+j*12,-115],[a*65,48+j*19,-100],[a*(101+j*11),89+j*26,-41]);g.emissive(0,0,0,0)}else letter(ops?iron:white,0,62,-111,1.26);return}
 if(!k){g.translate(0,-57,0);oval(hide,0,12,5,111,117,110);oval(blue,0,55,-12,116,92,111);letter(white,0,84,-124,1.35)
 for(let a of [-1,1]){let m=(x,y,z)=>[a*x,y,z];line(fur,[41,30,2],m(72,76,-13),m(86,129,4),m(103,185,15));plate(hide,m(59,93,-50),m(105,98,-45),m(101,173,2));for(let j=0;j<12;j++)line(j%3?fur:bone,[18,16,1],m(67,41-j*10,-61),m(97,27-j*10,-53),m(141-j*4+10*S(j*7),36-j*15,-31));oval(black,...m(43,12,-104),32,21,15,a*.28);oval(gold,...m(42,10,-118),11,8,5);oval(black,...m(41,10,-123),3,7,2);line(blue,[13,13,1],m(0,25,-126),m(59,36,-115),m(120,9,-44));oval(fur,...m(26,-39,-137),37,30,57);line(bone,[8,1],m(39,-53,-161),m(34,-83,-170))}
 oval(hide,0,-73,-124,47,27,62);oval(black,0,-62,-135,52,14,54);oval(fur,0,-18,-112,32,40,62);oval(black,0,-26,-190,32,20,16);return}
 function thorn(x,y,z,a){line(black,[26,17,1],[x,y,z],[x+a*31,y+39,z],[x+a*54,y+116,z+37])}
 function trim(c,y,w,d,h){loft(c,[[y,w,d],[y+h,w,d]])}
 function scales(w,y,d,rows){for(let j=0;j<rows;j++)for(let i=0;i<24;i++){let a=(i+j%2*.5)*pi/12;g.save();g.rotate(0,a,0);let b=y-j*19,r=w*.134;plate(blue,[-r,b,-d],[0,b+6,-d-4],[r,b,-d],[0,b-18,-d-5]);line(navy,1.6,[-r,b,-d],[0,b-18,-d-6],[r,b,-d]);g.restore()}}
 if(k===1){loft(bare?skin:suit,[[95,105,92],[154,80,81],[254,65,68]]);loft(cas?white:suit,[[-304,121,87],[-257,143,106],[-226,159,120],[-155,166,126],[-79,190,139],[-26,221,151],[33,235,158],[86,224,140],[119,190,116],[155,98,86],[160,69,71]],ice?4:plain?2:0)
 if(plain){trim(cas?white:bone,147,96,94,14);if(cas){loft(coat,[[-339,200,162,0,.37],[-222,193,149,0,.34],[-60,218,168,0,.32],[36,250,175,0,.32],[117,214,143,0,.37],[169,103,103,0,.65],[199,98,98,0,.65]],3);for(let a of [-1,1])line(iron,2,[a*72,-339,-152],[a*65,-222,-142],[a*70,-60,-161],[a*79,36,-168],[a*78,117,-135],[a*63,169,-85],[a*60,199,-81])}else for(let j=0;j<8;j++){let y=-58-j*34;line(bone,[1,5,3,1],[-147,y,-78],[-99,y-12,-108],[0,y-21,-130-(j===0?11:0)],[123,y,-92])}return}
 if(classic){g.save();g.scale(1.42,1,1);scales(166,81,162,7);g.restore()}
 if(ice){loft(navy,[[-322,191,149],[-231,202,151],[-74,210,151],[33,243,163],[116,208,128],[141,120,98]],4);for(let j=0;j<36;j++){let a=j*pi/18;line(j%3?iron:white,[25,32,2],[117*S(a),148,-104*C(a)],[139*S(a),154,-111*C(a)],[173*S(a),124+13*S(j*4),-137*C(a)])}}
 for(let a of [-1,1]){let m=(x,y,z)=>[a*x,y,z];if(classic||wolf||tank)for(let j=0;j<3;j++){g.save();g.rotate(0,a*(j+.5)*.41,0);for(let i=0;i<(tank?4:1);i++)pad(j===1?white:red,0,-141+(tank?65-i*44:0),-141,73,tank?42:174,20);g.restore()}
 if(ice||spy){line(spy?hide:black,18,m(163,-94,-82),m(187,26,-111),m(163,112,-91),m(145,148,0),m(169,88,104),m(159,-154,79));pad(iron,...m(174,75,-121),41,29,10,a*.24)}
 if(spy)for(let j=0;j<2;j++)line(iron,12,m(82,65-j*34,-151),m(139,70-j*34,-128),m(205,78-j*34,-71))
 if(tank){oval(metal,...m(98,26,-85),148,121,102,a*.18);line(iron,10,m(0,-96,-163),m(130,-81,-158),m(219,-15,-103))}
 if(fire||rot){g.emissive(fire?.77:.54,fire?.16:.22,fire?70:26,fire?.84:.25);for(let j=0;j<3;j++)line(fire?gold:red,[14,23,1],m(0,-46+j*26,-177),m(85,1+j*24,-164),m(163+j*25,11+j*47,-104));line(fire?gold:red,[1,29,5],m(0,-129,-153),m(7,-17,-182),m(21,84,-168));g.emissive(0,0,0,0);for(let j=0;j<3;j++)oval(fire?gold:black,...m(57,-107-j*59,-119),63,36,28,-a*.14)} }
 if(fire||rot)return
 if(spy){set(iron);g.torus([0,15,-167],[0,0,1],92,8,40)}
 function tip(j){let r=(j%2?.43:1)*(spy?81:tank?135:104);return [r*S(j*pi/5),12+r*C(j*pi/5),tank?-193:-175]}
 for(let j=0;j<10;j++)plate(spy?iron:white,[0,12,tank?-215:-185],tip(j),tip(j+1));return}
 if(k===2){loft(pants,[[-118,100,80],[-60,165,116],[61,169,122]]);if(serum){loft(khaki,[[5,176,133],[94,181,145],[110,159,128]]);trim(khaki,77,184,147,26);pad(hide,0,91,-149,11,11,5)}if(plain||ice)return;let c=ops?iron:spy||fire?hide:black;trim(c,21,185,150,63);pad(iron,0,53,-152,78,49,14);if(ops||spy||fire)for(let j=1;j<12;j++){g.save();g.rotate(0,j*pi/6,0);pad(c,0,51,-155,63,84,38);pad(c,0,75,-177,67,33,11);pad(iron,0,64,-185,12,15,5);g.restore()}return}
 let p=(k-3)%6,a=side
 if(!p){g.translate(-a*13,-29,0);let c=serum||ice?skin:wolf?fur:classic?white:suit
 loft(c,[[-341,50,58],[-270,65,73],[-191,81,95],[-123,89,97],[-58,101,105],[-2,85,88],[26,44,52],[31,0,0]],cas?3:1)
 if(serum||classic)loft(suit,[[-143,94,105],[-75,108,112],[0,93,96],[37,45,48],[39,0,0]])
 if(classic)scales(105,-19,109,6)
 if(ice||wolf){loft(ice?navy:white,[[-343,57,66],[-221,85,104],[-114,98,104]],3);trim(ice?red:blue,-127,99,108,18);if(wolf)for(let j=0;j<17;j++){let t=j*.37;line(fur,[15,1],[94*S(t),-78,100*C(t)],[105*S(t),-148-24*S(j),109*C(t)])}}
 if(tank||fire){let t=fire?gold:metal;g.rotate(0,0,a*.25);for(let j=0;j<3;j++){let y=j*49-142,w=(tank?139:111)+j*6;loft(t,[[y,w, w],[y+39,w-7,w-4],[y+74,w*.65,w*.69],[y+99,0,0]]);trim(tank?iron:gold,y,w+3,w+3,9)}}
 if(rot)for(let j=-2;j<=2;j++)thorn(a*74,-54,39*j,a)
 if(spy)for(let j=0;j<2;j++)trim(iron,-88+j*38,105,111,23)
 }
 if(p===1){loft(serum?skin:wolf||classic?white:suit,[[-296,42,45],[-224,51,55],[-116,70,79],[-58,76,82],[22,59,67],[48,34,41]],cas||ice?3:1)
 if(!plain){let c=fire?gold:mitt,w=classic||wolf||tank?106:81;loft(c,[[-299,51,57],[-241,62,65],[-164,74,81],[-95,w,w+5],[-91,72,81]])
 if(rot||fire)for(let j=0;j<3;j++)line(c,[21,22,1],[a*43,-236+j*49,0],[a*82,-205+j*49,0],[a*137,-151+j*49,25]);if(ops||spy||tank||rot)for(let i=0;i<3;i++)trim(ops?iron:rot?dark:tank?red:hide,-257+i*46,65+i*8,70+i*8,21)} }
 if(p===2){oval(mitt,0,-33,0,43,63,54);for(let j=0;j<4;j++){let z=j*25-37;line(mitt,[15,14,12],[0,-49,z],[1,-87,z],[-a*9,-106,z]);line(spy?skin:mitt,[13,10],[-a*8,-103,z],[-a*32,-121,z]);if(rot||wolf)line(wolf?bone:dark,[10,1],[-a*28,-116,z],[-a*53,-156,z])}oval(mitt,-a*34,-46,-43,19,44,22,a*.48)}
 if(p===3){loft(pants,[[-467,64,72],[-360,79,86],[-205,93,107],[-95,104,121],[-21,94,101],[54,0,0]],ice||plain?3:1);if(spy||fire)line(spy?red:black,21,[a*92,-60,-37],[a*85,-219,-37],[a*58,-421,-36]);if(spy||ops&&a>0){trim(spy?hide:dark,-239,99,117,38);if(a>0){pad(spy?hide:black,106,-160,0,62,208,115);pad(iron,136,-116,0,11,42,84)}}}
 if(p===4){loft(pants,[[-443,55,62],[-234,68,75,9],[-127,78,86,11],[-25,72,81],[31,69,76],[56,31,38]],plain||ice?3:1);if(!plain){let w=classic||wolf?106:89;loft(boot,[[-450,63,71],[-301,71,82],[-182,84,95,9],[-118,w,w+7,10],[-111,75,86,10]]);if(ops||tank||fire||rot)oval(fire?gold:tank?metal:dark,0,-22,-73,72,93,33);for(let j=0;j<3;j++){let y=-380+j*85;if(rot)thorn(a*56,y,-32,a);if(spy||tank||fire){trim(fire?gold:tank?metal:hide,y,75+j*7,86+j*8,fire?74:33);pad(iron,a*(72+7*j),y+12,-15,11,21,35)}}if(ice)for(let i=0;i<9;i++)for(let s of [-1,1])line(hide,5,[s*31,-416+i*28,-77],[-s*31,-387+i*28,-79])}}
 if(p===5){if(serum){oval(skin,0,-14,-19,57,77,92);oval(skin,0,-56,-74,66,43,121);for(let j=0;j<5;j++)oval(skin,a*(j*25-47),-75,-191+j*6,16-j,21,31-j*3);return}loft(black,[[-99,66,132,-62],[-90,77,149,-62],[-69,76,149,-62]]);loft(fire?gold:boot,[[-71,75,147,-62],[-41,71,145,-62],[-12,67,119,-43],[25,61,87,-15],[56,59,65]]);if(rot)for(let j=-2;j<=2;j++)line(dark,[19,1],[j*22,-56,-177],[j*29,-94,-238])}
}
