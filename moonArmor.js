// Linen cut in surface coordinates, mm. Profile rows: elevation, breadth,
// sagittal radius, offset. Each turn of cloth has a rolled lip and a return.
const L=[.795,.012,87],E=[.86,.016,84],S=[.59,.018,75],K=[.235,.015,265],B=[.625,.105,74],P=[.405,.054,65],G=[.806,.103,81],D=[.38,.014,260]
const {sin,cos,PI,sqrt}=Math, tau=2*PI
const tone=(a,t)=>[a[0]+t,a[1],a[2]]
export function armor(g,k){
 g.save();g.scale(.001,.001,.001);g.smooth(.82)
 function c(a){let m=a===G||a===P||a===B;g.color(...a);g.metalness(m?.75:0);g.roughness(m?.39:.85)}
 function patch(n,m,p,paint){let prev
  for(let i=0;i<=n;i++){
   let r=[];for(let j=0;j<=m;j++){
    r.push(p(i/n,j/m,j));if(i&&j){paint(i,j);g.quad(prev[j-1],r[j-1],r[j],prev[j])}
   }prev=r
  }
 }
 function body(a,rows,N=16){
  function pt(y,r,h,z=0){return [r,h,z]}
  function shape(y){let i=1;while(i<rows.length-1&&y>rows[i][0])i++
   let l=rows[i-1],r=rows[i],f=Math.max(0,Math.min(1,(y-l[0])/(r[0]-l[0])))
   return pt(y,l[1]+(r[1]-l[1])*f,l[2]+(r[2]-l[2])*f,(l[3]||0)*(1-f)+(r[3]||0)*f)
  }
  function at(t,y,h=0){let [w,d,z]=shape(y);return [(w+h)*sin(t),y,z-(d+h)*cos(t)]}
  c(a);patch(N,rows.length-1,(u,v,j)=>at(u*tau,rows[j][0]),()=>{})
  for(let j of [0,rows.length-1]){let [y,,,z]=rows[j];for(let i=0;i<N;i++)g.tri([0,y,z||0],at(i*tau/N,y),at((i+1)*tau/N,y))}
  return at
 }
 function strip(a,n,f,depth=1){
  let h=[0,3,4.7,5,1],v=[0,.11,.91,1,1],colors=[K,tone(a,-.116),a,tone(a,.052),tone(a,-.21)]
  patch(n,4,(u,w,j)=>f(u,v[j],depth*(h[j]+.64*sin(u*14+j*.91))),(_,j)=>c(colors[j]))
 }
 function bind(at,y,width,slope,phase,a=L,lift=1,thick=1){strip(a,18,(u,v,h)=>{
  let t=tau*u;return at(t,y+width*(v-.5)+slope*sin(t+phase)+2.2*sin(3*t+phase*2+v),lift+h)
 },thick)}
 function thread(a,p,w=1.2){c(a);g.tube(p,w,5)}
 function disc(a,y,r,z,h){c(a);g.cylinder([0,y,z],[0,y,z-h],r,r-1,40)}
 function rim(a,y,r,z,w){c(a);g.torus([0,y,z],[0,0,1],r,w,40)}
 // woven cartouche: two reeds, waves, eye, sun and folded cloth
 function script(f,n,a){
  const marks=[[[0,0,0,9],[-4,1,-4,8],[4,0,4,8]],[[-6,5,-3,2],[-3,2,0,5],[0,5,3,2],[3,2,6,5]],[[-6,5,0,1],[0,1,6,5],[-6,5,1,8],[1,8,6,5],[0,3,0,6]],[[0,0,-4,4],[-4,4,0,8],[0,8,4,4],[4,4,0,0]],[[-5,0,5,0],[5,0,0,8],[0,8,-5,0]]]
  c(a);for(let i=0;i<n;i++)for(let [x,y,u,v] of marks[i%5]){let l=Math.hypot(u-x,v-y),dx=(v-y)/l,dy=(x-u)/l,t=i*14;g.quad(f(x-dx,t+y-dy),f(u-dx,t+v-dy),f(u+dx,t+v+dy),f(x+dx,t+y+dy))}
 }
 if(k===1){
  let at=body(S,[[-85,97,92,12],[-63,156,111,12],[-24,173,118,6],[14,160,113,4],[70,157,109],[132,164,116],[206,183,123],[255,201,130],[281,205,133],[318,210,144,-4],[368,214,147,-4],[417,212,135],[449,219,119],[473,201,97],[493,135,83],[520,80,74],[584,69,68]],30)
  // Deep overlapping cowl at the neck and sloping trapezius.
  let collar=body(D,[[454,208,112],[474,212,109],[503,152,103],[531,118,92],[562,104,92],[578,86,80]],26)
  for(let i=0;i<6;i++)bind(collar,467+i*19,33,-15,1.2+i*.53,tone(L,-.095-.041*sin(i*2)),2)
  for(let i=0;i<8;i++)bind(at,38+i*28,41,32+i*1.5,.11+i*.045,tone(L,-.04-.04*cos(i*4)))
  for(let i=0;i<5;i++)bind(at,279+i*35,51,-25,.2+i,S)
  for(let i=0;i<4;i++)bind(at,505+i*18,24,10,i*1.3,i%2?S:D)
  // Sternum fan. Project a full sunburst from the bezel onto the pectorals,
  // turning the ends beneath the scye and into the inverted abdominal peak.
  const reach=[258,249,230,211,211,196,167,152,145,149,141,142,155,160,175,185,204,227,253,271,289]
  for(let s of [-1,1]){
   for(let i=0;i<20;i++){
    let a=tone(L,.023*sin(i*7+s)-.022-(i>11?.077:0))
    function ray(u,v,h){let q=i+v*1.095,t=q*PI/20,rad=78+u*(reach[i]*(1-v)+reach[i+1]*v-78),bend=.072*sin(PI*u)*sin(2*t+.3)+.012*sin(u*7+i+s)
     let x=rad*sin(t+bend)*(1+.31*u),y=351+rad*cos(t+bend)*(1-.31*u*(i<10?1:0))
     let p=at(s*Math.asin(Math.min(.974,x/212)),y,8+h+9*sin(PI*u)+7*Math.max(0,sin(t)*sin(PI*u)))
     let b=Math.max(0,1-u*2.2);p[2]=p[2]*(1-b)+(-162-h)*b;return p
    }
    strip(a,9,ray,1.3)
    if(i%3!==0)thread(i%2?S:E,Array.from({length:7},(_,j)=>ray(.24+.115*j,.78,6.6)),[.4,.8,1,1.2,1,.7,.35])
   }
  }
  disc(K,351,96,-144,23);rim(P,351,92,-168,4);disc(D,351,86,-166,4);disc([.314,.012,264],351,82,-169,2.2)
  rim(B,351,89,-171,2.4);rim(P,351,76,-171,1)
  g.emissive(.94,.034,220,.11)
  // Forged crescent with thin polished bevels, tapering toward the clasp.
  patch(42,5,(u,v,j)=>{let t=(u-.5)*3.91,w=sin(PI*u),r=85-w*[0,1,5,19,24,24][j];return [r*cos(t),351+r*sin(t),-171-w*[0,6,9,8,4,0][j]]},(i,j)=>c([P,P,G,i%9===2?G:B,G,P][j]))
  for(let s of [-1,1]){
   g.emissive(0,0,0,0);for(let j=-1;j<=1;j++)strip(j?L:S,5,(u,v,h)=>{let x=(j+v-.48)*17+6*(u-.5);return [x,351+s*(70+38*u),-177-h+22*u**5+x*x*.001]})
  }
  for(let i=0;i<6;i++)bind(at,-22+12*i,20,10+4*sin(i),i*.39,i===5?D:tone(S,.06*cos(i*3)),6+i*.83)
  bind(at,42,8,12,1.9,P,13,.55)
  disc(K,10,34,-123,17);rim(P,10,32,-140,4);rim(B,10,30,-144,3);rim(G,10,29,-146,1);rim(P,10,26,-141,1.6)
 }
 if(k===4){
  let at=body(S,[[-344,24,30],[-318,46,48],[-286,48,54],[-243,53,63],[-190,60,74],[-143,62,75],[-101,66,70],[-66,78,80],[-25,85,86],[12,80,77],[43,61,62],[63,28,36],[69,8,9]])
  for(let i=0;i<3;i++)bind(at,38+i*10,22,17-i*4,i*.6,tone(L,-i*.032),4)
  for(let i=0;i<9;i++)bind(at,-299+24*i,32,15,i*.41+.25,tone(S,.071*sin(i*5)))
  for(let i=0;i<6;i++)bind(at,-93+24*i,40,23-i*2,i*.57,tone(L,-.05+.04*sin(i*4)),4,1.24)
 }
 if(k===5){
  let at=body(S,[[-386,31,27,-19],[-371,41,43,-21],[-330,43,49,-19],[-288,35,40,-7],[-251,32,37],[-205,36,42],[-153,42,49],[-92,54,63,5],[-41,54,59,6],[-8,47,51],[26,34,32]])
  for(let i=0;i<12;i++)bind(at,-293+25*i,34,13,i*.47,tone(L,-.07+.045*sin(i*8)))
  for(let i=0;i<5;i++)bind(at,-216+29*i,39,24,1.57,i%2?S:L,7)
  for(let y of [-222,-75])bind(at,y,7,24,1.57,B,12,.63)
  for(let i=0;i<4;i++){
   let z=-54+22*i,y=-368+4*Math.abs(i-1),r=12-i*.46
   thread(i%2?S:tone(L,-.088),[[-36,y+31,z],[-40,y+2,z],[-31,y-12,z],[8,y-14,z],[25,y-6,z],[28,y+8,z]],[r,r+1,r,r,r,r])
  }
  thread(L,[[19,-308,-32],[34,-322,-54],[32,-346,-61],[21,-357,-51]],[20,18,16,13]);bind(at,-307,30,10,2,S)
 }
 if(k===6){
  let at=body(D,[[-441,30,35],[-405,57,63],[-374,61,66],[-330,65,76],[-270,75,91],[-198,87,104],[-129,95,114,2],[-65,98,118,8],[-20,90,103,8],[29,64,74],[48,35,40]],20)
  for(let i=0;i<4;i++)bind(at,-122+i*23,35,24,.31+i*.43,tone(S,.08*sin(i*3)))
  for(let s of [-1,1]){
   let seam=(x,y,h)=>at(s*(.17+.00185*y+x/89),-57-y,h)
   strip(S,15,(u,v,h)=>seam(40*(v-.5),u*269,6+h));script((x,y)=>seam(x,23+y,12),15,D)
   thread(K,Array.from({length:9},(_,i)=>seam(41,i*37,5)),2)
  }
  for(let i=0;i<3;i++)bind(at,-365+21*i,32,14,1.5,S,4)
 }
 if(k===7){
  let at=body(K,[[-410,44,48],[-365,49,55],[-312,43,47],[-251,46,53,4],[-176,54,66,11],[-113,65,78,15],[-74,67,76,11],[-35,58,59],[1,57,65],[40,40,44]])
  for(let i=0;i<12;i++)bind(at,-328+i*26,34,20,i*.23,tone(D,.057*cos(i*2)))
  for(let s of [-1,1])for(let i=0;i<3;i++)strip(i===2?S:tone(L,-.11),13,(u,v,h)=>at(s*(.28*i+.36*v+.08*sin(u*6)), -33-259*u+23*v,8+h))
  for(let i=0;i<3;i++)bind(at,-329+i*20,28,9,i*1.2,S,8)
  bind(at,-55,14,19,1.5,B,11)
  c(D);g.sphere([0,-3,-50],[57,65,35],16)
  for(let i=0;i<3;i++)bind(at,-22+i*16,23,16,i*.51,L,7)
  body(K,[[-455,60,134,-65],[-440,65,142,-65],[-430,64,143,-65],[-424,60,138,-65],[-398,60,135,-65],[-385,56,125,-60],[-370,54,91,-31],[-345,49,59,-3],[-312,42,48]],22)
  for(let i=0;i<5;i++){let z=-31-i*25,y=-340-i*11;thread(i%2?D:S,[[-54,-411,z],[-47,y-18,z],[0,y,z],[47,y-18,z],[54,-411,z]],6)}
 }
 if(k===9){
  for(let s of [-1,1,0]){
   function pleat(x,t,h){let w=s?43:67,y=-10-t*(s?331:403)+x*x*27+4*sin(9*x)*t**6
    return [s*(57+54*t)+w*x*(.68+.54*t)+6*sin(t*6+s),y,-10-(s?5:28)-h-31*t-15*sin(PI*t)+11*sin(x*6.5+s+t)+4*sin(x*11-t*3)+16*x*x]}
   patch(20,13,(u,v)=>pleat(2*u-1,v,0),(i,j)=>c(tone(s?S:L,-.071*cos(i*1.5)-.092*(j/13)**4)))
   for(let a of [-1,1])thread(s?L:E,Array.from({length:14},(_,j)=>pleat(a,j/13,0)),2)
   if(!s)script((x,y)=>pleat(x/64,.12+y/403,3),21,D)
  }
 }
 g.restore()
}
