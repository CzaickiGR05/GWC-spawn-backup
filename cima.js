// Eagle Nest. Local metres from the badlands pad. Each pitch ends on a level
// shelf; the long pitches have changes of grade, not steps. The same survey
// stakes out the cut, the dirt ribbon and the walkable planes.
const {abs,hypot,sin,cos,atan2,PI,min,max,ceil}=Math
const pitches=[ // x,z,altitude; [distance to knickpoint, rise to knickpoint]
 [0,37,0],[0,28,3],[-3,25,3],[-25,25,12,[9,3.25]],[-25,17,12],[18,17,29.5,[17,7.7]],
 [21,14,29.5],[21,-18,42.5,[14,5]], [13,-18,42.5],[13,9,54,[15,6.9]],
 [10,12,54],[-16,12,65,[10,3.55]],[-19,9,65],[-19,-12,73.5],[-11,-12,73.5],[-11,5,80.5],
 [-8,8,80.5],[8,8,87],[11,5,87],[11,-8,92.5],[8,-11,92.5],[-.5,-11,96]
]
// xmin,xmax,zmin,zmax; one ledge after each pitch
const turns=[[-3,3,22,28],[-31,-25,14,28],[18,24,14,20],[10,24,-24,-18],[10,16,9,15],[-22,-16,9,15],[-22,-8,-18,-12],[-14,-8,5,11],[8,14,5,11],[8,14,-14,-8],[-6.5,-.5,-14,-8]]
const flights=turns.map(([l,r,b,f],i)=>{
 let [x,z,y]=pitches[i*2],[X,Z,Y,k]=pitches[i*2+1],d=hypot(X-x,Z-z),u=(X-x)/d,v=(Z-z)/d
 let grade=s=>k?s<k[0]?y+s*k[1]/k[0]:y+k[1]+(Y-y-k[1])*(s-k[0])/(d-k[0]):y+(Y-y)*s/d
 let outer=[1,1,-1,-1,1,1,1,-1,-1,-1,-1][i] // positive = (v,-u)
 // initial cut and turns have two exposed walls; all others back onto the heart
 return {x,z,y,X,Z,Y,d,u,v,grade,outer,knots:k?[0,k[0],d]:[0,d],l,r,b,f}
})
// A fractured outcrop on the western face and the much older back wall.
// The high face retracts *before* each trail reaches it. Rows are y, left,
// right, north, south. Smaller detached fins are deliberately off the track.
const stacks=[
 [[-3,-26,19,-28,16],[16,-25,17.8,-25,14.2],[29,-23,17.7,-22,14],[39,-22,16,-18,14],[42,-22,10.4,-17.7,14],[51,-22,10.3,-17,13.8],[54,-22,10.1,-17,9.5],[62,-19,10,-17,9.4],[65,-16.2,10,-17,9.2],[70,-16,10,-16,9],[73.3,-8.4,10,-14,8.9],[78,-8.4,10,-13,8.7],[80.4,-8.4,9.8,-12,5.3],[85,-8,9.6,-11.9,5.2],[87,-7.6,8.3,-10,5.1],[91,-7.2,8.2,-8.6,5],[93,-6.8,7,-8.2,4.8],[96,-6.5,5.2,-8.15,4.7]],
 [[-3,-43,-14,-20,15],[11,-39,-18,-17,13],[30,-36,-21,-12,10],[46,-35,-24,-9,8],[52,-34,-26,-8,7],[54,-32,-27,-6,4]],
 [[-3,-33,-10,-34,6],[24,-32,-14,-30,3],[45,-30,-20,-29,-4],[59,-29,-22,-26,-7],[61,-28,-23,-25,-9]],
 [[-3,-28,3,-38,-16],[28,-23,1,-35,-16],[42,-22,-3,-32,-17],[66,-19,-4,-31,-20],[70,-17,-6,-29,-21],[80,-15,-7,-26,-20],[81,-13,-8,-24,-21]],
 [[-3,20,42,-26,17],[8,23,39,-22,13],[21,24.6,37,-14,11],[34,25,32,-12,4],[36,27,31,-9,3]],
 [[-3,23,41,-8,23],[6,24,39,-6,21],[12,25,36,-4,17],[14,27,33,0,15]],
 [[-3,-47,-28,-7,22],[9,-43,-29,-5,19],[17,-40,-32,1,16],[19,-38,-33,4,14]],
 [[-3,3,24,-35,-15],[17,5,22,-32,-19],[32,9,18,-32,-22],[35,10,16,-29,-24]]
]
const foot=(i,y)=>i<=3?-2:i<=6?y-23:y-12
// Local box proxies: a flush inclined sole, then a deeper rock mass. Shift the
// centre down the surface normal so neither joint nor landing acquires a lip.
export function cliffBodies(A,wall){
 function block(l,r,b,f,y,Y){wall(A,604+(l+r)/2,30+y,-339+(f+b)/2,r-l,Y-y,f-b)}
 for(let [i,t] of flights.entries()){
  let {x,z,y,u,v,knots,grade,l,r,b,f,Y}=t
  for(let j=1;j<knots.length;j++){
   let a=knots[j-1],c=knots[j],m=(a+c)/2,h=grade(a),H=grade(c),ang=atan2(H-h,c-a),thick=1.8,mid=m+sin(ang)*thick/2
   wall(A,604+x+u*mid,30+(h+H)*.5-thick*(1+cos(ang))*.5,-339+z+v*mid,5.15,thick,hypot(c-a,H-h)+.06,atan2(u,v),-ang)
   let n=ceil((c-a)/4)
   for(let k=0;k<n;k++){
    let w=(c-a)/n,q=a+w*(k+.5),X=x+u*q,Z=z+v*q,B=abs(u)?w:4.75,D=abs(v)?w:4.75,base=foot(i,grade(q))
    if(base<h+(H-h)*k/n-.32)block(X-B/2,X+B/2,Z-D/2,Z+D/2,base,h+(H-h)*k/n-.32)
   }
  }
  block(l,r,b,f,foot(i,Y),Y)
 }
 for(let stack of stacks)for(let j=1;j<stack.length;j++){
  let [y,l,r,b,f]=stack[j-1],[Y,L,R,B,F]=stack[j],dx=min(1,(R-L)*.08),dz=min(1,(F-B)*.08)
  block(.36*l+.64*L+dx,.36*r+.64*R-dx,.36*b+.64*B+dz,.36*f+.64*F-dz,y,Y)
 }
 block(-6.35,5,-8.2,4.4,94,96)
 block(-.77,.77,-.72,.72,96,96.54)
 block(3.35,3.96,.82,1.34,96,97.68)
 for(let [x,z,r,h] of [[-35,7,3,30],[-30,9,2,26],[-27,9,1,14],[-41,11,3,11],[-35,23,3,5],[30,8,3,16],[37,4,3,17],[24,19,3,8],[23,-25,3,17],[5,-29,4,13],[-6,-31,3,35],[-19,-30,3,24],[-22,-21,3,35],[-7,19,2,4],[10,22,3,6],[15,21,3,10],[-21,29,3,4],[-12,29,2,2]])block(x-r,x+r,z-r,z+r,-1,h)
}

