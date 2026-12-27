import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,pointerEvents='none'
export const surfaces={wardWeave:'cdn/texture-canvas.png.pbr.json',wardKid:'cdn/texture-leather.png.pbr.json'}
export const shader=material(surfaces,{},0,{recolor:Object.keys(surfaces),normalScale:.22,vertex:`
if(ward66(k)==3.){
 let f=smoothstep(.0,.51,.57-v.at.y);
 let q=v.at.x*36.+camera.time*8.+v.at.y*14.;
 c.at+=rotate(vec3f(.014*sin(q*.53),.016*cos(q),.035*sin(q)),k)*f;
}
if(ward66(k)>=7.){
 let p=min(v.at.y+.079,0.);
 let a=p*18.*(1.-color_l(k));
 c.at+=rotate(vec3f(0.,p*(cos(a)-1.),p*sin(a)),k);
}
`,fragment:`
let rim66=1.-abs(dot(s.normal,normalize(camera.at-c.at)));
s.emissive+=s.color*(.095+rim66*rim66*select(.07,.34,ward66(c.thing)==3.));
`})
const {sin,cos,PI,max,min,sqrt,exp,abs,hypot}=Math
const skin='#eab08a',red='#bd241a',gold='#ffcb37',forest='#104638',black='#110f18'
export function mesh(m,l,t){build(m,g=>{
 const k=t.ward66, paint=(c,r=.56,s=null,metal=0)=>g.surface(s,.33).color(c).roughness(r).metalness(metal),cloth=c=>paint(c,.72,'wardWeave'),kid=()=>paint('#173e29',.39,'wardKid'),satin=()=>paint(gold,.34,null,.12),brass=()=>paint('#ffc857',.29,null,.68),ball=(p,r,n=16)=>g.sphere(p,r,n),line=(a,r,n=9)=>g.tube(a,r,n),both=f=>{for(let s of [-1,1]){g.save();g.scale(s,1,1);f(s);g.restore()}},ring=(rows,n=28,edit)=>{for(let i=1;i<rows.length;i++)g.parametric((u,v)=>{let [y,w,d,z=0,x=0]=rows[i].map((a,j)=>a*v+(rows[i-1][j]||0)*(1-v)),a=PI*2*u;return edit?edit(a,y,w,d,z):[x+w*sin(a),y,z-d*cos(a)]},n,1)}
 g.scale(.001,.001,.001)
 if(k===1){ // seated legs and slippers
 cloth(forest);ring([[-96,45,77],[-62,148,104],[0,170,115],[99,144,98]])
 both(()=>{
 g.translate(94,0,0);g.save();g.rotate(1.5,0,0);paint(skin);ring([[-492,5,10],[-474,48,50],[-428,61,69],[-361,65,74],[-247,73,87],[-166,79,98],[-40,86,102],[28,58,77]])
 cloth(forest);ring([[-132,84,103],[-126,86,105],[-119,85,104],[-72,89,111],[0,79,105],[50,70,88]])
 g.restore();g.translate(0,-30,-429);g.rotate(.28,0,0);paint(skin);ring([[48,31,38],[20,52,62],[-40,55,63],[-125,63,74,11],[-178,58,65,12],[-274,40,48,9],[-366,32,38],[-392,25,29]])
 paint('#103c31',.44,'wardKid');ring([[-416,45,62],[-365,38,46],[-332,44,49],[-289,62,72]],24,(a,y,w,d)=>[sin(a)*w,y-max(0,y+332)*cos(a),-d*cos(a)])
 ring([[-450,49,117,-63],[-438,51,125,-65],[-415,47,111,-58],[-399,43,79,-29],[-367,35,44]])
 paint('#161a18');ring([[-461,48,118,-64],[-457,52,124,-65],[-446,51,124,-65]])
 })
 }
 if(k===2){
 paint(skin);ring([[510,96,84],[597,66,65],[666,62,66,-13],[731,60,68,-17]])
 cloth(red);ring([[45,158,112],[137,147,101],[177,150,102],[270,163,112],[389,192,131],[438,195,128],[498,205,111],[534,188,89],[566,91,77]])
 both(()=>{
 cloth(red);g.parametric((u,v)=>{let a=u*1.64+.43*v*v;return [sin(a)*(158+18*v),130-96*v+40*v**3*(1-u)**5,-cos(a)*(114+24*v)]},24,7)
 paint('#782017');line([[0,142,-105],[0,270,-114],[0,389,-132],[0,438,-129],[0,498,-112],[0,535,-90]],1.7)
 });paint('#18161d',.44,'wardKid');ring([[124,160,119],[128,164,121],[174,164,121],[178,160,119]])
 brass();for(let i=-6;i<=6;i++)if(i){g.save();let a=i*.345;g.translate(164*sin(a),151,-121*cos(a));g.rotate(0,-a,0);g.box([-5,-26,-5],[5,26,5],2);g.restore()}
 g.box([-35,124,-128],[35,178,-120],4);ball([0,151,-127],[31,26,7],24)
 satin();for(let [y,z] of [[210,108],[248,112],[286,117],[324,124],[362,131],[400,133],[438,131],[476,125],[512,106]])line([[-23,y,-z],[-16,y+1,-z-3],[17,y+1,-z-3],[23,y,-z]],[2,4,4,2]);
 // viewer's right patch on left breast
 g.save();g.translate(-93,409,-113);g.rotate(0,.36,0);cloth('#121017');ball([0,0,0],[54,51,9],36);satin();g.translate(0,0,-10);g.extrude([[-31,-32],[-13,-32],[7,-5],[7,-32],[22,-32],[22,34],[-9,34],[-20,30],[-25,20],[-25,8],[-20,1],[-10,-4]],4,1,[[[7,7],[-5,7],[-10,12],[-10,19],[-5,23],[7,23]]]);g.restore()
 }
 if(k===3){satin();ring([[552,88,87],[577,84,84],[614,79,78]])
 both(()=>{
 let mantle=(u,v)=>{let a=1.72*u;return [sin(a)*(86+v*150),585-37*v-12*v*u*u+5*sin(u*22+v*3),-cos(a)*(89+v*48)+20*v]}
 g.parametric(mantle,36,10);line(Array.from({length:31},(_,i)=>mantle(i/30,1)),3)
 g.hull([[0,575,-87],[68,614,-56],[89,574,-47],[67,521,-111],[15,554,-96],[62,553,-93]])
 });brass();ball([0,550,-97],[14,13,7]);satin()
 let drape=(u,v)=>{let a=2*u-1;return [a*(241+33*v),569-545*v-41*a*a+22*v*cos(7*a),60+35*(1-a*a)+112*sin(v*2)+27*sin(a*19+v*3)*(.24+v)]};g.parametric(drape,64,24);g.parametric((u,v)=>{let a=u*2-1,[x,y,z]=drape(u,0);return [a*(82+159*v),585-(585-y)*v+7*sin(v*PI),-12+v*(12+z)]},64,7);line(Array.from({length:65},(_,i)=>drape(i/64,1)),3)
 }
 if(k===4){ // eye-line pivot. sculpt cheek, chin, alar wings, bridge into the same shell
 const rows=[[-121,4,10, -65],[-118,23,28,-52],[-110,39,48,-33],[-95,54,62,-20],[-74,65,72,-10],[-50,71,83,-2],[-27,78,91,0],[0,79,95,2],[35,79,98,4],[64,76,93,6],[91,62,75,6],[109,37,48,6],[117,1,1,6]]
 function section(y){let j=1;while(j<rows.length-1&&rows[j][0]<y)j++;let r=rows[j-1];return rows[j].map((a,i)=>r[i]+(a-r[i])*(y-r[0])/(rows[j][0]-r[0]))}
 function front(x,y){let [,w,d,z]=section(y),E=(u,v)=>exp(-u*u-v*v),a=abs(x);return z-d*sqrt(max(0,1-(x/w)**2))-16*E(x/10,(y+9)/31)-17*E(x/11,(y+33)/10)-9*E((a-10)/7,(y+36)/7)-9*E((a-42)/23,(y+27)/20)+4*E((a-31)/19,y/12)-9*E(x/31,(y+63)/19)-6*E(x/23,(y+98)/12)}
 paint(skin,.57);g.smooth();g.parametric((u,v)=>{let a=2*PI*u,y=238*v-121,[,w,d,z]=section(y),x=w*sin(a);return [x,y,cos(a)>0?front(x,y):z-d*cos(a)]},96,78)
 both(()=>{
 paint('#d38b6e');ball([79,-16,1],[15,28,13]);paint('#ad624e');ball([86,-13,-7],[7,16,6]);paint(skin);line([[80,-29,-12],[92,-6,-8],[87,6,-9],[77,7,-12]],3)
 paint('#68392e');ball([10,-40,front(10,-40)-1],[4,1.7,2]);
 // Domino constructed outward from the eye slits
 let mask=(u,v)=>{let a=u*2*PI,x=max(0,33+cos(a)*(19+24*v)),y=sin(a)*(7+24*v)+3*cos(a)+3*v;return [x,y,front(x,y)-4-3*v]};paint('#090911',.4,'wardKid');g.parametric(mask,60,12);line(Array.from({length:61},(_,i)=>mask(i/60,0)),1.3)
 paint('#f6e5cf');g.parametric((u,v)=>{let x=31+u*22*cos(v*PI*2),y=u*10*sin(v*PI*2);return [x,y,front(x,y)-2.7]},6,32)
 for(let [r,c,h] of [[6.7,'#332824',3.4],[4.5,'#523822',3.7],[3,'#0c0c11',4]]){paint(c,.31);g.parametric((u,v)=>{let x=31+u*r*cos(v*PI*2),y=u*r*sin(v*PI*2);return [x,y,front(x,y)-h]},3,20)}
 paint('#fff');g.emissive('#fff',.65);ball([30,2,front(30,2)-4.6],1.1,8);g.emissive('#000',0)
 })
 paint('#090911',.4);g.parametric((u,v)=>{let x=24*u-12,y=40*v-14;return [x,y,front(x,y)-6]},16,12)
 for(let i of [0,1,2]){paint(['#602e26','#ad6050','#ce8069'][i]);g.parametric((u,v)=>{let a=2*u-1,x=28*a,f=1-a*a,y=-66+4*a*a+f*([4*v-2,1+v*(7-3*exp(-50*a*a)),-1-7*v][i]);return [x,y,front(x,y)-1-f*(2+2*sin(v*PI))]},36,6)}
 // side-part pomade, swept strands
 let hair=(a,v,h)=>{let lo=-.18+.54*cos(a)-.13*sin(a)+.095*cos(a*2),b=lo+v*(PI/2-lo);return [(83+h)*cos(b)*sin(a)+6*v,(124+h)*sin(b)+6,(108+h)*-cos(b)*cos(a)+4]}
 paint('#231915',.45);g.parametric((u,v)=>hair(2*PI*u,v,0),64,24)
 for(let j=0;j<66;j++){let a=j*PI/33;paint(['#32201b','#291c17','#3b2620'][j%3],.4);line(Array.from({length:11},(_,i)=>hair(a-.65*sin(i*.22),i/10,0)),[1,4,5,5,5,5,4,4,3,2,1],7)}
 }
 if(k===5){paint(skin);ring([[-319,4,5],[-307,39,41],[-284,48,52],[-240,45,53],[-183,56,63],[-130,59,67],[-49,59,62]])
 cloth('#226056');ring([[-156,61,70],[-149,63,71],[-142,61,69],[-78,68,78],[-14,70,79],[22,61,64],[46,39,48],[54,1,1]])}
 if(k===6){paint(skin);ring([[41,13,18],[26,42,43],[0,49,48],[-64,52,55],[-128,43,44],[-226,28,32]])
 kid();ring([[-245,28,29],[-202,34,36],[-112,51,53],[-58,65,66]],26,(a,y,w,d)=>[w*sin(a),y+max(0,y+112)*.57*sin(a),d*cos(a)]);for(let y of [-222,-211,-192])g.torus([0,y,0],[0,1,0],34,3,20)}
 if(k===7||k===8){kid();ball([0,-43,0],[45,58,25]);for(let i=0;i<4;i++){let x=i*21-32,j=abs(i-1.4);line([[x*.8,-61,0],[x,-92,0],[x*1.14,-124+j*9,5],[x*1.2,-158+j*14,13]],[11,11,10,7]);ball([x*1.2,-158+j*14,13],7,10)}line([[-24,-29,6],[-46,-51,12],[-58,-78,19],[-59,-89,24]],[19,16,12,7])}
})}
export function makeWard(){let bits=[];function part(n,parent,x=0,y=0,z=0){let b=spawn({ward66:n,passable:true,at:[parent,x,y,z],rotation:[0,0,0],color:[0,0,0]});bits.push(b);return b}
 let hip=part(1,66),body=part(2,hip,0,.07,0),dress=part(3,body),head=part(4,body,0,.704,-.021),arms=[-1,1].map(s=>[part(5,body,s*.196,.476,0),part(6,body),part(s<0?7:8,body)])
 return {bits,hip,body,head,arms}}
