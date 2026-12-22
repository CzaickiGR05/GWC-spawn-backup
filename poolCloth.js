export function cloth(kit){
 const {g,id,i,near,c,b,e,line,seam,shell,ribbon,pin,plate,pair,R,H,C,K,B,F,T,U,L,M,G}=kit
 if(id!==5&&id!==9)return
 const {PI,sin,cos,max,min,abs,sqrt}=Math, tau=2*PI
 const ink=[.203,.012,263],sun=[.842,.156,89],hem=[.753,.143,84],coal=[.155,.011,256]
 const hide=[.412,.099,31],ox=[.327,.078,30],fade=[.466,.089,37],edge=[.535,.083,43],brass=[.707,.104,77],felt=[.206,.016,53],rim=[.272,.022,53]
 function paint(a,r=.53,m=.024){c(a);g.roughness(r);g.metalness(m)}
 function strip(a,u,v,r,m){paint(a,r,m);for(let j=1;j<u.length;j++)g.quad(u[j-1],u[j],v[j],v[j-1])}
 const path=(n,f)=>Array.from({length:n+1},(_,j)=>f(j/n))
 const ring=(f,n=near?40:24)=>path(n,t=>f(t*tau))
 if(id===9&&i===2){
  // Doubled hide, low over the eyes, rolled high above the temples.
  const brim=(t,h)=>ring(a=>{let s=sin(a),q=cos(a);return [s*(107+99*t),69-9*q+5*s+t*(-8-8*q+80*s**4)-13*sin(t*PI)*s*s+h,6-q*(137+91*t)]},near?56:32)
  for(let h of [0,5])for(let j=1;j<=5;j++)strip(h?felt:coal,brim((j-1)/5,h),brim(j/5,h),.55)
  seam(rim,brim(1,2.5),3.7,7)
  if(near)seam([.345,.028,57],brim(.945,5),.88)
  // Pinched cattleman crown and sunken channel between the ridges.
  let prev
  for(let [y,w,d,k] of [[62,107,138,0],[83,108,136,0],[102,105,134,0],[134,102,130,3],[163,98,117,9],[183,91,104,17],[197,80,95,23],[201,68,84,25],[193,53,67,18],[177,26,45,5],[170,0,0,0]]){
   let row=ring(a=>{let s=sin(a),q=cos(a);return [s*(w-.54*k*max(q,0)),y-k*q*q-8*q,7-d*q]})
   if(prev)strip(felt,prev,row,.49);prev=row
  }
  for(let h of [0,1]){let row=ring(a=>[(111-h*3)*sin(a),80+h*19-8*cos(a),7-(140-h*3)*cos(a)])
   if(h)strip([.239,.021,46],prev,row,.39);seam(rim,row,1.8);prev=row}
  b(U,-109,90,3,6,23,31,2);pin(-112,90,-12,brass)
  return
 }
 if(id===5&&i===4){
  let prev
  for(let [y,w,f] of [[-188,86,3],[-192,95,5],[-188,99,5],[-178,98,5],[-174,97,5],[-133,96,4],[-91,102,4],[-60,106,3],[-23,108,3],[6,104,2],[43,91,2],[68,72,1],[83,48,0],[89,22,0],[90,0,0]]){
   const row=ring(a=>{let d=w+f*(sin(8*a+y*.007)+.5*cos(13*a)),h=y+(y<-100?4*sin(3*a):y===-60?14*cos(2*a):0);return [d*sin(a),h,-d*cos(a)]},near?36:24)
   if(prev)strip(y>-60?ink:y<-178||y===-174?hem:sun,prev,row,.83)
   prev=row
  }return
 }
 if(i!==1)return
 const training=id===5
 // Stretch the front cross sections over the pectorals. The same cut carries the print and pocket welts.
 const rows=[[105,174,121,0],[113,178,126,0],[121,177,124,0],[144,176,123,0],[183,184,132,0],[196,181,127,0],[214,188,136,0],[251,192,137,.09],[283,205,147,.21],[324,221,158,.393],[362,233,166,.52],[387,239,168,.55],[417,240,164,.53],[443,237,152,.47],[467,228,137,.35],[485,210,123,.18],[503,174,110,.11],[521,133,98,0],[533,97,88,0]]
 if(training){for(let row of rows){row[1]+=7;row[2]+=5}rows.splice(0,3,[137,181,128,0],[143,191,136,0],[151,189,133,0]);rows[3]=[169,188,132,0]}
 function section(y){let j=1;while(j<rows.length-1&&rows[j][0]<y)j++;let l=rows[j-1],r=rows[j],t=(y-l[0])/(r[0]-l[0]);return l.map((p,k)=>p+(r[k]-p)*t)}
 function face(x,y,lift=0){let [,w,d,f]=section(y),s=x/w;return [x,y,-d*sqrt(max(0,1-s*s))*(1+f*s*s)-lift]}
 let prev
 for(let j=0;j<rows.length;j++){
  const [y,w,d,f]=rows[j],row=ring(a=>{
   let s=sin(a),q=cos(a),x=w*s,h=y
   let wrinkle=sin(11*a+y*.021)+.6*sin(17*a-y*.014)
   if(y<260){h+=(training?9:4)*sin(3*a+.46)+3*wrinkle;if(training)h+=abs(s)*12}
   if(y===443&&training)h-=s*s*24
   if(y>485&&training)h-=max(0,q)**8*(y-485)*.4
   let pleat=(y<260?4:2)*wrinkle*(training?1:.64)*s*s
   return [x+pleat*s,h,q>0?face(x,y,pleat*q)[2]:-q*(d-13-22*f+pleat)]
  },near?48:32)
  if(prev)strip(training?(y>443?ink:j===1?hem:sun):(j===1?ox:hide),prev,row,training?.83:.48)
  prev=row
 }
 if(training){
  seam(coal,prev,7,7)
  // Circular ink laid against the convex jersey, not a rigid medallion.
  const mark=(x,y)=>face(x,335+y,4.5)
  const arc=r=>ring(a=>mark(r*sin(a),r*cos(a)),near?48:32)
  strip(ink,arc(75),arc(100),.79)
  for(let s of pair){const bar=u=>path(16,t=>{let x=(t-.5)*112;return face(x+u,335+s*(x-u),6+s*.6)});strip(ink,bar(-10),bar(10),.79)}
  for(let s of pair)seam(ink,[[s*96,523,-36],[s*141,508,-68],[s*186,482,-71],[s*186,446,-115],[s*190,426,-131]],2.2)
  return
 }
 // Tooled yoke, pointed brass tips, pocket cuts and rolled lapels.
 for(let s of pair){
  const points=(pts,h)=>pts.map(([x,y])=>face(s*x,y,h))
  const lower=[[66,455],[107,441],[139,426],[153,411],[169,427],[195,440],[209,446]]
  const upper=[[79,495],[104,497],[130,497],[149,497],[164,491],[184,484],[203,473]]
  let p=points(lower,5)
  for(let j=1;j<=4;j++){let q=points(lower.map(([x,y],k)=>[x+(upper[k][0]-x)*j/4,y+(upper[k][1]-y)*j/4]),5);strip(fade,p,q,.46);p=q}
  seam(ox,points(lower,5),2.5);seam(edge,points(lower.map(([x,y])=>[x,y+5]),6),1)
  paint(brass,.32,.76);g.tri(...points([[141,428],[153,409],[166,429]],10))
  pin(...face(s*153,424,11),brass)
  let pocket=[[85,332],[112,332],[143,335],[169,341],[183,348]]
  seam(ox,points(pocket,3),4);seam(edge,points(pocket.map(([x,y])=>[x,y-4]),4),1.6)
  let lapel=[[4,314],[32,365],[61,429],[81,483],[92,506]]
  seam(ox,points(lapel,6),4);seam(fade,points(lapel,9),2)
  strip(ox,points([[61,429],[81,483],[92,506]],10),points([[109,460],[118,483],[104,510]],9))
 }
 let front=[105,121,144,183,196,214,251,283,314].map(y=>face(3,y,4));seam(ox,front,3)
 for(let y of [136,203,277]){let p=face(-6,y,7);line(brass,p,[p[0],p[1],p[2]-5],8,7,10)}
 // Knotted kerchief: bias-cut triangular fall and gathered rolls.
 for(let k=0;k<3;k++){
  let low=path(16,t=>{let u=2*t-1;return face(16+88*u,369+abs(u)**1.38*106+13*k,10+4*k)})
  for(let j=1;j<=5;j++){
   let high=low.map(([x,y],n)=>face(x,y+(502-y)/(6-j),11+4*k+3*sin(.6*n+.4*j)));strip(k===2?R:H,low,high,.88);low=high
  }
 }
 for(let [y,w,d] of [[505,116,121],[513,123,124],[522,126,125],[531,119,118],[538,125,125],[550,122,122],[557,112,116],[564,119,119],[576,112,117],[584,102,110],[582,88,92]]){
  let row=ring(a=>[w*sin(a),y-31*cos(a)+6*sin(2*a+y*.034),-d*cos(a)-8-15*max(0,1-(y-505)/50)]);if(y!==505)strip(y===538||y===564?H:R,prev,row,.87);prev=row
 }
 // Curved sling and crimped cartridge loops. Brass heads stand proud of individual oxidised cases.
 const route=[[164,500,71],[164,514,25],[161,519,-34],[155,498,-97],[145,468,-146],[130,430,-168],[110,391,-179],[84,346,-178],[54,304,-165],[20,261,-155],[-15,217,-150],[-57,173,-140],[-99,130,-121],[-150,98,-89]]
 function sample(t,u,z=0){let j=min(route.length-2,Math.floor(t)),p=route[j],q=route[j+1],d=t-j,a=.24+.6*t/13
  return [p[0]+d*(q[0]-p[0])+u*cos(a),p[1]+d*(q[1]-p[1])-u*sin(a),p[2]+d*(q[2]-p[2])-z+u*(.30*max(0,1-abs(t-4)/3)-.71*max(0,(t-10)/3))]}
 const side=u=>path(26,t=>sample(13*t,u));strip(U,side(-35),side(35));for(let s of pair){seam(B,side(s*35),3);if(near)seam(L,side(s*30),1.4)}
 for(let j=0;j<30;j++){
  let t=3.3+j*.326
  let h=u=>sample(t,u,8)
  line(brass,h(-30),h(27),5,6,8);line(coal,h(-21),h(21),7,7,near?10:6)
  if(near){line(brass,h(27),h(30),7,7,8);line(G,h(-31),h(-35),5,2,7)}
 }
}
