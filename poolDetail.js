// Millimetres, in the moving bone's space. Garment-specific hardware and finishes.
export function finish(kit){
 const {g,id,i,near,c,b,e,line,seam,shell,ribbon,pin,plate,pair,R,H,C,K,B,F,T,U,L,M,G,gold,nickel,ink,scarlet}=kit
 const {sin,cos,PI}=Math
 if(id===1&&i===1){
  shell(B,[[502,112,104],[515,123,111],[584,105,101],[598,98,94]])
  for(let y of [515,580]){let r=y===515?124:111;shell(G,[[y-3,r-4,r-10],[y,r,r-7],[y+7,r,r-7],[y+9,r-3,r-9]],32)}
  for(let n=0;n<10;n++){
   g.save();g.rotate(0,n*PI*.2,0);g.translate(0,548,-111);g.rotate(-.18,0,0)
   b(G,0,0,0,66,62,20,5);b(K,0,1,-10,54,49,6,2)
   if(n===0){b(B,0,1,-16,44,26,9);c(scarlet);g.emissive(.68,.253,22,5);g.box([-12,-2,-23],[12,4,-21],1)}
   else if(n%2){b(nickel,0,0,-15,39,29,6);b(F,0,0,-19,23,18,4,1)}
   else for(let j=-1;j<=1;j++)b(B,0,12*j,-13,34,6,4,1)
   for(let s of pair)pin(20*s,18,-14,nickel);g.restore()
  }
 }
 if(id===3){
  if(i===3){
   // Under the cut fabric: raised scar tissue, sclera, iris and wet catchlight.
   let skin=[.647,.099,53],burn=[.431,.113,32],tear=[.545,.094,31]
   e(burn,0,0,1,31,21,6);e(skin,0,1,-2,28,19,6)
   for(let k=-2;k<=2;k++)for(let s of pair){let x=k*8,y=s*(12+sin(k*3+s)*2);seam(k%2?tear:burn,[[x-3,y,-6],[x+2,y+s*4,-5],[x-1,y+s*6,-3]],1.2)}
   e([.845,.021,65],0,0,-6,19,8,6);e([.38,.063,182],0,1,-11,7.6,7.9,2);e(B,0,1,-13,4,5,1);e([.989,.005,219],2,4,-14,1.5,1.5,1)
   for(let s of pair)seam(s===1?burn:tear,[[-20,0,-7],[-12,s*6,-10],[0,s*8,-10],[10,6*s,-10],[20,0,-7]],2)
  }
  if(i===1){
   const zip=[[0,91,-118,10],[0,223,-121,10],[0,319,-138,10],[0,394,-151,10],[0,455,-130,10],[0,518,-97,10],[0,566,-87,10]]
   ribbon(B,zip,K,2);seam(F,zip.map(([x,y,z])=>[x,y,z-1]),2.8)
   for(let k=1;k<zip.length;k++){let [,lo,a]=zip[k-1],[,hi,d]=zip[k];for(let y=lo;y<hi;y+=7)b(F,0,y,a+(d-a)*(y-lo)/(hi-lo)-2,9,3,3,1)}
   b(G,0,548,-102,18,21,9);b(K,0,520,-111,13,45,8,2)
   for(let s of pair){ribbon(K,[[s*140,509,62,28],[s*145,522,-12,32],[s*165,475,-92,31],[s*179,422,-109,29],[s*175,344,-87,28],[s*147,277,-90,26],[s*133,160,-72,22],[s*135,87,-75,21]],B,3)
   for(let j=0;j<4;j++){let y=156+j*29;seam(j%2?H:R,[[s*144,y-11,-54],[s*87,y,-101],[s*(45+j*13),y+9,-111]],3)}
   }
   for(let y of [529,545,561,574])shell(R,[[y-6,97,89],[y,99,93],[y+6,93,88]],28)
  }
 }
 if(id===4){
  if(i===5)for(let k=0;k<4;k++)for(let s of pair)b(gold,46*s,-346,-47+k*24,12,34,21,4)
  if(i===1||i===6||i===2){
   // Indigo felled seams with paired rows of pale topstitching.
   for(let s of pair){let path=i===2?[[s*42,-37,-110],[s*38,-71,-98],[s*33,-99,-90],[s*22,-115,-92]]:i===1?[[s*66,94,-109],[s*59,227,-115],[s*71,279,-119],[s*131,307,-111]]:[[s*56,-49,-92],[s*60,-162,-91],[s*57,-231,-85],[s*46,-319,-77]]
    seam(H,path,4);if(near)for(let k=1;k<path.length;k++){let a=path[k-1],z=path[k],steps=Math.ceil(Math.abs(z[1]-a[1])/8);for(let n=0;n<steps;n++){let q=f=>a.map((v,j)=>v+(z[j]-v)*(n+f)/steps-(j===2?4:0));line(C,q(0),q(.64),1,1,4)}}
   }
  }
 }
 if(id===2||id===8||id===10){
  let bright=id===8,edge=bright?gold:id===10?H:B
  if(i===1){
   for(let s of pair){
    let edgePath=[[s*7,318,-148],[s*68,322,-143],[s*110,329,-141],[s*147,344,-143],[s*182,371,-125],[s*195,399,-103]]
    seam(B,edgePath,6);seam(edge,edgePath.map(([x,y,z])=>[x,y+3,z-4]),2)
    ribbon(K,[[s*126,491,-97,21],[s*149,465,-119,21],[s*163,431,-132,22],[s*173,405,-132,23],[s*180,378,-125,23]],edge,2)
    g.save();g.translate(s*163,403,-139);g.rotate(0,-s*.47,s*.24);b(B,0,0,0,47,41,12);b(bright?gold:G,0,3,-8,51,8,7,1);g.restore()
    seam(edge,[[s*14,457,-133],[s*61,462,-134],[s*111,489,-108],[s*122,507,-83]],4)
    for(let j=0;j<3;j++){let y=148+j*47;seam(B,[[s*82,y,-103],[s*137,y+23,-78],[s*(158+6*j),y+20,-36]],6)}
   }
  }
  if(i===4||i===5){let y=i===4?-127:-169,w=i===4?87:69;shell(edge,[[y-4,w-2,w],[y,w,w+2],[y+5,w,w+2]],24)}
  if(i===6)for(let s of pair)seam(K,[[s*48,-217,-99],[s*69,-262,-74],[s*70,-320,-39]],5)
  if(i===9&&(bright||id===2)){b(gold,0,76,-83,54,38,250,4);for(let s of pair)for(let j=0;j<6;j++)b(K,27*s,79,-20+7*j,2,27,3,1)}
 }
 if(id===10&&i===1){
  // Right chest flash. Split the silhouette into two mirrored serrated half leaves.
  g.save();g.translate(-90,391,-156);g.rotate(.03,.06,-.14)
  const cream=[.641,.023,56],red=[.415,.127,23]
  b(B,0,0,0,114,77,9);b(cream,0,0,-5,108,71,5)
  for(let s of pair){b(red,s*44,0,-9,18,70,3,1)
   let leaf=[[0,29],[6,18],[13,21],[10,3],[17,11],[20,6],[29,8],[26,-2],[30,-5],[15,-16],[17,-21],[2,-19],[1,-30],[0,-30]]
   c(red);for(let k=1;k<leaf.length;k++)g.tri([0,-7,-11],[s*leaf[k][0],leaf[k][1],-11],[s*leaf[k-1][0],leaf[k-1][1],-11])
   for(let j=0;j<13;j++)b(H,j*8-48,33*s,-11,5,1.5,2,0)
  }
  if(near)for(let j=0;j<67;j++)e(j%3?K:cream,sin(j*67)*50,sin(j*29+4)*31,-12,1+(j%4),1,.5,5)
  g.restore()
 }
}
