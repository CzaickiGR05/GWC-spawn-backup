// Steven • Party. Patterns and lasts in mm; all offsets local to the joint.
export function tailor(g,id){
 const {sin:S,cos:C,PI,abs:A,max,min}=Math,T=2*PI,sides=[-1,1],clam=x=>max(0,min(1,x)),bell=x=>Math.exp(-x*x)
 const ivory='#ebddbf',edge='#f7e8cd',seam='#c8b494',white='#fcf9ef',skin='#a96040',pant='#403433',dark='#241c1b'
 g.save();g.scale(.001)
 function dye(c,s=null,r=.69,m=0){g.surface(s,s==='cotton'?.132:s==='knit'?.091:.18).color(c).roughness(r).metalness(m).smooth(1.48)}
 const line=(p,r=1,n=7)=>g.tube(p,r,n),dot=(p,x,y=x,z=x)=>g.sphere(p,[x,y,z],16),patch=(n,h,f)=>g.parametric(f,n,h),seq=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n))
 function cut(rows,u){let j=clam(u)*(rows.length-1),i=min(rows.length-2,Math.floor(j));return Array.from({length:max(rows[i].length,rows[i+1].length)},(_,k)=>(rows[i][k]||0)*(1-j+i)+(rows[i+1][k]||0)*(j-i))}
 // circumference starts at centre front. Rows: height, half width, depth, sagittal offset, lateral offset.
 function ring(a,[y,w,d,b=0,x=0],p=0){return [x+S(a)*(w+p),y,b-C(a)*(d+p)]}
 function lat(rows,n=40,warp){patch(n,rows.length-1,(u,v)=>{let r=cut(rows,v);return ring(u*T,r,warp?warp(u*T,r[0]):0)})}
 // Bias-cut interlocking lozenges. Sink both thread courses, crimp the borders and crown the batting.
 function quilt(x,y){let a=(x+y)*T,b=(x-y)*T,l=C(a+.22*S(b*2)),k=C(b+.22*S(a*2));return 1.5-1.27*(l+k)-.73*(l*l+k*k)+.32*S(2*a+b)}
 function jacket(lower){
 const rows=lower?[[ -69,176,136,0,60],[-55,175,135,1,56],[5,170,132,2,44],[65,163,125,2,36],[117,154,115,3,34]]:[[87,163,125,3,34],[130,160,121,4,34],[201,156,118,4,36],[268,162,121,3,41],[338,176,128,2,44],[404,184,131,2,48],[461,192,120,4,58],[492,196,106,6,70],[513,182,94,8,78],[533,140,85,8,78],[549,85,72,6,64]]
 for(let s of sides){
 function cloth(u,v,p=0,q=false){let [y,w,d,z,gap]=cut(rows,v),a0=Math.asin(gap/w),a=(PI-a0)*u+a0;
 let fold=2*S(14*a+y*.012)+1.6*S(23*a-y*.018)+3*bell((a-.62)*14)*S(y*.022)+2.7*bell((y-154-19*S(6*a))*.06)+2*S(7*a+.04*y)*bell((y-92)/100)
 let pad=p+fold+(q?quilt(11*u,y/47)*clam(75*u):0)
 return [s*(w+pad)*S(a),y+(lower?-7:2)*C(a*3)*(1-v)**3,z-(d+pad)*C(a)-7*bell(u*19)]}
 dye(ivory,'cotton');patch(88,lower?32:84,(u,v)=>cloth(u,v,0,true))
 dye('#c6af90','cotton');patch(21,rows.length*3,(u,v)=>cloth(u,v,-11))
 for(let end of [0,1]){patch(88,1,(u,v)=>v?cloth(u,end,-11):cloth(u,end,0,true))}
 dye(edge,'cotton');patch(3,44,(u,v)=>cloth(0,v,2-14*u));patch(4,44,(u,v)=>cloth(.025*u,v,3+S(PI*u)))
 line(seq(44,v=>cloth(0,v,3)),2.1);dye(seam);line(seq(44,v=>cloth(.021,v,4)),.85)
 for(let i=0,n=lower?27:65;i<n;i++)line([cloth(.008,i/n,4),cloth(.008,(i+.61)/n,4)],.47,4)
 if(lower){dye(edge,'cotton');line(seq(72,u=>cloth(u,0,1,true)),3)}
 else {dye(seam);line(seq(50,v=>cloth(.434,v,1,true)),1.25);dye(edge);line(seq(50,v=>cloth(.44,v,2,true)),1.3)
 // bias welt pockets
 let pocket=(u,v)=>cloth(.21+.108*u+.027*v,.063+.24*u-.012*v,5+S(v*PI)*2)
 dye('#968264');line(seq(18,u=>pocket(u,0)),3);dye(edge,'cotton');patch(18,5,pocket);line(seq(18,u=>pocket(u,1)),2)
 }
 }
 }
 if(id===1){
 dye(skin,null,.58);lat([[500,66,65],[568,54,53],[626,52,55,-4],[671,49,52,-6],[689,0,0]])
 dye(white,'knit',.87);lat([[45,129,90],[86,131,96],[105,135,99],[130,137,99],[165,127,93],[241,136,98],[327,149,108],[406,161,110],[467,163,96],[505,136,85],[523,103,76],[540,67,65],[567,61,59]],80,(a,y)=>2.2*S(17*a+y*.021)+1.6*C(11*a-y*.018)+2*S(7*a+y*.14)*bell((y-129)/39))
 dye('#f9f5e9','knit',.78);lat([[520,62,64],[522,70,69],[528,71,69],[535,68,66],[551,66,64],[571,64,63],[578,66,66],[584,64,65],[586,59,61],[582,54,52],[574,51,52]],160,(a,y)=>.68*S(40*a+y*.014)+1.4*S(4*a+.08*y))
 dye('#fffdf7','knit');line(seq(64,u=>ring(T*u,[527-4*C(T*u),70,69])),1.9)
 jacket(false)
 }
 if(id===2){
 // A turned stand with the points rolling out to either side.
 for(let s of sides){function stand(u,v,p=0){let a=1.08+u*(PI-1.08),k=(1-u)**5,w=88+v*22+p,d=81+v*21+p;return [s*(S(a)*w-k*(1-v)*24),532+60*v-k*(1-v)*95+5*S(a*3+v)+s*3*k,5-C(a)*d-k*(96-v*48)]}
 dye(ivory,'cotton');patch(60,22,(u,v)=>stand(u,v,.58*quilt(u*7,2*v)))
 dye('#d6c2a2','cotton');patch(42,11,(u,v)=>stand(u,v,-7))
 dye(edge,'cotton');patch(60,2,(u,v)=>stand(u,1,-7*v));patch(3,24,(u,v)=>stand(0,v,-7*u));line(seq(60,u=>stand(u,1,-2)),3.8);line(seq(24,v=>stand(0,v,-2)),4)
 dye(seam);line(seq(60,u=>stand(u,.9,1)),1);line(seq(24,v=>stand(.026,v,1)),1)
 }}
 if(id===3)jacket(true)
 if(id===4){
 dye(pant,'wool',.88);lat([[-95,0,0],[-88,71,67,5],[-68,134,98,9],[-37,154,107,9],[0,160,109,8],[42,151,101,5],[75,141,94],[91,138,92],[95,126,82],[91,0,0]],52,(a,y)=>1.4*S(a*16+y*.029))
 dye('#33201a','hide',.43);lat([[50,148,99,3],[53,155,105,3],[78,148,99,1],[81,142,96,1]])
 dye('#7e573c');for(let i of [55,75])line(seq(72,u=>ring(T*u,[i,156-(i-55)*.28,105-(i-55)*.2,2])),.68)
 dye('#b59465',null,.29,.76);line([[-25,54,-106],[-25,78,-106],[24,78,-106],[24,54,-106],[-25,54,-106]],2.8,10);line([[-25,66,-107],[6,66,-109]],2)
 dye(dark,'wool');for(let s of sides){for(let a of [.4,1.65,2.72])line([ring(s*a,[42,148,100,5]),ring(s*a,[59,155,104,2]),ring(s*a,[81,148,98,0]),ring(s*a,[89,135,91])],5)}
 }
 if(id===5||id===6){let arm=id===5,rows=arm?[[61,0,0],[56,25,32],[44,45,52],[25,57,67],[4,62,73],[-55,60,69],[-112,57,62],[-181,53,59],[-235,51,56],[-257,54,59],[-271,50,54],[-287,53,56],[-305,51,53],[-327,41,44],[-343,24,25],[-349,0,0]]:[[45,0,0],[39,29,31],[21,45,47],[-5,51,54],[-27,53,55],[-42,48,51],[-61,52,54],[-105,49,52],[-151,46,47],[-191,43,45],[-208,47,49],[-222,41,44],[-230,42,44],[-243,39,41],[-247,32,33],[-243,0,0]]
 function sleeve(u,v){let r=cut(rows,v),y=r[0],a=T*u,f=bell((y+(arm?268:45))/62);return ring(a,r,clam(r[1]/32)*(quilt(u*(arm?9:7),y/46)+1.65*S(8*a+.026*y)+f*3.3*C(y*.194+2*S(a))))}
 dye(ivory,'cotton');patch(arm?72:56,arm?80:60,sleeve)
 dye(seam,'cotton');line(seq(52,v=>sleeve(.5,v)),1.3)
 if(!arm){dye(edge,'cotton');lat([[-212,39,39],[-214,46,47],[-220,46,47],[-239,44,46],[-248,44,45],[-250,37,38],[-247,32,32]])
 dye(seam);for(let y of [-218,-245])line(seq(48,u=>ring(T*u,[y,y===-218?46:44,y===-218?47:46])),1.1)
 dye(white,'knit');lat([[-224,32,34],[-251,37,36],[-260,36,36],[-264,34,34],[-265,26,25],[-259,19,16]])
 for(let y of [-224,-239]){dye('#958264');dot([0,y,46],6,6,3);dye(edge,null,.33);dot([0,y,48],5,5,2);dye('#bda47d');dot([0,y,50],1.5)} }
 }
 if(id===7||id===8){let s=id===7?-1:1
 dye(skin,null,.56);lat([[32,0,0],[22,28,24],[2,26,21],[-16,29,21],[-37,36,21,1],[-57,38,18],[-76,38,16],[-87,34,12],[-92,23,9],[-94,0,0]],40,(a,y)=>1.1*C(13*a)*bell((y+58)/28))
 dot([s*21,-42,10],18,28,14);line([[s*22,-26,6],[s*38,-46,15],[s*46,-58,25],[s*46,-65,30],[s*41,-80,37]],[16,14,11,11,9],16);dot([s*41,-80,37],9,10,9)
 dye('#cc876c',null,.44);dot([s*49,-78,35],2,6,5)
 for(let x of [-27,-9,9,27]){dye(skin,null,.56);dot([x,-84,-1],10,11,11);dye('#ae6847');line([[x*.47,-18,-16],[x*.77,-52,-17+x*x*.005],[x,-81,-14+x*x*.007]],[1,2.1,1],7)}
 dye('#874629');line([[s*26,-59,13],[s*5,-65,17],[-s*24,-62,13]],.68)
 }
 if(id===9||id===10){dye(skin,null,.56);lat(id===9?[[9,0,0],[6,7,8],[0,9,10],[-12,9,9],[-28,8,8],[-39,8.6,9],[-44,8,8],[-49,0,0]]:[[8,0,0],[4,7,7],[0,8.5,9],[-13,7,7],[-19,7.6,8],[-28,7,7,1],[-33,5,5,2],[-35,0,0,2]],16)
 if(id===10){dye('#cf9073',null,.4);dot([0,-25,-5.6],5.3,6.6,1.8);dye('#e6b68b');line([[-4,-30,-6],[0,-31,-6],[4,-30,-6]],.6)}else{dye('#8b4a33');line([[-5,-37,-7],[0,-38,-9],[5,-37,-7]],.55)} }
 if(id===11||id===12){let thigh=id===11,rows=thigh?[[69,0,0],[56,51,57],[32,70,85],[0,76,97],[-44,79,99],[-80,78,94],[-114,76,88],[-175,72,81],[-223,67,76],[-269,64,70],[-319,59,66],[-345,60,67],[-363,57,62],[-382,61,65],[-407,57,59],[-430,51,54],[-449,34,37],[-456,0,0]]:[[52,0,0],[43,36,40],[23,52,54],[-2,56,60],[-30,59,63],[-50,56,59],[-79,58,63,4],[-124,61,66,7],[-180,58,64,8],[-247,54,58,7],[-300,53,58,1],[-327,55,59],[-342,52,55],[-359,57,62,-4],[-376,58,64,-7],[-388,57,64,-8],[-391,51,56,-7],[-385,41,46],[-378,0,0]]
 function trouser(u,v){let r=cut(rows,v),a=T*u,y=r[0],f=bell((y+(thigh?364:55))/43)+bell((y+351)/43);return ring(a,r,clam(r[1]/36)*(3.6*Math.pow(C(a),70)+1.7*C(10*a+.014*y)+f*2.65*S(.155*y+3*S(a)+C(3*a))))}
 dye(pant,'wool',.87);patch(64,51,trouser);dye('#51423b','wool');for(let u of [.25,.75])line(seq(46,v=>trouser(u,v)),1.15)
 if(!thigh){dye(dark,'wool');line(seq(64,u=>trouser(u,.83)),1.6);lat([[-340,41,42],[-417,35,36]])}
 }
 if(id===13){
 // Last sections along +Z: rounded almond toe, raised instep, swept heel.
 const last=[[-221,0,-44],[-215,19,-39],[-194,39,-32],[-158,50,-28],[-131,53,-25],[-104,51,-16],[-84,48,-7],[-62,46,9],[-36,44,17],[-9,43,17],[25,42,12],[49,39,9],[60,30,6],[66,0,-7]]
 function shoe(u,v,w=0){let [z,r,h]=cut(last,u),a=PI*v,b=-66+10*bell((z+220)/42),crease=bell((z+113)/23)*2*S(z*.53+2*C(a));return [(r+w)*C(a),b+(h-b+crease)*S(a)**.73,z]}
 dye('#42291f','hide',.39);patch(64,32,shoe);dye('#211919','hide',.57);patch(64,3,(u,v)=>{let [x,y,z]=shoe(u,0,2);return [x*C(v*PI),y-10*S(v*PI),z]})
 for(let s of sides){function welt(u,t){let [x,y,z]=shoe(u,0,2);return [s*x,y+t,z]}
 dye('#211917','hide');patch(54,3,(u,v)=>welt(u,-10*v));dye('#72503b','hide');line(seq(54,u=>welt(u,0)),2);dye('#aa825a');for(let i=1;i<46;i++)line([welt(i/48,1),welt((i+.57)/48,1)],.66,4)
 dye('#322019','hide');line(seq(30,u=>shoe(.59+.11*u,s<0?.8-.23*u:.2+.23*u,1)),2)
 }
 dye('#1f1716');g.box([-36,-82,-9],[36,-72,55],5)
 dye('#533528','hide',.35);patch(15,24,(u,v)=>shoe(u*.305,v,1.5));line(seq(24,v=>shoe(.305,v,2)),1.7)
 for(let i=0;i<5;i++){let u=.47+.031*i;for(let s of sides){let a=shoe(u,.5+s*.122,2),b=shoe(u+.027,.5-s*.122,2);dye('#ab8251',null,.39,.55);dot(a,3.6);dye('#241a17');line([a,shoe(u+.014,.5,1),b],1.7)}}
 }
 g.restore()
}
