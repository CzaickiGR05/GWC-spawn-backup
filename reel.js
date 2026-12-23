export function reel(g,k,n){
 const tv=n===1,rub=n===2,noir=n===3,disk=n===4,dead=n===5,king=n===6,mega=n===7,fight=n===8,tech=disk||mega||fight,old=false,a=k<9?-1:1,S=Math.sin,C=Math.cos,pi=Math.PI
 const black=[.18,.013,258,.51],dark=[.29,.034,258,.53],navy=[.29,.069,259,.81],blue=[.48,.156,257,.32,.25],sky=[.664,.122,248,.31],white=[.935,.012,247,.56],iron=[.765,.031,253,.3,.63],bone=[.823,.042,88,.78],bronze=[.523,.092,59,.37,.56],gold=[.795,.133,81,.39,.57],hide=[.357,.066,49,.62],red=[.514,.19,21,.39],blood=[.324,.116,19,.64],hair=[.355,.065,46,.81],violet=[.48,.148,295,.36],forest=[.363,.078,159,.8],orange=[.684,.21,45,.32],cyan=[.84,.119,208,.27],slate=[.42,.064,238,.44],skin=dead?[.646,.044,135,.79]:[.72,.079,51,.57],crease=dead?blood:[.56,.092,44,.63],coat=tv?sky:rub?[.379,.108,258,.73]:noir?dark:dead?navy:king?[.425,.082,106,.82]:mega?violet:blue,mask=mega?iron:coat,pants=king?[.574,.079,70,.83]:coat,boot=king||noir?black:dead?hide:mega?iron:red,mitt=king||disk||noir?black:dead?skin:mega?a<0?orange:blue:red
 g.scale(.001,.001,.001);g.smooth(1.08)
 function set(c){g.color(...c.slice(0,3));g.roughness(c[3]);g.metalness(c[4]||0)}
 function line(c,r,...P){set(c);g.tube(P,r,7)}
 function oval(c,x,y,z,w,h,d,a=0){set(c);g.save();g.translate(x,y,z);g.rotate(0,0,a);g.sphere([0,0,0],[w,h,d],16);g.restore()}
 function pad(c,x,y,z,w,h,d,r=0){set(c);g.save();g.translate(x,y,z);g.rotate(0,0,r);g.box([-w/2,-h/2,-d/2],[w/2,h/2,d/2],Math.min(6,w*.24,h*.24,d*.24));g.restore()}
 function plate(c,...P){set(c);for(let i=2;i<P.length;i++)g.tri(P[0],P[i-1],P[i])}
 function loft(c,R,F=0){set(c);let L;for(let [y,w,d,z=0,gap=0] of R){let P=[];for(let i=0;i<=36;i++){let a=gap+(pi*2-gap*2)*i/36,b=F*(S(9*a+y*.05)+.5*S(13*a-y*.06));P.push([(w+b)*S(a),y,z-(d+b)*C(a)])}if(L)for(let i=0;i<36;i++)g.quad(L[i],L[i+1],P[i+1],P[i]);L=P}}
 function letter(c,x,y,z,f){for(let a of [-1,1])pad(c,x+a*10*f,y,z,10*f,47*f,5*f,a*.406);pad(c,x,y-5*f,z,28*f,8*f,5*f)}
 if(!k){g.translate(0,-61,0);g.scale(1.09,1.09,1.09)
 loft(skin,[[-102,0,0,-60],[-98,32,37,-47],[-87,54,56,-32],[-70,71,72,-13],[-54,73,83,-7],[-29,76,90,-3],[-15,81,92],[0,81,86],[13,81,92],[29,82,97],[67,80,91,5],[94,62,75,8],[115,30,37],[119,0,0]])
 loft(skin,[[-38,5,5,-101],[-33,15,12,-103],[-27,13,15,-106],[-8,10,11,-98],[16,9,7,-88]])
 for(let a of [-1,1]){let m=(x,y,z)=>[a*x,y,z];oval(skin,...m(80,-9,1),13,29,16);oval(crease,...m(86,-9,-10),6,16,7);oval(skin,...m(12,-32,-101),8,6,10);oval(crease,...m(10,-36,-108),4,2,4);oval(bone,...m(33,1,-83),16,6,7);oval(slate,...m(32,1,-90),6,6,2);oval(black,...m(32,1,-92),3,4,1);oval(white,...m(30,3,-93),1,1,1);line(hide,[1,2,1],m(16,0,-88),m(31,8,-90),m(51,3,-80));line(old?iron:hair,[2,5,4,1],m(12,13,-93),m(28,18,-94),m(48,21,-83),m(62,15,-67));line(crease,[.5,old?2:1,.4],m(17,-34,-98),m(29,-45,-91),m(36,-61,-81));if(old){for(let j=0;j<3;j++)line(crease,.8,m(21,-6-3*j,-89),m(39,-10-j*3,-83),m(62,-5-5*j,-64));line(crease,1,m(8,14,-91),m(9,35,-97))}
 if(king){for(let j=0;j<15;j++){let x=j*5,z=-94*Math.sqrt(1-(x/81)**2);line(j%5?hair:hide,[6,8,2],m(x,x>54?-15:-67,z),m(x,-86+x*.39,z),m(x*.7,-124+x*.49,z+18));if(j<8)line(hair,[5,6,1],m(x,-43-x*.24,-97),m(x+6,-48-x*.22,-99),m(x+10,-54-x*.37,-95))}continue}
 if(tv||mega||disk){let c=tv?[.31,.078,12,.14,.45]:mega?[.81,.164,73,.22]:cyan;oval(black,...m(38,3,-96),45,25,15,a*.15);if(!tv)g.emissive(c[0],c[1],c[2],mega?.63:.35);oval(c,...m(38,3,-106),41,mega||tv?22:11,12,a*.16);line(white,[.8,2,.5],m(12,10,-116),m(33,15,-118),m(62,15,-115));g.emissive(0,0,0,0);line(black,7,m(0,5,-111),m(9,5,-110))}
 else{line(mask,[10,12,14,16,14],m(0,0,-104),m(17,-14,-101),m(44,-20,-88),m(68,-22,-61),m(84,-4,-21));line(mask,[12,13,15,17],m(0,11,-105),m(35,20,-97),m(62,18,-77),m(76,-18,-45))}
 if(dead){oval(black,...m(34,1,-94),28,14,10);g.emissive(1,0,0,1.5);oval(white,...m(34,1,-105),16,6,3,a*.19);g.emissive(0,0,0,0);line(hide,6,m(76,-22,-36),m(87,-74,-58),m(73,-85-a*43,-62));continue}
 oval(tv?black:mask,...m(83,13,27),tv?25:14,tv?91:62,74);if(tv)oval(sky,...m(94,19,33),21,95,79)
 if(rub)oval(skin,...m(94,-7,-5),12,28,16)
 if(tv||rub||fight||mega)for(let j=0;j<3;j++)line(white,[6,7,2],m(tv?81:92,50-j*10,tv?-77:-25),m(tv?105:108,60-j*10,-7),m(tv?114:mega?148:rub?115:125,82-j*11+(mega?40:0),31))
 if(!tv)line(tech?dark:mask,[14,12,9,12],m(80,-20,-36),m(69,-66,-52),m(40,-97,-70),m(0,-104,-79))}
 if(dead){oval(blood,0,-63,-87,53,29,10);oval(black,0,-64,-94,47,20,7);for(let i=-6;i<=6;i++)for(let j=0;j<2;j++)if(i!==-3||j)pad(bone,i*7,-52-j*21+S(i)*3,-101+i*i*.19,6,13,6,i*.04)}else line(hide,2,[-28,-56,-86],[0,-57,-94],[28,-56,-86]);
 if(king){oval(hair,0,79,17,90,54,100);oval(hair,0,37,60,84,87,52);for(let j=-11;j<=11;j++){let x=j*7;line(j%4?hair:hide,[5,12,14,10,4],[x,70-x*x*.006,-86+x*x*.011],[x*.94+9,105-x*x*.009,-57+x*x*.006],[x*.92+16,128-x*x*.008,0],[x,100-x*x*.007,65],[x,11,109-x*x*.009])}return}
 let f=tv?1.18:tech?1.07:1;g.scale(f,f,f);loft(mask,[[tv?21:12,94,108],[46,99,110],[81,91,103],[116,66,74],[135,32,41],[139,0,0]]);letter(mega?red:dead?gold:white,0,65,-111,rub||fight?1.39:1.1)
 if(tech)for(let b of [-1,1])line(mega?blue:dark,4,[b*48,24,-96],[b*57,72,-88],[b*34,128,-43],[b*29,133,19]);if(dead)line(black,2,[-50,98,-77],[-33,74,-105],[-44,55,-100],[-29,22,-105]);return}
 function band(c,y,w,d,h){loft(c,[[y,w,d],[y+h,w,d]])}
 function star(c,x,y,z,r){function t(j){let l=j%2?.44*r:r;return [x+l*S(j*pi/5),y+l*C(j*pi/5),z]}for(let j=0;j<10;j++)plate(c,[x,y,z-11],t(j),t(j+1))}
 function rip(c,y,w,d){for(let j=0;j<22;j++){let t=j*pi/11;line(c,[13,1],[w*S(t),y,d*C(t)],[(w+9)*S(t),y-57-36*S(j*3.7),(d+7)*C(t)])}}
 if(k===1){loft(king||dead?skin:coat,[[86,101,97],[163,78,81],[251,66,68]]);loft(fight?navy:coat,[[-304,128,96],[-224,160,120],[-161,165,125],[-79,187,135],[-27,218,150],[34,232,157],[85,222,139],[119,192,115],[156,96,86],[161,67,69]],tech?.2:2)
 if(tv||king||fight)for(let i=0;i<4;i++)band(king?forest:coat,141+12*i,97-4*i,96-4*i,10)
 if(mega||disk)loft(mega?iron:blue,[[-83,165,141],[-45,228,164],[53,248,176],[101,230,151],[135,164,118],[150,94,97]])
 if(fight)loft(blue,[[-248,175,137,0,.62],[-122,198,152,0,.63],[32,250,176,0,.57],[122,206,139,0,.73],[178,112,109,0,.75]])
 for(let b of [-1,1]){let m=(x,y,z)=>[b*x,y,z];if(tv){for(let j=0;j<4;j++){let x=91+j*31;line(j%2?red:white,17,m(x*.68,-242,-127+j*12),m(x,-30,-148+j*15),m(x,85,-139+j*15),m(x*.88,141-j*7,-42),m(x,93,103-j*12),m(x*.73,-228,125-j*10))}}
 else if(king){line(bone,11,m(49,119,-128),m(171,-8,-112),m(126,-267,-96));for(let j=0;j<5;j++)oval(bronze,...m(95,69-j*61,-147+j*9),9,9,6)}
 else if(mega){for(let j=0;j<4;j++)pad(iron,...m(53,-85-j*45,-132),113,43,46,-b*.15);line(blue,12,m(0,-61,-177),m(116,-13,-155),m(208,88,-103))}
 else for(let j=0;j<3;j++){g.save();g.rotate(0,b*(j+.5)*.4,0);pad(j===1?dead?bone:white:noir?slate:dead?blood:red,0,-144,-139,69,178,21);g.restore()}
 if(dead||disk||fight){line(dead?hide:black,18,m(164,-64,-104),m(181,40,-124),m(158,114,-111),m(143,147,-16),m(159,104,102),m(144,-117,105));pad(iron,...m(165,86,-130),44,19,8,b*.25)}
 if(fight)line(iron,5,m(103,-245,-113),m(119,-96,-126),m(137,32,-148),m(91,135,-111))}
 if(mega)letter(red,-132,-88,-134,.94);else star(king?dark:dead?bone:white,0,23,disk?-180:-165,tv?69:disk?76:102)
 if(dead)for(let j=0;j<31;j++){let x=106*S(j*4);oval(blood,x,65*S(j*7)-47,-173+x*x*.0012,4+j%8,7+j%17,4,.29)}
 if(king){line(hide,19,[161,120,-108],[71,44,-181],[-45,-67,-164],[-136,-181,-98]);oval(gold,-157,99,-117,29,32,12);let prev;for(let i=0;i<=25;i++){let u=i/25,P=[[-110-u*118,145-44*u,-69+128*u],[-92-u*188,120-u*62,133],[-26-u*274,-179,182+18*S(i)], [43-u*428,-603+32*S(i*.5),249+26*S(i)]];if(prev){set(forest);for(let j=0;j<3;j++)g.quad(prev[j],P[j],P[j+1],prev[j+1]);line(gold,7,prev[3],P[3])}if(!i||i===25)line(gold,6,...P);prev=P}}
 return}
 if(k===2){loft(noir?black:pants,[[-115,103,79],[-61,169,114],[76,167,121]]);if(tv)return;let c=king||dead?hide:mega?iron:rub?navy:black;band(c,15,184,151,78);pad(iron,0,54,-157,86,62,16);if(disk||fight){pad(dark,0,54,-169,111,73,18);plate(iron,[-36,69,-182],[36,69,-182],[0,32,-182])}if(tech||dead)for(let j=2;j<11;j++){g.save();g.rotate(0,j*pi/6,0);pad(c,0,49,-153,65,97,42);pad(c,0,76,-177,67,31,14);g.restore()}return}
 let p=(k-3)%6,bare=dead&&a>0
 if(p===0){g.translate(-a*13,-29,0);loft(dead?skin:rub?bone:coat,[[-340,52,61],[-271,64,72],[-196,81,93],[-125,89,98],[-61,99,103],[0,84,88],[30,39,47],[34,0,0]],tech?0:2)
 if(rub||dead){let y=dead?a>0?-187:-77:-161;loft(coat,[[y,96,105],[-42,107,111],[17,79,85],[38,0,0]]);if(dead)rip(navy,y,94,104)}
 if(king&&a>0||disk||mega){let w=mega?161:disk?126:110,c=king?bronze:blue;g.rotate(0,0,a*.29);loft(c,[[-151,w,w],[-61,w+6,w+6],[11,w-7,w-7],[64,w*.61,w*.61],[79,0,0]]);band(mega?iron:king?gold:dark,-157,w+4,w+4,17);if(mega){star(white,0,-54,-170,76);band(iron,-133,w+6,w+6,9)}if(king)for(let j=0;j<12;j++){g.rotate(0,pi/6,0);oval(gold,0,-93,-115,9,16,6)}}
 if(fight){band(red,-204,88,102,67);band(white,-183,91,105,22);for(let j=0;j<6;j++)for(let i=0;i<23;i++){g.save();g.rotate(0,(i+.5*(j%2))*2*pi/23,0);let y=-j*19;plate(blue,[-15,y,-106],[0,y+7,-114],[15,y,-106],[0,y-19,-112]);line(navy,2,[-15,y,-107],[0,y-19,-114],[15,y,-107]);g.restore()}}}
 if(p===1){loft(dead?skin:rub?bone:coat,[[-299,42,46],[-211,54,61],[-108,72,81],[-37,72,79],[41,52,56]]);let c=dead?hide:disk?red:mitt;loft(c,[[-299,53,58],[-216,62,69],[-134,75,84],[-100,91,96],[-95,73,81]]);if(tv){band(white,-137,79,88,15);star(white,0,-181,-82,32)}if(tech)for(let j=0;j<3;j++)band(disk?j===1?dark:white:mega?iron:red,-259+j*50,67+7*j,74+7*j,disk?44:17)}
 if(p===2){oval(mitt,0,-33,0,43,63,54);for(let j=0;j<4;j++){let z=j*25-37;line(mitt,[15,14,12],[0,-49,z],[1,-87,z],[-a*9,-106,z]);line(mitt,[13,10],[-a*8,-103,z],[-a*32,-121,z]);if(dead)line(bone,[10,1],[-a*28,-116,z],[-a*53,-156,z])}oval(mitt,-a*34,-46,-43,19,44,22,a*.48)}
 if(p===3){loft(pants,[[-467,65,75],[-349,78,88],[-192,96,111],[-85,104,120],[-13,93,97],[47,0,0]],king?3:1);if(disk&&a>0||mega){band(mega?blue:dark,-236,98,116,36);band(mega?iron:dark,-324,87,97,33)}if(mega)oval(iron,0,-347,-62,84,122,51)}
 if(p===4){loft(bare?skin:pants,[[-443,52,59],[-238,67,76,9],[-127,78,86,11],[-25,72,81],[31,69,76],[56,31,38]],tech?0:2);if(bare){rip(navy,0,76,83);band(navy,-446,65,68,32);return}let y=noir?-324:king?-142:-185;loft(boot,[[-450,63,71],[-351,69,77],[y,king?103:85,king?106:93,10],[y+4,73,83,9]]);if(tech){oval(dark,0,-27,-74,74,98,36);pad(fight?navy:iron,0,-23,-109,86,141,21);for(let j=0;j<3;j++)band(fight?red:slate,-399+j*77,73+j*7,82+j*8,20)}}
 if(p===5){if(bare){oval(skin,0,-14,-19,57,77,92);oval(skin,0,-56,-74,66,43,121);for(let j=0;j<5;j++)oval(skin,a*(j*25-47),-75,-191+j*6,16-j,21,31-j*3);return}loft(black,[[-99,66,132,-62],[-90,77,149,-62],[-69,76,149,-62]]);loft(boot,[[-71,75,147,-62],[-41,71,145,-62],[-12,67,119,-43],[25,61,87,-15],[56,59,65]]);if(tech)pad(iron,0,-42,-173,121,58,95);if(fight){g.emissive(.61,.23,24,2);pad(red,0,-55,-222,66,16,6);g.emissive(0,0,0,0)}if(noir)for(let j=0;j<5;j++)line(dark,4,[-38,21-j*13,-91-j*17],[38,11-j*13,-98-j*17])}
}