// A deterministic broken profile: vertical joints continue across the beds,
// unlike the thin dark breaks and sun-whitened lips across the grain.
const rand=n=>{let f=sin(n*127.13+31.487)*43758.54;return f-Math.floor(f)}
const hues=['#853d29','#aa5030','#be6439','#995139','#bc6d45','#ca8756','#a45837','#db9967','#b97d58','#e2b984','#c99164','#dba974','#e9c692','#c29d76','#d8b284','#e5cda4','#c3a27f','#edd1a5']
const rock=(h,s=0)=>hues[min(hues.length-1,max(0,Math.floor(h*.17+1.25*s)))]
function mix(a,b,s){return a.map((v,i)=>v+(b[i]-v)*s)}
export function drawCliff(g,low,far){
 function paint(col,w=7,m='riscos',e=0){g.surface(m,w).color(col).roughness(.86).emissive(col,e)}
 function link(a,b,w,r,col,m='cedro',n=5){paint(col,1,m);g.cylinder(a,b,w,r,n)}
 function band(A,B){for(let j=1;j<A.length;j++)g.quad(A[j-1],A[j],B[j],B[j-1])}
 function cap(A,C){for(let j=1;j<A.length;j++)g.tri(A[j-1],A[j],C)}
 // Superelliptic, not circular: steeply jointed buttress planes and torn edges.
 function column(rows,n,seed,landing=false){
  let prev=null
  for(let [k,[y,l,r,b,f]] of rows.entries()){
   let end=k===rows.length-1,ring=[],dx=(r-l)/2,dz=(f-b)/2,x=l+dx,z=b+dz,soft=landing?.26:.51
   for(let j=0;j<n;j++){
    let a=2*PI*(j+.37*rand(j+seed)+.086*sin(y*.13+j))/n,h=end?0:min(1.15,(rows[k+1][0]-y)*.44),w=(end&&landing?.055:landing?.19:.16),e=1.022-w*(rand(seed+33*j)*.74+.44*rand(17*k+seed+73*j))
    let tilt=(sin(a+seed*.9)*.61+rand(j+seed*3+k)*.46-.23)*h
    let lift=q=>Math.sign(q)*abs(q)**soft
    ring.push([x+dx*lift(sin(a))*e,y+tilt,z+dz*lift(cos(a))*e])
   }
   ring.push(ring[0]);paint(rock(y,rand(seed+k)-.63),8)
   if(prev)band(prev,ring)
   if(end){paint(landing?'#b87544':seed===11?'#cea06d':rock(y,1),4);cap(ring,[x,y,z])}
   prev=ring
  }
 }
 g.save().smooth(.45)
 for(let [j,stack] of stacks.entries()){
  let rows=[]
  for(let k=0;k<stack.length;k++){
   let row=stack[k],prev=stack[k-1]
   if(k&&!far&&row[0]-prev[0]>6){
    let seam=mix(prev,row,.45+.21*sin(17*k+j));rows.push(seam)
    if(!low){let [y,l,r,b,f]=seam;rows.push([y+.43,l+.35,r-.37,b+.31,f-.38],[y+1,l-.12,r+.09,b-.08,f+.15])}
   }
   rows.push(row)
  }
  column(rows,j?(far?10:low?15:21):(far?19:low?28:45),103*j+11)
 }
 // A few long warm, almost white cleavage faces rising out of the oxide.
 const shard=(x,y,z,r,h,k)=>{
  let N=low?4:6,A=[],B=[],C=[]
  for(let j=0;j<N;j++){let a=2*PI*j/N+k,R=r*(.74+.49*rand(k+j)),u=sin(a)*R,v=cos(a)*R
   A.push([x+u,y-r*.2,z+v]);B.push([x+.86*u,y+h*(.49+.26*rand(31*j+k)),z+.86*v]);C.push([x+.5*u-.19*r,y+h*(.83+.17*rand(k+11*j)),z+.5*v])}
  for(let a of [A,B,C])a.push(a[0]);paint(rock(y+h*.4,0),6);band(A,B);paint(rock(y+h*.78,.9),5);band(B,C);cap(C,[x,y+h,z])
 }
 if(!far)for(let p of [[-35,-1,7,4,32],[-30,-1,9,3,29],[-27,-1,9,2,18],[-41,-2,11,4,14],[-35,-1,23,5,7],[30,-2,8,4,19],[37,-1,4,4,20],[24,-1,19,4,11],[23,-1,-25,4,22],[5,-1,-29,6,17],[-6,-1,-31,5,39],[-19,-1,-30,4,29],[-22,-1,-21,4,40],[-7,0,19,3,5],[10,-2,22,5,9],[15,-2,21,4,13],[-21,-2,29,4,6],[-12,-2,29,4,4]])shard(...p,p[0]*133+p[2])
 // Edge cairns with red friars' knots, gold wraps and sun-frayed tails. The
 // white stones are on the exposed side, the worn lane always inside them.
 function marker(x,y,z,k){
  let a=k*.82
  link([x,y-.11,z],[x+.11,y+1.48,z-.09],.072,.045,'#69412a')
  link([x+.06,y+.79,z-.05],[x+.1,y+1.36,z-.085],.084,.076,'#d62d18','manta',6)
  link([x+.105,y+1.29,z-.085],[x+.11,y+1.38,z-.09],.081,.081,'#ffbe31','manta')
  let X=x+.1,Z=z-.08,p=[X,y+1.23,Z],q=[X+.36,y+1.22,Z+.25],r=[X+.81+.14*cos(a),y+1.1+.12*sin(a),Z+.32]
  paint('#d32411',.5,'manta',.08);g.quad(p,q,[q[0],q[1]-.31,q[2]],[X,y+.91,Z]);g.tri(q,[q[0],q[1]-.31,q[2]],r);g.tri([X,y+1.1,Z],[X+.24,y+1.12,Z+.05],[X+.49,y+.49,Z-.08])
  if(!low)for(let j=0;j<3;j++){paint(j===2?'#fff3ce':'#81523c',.9);g.sphere([x+.05*j,y+.13*j,z-.025*j],[.37-.07*j,.15,.27-.04*j],5)}
 }
 function agave(x,y,z,r,seed){
  for(let j=0;j<(low?8:16);j++){
   let a=2.4*j+seed,u=sin(a),v=cos(a),s=r*(.5+.55*rand(j+seed)),h=.09*s,t=r*(.42+rand(j+31*seed)*.84),q=[x,y-.08,z],l=[x+u*s*.46+v*h,y+t*.62,z+v*s*.46-u*h],b=[x+u*s*.46-v*h,y+t*.62,z+v*s*.46+u*h],p=[x+u*s*.48,y+t*.82,z+v*s*.48],end=[x+u*s,y+t,z+v*s]
   paint(['#596a33','#92a55e','#416144','#bd922f','#536d43'][j%5],1,'penca');g.quad(q,l,p,b);g.tri(l,p,end);g.tri(p,b,end)
  }
 }
 // A pale broken paint stroke pointing up the next pitch. It sits on the
 // slope, never on the camera, like the lime blazes on the pilgrims' trail.
 function blaze(at){
  paint('#a73a1c',.88,'cal')
  for(let side of [-1,1])g.quad(at(0,.53),at(.49*side,-.06),at(.51*side,-.32),at(0,.19))
 }
 for(let [i,t] of flights.entries()){
  let {x,z,y,X,Z,Y,d,u,v,grade,outer,knots,l,r,b,f}=t,base=foot(i,Y),a=atan2(u,v)
  let pos=(s,w,h)=>[x+s*u+w*v,h,z+s*v-w*u],top=(s,w)=>pos(s,w,grade(s))
  // Rock shelf tapering back to the cliff wall beneath a stratified lip.
  let S=[]
  for(let k=1;k<knots.length;k++){
   let a=knots[k-1],d=knots[k]-a,n=max(1,ceil(d/(far?5:low?3:1.62)))
   for(let j=0;j<n;j++)S.push(a+d*j/n)
  }
  S.push(d)
  let edges=[]
  for(let side of [-1,1]){
   let out=outer===side||!i,rows=[[],[],[],[],[]]
   for(let [j,s] of S.entries()){
    let h=grade(s),k=rand(i*111+side*42+j),w=2.61+.79*k,F=foot(i,h),lip=1.7+rand(i*27+side+53*j)*1.08
    rows[0].push(top(s,w*side));rows[1].push(pos(s,side*(w+.21*k),h-.42-.39*k));rows[2].push(pos(s,side*(w-.35),h-lip*.6));rows[3].push(pos(s,side*(w+.58*k),h-lip));rows[4].push(pos(s,side*(out?2.3+1.36*k:5.48),F))
   }
   paint(rock(y,.54),5);band(rows[0],rows[1]);paint(rock(y,-.82),7);band(rows[1],rows[2]);paint(rock(y,-.46),7);band(rows[2],rows[3]);if(!far&&out&&i>0){
    // Jointed rock, not a plain retaining wall. Vary the runout below the
    // lip; keep every spur below the tread and clear of the next traverse.
    let lo=rows[4].map((p,j)=>{
     let k=rand(j*83+i),q=mix(p,rows[3][j],.24+.23*k),spur=(i===1?2:1.34)*(k-.38)
     q[0]+=spur*side*v;q[2]-=spur*side*u;return q
    })
    let hi=lo.map((p,j)=>{let t=mix(p,rows[3][j],.44+.21*rand(j*61+i));t[0]+=.28*side*v;t[2]-=.28*side*u;return t})
    paint(rock(y-2,.56),10);band(rows[3],hi);paint(rock(y-5,-.33),8.3);band(hi,lo);paint(rock(y-10,.4),11);band(lo,rows[4])
   }else{paint(rock(y-7,-.62),8);band(rows[3],rows[4])}edges.push(rows)
  }
  for(let s of [0,S.length-1]){let A=edges[0].map(a=>a[s]),B=edges[1].map(a=>a[s]);band(A,B)}
  if(i>=4)band(edges[0][4],edges[1][4])
  let left=[],right=[]
  for(let [j,s] of S.entries()){
   let m=.39*sin(i+s*.41),w=1.01+.73*rand(j+i*125)
   left.push(top(s,m-w));right.push(top(s,m+w))
   if(far||s<.7||s>d-.7)continue
   let w0=outer*(2.27+.18*rand(j+12*i)),[X,H,Z]=top(s,w0),cairn=i>0&&(j===1||!low&&j%9===1)
   if(cairn)marker(X,H,Z,i+j)
   else if(!low&&j%7===3)agave(X,H,Z,.48,121*j+i)
   else if(!low&&rand(i+43*j)<.44){
    for(let blade=0;blade<9;blade++){
     let a=blade*2.4,g0=.24+.39*rand(blade+71*j),base=top(s+.23*cos(a),w0+.1*sin(a))
     let [x,y,z]=base;paint(blade%3?'#b28236':'#e0bd63',1,'penca');g.tri([x-.043,y-.035,z-.04],[x+.043,y-.035,z+.04],[x+.13+g0*cos(a),y+g0,z+.38*sin(a)])
    }
   }
   if(!low)for(let l=0;l<3;l++){
    let k=rand(j*91+12*l+i),r=l?.046+.14*k:.12+.22*k,w=l?(l===1?1:-1)*(1.24+1.12*k):w0
    if(l&&rand(l*147+j+i*31)<.31)continue
    let a=top(s-r,w+r),b=top(s+r,w+r*.54),c=top(s+r*.64,w-r),d=top(s-r*.82,w-r*.8),p=top(s-r*.35,w+r*.42),q=top(s+r*.34,w-r*.57);p[1]+=r*.59;q[1]+=r*.49
    paint(!l&&j%4===0?'#f3deae':rock(y,rand(j)*1.62),1.8);g.tri(a,b,p);g.quad(p,b,c,q);g.tri(q,c,d);g.quad(a,p,q,d)
   }
  }
  paint('#af6940',3.2);band(edges[0][0],left);band(right,edges[1][0]);paint('#d69b5c',1.72,'cal');band(left,right)
  if(!far)blaze((w,s)=>{let a=top(1.75+s,w);a[1]+=.025;return a})
  // Level sandstone promontory: rough edges outside the two adjoining cuts.
  let m=(l+r)/2,n=(f+b)/2
  column([[base,l-.5,r+.3,b-.3,f+.52],[Y-3.2,l+.22,r-.18,b+.12,f-.31],[Y-1.5,l-.69,r+.72,b-.59,f+.64],[Y-.62,l-.28,r+.38,b-.46,f+.25],[Y,l-.36,r+.36,b-.36,f+.36]],far?9:low?13:19,1169+i*14,true)
  if(far)continue
  let wx=X+2.32*u,wz=Z+2.32*v
  if(i===turns.length-1){wx=-3.5;wz=-11}
  let next=flights[i+1],end=next?[next.x,Y+.02,next.z]:[-3.5,Y+.02,-7.9],pivot=[wx,Y+.02,wz],start=[X,Y+.02,Z]
  let line=[start];for(let j=1;j<8;j++){let t=j*.125;line.push(mix(mix(start,pivot,t),mix(end,next?[next.x-next.u*2.32,Y+.02,next.z-next.v*2.32]:pivot,1-t),t))}line.push(end)
  let A=[],B=[]
  for(let j=0;j<line.length;j++){
   let a=line[max(j-1,0)],c=line[min(j+1,line.length-1)],w=(1.24+.27*rand(i*37+j))/hypot(c[0]-a[0],c[2]-a[2]),[x,y,z]=line[j],dx=(c[2]-a[2])*w,dz=(a[0]-c[0])*w
   A.push([x-dx,y,z-dz]);B.push([x+dx,y,z+dz])
  }
  paint('#d69b5c',1.72,'cal');band(A,B)
  let p=m+u*((r-l)/2-.79),q=n+v*((f-b)/2-.79)
  marker(p,Y,q,i)
  agave(p+(v||0)*.94,Y,q-(u||0)*.94,.78,17*i)
  if(!low)blaze((w,s)=>{let a=line[3],c=line[5],d=hypot(c[0]-a[0],c[2]-a[2]),dx=(c[0]-a[0])/d,dz=(c[2]-a[2])/d;return [line[4][0]+dx*s+dz*w,Y+.045,line[4][2]+dz*s-dx*w]})
 }
 if(!far){
  for(let [i,[x,z,r]] of [[-4,35,1.16],[3,37,.95],[4.2,36.3,.54],[-7,31,1.55],[-8.4,31,.8],[13,28,1.32],[18,26,1],[25,21,1.6],[-33,29,1.82],[-31,31,.86],[-39,23,1.5],[-26,33,1.3]].entries())agave(x,.04,z,r,33*i)
  marker(-2.44,.19,36.5,0);marker(2.44,.19,36.5,1)
  agave(-4.7,96,2.4,.83,107);agave(3.46,96,2.8,.69,63)
  // A wind-shaped snag over the precipice, slender enough to frame the view.
  for(let [i,path] of [[[3.9,96,1],[3.4,96.7,1.1],[3.64,97.4,1.35],[4.4,98,1],[4.69,98.86,.79],[5.46,99.32,.9]],[[3.4,96.7,1.1],[3,97.42,1.64],[2.3,97.75,1.75],[1.86,98.44,1.59]],[[4.4,98,1],[5.36,98.36,.74],[5.77,98.8,.59]],[[3.64,97.4,1.35],[3.43,98.53,1.94],[3.69,99.42,2.5]],[[3.43,98.53,1.94],[2.86,98.94,2.14]],[[3.9,96,1],[3,96.11,.67],[2.31,96,.45]]].entries()){
   paint('#796043',1.7,'cedro');g.tube(path,path.map((v,j)=>.017+(i?.098:.208)*(1-j/(path.length-1))),6)
  }
 }
 // Nest: dark swept bowl, lighter interlocking sticks, down and a single
 // warm ivory shell with a speckled crown. No painted planes or billboards.
 if(!far){
  // Short contour feathers blown across the cap.
  for(let i=0;i<13;i++){
   let a=i*2.4,r=1.17+2.24*rand(i*71+11),x=r*sin(a),z=r*cos(a),s=.22+.17*rand(9*i)
   paint(i%3?'#ecdbb7':'#683921',.64,'manta');g.quad([x,96.03,z],[x+s*.55,96.07,z-.089],[x+s,96.15,z+.13],[x+s*.46,96.075,z+.085])
  }
 }
 paint('#673f20',.64,'cedro');g.save().translate(0,96,0);g.lathe([[0,0],[.69,-.03],[1.03,.26],[1.15,.45],[.94,.54],[.59,.36],[0,.37]],far?8:17)
 if(!far)for(let j=0;j<(low?19:51);j++){
  let a=j*2.4,h=rand(2*j),r=1.01+.27*h,root=[r*sin(a),.08+.32*h,r*cos(a)],mid=[(.79+.14*h)*sin(a+.77),.36+.18*h,(.79+.14*h)*cos(a+.77)],tip=[(1.22+.46*h)*sin(a+1.28),.46+.25*rand(5*j),(1.25+.39*h)*cos(a+1.28)]
  paint(['#bb8040','#73451f','#d9af70','#905931','#513123'][j%5],1,'cedro');g.tube([root,mid,tip],[.048,.059,.014],4)
  if(!low&&j%3===1)link(mid,[tip[0]+.24,.75,tip[2]-.34],.025,.009,'#986534')
  if(j%4===2){let a=j*2.4,p=[.47*sin(a),.38,.47*cos(a)],t=[1.22*sin(a+.71),.59+.13*h,1.22*cos(a+.71)],m=mix(p,t,.58);paint(j%2?'#f4dab0':'#97552c',.28,'manta');g.quad(p,[m[0]-.095,m[1]+.063,m[2]+.06],t,[m[0]+.13,m[1]-.03,m[2]-.06])}
 }
 paint('#ffe9ac',.39,'cal',.16);g.save().translate(0,.32,0).rotate(.13,0,-.26);g.lathe([[0,0],[.128,.03],[.206,.105],[.25,.221],[.246,.342],[.211,.461],[.157,.554],[.086,.611],[0,.63]],far?7:low?11:21)
 if(!low)for(let j=0;j<24;j++){
  let a=j*2.4,y=rand(73*j),r=.247-.038*y,dx=sin(a),dz=cos(a),w=.011+rand(14*j)*.014
  paint(j%2?'#bf863e':'#99612d',1);g.tri([r*dx,.342+.119*y-w,r*dz],[r*dx+w*dz,.342+.119*y+w,r*dz-w*dx],[r*dx-w*dz,.342+.119*y,r*dz+w*dx])
 }
 g.restore().restore().restore()
}
