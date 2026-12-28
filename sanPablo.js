// Local metres. The old orphanage is north of the little church. Its street
// doors now open into the narthex; the cloister behind stays open to the sky.
export function westFront({g,c,B,L,P,ball,low,far}){
 const {sin,cos,PI,min,max,abs}=Math
 let seed=23771
 const r=()=>(seed=seed*16807%2147483647)/2147483647
 const red='#852c20',chine='#611e19',lime='#f2e3cc',ochre='#c7aa7f',carve='#ab8964',dark='#785742',joint='#87715a',iron='#32261e',brass='#af8651',cedar='#492817'
 const rock=['#c4ac87','#cab595','#c5ae8c','#c4a682','#cfb992','#c8b289','#bca27e','#c8a882','#c5af94','#c0a781','#b99d79','#d0bfa9']
 function face(x,y,z,w,h,a=0){
  g.save().translate(x,y,z).rotate(0,a,0)
  if(far){B(ochre,0,0,0,w,h,.07,'losa',0);g.restore();return}
  let n=Math.round(h/.598),H=h/n
  for(let row=0;row<n;row++){
   let left=-w/2
   while(left<w/2-.01){let b=left+.67+r()*.78;if(b>w/2-.44)b=w/2
    let t=.037+r()*.036
    B(rock[~~(r()*rock.length)],(left+b)/2,H*row+.006,t/2-.008,b-left-.013,H-.012,t,'losa',.011)
    left=b
   }
  }
  g.restore()
 }
 function cross(x,y,z,h){L(iron,[x,y,z],[x,y+h,z],h*.017,'tin');L(iron,[x-.29*h,y+.679*h,z],[x+.29*h,y+.679*h,z],.017*h,'tin');if(!low)for(let [u,v] of [[-.29,.679],[.29,.679],[0,.96],[0,.29]])ball(brass,x+u*h,y+v*h,z,.045*h,'tin',6)}
 // Curved spandrel with an actual empty opening. Stone wedges, intrados,
 // front and back of the wall are independent of the supporting piers.
 function arch(y,z,R,thick,span,top,col,trim){
  let n=far?8:16
  for(let i=0;i<n;i++){
   let a=i*PI/n,b=(i+1)*PI/n
   function p(a,r,off=0){return [r*cos(a),y+r*sin(a),z+off]}
   c(col,'cal');let F=p(a,R),G=p(b,R),H=p(b,R,-thick),I=p(a,R,-thick)
   for(let [u,v] of [[F,G],[H,I]])g.quad(u,v,[v[0],top,v[2]],[u[0],top,u[2]])
   g.quad(F,G,H,I)
   if(span){let wide=R+span+(abs(i-n/2+.5)<1?.075:0),A=a+.003,C=b-.003;c(trim,'losa');g.quad(p(A,R,.09),p(C,R,.09),p(C,wide,.09),p(A,wide,.09));g.quad(p(A,wide,.09),p(C,wide,.09),p(C,wide),p(A,wide));g.quad(p(A,R,.09),p(C,R,.09),p(C,R),p(A,R))}
  }
 }
 function cupola(){
  P(chine,0,14.66,0,2.015,.32,1.96,'barro',24)
  const tiles=['#64755d','#787462','#98804c','#625e4e','#50716b','#c7ad73','#668684','#958a68','#9b976d']
  let n=far?12:low?24:48,m=low?5:11
  function shell(i,k,add=0){let phi=k/m*1.36,a=i/n*2*PI,d=(1.935+add)*cos(phi);return [sin(a)*d,14.94+1.74*sin(phi),cos(a)*d]}
  for(let k=0;k<m;k++)for(let j=0;j<n;j++){let i=j+(k%2)*.5;c(tiles[~~(r()*tiles.length)],'cal');g.quad(shell(i,k),shell(i+1,k),shell(i+1,k+1),shell(i,k+1))}
  if(!far)for(let j=0;j<8;j++){c('#b59a6c','losa');g.tube(Array.from({length:m+1},(_,k)=>shell(n*j/8,k,.028)),.041,5)}
  P(red,0,16.54,0,.59,.19,.57,'cal',8);P(lime,0,16.72,0,.49,.51,.49,'cal',8)
  for(let i=0;i<8;i++){let a=i*PI*.25;ball(iron,.46*sin(a),16.97,.46*cos(a),[.076,.114,.076],null,6)}
  P(chine,0,17.22,0,.63,.11,.61,'barro',8);P('#853922',0,17.33,0,.64,.24,.137,'barro',8);cross(0,17.54,0,1.38)
 }
 function campana(x){
  g.save().translate(x,0,24.55)
  B(far?ochre:joint,0,-.18,0,4.75,10.07,4.75,'losa',.037)
  face(0,0,2.38,4.75,9.58);face(Math.sign(x)*2.38,0,0,4.77,9.58,Math.sign(x)*PI/2)
  for(let i=0;i<4;i++){g.save().rotate(0,i*PI/2,0)
   if(!far)for(let [u,y] of [[1.06,5.5],[-.7,6.83],[.59,8.36]])B('#533a2e',u,y,2.453,.095,.209,.032,'losa',0)
   // Two openings through each red tower, with tapered limewashed finials.
   for(let j of [-1,1]){
    B(red,1.5*j,10.36,1.875,1.29,3.94,.64,'cal');B(chine,2.075*j,10.43,2.185,.27,3.91,.141,'cal')
    let X=j*1.693
    B(lime,X,10.54,2.266,.674,.111,.144,'cal');B(lime,X,10.63,2.26,.368,.85,.14,'cal')
    for(let [h,U,V] of [[11.48,.293,.126],[12.7,.15,.096],[13.53,.094,.082]]){let H=h===11.48?1.22:h===12.7?.83:.71;P(lime,X,h,2.212,U,H,V,'cal',4);B(lime,X,h+H-.02,2.28,U*1.57+.16,.088,.24,'cal')}
    if(!far){P(lime,X,14.47,2.09,.26,.23,.14,'cal',7);ball(lime,X,14.76,2.09,.13,'cal',7);P(ochre,X,14.86,2.09,.09,.15,.008,'cal')}
   }
   arch(12.574,2.196,.883,.64,0,14.35,red)
   B(lime,0,13.56,2.23,.11,.49,.08,'cal');B(lime,0,13.76,2.23,.424,.088,.08,'cal')
   g.restore()
  }
  for(let [y,w,h,t] of [[9.57,4.86,.106,lime],[9.676,4.87,.4,red],[10.05,5.02,.17,lime],[10.21,5.21,.14,lime],[10.31,5.34,.1,ochre],[10.41,4.49,.14,chine],[14.25,4.56,.12,chine],[14.37,4.72,.14,red],[14.51,4.82,.15,chine]])B(t,0,y,0,w,h,w,'cal')
  B(cedar,0,12.96,0,3.61,.22,.26,'cedro');P(iron,0,12.4,0,.087,.68,.087,'tin');g.save().translate(0,11.32,0);c('#866540','tin');g.lathe([[.59,.04],[.65,.095],[.61,.16],[.5,.25],[.411,.51],[.367,.92],[.28,1.05],[.1,1.13]],20);ball(iron,0,-.076,0,.106,'tin');g.restore()
  cupola();g.restore()
 }
 for(let j of [-1,1]){
  campana(j*7.61)
  B(joint,j*3.55,0,25.65,3.8,10.2,1.1,'losa');face(3.55*j,0,26.21,3.8,10.2)
  B(ochre,j*5.19,0,22.36,.58,10.31,7.28,'losa');B(ochre,j*7.62,0,20.57,4.57,8.85,3.14,'losa')
  B(carve,1.91*j,0,26.36,.5,3.21,.48,'losa');for(let [h,w] of [[0,.73],[.23,.64],[.38,.58],[2.88,.6],[3.05,.67],[3.17,.71]])B(ochre,1.91*j,h,26.38,w,.131,.61,'losa')
  // Paneled doors swung inward along the reveal, clear the full walk-in width.
  g.save().translate(j*1.68,0,25.79).rotate(0,-j*.078,0);B(cedar,0,0,-.89,.17,3.44,1.75,'cedro');for(let q of [-.47,-1.31])for(let k=0;k<3;k++)B('#613822',-j*.1,.13+1.09*k,q,.097,.95,.67,'cedro');for(let k=0;k<4;k++)B(iron,-j*.163,.061+1.085*k,-.878,.048,.09,1.6,'tin');g.restore()
  B(carve,1.93*j,5.72,26.34,.344,5.65,.46,'losa');for(let k of [5.86,8.94,9.22,10.88,11.13])B(dark,1.93*j,k,26.4,.51,.123,.54,'losa')
  B(lime,j*1.416,6.03,26.22,.567,2.92,.18,'cal')
  for(let i=0;i<6;i++){let x=.48+.89*i,h=2.26-.38*i;B(rock[i],j*x,10.17,25.66,.904,h,1.12,'losa');g.save().translate(x*j,10.14+h,25.65).rotate(0,0,-.404*j);B(dark,0,0,0,1.01,.157,1.34,'losa');g.restore()}
  P(lime,j*1.96,11.66,25.74,.36,.77,.032,'cal',4)
 }
 B('#9e825f',0,9.55,22.23,10.49,.42,6.54,'cedro');B(ochre,0,6.08,19,10.46,3.5,.6,'losa')
 for(let k=0;k<4;k++)B(cedar,0,9.29,19.59+1.72*k,10.07,.26,.19,'cedro')
 B(carve,0,5,25.65,3.45,1.06,1.1,'losa');arch(3.21,26.23,1.68,1.12,.475,5.21,carve,ochre)
 for(let [k,w] of [[5.27,4.27],[5.44,4.61],[5.61,4.81],[5.81,4.18],[8.94,3.61],[9.12,4.04],[9.28,4.32]])B(k===5.44||k===9.12?carve:ochre,0,k,26.36,w,.16,.64,'losa')
 ball(dark,0,5.08,26.68,[.237,.21,.186],'losa');B('#321f16',0,5.95,25.51,3.45,3.3,.38,'cedro');B(lime,0,5.88,26.18,3.38,.42,.32,'cal');B(lime,0,8.69,26.18,3.38,.31,.32,'cal');B(cedar,0,6.28,25.935,1.96,2.39,.141,'cedro');B('#2e1b0d',0,6.46,26.018,1.62,2.1,.076,'cedro');B(cedar,0,6.46,26.11,.096,2.11,.148,'cedro');B(cedar,0,7.66,26.11,1.83,.093,.148,'cedro')
 for(let j of [-1,1])B(lime,1.097*j,6.27,26.12,.3,2.49,.36,'cal')
 g.save().translate(0,8.15,0).scale(1,.51,1);arch(0,26.309,1.12,.42,0,1.57,lime);g.restore()
 B(ochre,0,9.36,25.72,3.68,.84,1.21,'losa');B(carve,0,9.59,26.38,1.19,1.55,.26,'losa');arch(10.73,26.39,.62,.28,.18,11.55,ochre,carve);P(lime,0,12.43,25.66,.495,1.09,.15,'cal',4);cross(0,13.42,25.66,1.98)
 // Lever and rope on the east side, like the separate bell in the yard.
 B(cedar,11.7,0,24.58,.24,5.61,.24,'cedro');B(cedar,11.12,5.27,24.58,1.95,.2,.27,'cedro');L(cedar,[11.64,4.27,24.58],[10.66,5.33,24.58],.081,'cedro');P(brass,10.73,4.6,24.58,.29,.48,.122,'tin');L('#d4b271',[10.73,4.57,24.58],[10.88,.98,24.97],.046,'manta');ball(cedar,10.88,.98,24.97,.104,'cedro')
}

