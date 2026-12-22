// Fitted over the common carry rig. Positive X is the wearer's right.
export function corps(kit){
 const {g,id,i,near,c,b,e,line,seam,shell,ribbon,pair,R,H,K,B,F,T,U,L,G,M}=kit
 if(id!==11&&id!==12)return
 const old=id===11,{sin,cos,PI,sqrt}=Math
 const brass=[.728,.114,75],rim=[.854,.112,81],antique=[.514,.088,67],hide=[.319,.074,29],ox=[.246,.05,28],wax=[.425,.064,37],boot=[.216,.016,53],rubber=[.173,.007,195]
 const bone=[.873,.015,82],pine=[.426,.102,152],claret=[.349,.117,20],ridge=[.456,.143,21],wine=[.258,.073,18]
 function alloy(a){c(a);g.metalness(.82);g.roughness(a===rim?.28:.405)}
 function ring(a,z,r,w,n=28){alloy(a);g.torus([0,0,z],[0,0,1],r,w,n)}
 function stud(x,y,z,r){line(antique,[x,y,z+2],[x,y,z-1],r,r,16);alloy(brass);g.sphere([x,y,z-1],[r*.91,r*.91,r*.48],14);if(near){g.save();g.translate(x,y,z-3);ring(rim,-1,r*.69,r*.065,14);g.restore()}}
 if(old&&i===3)return true
 if(old&&i===2){
  // Ribbed crimson flying hood behind an oxblood leather facepiece.
  shell(R,[[-129,47,52,-33],[-107,67,77,-14],[-66,83,94,-4],[-19,99,109,1],[26,102,113,3],[73,99,109,7],[98,92,98,9],[125,75,81,9],[147,48,53,8],[156,23,26,6],[159,4,5,5]],32)
  for(let s of pair){
   for(let k=0;k<3;k++)seam(H,[[s*96,80-k*5,16],[s*91,95-k*5,-16],[s*81,108-k*5,-44],[s*67,120-k*5,-57]],1.7)
   for(let j of [-1,1])ribbon(boot,[[s*89,13+j*54,-50,1,13],[s*102,17+j*50,-5,1,13],[s*97,19+j*45,43,1,12],[s*73,19+j*38,85,3,12],[s*40,21+j*32,108,2,12],[0,24+j*31,118,1,12]],ox,1.7)
   g.save();g.translate(99*s,65,-22);g.rotate(0,-s*1.34,0);stud(0,0,0,6);g.restore()
  }
  ribbon(boot,[[0,86,-97,18],[0,119,-84,19],[0,149,-47,19],[0,161,1,18],[0,149,58,18],[0,122,96,17],[0,67,114,17],[0,-38,109,16]],ox,2)
  stud(0,105,-95,5)
  // Half-elliptic gussets with a centre welt down to the filter flange.
  const rows=[[-128,50,-108,49],[-109,65,-95,80],[-75,81,-69,111],[-41,92,-39,125],[-7,102,-16,124],[30,106,-10,123],[58,103,-16,107],[76,96,-27,85],[91,77,-47,57],[99,48,-65,29],[101,18,-77,11]]
  let prev
  for(let [y,w,o,d] of rows){let pts=[];for(let j=-12;j<=12;j++){let a=j*PI/24;pts.push([w*sin(a),y-18*(1-cos(a)),o-d*cos(a)])}
   pts.unshift([-w*.74,y-5,0]);pts.push([w*.74,y-5,0]);
   if(prev){c(hide);g.roughness(.485);for(let j=0;j<26;j++)g.quad(prev[j],prev[j+1],pts[j+1],pts[j])}
   else {c(ox);for(let j=0;j<26;j++)g.tri(pts[j],pts[j+1],[0,-131,-62])}
   prev=pts
  }
  seam(ox,prev,2)
  for(let s of pair){seam(ox,rows.map(([y,w,o,d])=>[w*s,y-18,o]),3);seam(s<0?ox:wax,rows.map(([y,w,o,d])=>[3*s,y,o-d]),1.45)
   // Tapered socket, black rubber seal, burnished rolled rim and woven metal screen.
   g.save();g.translate(s*53,17,-112);g.rotate(0,-s*.303,0)
   line(ox,[0,0,23],[0,0,-15],46,39,32);line(boot,[0,0,-14],[0,0,-21],40,37,32)
   alloy(antique);g.cylinder([0,0,-18],[0,0,-26],38,36,32)
   ring(brass,-25,34.5,3.7);ring(rim,-28,32.8,1.05);ring(antique,-26,30,1.45)
   c([.613,.111,71]);g.roughness(.43);g.metalness(.45);g.sphere([0,0,-25],[30,30,3],24)
   if(near)for(let j=-8;j<=8;j++){let x=j*3.35,h=sqrt(842-x*x);for(let d of pair){alloy(d===1?brass:antique);g.cylinder([x,-h*d,-28.3],[x,h*d,-28.3],.57,.57,4);g.rotate(0,0,PI/2)}}
   g.restore()
  }
  g.save();g.translate(0,-87,-160);g.rotate(-.42,0,0)
  line(ox,[0,0,33],[0,0,1],62,58,32);line(rubber,[0,0,6],[0,0,-49],57,55,36)
  for(let z of [1,-9,-37,-46]){c(K);g.torus([0,0,z],[0,0,1],56,2.1,32)}
  line(B,[0,0,-49],[0,0,-52],51,50,32);line(K,[0,0,-52],[0,0,-54],46,46,32)
  for(let j=0;j<16;j++){g.rotate(0,0,PI/8);e(B,0,37,-54,4.6,7,1.6,8)}
  line(rubber,[0,0,-54],[0,0,-59],27,25,24);line(ox,[0,0,-59],[0,0,-60],16,15,20);g.restore()
  return true
 }
 if(old&&(i===8||i===15)){
  shell(T,[[15,22,22],[37,22,22],[140,21,21],[252,22,22],[267,21,21]],20)
  const twist=[];for(let j=0;j<=104;j++)twist.push([21*sin(j*PI/4),23+j*2.23,21*cos(j*PI/4)])
  seam(U,twist,3.2);seam(L,twist.map(([x,y,z])=>[x,y+4,z]),1.45)
  for(let [y,h] of [[-11,23],[10,21],[255,29]]){alloy(brass);g.cylinder([0,y,0],[0,y+h,0],y<0?65:25,y<0?65:24,24)}
  alloy(rim);g.sphere([0,282,0],[20,9,20],12)
  const guard=[[0,1,-47],[0,1,-78],[0,8,-86],[0,194,-83],[0,218,-78],[0,242,-66],[0,261,-42],[0,268,-17]]
  alloy(brass);g.tube(guard,[[10,5],[-10,5],[-10,-5],[10,-5]])
  return
 }
 // One heraldic relief, conformed to either curved bib or moving sleeve.
 function dragon(p){
  function cord(a,r,...q){c(a);g.tube(q.map(([x,y,z=4])=>p(x,y,z)),r,7)}
  function fan(a,ctr,pts){c(a);for(let j=1;j<pts.length;j++)g.tri(p(...ctr),p(...pts[j-1]),p(...pts[j]))}
  // Scalloped sail with raised radial ribs.
  let tips=[[-73,58],[-63,26],[-46,10],[-29,1],[-13,-5]]
  for(let j=1;j<tips.length;j++){
   let a=tips[j-1],b=tips[j],q=[(a[0]+b[0])/2+10,(a[1]+b[1])/2+5]
   fan(j%2?claret:ridge,[21,-5],[[6,36],[-23,48],a,q,b]);cord(wine,2.3,a,q,b)
  }
  for(let a of tips)cord(claret,3.1,[20,-9,7],[5,a[1]*.68+15,6],[(a[0]+5)*.5,a[1]+6],a)
  cord(claret,[5,5,4,2],[17,26],[1,49],[-53,52],[-80,62]);cord(wine,4,[-67,51],[-78,57],[-73,67])
  cord(claret,[7,11,15,17,13,9,6,5,3],[48,42],[61,19],[53,-6],[30,-15],[-20,-10],[-50,-11],[-68,-26],[-66,-47],[-82,-54])
  cord(ridge,3,[52,42,10],[65,19,11],[57,-4,15],[37,-12,20],[-34,-6,12])
  for(let k=0;k<5;k++)cord(wine,1.8,[50,28-k*7,14],[61,26-k*7,16],[68,29-k*7,11])
  // Horned head, open jaw and tongue.
  cord(claret,[4,11,10,7], [23,65],[43,52],[60,53],[76,50]);cord(wine,3,[49,47,9],[61,39,8],[76,41]);cord(ridge,2,[66,44],[80,43],[89,51]);cord(ridge,3,[55,55,13],[43,57,12],[36,62]);cord(wine,2.5,[54,51,14],[61,52,14]);
  for(let k=0;k<4;k++)cord(claret,[6,1],[43+k,43-10*k],[27+k*2,50-10*k])
  for(let [x,y,u,v,h,l] of [[46,-7,77,-12,82,17],[31,-17,50,-31,59,-50],[-28,-13,-14,-30,1,-51],[-43,-12,-55,-32,-43,-54]]){
   cord(claret,[10,7,5],[x,y,11],[u,v,8],[h,l,7]);cord(ridge,2,[x,y+4,18],[u,v+3,14],[h,l+2,12]);for(let d=-1;d<=1;d++)cord(claret,[4,3,1],[h,l,7],[h+12,l+5*d,6],[h+18,l+6*d-3,5])
  }
 }
 if(i===4){
  shell(old?boot:R,[[-305,48,50],[-270,62,62],[-226,69,68],[-194,73,77],[-159,78,80],[-96,81,85],[-42,79,81],[9,65,65]])
  const cap=[[-157,81],[-145,84],[-80,98],[-30,102],[3,99],[35,90],[58,70],[75,47],[84,20],[86,4]]
  shell(boot,cap.map(([y,r])=>[y,r,r+2]),24)
  for(let y of [-228,-209,-190])shell(old?K:H,[[y-6,70,71],[y,75,77],[y+5,71,72]])
  if(!old){
   function p(x,y,h=0){let r=100-y*.03-.0025*(y+29)**2;return [sin(x/100)*(r+h),y,-cos(x/100)*(r+h+2)]}
   const ys=[-141,-118,-83,-46,-17,12,31,52]
   for(let j=1;j<ys.length;j++)for(let k=-6;k<6;k++){
    let corner=(a,b)=>p(a*(b<=1?15:19),ys[b],b===0?31:b===1?15:b===2?9:b===7?6:6)
    c(j<=3?pine:bone);g.quad(corner(k,j-1),corner(k+1,j-1),corner(k+1,j),corner(k,j))
    if(k===-6||k===5){let a=k<0?-6:6;seam(F,[corner(a,j-1),corner(a,j)],3)}
   }
   dragon((x,y,z=3)=>p(x*.76,-38+y*.86,11+z*.65))
  }else for(let s of pair)seam(F,[[s*64,35,-66],[s*79,-35,-68],[s*71,-103,-60],[s*52,-155,-66]],2)
  return true
 }
 if(old&&i===5){shell(boot,[[-277,48,50],[-185,62,64],[-117,70,73],[-53,74,76],[14,63,66],[44,41,43]])}
 if(i!==1)return
 // Padded breast has a flatter front than the compression layer underneath.
 const levels=[[82,117,100],[141,117,103],[196,121,111],[242,126,123],[288,135,141],[320,147,162],[352,156,173],[384,161,177],[422,155,182],[451,138,180],[473,121,176],[493,109,146],[510,101,95]]
 function front(x,y,h=0){let j=1;while(j<levels.length-1&&levels[j][0]<y)j++;let [lo,a]=levels[j-1],[hi,b]=levels[j];let depth=a+(b-a)*(y-lo)/(hi-lo);return [x,y,-depth+Math.max(0,Math.abs(x)-94)**2*.0037+Math.min(1,Math.max(0,(317-y)/70))*x*x*.00175-h]}
 for(let s of pair){let prev,edge=[]
  for(let [y,d,w] of levels){let row=[];for(let j=0;j<=8;j++){let x=s*w*j/8;row.push(front(x,y+(!old&&y===288?22*(j/8)**2:0)))}
   row.push([s*(w+13),y,-d*.46]);edge.push(row[8]);if(prev){for(let j=0;j<9;j++){c(old?R:j===8?K:y>493||y<=288?R:y<=384?pine:bone);g.quad(prev[j],prev[j+1],row[j+1],row[j])}}prev=row
  }
  seam(old?H:K,edge,3)
  if(old){
   ribbon(R,[[s*203,482,39,23],[s*191,493,-12,26],[s*158,510,-28,26],[s*121,524,-38,28]],H,3);stud(126*s,521,-44,10)
   seam(H,levels.slice(0,-1).map(([y,d,w])=>front(s*Math.min(w-4,117),y,1)),1.8)
   for(let y of [154,253,352,451]){let [x,,z]=front(s*(84+y*.033),y);seam(H,[[x,y,z-1],[x-26*s,y,z-1]],2);stud(x,y,z-3,12)}
  }else{
   seam(H,[front(0,288,1),front(s*81,295,1),front(s*141,310,2)],2)
   seam([.706,.019,68],[front(0,455,1),front(94*s,455,1),front(157*s,455,1)],1.4)
   g.save();g.translate(131*s,343,-149);g.rotate(-.21,-s*.28,s*.38);b(B,0,0,0,92,47,15,6);b(K,0,0,-7,84,38,8,4);b(G,-s*35,0,-12,5,27,3,1);g.restore()
   ribbon(K,[[s*154,504,46,28],[s*169,515,-14,32],[s*166,486,-98,29],[s*166,461,-132,26],[s*170,417,-145,17]],B,2)
  }
 }
 if(!old){dragon((x,y,z=3)=>front(x,385+y,4+z));seam([.737,.015,80],[front(0,439,2),front(0,474,2),front(0,506,2)],1.5)}
 else shell(R,[[508,111,103],[521,104,99],[542,97,93],[558,94,91],[567,88,86]],28)
 const sling=old?[[154,491,73,17],[166,511,9,17],[172,495,-69,16],[166,471,-119,15],[154,448,-144,15,5],[135,407,-163,15,6],[108,350,-163,15,8],[78,297,-149,15,9],[44,248,-136,15,10],[10,210,-131,15,11],[-49,147,-124,15,12],[-101,85,-113,15,12]]:[[-155,499,58,47],[-162,522,-9,48],[-153,506,-76,48],[-135,470,-143,45,-14],[-111,434,-174,40,-12],[-90,415,-184,28,-11],[-77,397,-190,14,-9],[-48,353,-187,14,-9],[-16,307,-158,14,-9],[32,239,-137,14,-9],[81,164,-119,14,-9],[125,85,-96,14,-9]]
 ribbon(old?T:B,sling,old?U:K,2.3)
 if(old){g.save();g.translate(43,246,-140);g.rotate(-.16,0,-.67);alloy(brass);g.tube([[-17,9,0],[17,9,0],[17,-10,0],[-17,-10,0]],2.5,7,true);line(brass,[0,10,-2],[0,-3,-2],2);g.restore();for(let j=0;j<5;j++)e(U,22-j*10,222-j*11,-134+j,2,2,1,6)}
 else{for(let x of [-27,0,27])seam(F,[[-162+x,507,-73],[-138+x,471,-146],[-108+x,433,-177],[-95+x,419,-184]],3);g.save();g.translate(-74,392,-193);g.rotate(0,0,.57);b(K,0,0,0,39,29,8);b(B,0,0,-4,31,18,4);g.restore()}
}