export function dropWard(o){for(let b of o.bits.reverse())destroy(b);o.bits.length=0}
export function poseWard(o,x,y,z,yaw,pitch,roll,t,l=0,w=0){let {hip,body,head,arms}=o;hip.at=[66,x,y,z];hip.rotation=[pitch,yaw,roll];let a=.64*l+.012*sin(t*2),c=cos(a),s=sin(a);body.at=[hip,0,.07,0];body.rotation=[0,0,-a];head.rotation=[-.025+.035*sin(t*3)-.78*l,.14*sin(t*1.8)-.74*l-.23*w,.1*l+.044*sin(t*2.2)]
 for(let i=0;i<2;i++){let [upper,lower,hand]=arms[i],side=i*2-1,wave=i*w*(1-l),reach=i*l,X=.17*side+wave*(.22+.077*sin(t*9))+reach*.63,Y=.29+wave*.5-reach*.26,Z=-.403+wave*.27+reach*.29,dx=c*X-s*Y-.196*side,dy=s*X+c*Y-.476,dz=Z,d=hypot(dx,dy,dz),u=dx/d,v=dy/d,q=dz/d
 let px=side*.36,py=-1,pz=.62,dot=u*px+v*py+q*pz;px-=dot*u;py-=dot*v;pz-=dot*q;let h=sqrt(max(.001,.273**2-d*d*.25))/max(.01,hypot(px,py,pz)),ex=dx*.53+h*px,ey=dy*.53+h*py,ez=dz*.53+h*pz
 function aim(b,X,Y,Z,n){let r=hypot(X,Y,Z);b.rotation=[Math.atan2(-Z,-Y),0,Math.asin(X/r)];b.size=[1,r/n,1]}
 aim(upper,ex,ey,ez,.286);lower.at=[body,.196*side+ex,.476+ey,ez];aim(lower,dx-ex,dy-ey,dz-ez,.235);hand.at=[body,c*X-s*Y,s*X+c*Y,Z];hand.rotation=[1.41-1.68*reach+1.62*wave,side*.17,a+.36*wave*sin(9*t+.7)];hand.color.l=wave
 }}