export function yard({g,c,B,L,P,ball,low,far}){
 let seed=2121;const r=()=>(seed=seed*16807%2147483647)/2147483647,{sin,cos,PI}=Math
 for(let [x,z,h] of [[-12,26.1,9.4],[-14.3,27.9,8.8],[13.8,21.9,7.4],[-24,14,9.6],[-25,6,8.4],[21,21,8]]){
  P('#422918',x,0,z,.111,h*.87,.048,'cedro');for(let k=0;k<(far?1:10);k++){let a=k*2.4,t=.06+k*.016;ball(k%3?'#253517':'#313d1a',x+cos(a)*t,h*(.51+.018*k),z+sin(a)*t,[.57-k*.023,h*(.47-.017*k),.55-k*.021],'penca',8)}
  if(!low)for(let k=0;k<128;k++){let a=k*2.4,y=r(),d=.21+.41*sin(y*PI);ball(k%3?'#314118':'#414b23',x+cos(a)*d,h*(.151+y*.787),z+sin(a)*d,[.155,.32+r()*.36,.167],'penca',5)}
 }
 // Rough-sawn single hoop with warped plank backboard, bent iron support.
 g.save().translate(-24,0,48).rotate(0,1.31,0)
 for(let x of [-.069,.069]){B('#684023',x,0,0,.121,3.79,.18,'cedro');L('#523224',[x,2.33,0],[x*9,3.74,.076],.056,'cedro')}
 for(let i=-3;i<=3;i++)B(i%2?'#764a2c':'#895737',i*.252,2.87+.04*r(),.173,.248,1.19+r()*.07,.083,'cedro');for(let y of [3.01,3.9])B('#56331f',0,y,.097,1.683,.11,.11,'cedro');B('#392e24',0,3.016,.33,.37,.093,.21,'tin');c('#553527','tin');g.torus([0,3.065,.653],[0,1,0],.247,.023,20);g.restore()
 for(let i of [-1,1])L('#563428',[-14+i*2.83,0,65],[-14+i*2.83,2.43,65],.067,'tin');L('#533529',[-16.9,2.43,65],[-11.1,2.43,65],.064,'tin')
 if(!far)for(let k=0;k<(low?57:225);k++){
  let x=r()*73-37,z=21+r()*43
  if(z<30&&Math.abs(x)<11||Math.abs(x)<18&&z<56||z>26&&z<40||Math.abs(x)>25&&z<52)continue
  if(k%5===1)ball('#a78259',x,-.03,z,[.38,.132,.23],'losa',6)
  for(let j=0;j<11;j++){let u=x+r()*.46,v=z+r()*.45;c(j%3?'#978334':'#9c9b4a','penca');g.tri([u,0,v],[u+.05,0,v+.03],[u+r()*.18,.09+.19*r(),v-.11])}
 }
}
