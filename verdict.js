import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,bounds=1
// A ballpoint alphabet, drawn in a 20 x 32 grid. The two lines live on the folded paper.
const pen={
 W:'M2 5 Q1 38 6 29 L16 12 Q12 44 21 22 L29 3',h:'M0 29 Q7 -5 10 4 Q11 10 3 20 Q18 4 11 26 Q11 33 18 26',a:'M14 17 C10 10 -4 27 2 29 Q6 31 14 15 Q7 37 18 26',t:'M11 8 Q-3 38 13 26 M1 17 L16 15',"'":'M5 5 L2 13',s:'M13 16 Q10 11 4 17 C-2 23 19 24 7 29 Q2 31 0 27',e:'M1 23 C12 23 17 10 8 15 C1 19 -4 36 15 26',v:'M2 15 Q1 37 8 26 Q15 19 13 14',r:'M3 16 L0 29 Q8 11 14 16',d:'M12 17 C6 12 -5 30 3 29 Q11 27 20 2 Q6 36 19 27',i:'M5 16 Q-2 35 10 26 M7 9 l-.4 1',c:'M13 18 C13 6 -11 35 13 27',':':'M6 17 l-.2 1 M3 27 l-.2 1',C:'M21 11 C26 -6 3 5 2 23 Q2 37 20 25','?':'M2 10 C6 -2 24 5 15 14 Q6 19 8 24 M7 29 l-.2 .7'}
