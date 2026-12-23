export function terminal(g,k,n){
 const cy=n===1,war=n===2,jet=n===3,bat=n===4,hyd=n===5,neo=n===6,a=k<9?-1:1,S=Math.sin,C=Math.cos,pi=Math.PI
 const black=[.207,.021,260,.51,.25],dark=[.335,.035,260,.34,.59],iron=[.655,.024,252,.31,.72],white=[.945,.015,236,.29,.32],red=[.499,.183,22,.32,.41],blood=[.343,.123,19,.67],hide=[.347,.062,48,.67],gold=[.775,.103,76,.31,.61],bronze=[.568,.09,59,.39,.69],hair=cy?[.793,.093,79,.66]:[.38,.072,54,.76],skin=[.742,.086,50,.59],bone=[.92,.025,74,.53],slate=[.47,.077,240,.5],crease=[.55,.082,39,.68],blue=[.475,.142,249,.27,.57],cyan=[.904,.09,211,.2,0,3],green=[.811,.25,143,.26,0,1.6],ruby=[.629,.232,23,.2,0,2],coat=cy?blue:war?[.488,.043,246,.7]:jet?[.388,.138,275,.28,.55]:bat?[.215,.025,262,.59]:hyd?[.394,.064,124,.57,.42]:[.328,.052,246,.42,.58],drab=[.343,.018,76,.85],trim=hyd?bronze:jet?white:bat?black:war?drab:iron,light=hyd?green:neo?cyan:bat?[.744,.16,58,.25,0,2]:ruby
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
 if(!k){g.translate(0,-60,0);g.scale(1.09,1.09,1.09)
 let open=cy||war||hyd,c=open?skin:coat
 loft(c,[[-103,0,0,-58],[-98,39,42,-49],[-76,69,77,-14],[-30,81,93],[0,83,92],[32,87,101],[87,75,88],[119,0,0]])
 if(open){line(skin,[8,13,9],[0,0,-94],[0,-30,-109],[0,-37,-101]);line(crease,2,[-32,-55,-87],[0,-57,-95],[32,-55,-87])}
 if(cy){for(let j=0;j<15;j++)line(j%3?hair:gold,[9,14,6],[j*6,46,-90+j*j*.26],[j*5,114,-48],[j*4,124,57]);oval(dark,-33,32,8,70,106,109);line(iron,[18,26,23,10],[0,9,-106],[-30,75,-95],[-42,114,-16],[-44,84,85]);line(crease,2,[10,32,-99],[32,16,-94],[42,-24,-85],[58,-50,-70]);oval(bone,33,1,-88,17,7,6);oval(black,33,1,-94,5,6,2);line(hide,4,[10,6,-101],[52,15,-88]);line(iron,[16,19,14],[-79,7,-55],[-64,-69,-59],[-9,-97,-85])}
 else loft(coat,[[12,98,111],[69,98,112],[113,71,88],[138,0,0]])
 for(let b of [-1,1]){let m=(x,y,z)=>[b*x,y,z];if(cy&&b>0)continue
 oval(cy?iron:coat,...m(80,5,21),24,71,78);line(cy?iron:coat,[11,15,21],m(0,11,-109),m(39,22,-101),m(81,17,-59));line(black,[9,18,10],m(5,0,-109),m(38,3,-103),m(72,15,-78));line(war?slate:jet?white:light,[3,6,2],m(neo?0:14,0,-120),m(37,3,-121),m(62,10,-103));
 if(bat)line(coat,[26,1],m(68,81,-12),m(99,155,-5));if(jet)line(white,[12,18,1],m(89,6,-16),m(108,55,0),m(143,103,55));if(!bat&&!cy){line(coat,[16,14,12],m(83,-7,-42),m(67,-65,-56),m(0,-98,-83));line(neo?red:coat,9,m(79,-15,-52),m(63,-55,-72))}}
 if(war||jet||hyd)letter(hyd?iron:white,0,64,-116,1.32);if(neo||jet||bat)for(let b of [-1,1])plate(jet?white:coat,[0,-12,-122],[67*b,-16,-86],[38*b,-88,-88],[0,-97,-111]);if(hyd){pad(coat,0,-91,-97,78,34,23);for(let b of [-1,1])line(bronze,7,[b*77,-26,-67],[b*51,-80,-87],[b*25,-96,-106])};return}
 if(k===1){loft(war?drab:black,[[-300,132,107],[-180,167,124],[0,223,146],[107,196,123],[164,87,91],[240,68,70]])
 loft(coat,[[-87,173,143],[-33,232,174],[41,jet?266:238,178],[97,218,149],[139,142,110],[161,84,86]])
 for(let b of [-1,1]){let m=(x,y,z)=>[x*b,y,z];for(let j=0;j<4;j++){let y=-80-43*j;pad(war?drab:neo?dark:coat,...m(57,y,-132+j*3),112,43,42,b*.15);if(hyd||neo)line(light,4,m(hyd?4:115,y-11,-158+j*3),m(hyd?41:139,y+1,hyd?-154+j*3:-112))}
 if(cy){line(iron,13,m(99,195,20),m(144,214,78),m(201,149,95),m(177,77,135));for(let j=0;j<4;j++)pad(iron,...m(123,-92-j*39,-96),28,34,26)}
 if(war){line(drab,26,m(171,-2,-126),m(188,99,-84),m(153,139,20),m(153,-95,111));pad(drab,...m(163,42,-144),84,48,32)}
 if(hyd)for(let j=0;j<7;j++)oval(bronze,...m(88+j*17,128-j*6,0),17,51,99,b*-.29)
 if(neo||hyd)line(neo?blood:bronze,[14,25,16],m(48,-40,-179),m(143,-6,-153),m(202,43,-108));
 if(jet){plate(coat,m(104,106,136),m(510,287,239),m(426,141,234),m(138,0,125));line(blue,17,m(108,115,137),m(506,286,239));line(white,9,m(173,119,146),m(460,242,237));pad(coat,...m(179,74,-129),139,115,87);pad(black,...m(179,79,-177),112,69,14);for(let j=0;j<5;j++)pad(iron,...m(141+j*19,79,-187),6,58,6);plate(red,m(0,0,-206),m(98,-31,-171),m(39,-191,-151),m(0,-243,-171))}}
 if(cy){for(let [j,c] of [red,white,blue].entries())oval(c,0,21,-181-j*10,110-j*18,110-j*18,16)}
 if(bat){oval(white,0,15,-179,122,81,14);for(let b of [-1,1])plate(black,[0,49,-198],[102*b,54,-198],[81*b,15,-198],[66*b,30,-198],[39*b,-3,-198],[23*b,9,-198],[0,-40,-198]);let last;for(let j=0;j<=42;j++){let u=j/21-1,P=[];for(let i=0;i<=18;i++){let f=i/18;P.push([u*(209+293*f),133-1330*f+f**4*71*Math.cos(u*19),143+99*f+512*f**3+Math.sin(u*23+f*2)*(10+37*f)])}set([.232,.047,261,.63]);if(last)for(let i=0;i<18;i++)g.quad(last[i],P[i],P[i+1],last[i+1]);last=P}}
 else star(hyd||neo?light:white,0,jet?65:18,cy?-220:jet?-209:-187,cy?68:jet?57:99);return}
 if(k===2){loft(war?drab:coat,[[-113,109,78],[-53,174,118],[75,165,123]]);band(black,12,183,152,73);pad(trim,0,48,-156,89,59,17);for(let i=1;i<12;i++){g.save();g.rotate(0,i*pi/6,0);pad(war?drab:black,0,39,-149,67,war?118:66,43);pad(trim,0,64,-172,62,20,9);g.restore()}return}
 let p=(k-3)%6,mitt=cy||jet?red:war?a>0?coat:drab:coat
 if(!p){g.translate(-a*13,-29,0);loft(war?drab:cy?iron:coat,[[-342,53,62],[-225,80,91],[-79,100,109],[29,65,76],[46,0,0]],war?4:0);if(!war){g.rotate(0,0,a*.28);let w=bat?106:129;loft(hyd?bronze:jet?white:coat,[[-149,w,w],[-62,w+5,w+5],[14,w-12,w-12],[66,44,46],[71,0,0]]);band(neo?blood:black,-154,w+3,w+3,18);if(bat)line(coat,[69,1],[a*59,0,0],[a*195,101,6]);if(cy)for(let j=-1;j<=1;j++)line(iron,12,[a*79,-130,j*38],[a*61,-271,j*32]);if(jet)pad(red,0,-81,-128,94,27,19)}return}
 if(p===1){loft(black,[[-305,47,51],[-118,71,84],[43,54,59]]);loft(mitt,[[-280,57,65],[-167,80,91],[-94,jet?118:91,99],[-57,76,88]]);for(let j=0;j<3;j++)band(hyd?bronze:neo?blood:dark,-261+72*j,65+j*12,71+j*13,13);if(cy){oval(iron,0,-162,-94,62,67,14);star(white,0,-162,-112,47)}return}
 if(p===2){if(jet)g.scale(1.36,1.21,1.33);oval(mitt,0,-31,0,47,69,54);for(let j=-1.5;j<=1.5;j++){line(mitt,[14,15,11],[0,-46,j*26],[0,-99,j*26],[-a*32,-119,j*26]);pad(dark,a*11,-80,j*26,12,9,22)}oval(mitt,-a*37,-51,-43,19,41,23,a*.47);return}
 if(p===3){loft(war?drab:coat,[[-468,64,75],[-355,war?103:85,100],[-195,106,117],[-75,110,123],[0,92,98],[56,0,0]],war?5:0);if(war){pad(drab,a*95,-239,-26,54,177,158);pad(drab,a*120,-184,-27,26,58,169);band(black,-344,105,110,22)}if(jet)band(white,-349,99,113,71);if(neo||hyd){for(let b of [-1,1])line(neo?blood:dark,6,[b*68,-87,-95],[b*85,-214,-78],[b*56,-359,-81]);oval(black,a*83,-204,0,36,151,89);line(neo?cyan:bronze,5,[a*86,-160,-88],[a*68,-219,-101])}return}
 let boot=jet?red:war?black:coat
 if(p===4){loft(war?drab:boot,[[-446,62,69],[-348,76,81],[-151,jet?113:87,100],[-23,74,82],[45,61,70]],war?5:0);oval(war?coat:boot,0,-28,-75,78,90,43);if(hyd||neo){for(let b of [-1,1])line(dark,7,[b*68,-121,-67],[b*44,-245,-82],[b*40,-374,-66])}if(hyd||jet)pad(jet?white:green,0,-36,-116,68,13,9);if(neo)line(cyan,4,[11,-172,-104],[47,-234,-87]);if(war||jet||hyd||neo)for(let i=0;i<2;i++)band(war?black:neo?blood:trim,-415+i*97,74+i*11,81+i*12,31);if(jet)pad(red,0,-225,-98,132,156,61);return}
 if(jet)g.scale(1.28,1,1.29);loft(black,[[-99,0,0,-62],[-99,71,136,-62],[-74,77,149,-62]]);loft(boot,[[-77,75,147,-62],[-40,73,145,-62],[-7,65,115,-42],[55,59,67]]);if(!bat)pad(war?coat:neo?blood:trim,0,-14,-119,138,41,51)
}
