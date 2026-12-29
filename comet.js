const {sin,cos,PI,abs,sqrt}=Math
export const tags=new OffscreenCanvas(768,512)
let c=tags.getContext('2d');c.fillStyle='#eff8ed';c.fillRect(0,0,768,384);c.textAlign='center';function label(t,y,h,col){c.font='bold '+h+'px Arial';c.fillStyle=col;c.fillText(t,384,y,730)}label('WASHINGTON',60,54,'#903224');label('PSS-MKR',298,241,'#152337');label('EVERGREEN STATE',368,53,'#117081');c.fillStyle='#18191a';c.fillRect(0,384,768,128);label('C O M E T',493,112,'#e8e7cc')
export function comet(g,k){let N='#334963',R='#a23d42',W='#dfd9c5',K='#191a1c',C='#b8b9ac',D='#373237',A='#965235';function p(col){return g.color(col).metalness(col===C?.92:col===K?0:.23).roughness(col===C?.23:col===K?.84:.49)}function box(col,x,y,z,w,h,d,r=.009){p(col).box([x-w,y-h,z-d],[x+w,y+h,z+d],Math.min(r,w*.7,h*.7,d*.7))}function line(col,a,b,r){p(col).cylinder(a,b,r,r,24)}function star(x,y,z,s){let pts=Array.from({length:10},(_,j)=>{let a=j*PI/5,r=j%2?.042:.103;return s?[x,y+r*cos(a),z+r*sin(a)]:[x+r*sin(a),y,z+r*cos(a)]});for(let j=0;j<10;j++)p(W).tri([x,y,z],pts[j],pts[(j+1)%10])}
function wheel(){line(K,[-.116,0,0],[.116,0,0],.298);p(K).torus([0,0,0],[1,0,0],.269,.078,64);for(let s of [-1,1]){line(C,[s*.112,0,0],[s*.124,0,0],.204);p(C).torus([s*.127,0,0],[1,0,0],.194,.013,48);line(C,[s*.125,0,0],[s*.15,0,0],.067);for(let j=0;j<5;j++){let a=j*1.2566;g.save().rotate(a,0,0);p(K).sphere([s*.124,.144,0],[.004,.025,.056],20);p(D).sphere([s*.15,.048,0],.01,10);g.restore()}}}
if(k===246){g.save().translate(-.372,.836,-.276);comet(g,248);g.restore()}if(k===247)return wheel();if(k===248){p(K).torus([0,0,0],[0,0,1],.164,.019,48);for(let j=0;j<3;j++)line(C,[0,0,0],[sin(j*2.094)*.16,-cos(j*2.094)*.16,0],.014);return}if(k===249)return box(K,0,0,0,.23,.103,.18,.06)
box(K,0,.38,0,.657,.12,2.19);box(N,0,.662,-1.485,.857,.14,.736,.066);box(K,0,.67,1.789,.854,.149,.434);box(K,0,.323,0,.795,.064,.967)
for(let i=-3;i<=3;i++){for(let [y,z,w,d] of [[.81,1.801,.12,.423],[1.318,.195,.097,.57]])box(i%2?W:R,2*i*w,y,z,w,.026,d,.004)}
for(let i=-3;i<=3;i++)for(let j=0;j<4;j++)star(i*.232,.804,-2.035+j*.347+(i%2)*.055,0)
for(let s of [-1,1]){
 if(k===246)for(let z of [-1.36,1.36]){g.save().translate(s*.745,.347,z);wheel();g.restore()}
 for(let j=0;j<6;j++){let y=.226+j*.101;for(let i=0;i<152;i++){let z=-2.225+i*4.45/152,Z=z+4.45/152;function point(z,h){let low=.339+sqrt(Math.max(0,.395**2-(abs(z)-1.36)**2));if(abs(abs(z)-1.36)>.395)low=.218;let b=Math.max(h,low);return [s*(.851+.034*sin((b-.23)*5)),b,z]}p(z<-.745?N:j%2?R:W).quad(point(z,y),point(Z,y),point(Z,y+.101),point(z,y+.101))}}
 for(let j=0;j<6;j++){let z=-2.095+.233*j;star(s*.884,.698,z,1);if(j===0||j===5)star(s*.891,.476,z,1)}
 for(let j=0;j<35;j++)box(A,s*.862,.262+.009*sin(j*17),.91*sin(j*2),.003,.004,.019)
 line(C,[s*.837,.82,-.77],[s*.655,1.317,-.355],.032);line(C,[s*.76,.835,.53],[s*.666,1.31,.46],.019);line(C,[s*.86,.833,-.73],[s*.86,.833,1.36],.015)
 for(let j=0;j<5;j++){let v=j/5,u=v+.2,pt=(q,end)=>[s*(.85-.18*q),.83+.48*q,end?1.54-.79*q:.965-.39*q];p(j%2?R:W).quad(pt(v,0),pt(v,1),pt(u,1),pt(u,0))}
 box(C,s*.886,.748,.39,.018,.016,.092);box(C,s*.921,.923,-.603,.078,.041,.052,.03);line(C,[s*.838,.834,-.595],[s*.917,.921,-.595],.017)
 box(K,s*.372,.449,.175,.292,.079,.303,.064);box(K,s*.372,.675,.427,.28,.26,.077,.066);for(let i=-3;i<=3;i++)box(D,s*.372+i*.067,.69,.349,.03,.203,.013)
 line(C,[s*.676,.64,-2.205],[s*.676,.64,-2.257],.139);line(W,[s*.676,.64,-2.257],[s*.676,.64,-2.267],.106)
 for(let i=0;i<2;i++){let x=s*(.378+.3*i);box(C,x,.647,2.227,.146,.076,.012);box('#8c161c',x,.647,2.242,.133,.056,.012);box(C,x,.647,2.257,.131,.004,.004);if(!i)box('#ffa360',x,.655,2.258,.041,.019,.004)}line(C,[s*.56,.238,2],[s*.56,.238,2.296],.047);line(K,[s*.56,.238,2.296],[s*.56,.238,2.3],.039)
 box(C,0,.438,s*2.241,.881,.061,.068,.033)}
box(K,0,.636,-2.226,.53,.142,.015);for(let i=-4;i<=4;i++)box(C,0,.635+i*.026,-2.246,.52,.003,.005)
box(D,0,.743,-.593,.764,.097,.155);for(let x of [-.477,-.283])line(K,[x,.748,-.441],[x,.748,-.422],.078);box(K,0,.747,-.423,.119,.039,.023);box(C,0,.747,-.397,.086,.006,.004);box(K,0,1.231,-.335,.108,.031,.023);for(let i=0;i<3;i++)box(i%2?R:K,.373,.851+.023*i,-.572,.079,.011,.049)
for(let [y,z,w,h,a,b] of [[.325,2.274,.173,.086,0,.75],[.648,2.248,.128,.022,.75,1]])g.save().texture('cometTag').color('#ffffff').quad([-w,y+h,z,0,a],[w,y+h,z,1,a],[w,y-h,z,1,b],[-w,y-h,z,0,b]).restore()
}