const paper=new OffscreenCanvas(768,736),ctx=paper.getContext('2d'),wash=ctx.createLinearGradient(0,0,30,730)
wash.addColorStop(0,'#c8e878');wash.addColorStop(.14,'#a5ce52');wash.addColorStop(.24,'#b4db5d');wash.addColorStop(.89,'#b6d763');wash.addColorStop(1,'#cadf72');ctx.fillStyle=wash;ctx.fillRect(0,0,768,736)
ctx.strokeStyle='#263322';ctx.lineWidth=1.85;ctx.lineCap='round';ctx.lineJoin='round'
function script(line,y,scale){ctx.save();ctx.translate(62,y);ctx.scale(scale,scale);let i=0;for(let ch of line){ctx.save();ctx.translate(0,Math.sin(++i*4.36)*1.4);ctx.rotate(.047*Math.cos(i*4));if(pen[ch])ctx.stroke(new Path2D(pen[ch]));ctx.restore();ctx.translate(({W:29,"'":7,i:11,':':10,h:18,d:20,C:22,' ':13,a:17})[ch]||15.3,0)}ctx.restore()}
script("What's the",243,3.76);script('verdict: Cat?',385,3.25)
export const textures={catPostIt:{source:paper}}
export const shader=material({},textures,0,{fragment:`
 let p=c.local;
 let seed=dot(floor(p*1500.),vec3f(71.1,53.7,27.41));
 let n=fract(sin(seed)*3258.92);
 if (s.roughness>.91){s.color*=.81+.29*n+.08*sin(450.*p.x+sin(p.z*622.));if(n<.036){s.color*=.53;}}
 if (s.roughness<.20){s.color+=vec3f(.041,.048,.054)*pow(1.-abs(dot(normalize(camera.at-c.at),s.normal)),2.);}
 s.emissive+=s.color*select(.075,.32,p.y>.27);
`})
export function mesh(m,lod){build(m,g=>{
 const sin=Math.sin,cos=Math.cos,tau=Math.PI*2
 let seed=77192;function rnd(){return (seed=seed*16807%2147483647)/2147483647}
 const paint=(c,r=.6)=>g.color(c).roughness(r)
 // Sweep concentric rounded rectangles with wandering folds over the lip.
 function ring(w,d,r,h,num,wr=0,fall=0){let pts=[];for(let i=0;i<num;i++){
  let a=tau*i/num,xx=cos(a),zz=sin(a),x=Math.sign(xx)*Math.pow(Math.abs(xx),.355),z=Math.sign(zz)*Math.pow(Math.abs(zz),.355)
  let k=wr*(.43*sin(21*a+h*67)+.38*cos(13*a-h*32)+.5*rnd()-.25)
  pts.push([(w+k)*x,h+fall*(sin(a*3)+.5*sin(7*a)+rnd()*.4)+(rnd()-.5)*wr,(d+k)*z])
 }return pts}
 function bridge(a,b){for(let j=0;j<a.length;j++){let k=(j+1)%a.length;g.quad(a[j],b[j],b[k],a[k])}}
 function base(a){for(let j=1;j<a.length-1;j++)g.tri(a[0],a[j],a[j+1])}
 let prev;function row(w,d,y,c,r,f=0,s=0,N=80){let next=ring(w,d,0,y,N,f,s);paint(c,r);if(prev)bridge(prev,next);else base(next);prev=next}
 row(.139,.111,.001,'#15151a',.51);row(.144,.116,.008,'#282829',.48);row(.173,.146,.379,'#242529',.51)
 g.flat();row(.167,.14,.367,'#575a5b',.21,.008);row(.148,.124,.238,'#353538',.19,.019);base(prev)
 prev=null;row(.168,.141,.371,'#35373a',.15,.006,.002,128)
 for(let [y,w,col,f,s] of [[.382,.168,'#838586',.005,.002],[.386,.175,'#c0c5c7',.003,.002],[.38,.181,'#999e9e',.004,.003],[.355,.182,'#73777a',.011,.006],[.318,.18,'#73777c',.014,.012],[.291,.182,'#8d9197',.013,.017],[.285,.181,'#b4b8bb',.014,.017],[.294,.173,'#767678',.012,.016]])row(w,w-.031,y,col,.145,f,s,128)
 // Crumpled packing paper and torn receipts underneath the open tub.
 for(let i=0;i<22;i++){let a=i*2.4,x=.123*cos(a),z=.095*sin(a);paint(['#807666','#594a3d','#b5ac94','#6b6258'][i%4],.88);let verts=[];for(let j=0;j<14;j++)verts.push([x+.07*(rnd()-.5),.24+.067*rnd(),z+.062*(rnd()-.5)]);g.hull(verts)}
 g.save();g.translate(-.044,.29,-.003);g.rotate(0,-.106,0)
 prev=null;row(.081,.105,0,'#587274',.21);row(.085,.109,.004,'#8ca6a2',.16);row(.091,.115,.065,'#789391',.16);row(.094,.118,.067,'#b9d1c9',.14);row(.094,.118,.07,'#bed7d4',.14);row(.089,.113,.072,'#dbe7df',.14);row(.086,.11,.068,'#afcdc9',.13);row(.08,.103,.008,'#668486',.18);paint('#455653',.29);base(prev)
 // Broken diagonal of white bread, interrupted by tooth marks, dark filling and crust.
 function slice(points,y,height,col,rough=.97){g.save();g.translate(0,y,0);g.rotate(-tau/4,0,0);paint(col,rough);g.extrude(points.map(([x,z])=>[x*.001,-z*.001]),height,.0009);g.restore()}
 let front=[[-61,77],[-65,57],[-56,58],[-54,52],[-45,53],[-44,41],[-33,43],[-28,36],[-19,39],[-16,26],[-10,27],[-7,21],[1,23],[1,13],[10,14],[13,3],[23,-1],[26,-12],[31,-13],[29,-25],[39,-25],[44,-34],[54,-32],[58,-46],[66,-39],[67,40],[62,74],[57,80],[-55,82]]
 let rear=[[-68,15],[-65,-47],[-58,-65],[-40,-78],[-15,-83],[24,-85],[45,-79],[47,-72],[31,-72],[23,-56],[18,-58],[11,-45],[-4,-35],[-5,-30],[-20,-27],[-23,-17],[-34,-20],[-37,-8],[-51,-4],[-55,8]]
 for(let a of [front,rear]){
  slice(a,.01,.013,'#ad7744');slice(a,.023,.009,'#462d28',.61);slice(a,.032,.005,'#b77d56',.64);slice(a,.037,.015,'#b6773e');slice(a.map(([x,z])=>[x*.946,z*.953]),.051,.0026,'#eedbae')
 }
 for(let i=0;i<34;i++){let a=rnd(),x=a*.098-.04,z=.034-a*.103;paint(['#392c26','#462d2b','#775244','#594639','#c08261','#443530'][i%6],.5);g.sphere([x+.021*(rnd()-.5),.029+rnd()*.007,z+rnd()*.016],[.012,.007,.009],8)}
 for(let i=0;i<12;i++){let x=-.061+.048*rnd(),z=-.07-.022*rnd();paint(i%2?'#627130':'#85a348',.68);g.tri([x,.03,z+.019],[x-.015,.044+rnd()*.009,z],[x+.014,.047,z-.009])}
 for(let i=0;i<64;i++){let x=rnd()*.13-.065,z=.009-x+(rnd()-.5)*.055;paint(i%4?'#deca9a':'#ab864e',.98);g.sphere([x,.054,z],.0008+.0028*rnd(),5)}
 g.restore()
 // Adhesive edge on the right rim, free corner curling upward.
 g.save();g.translate(.079,.365,.018);g.rotate(.11,.143,-.08);g.texture('catPostIt');paint('#ffffff',.81)
 const uv=(u,v)=>[(u-.5)*.115,.006*Math.pow(v,4)+.004*u*u+.003*sin(u*4)*v,(v-.5)*.111,u,v]
 for(let i=0;i<8;i++)for(let j=0;j<6;j++){let u=i/8,v=j/6;g.quad(uv(u,v),uv(u,v+1/6),uv(u+.125,v+1/6),uv(u+.125,v))}g.restore()
})}
