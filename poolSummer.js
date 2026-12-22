// Cabana set. Dimensions in millimetres, patterns cut directly on the cloth.
const sea=[.707,.121,215],lagoon=[.537,.113,219],foam=[.865,.1,191],jade=[.46,.126,162],mint=[.78,.18,145],lime=[.865,.265,134],sun=[.912,.181,95],lemon=[.963,.13,100],honey=[.741,.167,65],orange=[.72,.217,45],pink=[.69,.275,340],berry=[.482,.205,349],navy=[.318,.089,253],milk=[.958,.02,299],rose=[.93,.057,344],lilac=[.803,.083,298],ice=[.894,.059,216],ruby=[.588,.247,24],black=[.126,.015,270]
const {PI,sin,cos}=Math,turn=PI*2
export function summer(kit){
 const {g,i,near,c,b,e,line,seam,shell,pair,R,H,K,B,M}=kit
 function vinyl(a,r=.24,m=.06){c(a);g.roughness(r);g.metalness(m)}
 function orb(a,p,r,n=14){vinyl(a);g.sphere(p,r,n)}
 function skin(a,p,q){c(a);for(let j=1;j<p.length;j++)g.quad(p[j-1],q[j-1],q[j],p[j])}
 const arc=(n,f)=>Array.from({length:n+1},(_,j)=>f(j/n))
 // Printed motifs use local arc length so they turn with the sleeve.
 function cloth(rows,start=0,end=turn,N=28,pants=false){
  function at(j,t,d=0){let [y,w,h,z=0,a=0]=rows[j],u=start+(end-start)*t+a*(1-t);return [(w+d)*sin(u),y,z-(h+d)*cos(u)]}
  let prev
  for(let j=0;j<rows.length;j++){
   let row=arc(N,t=>at(j,t));if(j)skin(pants?(rows[j][0]<=-147?navy:berry):sea,prev,row)
   if(!j||j===rows.length-1)seam(pants?lagoon:foam,row,2.6)
   prev=row
  }
  if(end!==turn){let edge=rows.map((_,j)=>at(j,0));seam(lagoon,edge,4);seam(foam,rows.map((_,j)=>at(j,.014,2)),1.6)}
  return (t,y,sz,rot,fruit,col)=>{
   let scale=sz/((end-start)*rows[Math.floor(rows.length*.5)][1])
   function p(x,v,d=2){let h=y+sz*(v*cos(rot)+x*sin(rot)),u=t+scale*(x*cos(rot)-v*sin(rot)),j=1;while(j<rows.length-1&&rows[j][0]<h)j++
    let f=(h-rows[j-1][0])/(rows[j][0]-rows[j-1][0]),a=at(j-1,u,d),q=at(j,u,d);return a.map((v,k)=>v+(q[k]-v)*f)}
   function leaf(a,x,y,r,w,h,d){let pt=(u,v)=>p(x+u*cos(r)+v*sin(r),y+v*cos(r)-u*sin(r),d);c(a);g.quad(pt(0,0),pt(-w,.55*h),pt(0,h),pt(w,.55*h))}
   if(fruit){
    for(let k=-2;k<=2;k++)leaf(k%2?mint:jade,0,.44,k*.61,.122,.88-.09*Math.abs(k),2.7)
    let edge=arc(10,t=>p(.45*cos(t*turn),-.21+.67*sin(t*turn),3.2));for(let j=1;j<=10;j++){c(j<6?sun:honey);g.tri(p(0,-.28,4),edge[j-1],edge[j])}
    if(near)for(let k=-1;k<=1;k++)for(let h of [-.59,-.27,.05])leaf(k===1?orange:lemon,k*.21,h+.09*(k%2),.18,.083,.21,5)
   }else{
    for(let j=0;j<9;j++)leaf(j%3?col:col===pink?ruby:col===sea?lagoon:orange,0,0,j*turn/9,.205,1-j%2*.2,3)
    for(let j=0;j<5;j++)leaf(col===sea?mint:honey,0,0,j*turn/5,.104,.39,5)
   }
  }
 }
 if(i===2){
  const rim=[[7,27],[12,37],[30,40],[69,41],[92,38],[98,33],[96,18],[87,-7],[77,-17],[66,-21],[42,-21],[29,-18],[19,-9],[12,9],[7,27]]
  for(let s of pair){
   let loop=(u,z)=>rim.map(([x,y])=>{x=52+(x-52)*u;return [s*x,10+(y-10)*u,z+.0045*x*x]})
   let a=loop(1,-146),q=loop(.824,-149);skin(ruby,a,q);skin(H,a,loop(.98,-135));skin(H,q,loop(.79,-142));seam(ruby,a,2.3)
   vinyl(black,.105,.42);for(let j=1;j<q.length;j++)g.tri(q[j-1],q[j],[s*49,10,-145])
   seam(ruby,[[94*s,30,-104],[100*s,28,-75],[104*s,20,-12],[96*s,15,37],[84*s,0,62]],7,7)
   b([.87,.135,79],s*90,30,-113,10,5,4,1)
  }
  seam(ruby,[[-17,31,-146],[0,28,-147],[17,31,-146]],6,10)
 }
 if(i===3)return true
 if(i===4){
  shell(R,[[-305,48,50],[-269,64,65],[-215,72,74],[-152,81,83],[-92,80,80]])
  shell(H,[[-202,77,77],[-193,80,81]])
  let f=cloth([[-176,105,109],[-162,104,106],[-116,99,102],[-46,105,109],[9,105,105],[45,89,93],[73,57,61],[86,16,19],[87,0,0]])
  for(let j=0;j<8;j++){f((j+.48)/8,-33,30,.47*sin(j*2),true);f(j/8,-125,27,.45*cos(j),true)}
  return true
 }
 if(i===5){
  shell(R,[[-273,46,50],[-213,50,55],[-155,59,65],[-86,69,75],[-49,71,73],[5,60,65],[43,37,42]])
  for(let s of pair)seam(H,[[s*38,3,-49],[s*46,-78,-58],[s*29,-224,-44]],2)
  shell(K,[[-266,51,53],[-259,55,57],[-211,57,59],[-204,55,57]])
  b(B,0,-235,-54,43,44,8,4);b(M,0,-235,-60,20,24,4,2);b(K,0,-235,-63,13,15,4,1)
  e(H,0,-302,0,53,69,54);e(K,0,-316,-6,54,42,55)
  for(let j=0;j<4;j++)e(B,0,-348,-44+j*24,48,23,15,10)
  return true
 }
 if(i===6){
  let f=cloth([[-351,99,106],[-336,99,105],[-265,108,114],[-211,113,121],[-147,117,123],[-88,119,123],[-30,114,120],[16,94,108]],0,turn,32,true)
  for(let j=0;j<7;j++){f((j+.22)/7,-97+18*sin(j*4),59,.35*j,false,j%2?pink:sun);f((j+.68)/7,-211+12*cos(j),69,j,false,j%2?sea:mint);f((j+.24)/7,-291,49,-j,false,j%2?pink:sun)}
  shell(navy,[[-355,100,107],[-344,101,107]])
 }
 if(i===7){
  b(sun,0,-444,-52,161,35,307,14)
  for(let s of pair)seam(sun,[[0,-426,-202],[0,-376,-198],[0,-353,-178],[s*37,-342,-144],[s*64,-326,-103],[s*76,-345,-77],[s*79,-410,-46],[s*74,-439,-35]],9,8)
 }
 if(i!==1)return
 ribbonHarness()
 function ribbonHarness(){kit.ribbon(B,[[95,421,-165,14,6],[63,343,-161,14,7],[33,282,-144,14,7],[-4,202,-128,13,6],[-62,87,-127,14,6]],K,2)}
 for(let s of pair){
  g.save();g.scale(s,1,1)
  let f=cloth([[17,229,206,0,.02],[78,221,197,0,.012],[120,212,171],[185,207,153],[268,210,161],[324,222,179],[384,248,198],[423,251,187],[462,234,156],[489,210,129],[510,159,110],[535,102,93,0,.1]],.339,PI,20)
  for(let j=0;j<6;j++)for(let k=0;k<(j===5?4:6);k++)f(.068+k*.161+.03*(j%2),65+j*78,25,.48*sin(j+k*4),true)
  // Lapels, button placket, rigging over the shoulder
  let lapel=[[42,348,-207],[53,469,-166],[47,542,-88],[96,512,-91],[139,458,-154],[101,455,-172],[120,423,-186]]
  c(sea);for(let k=1;k<lapel.length-1;k++)g.tri(lapel[0],lapel[k],lapel[k+1]);seam(foam,[...lapel,lapel[0]],2.3)
  if(s<0)for(let [x,y,z] of [[81,116,-161],[80,189,-144],[82,270,-152],[95,357,-181]])line(K,[x,y,z],[x,y,z-6],6)
  let strap=[[162,394,-152],[166,451,-129],[161,492,-91],[155,515,-40],[154,518,41],[165,480,99],[155,417,157]]
  seam(B,strap,17,8);seam(mint,strap.map(([x,y,z])=>[x,y+11,z-12]),4)
  // Folded yellow terry; wound selvage visible on the ends
  g.save();g.translate(155,292,-188);g.rotate(-.038,-.11,-.018)
  line(sun,[0,-146,0],[0,146,0],52,54,20);b(sun,1,-1,-31,111,284,47,11)
  for(let a of pair){
   b(lemon,0,137*a,-55,99,5,4,2)
   seam(honey,arc(40,t=>[sin(t*13)*(46-41*t),a*147,cos(t*13)*(46-41*t)]),2.6)
  }
  seam(honey,[[54,-133,-45],[51,-47,-50],[53,0,-48],[53,129,-46]],2.4);g.restore()
  for(let a of pair){let p=[[0,295+a*6,-249],[82,295+a*15,-248],[155,295+a*22,-244],[196,295+a*29,-238],[213,295+a*33,-220],[215,295+a*35,-184],[208,295+a*31,-149],[186,309,-103]]
   seam(black,p,11,8)
   for(let j=1;j<p.length;j++){let u=p[j-1],v=p[j],n=Math.ceil(Math.hypot(u[0]-v[0],u[2]-v[2])/18);for(let k=0;k<n;k++)seam(mint,[0,1].map(h=>u.map((x,l)=>x+(v[l]-x)*(k+.5+h*.23)/n+(l===1?(h-.5)*14:l===2?-9:0))),3.4)}
  }
  g.restore()
  // Crossed water cannons on stepped rails behind the sword scabbards
  g.save();g.translate(0,296,252+40*s);g.rotate(0,0,-s*.557)
  b(berry,0,-44,0,66,368,64,15);b(pink,0,117,0,82,225,80,16);b(pink,0,221,0,111,42,109,12)
  line(orange,[0,228,0],[0,349,0],51,50,16);line(honey,[0,246,0],[0,260,0],52)
  line(lime,[0,344,0],[0,446,0],52,47,18);orb(lime,[0,441,0],[47,45,47]);seam(lime,[[0,425,0],[s*6,458,0],[-s*23,479,0],[-s*58,479,0]],23,12)
  line(mint,[-s*48,479,0],[-s*72,479,0],26);line(K,[-s*72,479,0],[-s*73,479,0],14)
  b(lime,0,103,36,46,148,20,8);for(let y=44;y<167;y+=25)b(jade,0,y,46,38,7,6,2)
  for(let y of [-141,4,182])b(K,0,y,0,90,22,99,6)
  g.restore()
 }
 b(B,0,296,200,160,152,112,15)
 for(let j=-2;j<=2;j++){let path=arc(14,t=>[j*13+sin(t*turn)*5,295+cos(t*turn)*23,-242+sin(t*turn)*23]);seam(black,path,8);for(let k=0;k<14;k+=2)seam(mint,[path[k],path[k+1]],8.3)}
 // Inflated PVC chambers, soft prismatic panels and welded flange
 let prev
 for(let j=0;j<=16;j++){
  let a=turn*j/16,r=77*cos(a),row=arc(48,t=>[(271+r)*sin(turn*t),-37+78*sin(a),-(244+r)*cos(turn*t)])
  if(j){for(let k=0;k<48;k++){vinyl(j<=8?[milk,rose,milk,ice,milk,lilac][Math.floor(k/2)%6]:j>14?ice:lilac,.21,.19);g.quad(prev[k],row[k],row[k+1],prev[k+1])}}
  if(!j)seam(ice,row,3.3);prev=row
 }
 for(let s of pair){g.save();g.translate(245*s,1,-183);g.rotate(.32,-s*.83,s*.2);for(let j=0;j<3;j++)orb(j===1?rose:milk,[s*j*35,12*j,0],[57,38,37]);g.restore()}
 g.save();g.translate(66,0,-260);g.rotate(0,-.34,0)
 vinyl(milk);g.tube([[0,-23,0],[0,38,-7],[0,98,-14],[0,149,-24],[0,182,-43],[0,187,-70]],[54,49,42,44,48,45],18)
 orb(milk,[0,181,-63],[53,59,61],20)
 for(let s of pair){orb(black,[s*42,194,-94],[9,14,8]);orb(milk,[s*46,200,-99],4,8)}
 orb(black,[0,162,-105],[44,23,30]);vinyl(orange);g.tube([[0,157,-113],[0,141,-129],[0,112,-155],[0,98,-167],[0,94,-169]],[34,33,27,16,5],16)
 for(let j=0;j<13;j++){let a=j*turn/13;g.save();g.translate(62*sin(a),52-25*cos(a),-7-63*cos(a));g.rotate(.32,-a,.58*j)
  for(let k=0;k<5;k++){g.rotate(0,0,turn/5);orb([pink,sun,rose,orange,mint][j%5],[0,11,-3],[9,15,6],7)}orb(lemon,[0,0,-11],7,8);g.restore()}
 g.restore()
}
