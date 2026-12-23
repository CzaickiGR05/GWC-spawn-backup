// Amity tailoring. Measurements in millimetres from the articulated pivots.
export const salt=`
let v=c.local*1000.; let r=s.roughness;
let fiber=sin(v.y*3.1)*cos((v.x+v.z)*2.6);
let fleck=fract(sin(dot(floor(v*.85),vec3f(1.73,71.23,14.79)))*4231.);
let stain=sin(v.x*.081+v.z*.03+sin(v.y*.04)*2.)*cos(v.y*.057+v.z*.05);
let close=1.-smoothstep(1.6,4.,distance(camera.at,c.at));
if(r>.93){s.color*=.44+1.14*fleck+.32*cos((v.x+v.z)*.99)+.12*fiber;}
else if(r>.84){s.color*=1.+.15*stain+close*(fiber*.14+.23*(fleck-.5));}
else if(r>.36&&r<.42){let wet=smoothstep(-.55,.55,stain+.38*sin(v.x*.019+v.y*.034));s.color*=.44+.62*wet;s.roughness=.24+.38*wet;}
else {s.color*=1.+close*(fleck-.5)*.13;}
`
export function harbor(g,k,q,t){
 const band=t==='bandana',cozy=t==='cozy',town=t==='town',raft=t==='raft',summer=t==='summer',pat=t==='patrol',pol=pat||summer,boat=!q&&!t,beach=t==='beach',short=summer||beach,field=q&&!cozy&&!town,open=boat||pat||q&&!cozy
 const face=q?'bc7955':'c78a68',shade=q?'94583e':'a96c50',hair=q?'45332b':raft?'241c1a':'402c23',salted='86776a',ink='19191e',navy='203044',metal='b7b4a7',gold='e1b362',cream='e6e1cd',blue='5881a2',tan='c9b790',coat=field?'646346':town?'302e30':cozy?'99958b':boat?'b0b2ac':raft?'5a6047':summer?tan:navy,pants=beach?'b7a27b':town?'454144':q?'29282b':'282c39',glove=band?'734930':boat?'766659':face,shoe=band?'704734':beach?'d3cbb1':'28272a',s=k>=9?1:-1,pi=Math.PI,S=Math.sin,C=Math.cos
 g.scale(.001,.001,.001);g.smooth(1.2)
 function paint(c,r=c===metal||c===gold?.27:c===face?.56:c===coat&&raft?.39:c===coat&&cozy?.97:c==='262c32'?.31:.87){let [x,y,z]=[0,2,4].map(i=>(parseInt(c.slice(i,i+2),16)/255)**2.2),a=Math.cbrt(.412*x+.536*y+.052*z),b=Math.cbrt(.212*x+.681*y+.107*z),d=Math.cbrt(.088*x+.282*y+.63*z),u=1.978*a-2.429*b+.451*d,v=.026*a+.783*b-.809*d;g.color(.21*a+.79*b,Math.hypot(u,v),Math.atan2(v,u)*180/pi);g.roughness(r);g.metalness(c===metal||c===gold?.78:0)}
 function oval(c,x,y,z,w,h,d,a=0){paint(c);g.save();g.translate(x,y,z);g.rotate(0,0,a);g.sphere([0,0,0],[w,h,d],16);g.restore()}
 function box(c,x,y,z,w,h,d){paint(c);g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],Math.min(3,w*.32,h*.32,d*.32))}
 function line(c,r,...p){paint(c);g.tube(p,r,7)}
 function panel(c,...p){paint(c);for(let j=2;j<p.length;j++)g.tri(p[0],p[j-1],p[j])}
 function loft(c,rows,fold=0,modify=null,N=32){paint(c);let last;for(let [y,w,d,z=0,gap=0] of rows){let P=[];for(let i=0;i<=N;i++){let a=gap+i/N*(2*pi-2*gap),f=fold*(S(a*7+y*.024)+.55*C(11*a-y*.047)),x=(w+f)*S(a),Z=z-(d+f)*C(a);P.push(modify?modify(x,y,Z,a):[x,y,Z])}if(last)for(let i=0;i<N;i++)g.quad(last[i],last[i+1],P[i+1],P[i]);last=P}}
 if(k===0){g.translate(0,-35,0);g.scale(q?1.06:1,1,1)
 // Orbital recess, cheekbones, jaw, nasolabial planes and chin in one surface.
 let rows=[[-104,5,10,-60],[-99,31,36,-40],[-90,48,54,-28],[-77,61,65,-17],[-63,67,74,-10],[-49,70,80,-6],[-35,74,84,-3],[-22,78,89,-1],[-12,79,91],[0,79,91],[9,80,92],[18,81,95],[26,82,96],[40,83,96,2],[62,81,94,5],[85,72,80,8],[103,53,63,9],[117,22,28,9],[119,0,0,9]]
 loft(face,rows,0,(x,y,z,a)=>{let X=Math.abs(x),l=(u,v,w,h)=>Math.exp(-(((X-u)/w)**2+((y-v)/h)**2));return [x,y,z-Math.max(0,C(a))*(10*l(47,-22,25,21)+7*l(0,-56,32,22)+9*l(0,-89,26,12)+5*l(31,19,24,10)-7*l(33,2,19,10)-4*l(54,-52,14,20))]},64)
 loft(face,[[-38,6,6,-99],[-33,15,13,-101],[-27,14,16,-103],[-20,11,15,-100],[1,9,10,-94],[18,9,7,-90],[23,4,3,-89]])
 for(let d of [-1,1]){let M=(x,y,z)=>[x*d,y,z];oval(face,...M(79,-10,1),14,31,17,-d*.14);oval(shade,...M(86,-8,-10),6,18,7);oval(face,...M(85,-14,-16),4,10,4);oval(face,...M(12,-31,-99),8,6,9);oval('603729',...M(11,-35,-106),4,2,3)
 oval('d6c6ac',...M(32,0,-83),15,5.8,6);oval(q?'46585a':'4a3426',...M(32,0,-89),5.7,5.5,2);oval('171515',...M(32,0,-91),3,3.7,1);oval(cream,...M(30,2,-92),1.2,1,1)
 line(hair,[1,2,2,1],M(16,-1,-88),M(26,6,-90),M(39,6,-88),M(50,0,-81));line(shade,[.6,1.6,1,.4],M(18,-3,-89),M(30,-9,-90),M(43,-8,-85),M(55,-4,-78));line(hair,[2,5,4,1],M(11,13,-96),M(28,17,-94),M(45,20,-86),M(62,13,-70));line(shade,[.6,1.3,.5],M(17,-33,-97),M(29,-46,-90),M(36,-64,-80));line(shade,1,M(7,19,-96),M(10,34,-95))
 if(q){for(let i=0;i<10;i++){let x=i*2.9;line(i%5===3?'624736':hair,[3,4,1],M(x+2,-40-x*.22,-96+x*.14),M(x+5,-47-x*.24,-98+x*.18),M(x+9,-52-x*.33,-96+x*.24))}for(let i=0;i<10;i++)line(i%3?hair:salted,[6,6,2],M(74,26,-11-i*3),M(76-i*.8,-13,-14-i*4),M(71-i,-48+i*.9,-20-i*4))}
 else if(!raft){let a=[];for(let j=0;j<=32;j++){let u=j*pi/16;a.push(M(36+31*C(u)+3*S(u),-2+24*S(u)-3*C(u)**2,-107+5*C(u)))}line('645543',1.55,...a);line(metal,1.15,M(6,15,-112),M(35,22,-107),M(65,15,-102));line('574434',1.8,M(66,9,-102),M(86,9,-38),M(87,11,7),M(85,-3,24))}}
 if(!q&&!raft)for(let y of [5,18])line(metal,1.55,[-12,y,-112],[0,y+2,-114],[12,y,-112]);oval('ad6453',0,-60,-92,22,4,4);line('64342b',[.8,1.6,1.4,1.6,.8],[-27,-59,-87],[-12,-56,-95],[0,-57,-96],[12,-56,-95],[27,-59,-87]);
 loft(hair,[[0,84,102,6],[21,88,105,6],[48,85,96,8],[61,68,79,9],[72,40,48,10],[75,0,0]],1.4,(x,y,z,a)=>[x,y+55*C(a)+12*C(2*a),z]);for(let i=-9;i<=9;i++){let x=i*8;line(i%4?hair:raft?'372923':'574034',[2,10,12,6], [x,65-x*x*.004,-92+x*x*.009],[x*.93+(raft?0:x>38?6:16),raft?94:104,-61+x*x*.006],[x*.83,128-x*x*.007,6],[x*.78,87,78-x*x*.006])}
 if(q){if(band){loft('182031',[[26,89,104],[33,92,107],[54,92,109],[64,90,106]],1);for(let i=0;i<30;i++){let a=i*pi/15,P=[];for(let j=0;j<16;j++){let b=j*pi/7,u=a+.058*S(b)+.035*C(b);P.push([95*S(u),44+8*C(b),-112*C(u)])}line('b8b4a1',1.3,...P)}for(let d of [-1,1])line(navy,[13,11,5],[42,45,96],[65+d*18,2,111],[74+d*26,-47,102])}else{let hat='555143';loft(hat,[[35,90,112],[43,96,117],[49,95,115],[90,99,116],[122,84,96],[140,52,62],[146,0,0]],2);oval(hat,0,32,-111,94,8,71);for(let i=-2;i<=2;i++)line('716957',1.7,[0,146,0],[43*S(i),142,-51*C(i)],[80*S(i),124,-95*C(i)],[98*S(i),53,-117*C(i)])}}
 return}
 if(k===1){g.scale(q?1.055:.96,1,q?1.04:.98);loft(face,[[60,85,85],[141,67,69],[227,57,62],[263,51,53]])
 let under=pol?tan:q?blue:ink;loft(open?under:coat,[[-329,145,106],[-288,161,117],[-214,153,113],[-141,150,112],[-80,162,120],[-3,182,134],[51,199,132],[96,201,110],[129,158,94],[158,83,77],[161,60,59]],2.5)
 if(open)loft(coat,[[-337,172,142,0,.48],[-328,176,146,0,.48],[-238,169,135,0,.37],[-128,175,133,0,.31],[-25,198,151,0,.37],[55,214,148,0,.45],[104,206,127,0,.48],[141,151,104,0,.55],[169,90,85,0,.8]],3)
 if(pol||q&&!cozy||raft){panel(pol?cream:raft?ink:face,[0,37,-139],[-52,153,-92],[52,153,-92]);for(let i=0;i<6;i++)oval(pol?'947d57':metal,0,20-i*52,-[140,138,128,121,120,126][i],5,5,3)}
 for(let a of [-1,1]){let m=(x,y,z)=>[a*x,y,z];if(!beach&&!cozy){let r=open?coat:pol?tan:coat;panel(r,m(15,79,-133),m(63,178,-74),m(118,132,-112),m(103,53,-153));line(r,4,m(16,80,-134),m(103,53,-153),m(118,132,-113))}
 if(open){line(pat?metal:coat,pat?2:4,m(82,-331,-132),m(61,-234,-129),m(54,-126,-130),m(72,-21,-145),m(92,64,-139),m(96,103,-114));if(pat)for(let i=0;i<32;i++)box(metal,...m(56+Math.abs(i-15)*1.5,-260+i*10,-134),6,4,5)}
 if(field||raft||summer||boat){let z=open?-130:-120;g.save();g.translate(119*a,-24,z);g.rotate(0,-a*.48,0);box(coat,0,0,0,89,94,16);box(coat,0,37,-9,97,27,12);oval('51473b',0,31,-16,5,5,3);if(field&&a===1){box('8d8865',0,69,-6,89,20,7);let letters=['75557','55557','72227','57775','72222'];letters.forEach((b,i)=>{for(let j=0;j<5;j++)for(let h=0;h<3;h++)if(b[j]&(4>>h))box(ink,i*14+h*3-32,75-j*3,-11,3,3,2)})}if(summer&&a===-1){oval(gold,0,65,-15,26,33,7);oval(navy,0,65,-21,13,15,3);oval(gold,0,65,-24,9,10,2)}g.restore()}
 if(beach)line('354457',2,m(65,152,-55),m(139,83,-98),m(184,-8,-46));if(cozy)line(cream,4,m(66,168,51),m(77,164,-65),m(89,39,-141))}
 if(cozy){loft(coat,[[130,88,85],[160,82,86],[174,85,83],[203,77,78],[207,61,66]],2);loft('262c32',[[-410,207,171,0,1.65],[-240,183,145,0,1.49],[-131,175,141,0,1.27],[36,184,157,0,2.54]],3);loft(cream,[[-146,181,147],[-139,181,147]])}return}
 if(k===2){loft(pants,[[-105,114,95],[-57,172,123],[21,179,125],[112,151,109]],2);if(pol||beach){loft(beach?'6f4631':ink,[[43,181,133],[95,175,129]]);box(metal,0,68,-134,65,46,9);if(pol)for(let d of [-1,1])box(ink,153*d,48,-73,77,111,62)}return}
 let p=(k-3)%6;g.scale(q?1.04:.96,1,q?1.04:.96)
 if(p===0){loft(coat,[[short?-173:-329,short?84:66,short?86:68],[-151,85,90],[-77,93,98],[-18,95,99],[23,77,84],[42,46,54],[45,0,0]],3);if(short)loft(face,[[-350,30,33],[-313,53,58],[-248,58,66],[-151,72,78]]);if(pol){oval(gold,s*87,-80,0,9,51,46);oval('274681',s*91,-79,0,8,45,42);oval(gold,s*99,-87,0,3,17,15);for(let j=-3;j<=3;j++)box(gold,s*99,-52-j*j,9*j,3,8,5)}}
 if(p===1){let rolled=boat||field&&!band;loft(short||rolled?face:coat,[[-284,39,45],[-244,43,48],[-170,51,61],[-97,65,71],[-36,65,69],[11,57,63],[33,30,32]],short||rolled?0:3);if(!short){let y=rolled?-91:-243;loft(coat,[[y-26,rolled?72:54,rolled?77:57],[y,rolled?79:56,rolled?81:62],[y+30,rolled?71:55,rolled?78:59]],3);if(boat)loft(ink,[[-147,68,71],[-74,71,77]])}if(beach&&s<0){loft('4c3024',[[-264,47,51],[-241,48,52]]);oval(metal,-46,-251,0,9,23,23);oval(cream,-53,-251,0,4,18,18)}}
 if(p===2){oval(glove,0,-35,0,34,64,51);for(let i=0;i<4;i++)line(glove,[14,13,9],[0,-61,i*23-35],[-s*6,-106,i*23-35],[-s*26,-119+i*4,i*23-35]);oval(glove,-s*28,-47,-41,18,42,19,s*.47);if(glove!==face)loft(glove,[[-30,46,57],[23,46,52]],2)}
 if(p===3){loft(pants,[[beach?-262:-473,beach?95:70,beach?107:75],[beach?-238:-391,beach?97:76,beach?107:83],[-187,91,104],[-65,99,119],[53,87,99]],3);if(beach)loft(face,[[-466,51,55],[-420,63,70],[-237,78,89]])}
 if(p===4)loft(beach?face:pants,[[-448,beach?38:69,beach?44:74],[-388,beach?40:77,beach?48:85],[-343,beach?42:67,beach?51:74],[-192,beach?58:76,beach?68:86,15],[-108,69,83,12],[-35,73,81],[26,68,75],[49,38,42]],beach?0:3)
 if(p===5){loft(band||beach?cream:ink,[[-98,60,132,-66],[-91,72,149,-66],[-72,71,146,-66]]);loft(shoe,[[-74,72,147,-66],[-43,70,143,-65],[-16,65,118,-43],[22,60,78,-10],[55,55,62]],1);for(let j=0;j<5;j++)line(band?cream:'555049',3,[-35,26-j*12,-76-j*18],[0,32-j*12,-81-j*18],[36,26-j*12,-85-j*18])}
}
