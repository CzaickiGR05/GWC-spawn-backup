// A raised superhero cut shared by the inked suits. All paths are fitted to the ribcage,
// not printed on a front plane. In local coordinates negative Z is the sternum.
export function panels(q){
 const {g,id,i,c,e,b,line,ribbon,seam,shell,pair,R,H,C,K,B,F,T,U,L,G,M,W,near}=q
 const iconic=id===13,first=id===14,force=id===15,xman=id===17,wars=id===18
 const slate=[.61,.107,239],steel=[.773,.088,227],pitch=[.107,.013,275],red=[.608,.25,25],shine=[.926,.02,238],cool=[.365,.066,242],black=[.178,.028,246]
 function cross(y,z,r,hot){
  line(pitch,[0,y,z+11],[0,y,z-2],r,r,32)
  line(hot?F:red,[0,y,z],[0,y,z-5],r*.87,r*.87,32)
  line(pitch,[0,y,z-5],[0,y,z-6],r*.78,r*.78,32)
  for(let s of pair){g.save();g.translate(0,y,z-9);g.rotate(0,0,s*Math.PI*.25);c(red);if(hot)g.emissive(.65,.26,25,1.24);g.box([-r*.155,-r*.814,-4],[r*.155,r*.814,4],1.9);g.restore()}
 }
 if(i===1){
  const inset=first?slate:wars?shine:K
  for(let s of pair){
   // Obliques and three paired segments under the breastplate.
   for(let j=0;j<3;j++){
    let y=285-j*68,z=[-117,-110,-103][j];g.save();g.translate(46*s,y,z);g.rotate(0,-.18*s,.14*s)
    e(R,0,0,0,53,38,21);g.restore()
    seam(H,[[s*6,y-29,z-11],[s*43,y-31,z-13],[s*79,y-19,z-6]],1.65)
   }
   let left=first?63:iconic?96:109
   let curve=[[left,95,-104,150,-51],[left+7,187,-101,159,-46],[left+18,254,-100,170,-49],[135,315,-111,187,-62],[151,346,-133,206,-70],[167,386,-140,221,-68],[196,426,-105,229,-53],[205,452,-74,221,-50]]
   if(wars)curve=[[122,98,-83,128,-78],[102,142,-96,139,-70],[118,231,-96,155,-62],[137,274,-96,163,-73],[155,310,-87,173,-66],[169,336,-101,179,-90],[187,366,-113,191,-107]]
   function sweep(rows,color){let last,edge=[];for(let [x,y,z,a,d] of rows){let strip=[];for(let j=0;j<=5;j++){let t=j/5;strip.push([s*(x+(a-x)*t),y,z+(d-z)*t-13*Math.sin(t*Math.PI)])}edge.push(strip[0]);if(last){c(color);for(let j=0;j<5;j++)g.quad(last[j],last[j+1],strip[j+1],strip[j])}last=strip}seam(pitch,edge,2.1)}
   sweep(curve,inset)
   if(!force&&!xman){
    const wedge=wars?[[60,337,-137,67,-139],[89,367,-156,112,-156],[106,393,-157,143,-149],[113,413,-154,155,-143],[103,433,-146,151,-139],[78,453,-137,120,-132],[42,463,-128,52,-129]]:[[130,335,-137,141,-136],[105,370,-157,178,-135],[86,413,-156,192,-117],[134,438,-140,199,-98],[167,448,-116,204,-88]]
    sweep(wedge,inset)
   }
   if(!wars)seam(pitch,[[6*s,339,-143],[34*s,326,-145],[69*s,324,-137],[101*s,332,-135],[134*s,345,-137]],2.5)
   if(force||xman){
    let harness=force?K:T
    ribbon(harness,[[s*138,450,120,25],[s*148,506,65,26],[s*145,518,0,28],[s*136,512,-70,28],[s*126,476,-121,27],[s*129,441,-145,26],[s*142,396,-155,22],[s*165,344,-136,17],[s*167,304,-99,14],[s*154,230,-81,12],[s*139,98,-75,11]],pitch,3)
    g.save();g.translate(s*136,422,-154);g.rotate(0,-s*.38,.25*s);b(G,0,0,0,58,35,15);b(U,0,0,-7,46,22,6);b(M,0,7,-9,53,5,4,1);g.restore()
    if(force){ribbon(B,[[0,381,-166,14,20],[s*70,408,-162,11,-22*s],[s*138,448,-144,11,-21*s]],F,2);ribbon(K,[[0,381,-165,9,22],[s*76,356,-162,10,20*s],[s*168,322,-129,11,20*s]],B,3)}
   }
   if(first)for(let j=0;j<3;j++){g.save();g.translate((105+j*37)*s,51,-157+j*45);g.rotate(0,-s*(.58+.31*j),0);b(H,0,0,0,68,116,55,7);b(R,0,28,-17,70,56,44,5);b(B,0,1,-38,59,6,5,2);g.restore()}
  }
  if(force||xman){cross(385,-172,force?52:67,force);cross(51,-177,54,force)}
  if(first){shell(cool,[[511,112,100],[516,114,101],[562,102,95],[568,98,93]],32);for(let y of [518,555])shell(steel,[[y,114,103],[y+9,115,104]],32);for(let s of pair)b(slate,s*85,539,-74,37,42,23)}
  if(iconic)ribbon(U,[[-168,-50,-56,9,14],[-119,-22,-111,8,13],[-41,7,-143,8,14],[34,32,-144,7,15],[120,73,-119,9,14],[162,107,-71,8,16]],B,2)
 }
 if(i===4){
  e(R,0,-164,-28,82,101,61);e(H,0,-142,31,78,98,55)
  if(first){shell(slate,[[-114,88,92],[-93,112,114],[-44,123,121],[2,120,119],[41,111,113],[72,92,95],[91,61,63],[103,25,26]],24);shell(cool,[[-116,93,98],[-104,105,107],[-94,114,116]]);seam(steel,[[-77,65,-57],[-35,89,-48],[9,97,-39],[58,78,-43]],4)}
 }
 if(i===5){let a=xman||force||first?R:K
  shell(a,[[-272,54,54],[-257,59,60],[-187,69,72],[-118,74,76],[-74,81,86],[-53,72,74]],24)
  for(let y of [-263,-90]){let r=y===-263?61:82;shell(first?H:B,[[y-5,r,r+3],[y+1,r,r+3]])}
  if(xman||force)for(let s of pair)seam(H,[[s*27,-248,-56],[s*35,-164,-64],[s*36,-86,-77]],2)
 }
 if(i===6&&first)shell(slate,[[-247,102,111],[-240,105,114],[-163,109,118],[-154,105,111]],24)
 if(i===7&&(iconic||first)){
  shell(R,[[-353,77,85],[-307,83,89],[-236,89,99],[-146,93,103],[-87,98,105]])
  for(let y of [-333,-302,-263,-154,-110]){let w=103+(y+100)*.092;shell(H,[[y-5,w,w+5],[y+2,w,w+6]])}
  e(R,0,-375,-146,73,41,57)
 }
 if(first&&(i===8||i===15)){
  b(slate,0,1,0,195,26,44,8);b(steel,0,8,-22,172,6,5,2);line(cool,[0,8,0],[0,284,0],22,21);for(let j=0;j<12;j++)line(slate,[0,25+j*22,0],[0,36+j*22,0],23,22)
 }
}
