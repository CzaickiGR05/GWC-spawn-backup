// Major Wilson. Uniform patterns in the rig's millimetre space, front -Z.
export function major(kit){
 const {id,i,g,c,b,plate,seam,line,pair,near,R,H,K,B,F,G}=kit
 if(id!==19||i!==1&&i!==2)return
 const {sin,cos,PI,sqrt,max,abs}=Math
 const edge=[.674,.206,27],shadow=[.306,.119,17],rubber=[.119,.023,288],blue=[.286,.082,277],steel=[.789,.029,248],shine=[.949,.019,227]
 const count=near?40:28
 const ring=fn=>Array.from({length:count},(_,j)=>fn(2*PI*j/count))
 function join(a,p,q,loop=true){c(a);for(let j=0;j<p.length-(loop?0:1);j++){let k=(j+1)%p.length;g.quad(p[j],p[k],q[k],q[j])}}
 if(i===2){
  // Rolled ballistic shell. Cut up across the brow, flared at the ears and nape.
  const rim=(a,w,d,h)=>[sin(a)*w, h+88*max(0,cos(a))**1.45-31,7-d*cos(a)]
  let p=ring(a=>rim(a,99,118,12))
  for(const [w,d,h,color] of [[114,142,0,rubber],[121,149,1,H],[122,151,6,B],[122,151,10,R],[117,145,14,edge]]){
   let q=ring(a=>rim(a,w,d,h));join(color,p,q);p=q
  }
  for(let [w,d,h,color] of [[113,137,79,R],[112,135,96,R],[107,131,117,H],[98,121,137,R],[81,102,155,R],[56,76,168,R],[33,46,174,R],[1,1,176,R]]){
   let q=ring(a=>[w*sin(a),h,8-d*cos(a)]);join(color,p,q);p=q
  }
  // Webbing, elastic edge bands and a rear strap adjuster.
  p=ring(a=>[112*sin(a),70,8-136*cos(a)])
  for(let [w,d,h,color] of [[118,142,70,B],[118,142,75,F],[116,140,78,K],[113,137,106,K],[114,138,110,F],[113,137,114,B],[105,126,114,B]]){
   let q=ring(a=>[w*sin(a),h,8-d*cos(a)]);join(color,p,q);p=q
  }
  b(B,0,91,147,52,51,12,4);b(F,0,91,154,43,44,5,2);b(K,0,91,157,29,35,4,2);b(B,0,91,161,6,44,4,1)
  b(B,0,108,-138,47,28,20,7);b(F,0,118,-147,37,6,5,2)
  for(const s of pair){
   const path=a=>a.map(([x,y,z])=>[s*x,y,z])
   // Forked chinstrap and cheek slide.
   const strap=path([[0,-120,-89],[34,-110,-93],[61,-87,-77],[81,-60,-52],[96,-36,-28],[102,19,-14],[104,53,-16]])
   const lip=strap.map(([x,y,z],k)=>[x,y+13,z-(k>2?11:1)])
   join(K,strap,lip,false);seam(B,strap,3);seam(F,lip,2)
   seam(K,path([[80,-57,-56],[94,-35,7],[100,-2,30]]),6)
   g.save();g.translate(s*88,-48,-51);g.rotate(0,-s*1.1,.58*s);b(G,0,0,0,24,23,7,3);b(B,0,0,-4,18,12,5,2);g.restore()
   for(let z of [-26,32]){line(B,[110*s,37,z],[117*s,37,z],8,8,10);line(G,[117*s,37,z],[119*s,37,z],5,5,10)}
   g.save();g.translate(111*s,95,-42);g.rotate(0,-1.21*s,0);b(B,0,0,0,39,54,16,5);b(K,0,1,-8,30,42,6,2);b(G,0,0,-12,6,48,5,1);g.restore()
   // Aviator-shaped wrap lenses. Recessed in stepped rubber cups with inked sky glints.
   let outline=[[8,23],[23,32],[74,31],[98,22],[100,-3],[85,-23],[44,-26],[28,-19],[13,-1]]
   function glass(scale,z){return outline.map(([u,v])=>{let x=53+(u-53)*scale,y=v*scale;return [s*x,105+y,z+x*x*.0048+y*.22]})}
   let frame=glass(1.13,-123)
   for(let [scale,z,color] of [[1.16,-143,K],[1.09,-153,B],[.99,-156,F],[.9,-156,K],[.85,-152,rubber],[.42,-157,[.168,.047,281]],[.01,-158,rubber]]){
    let q=glass(scale,z);join(color,frame,q);frame=q
   }
   c(blue);g.quad(...path([[36,88,-156],[67,89,-141],[86,106,-124],[69,99,-140]]))
   seam([.468,.094,274],path([[47,88,-150],[68,91,-140],[76,96,-135]]),1.6)
   if(near)seam(steel,path([[76,122,-124],[82,119,-120]]),1.35)
  }
  return
 }
 // Padded field vest, cut straight at the waist, standing collar and dropped yoke.
 const rows=[[128,183,137,130],[136,191,142,132],[149,187,138,127],[180,187,135,123],[206,196,144,130],[229,192,139,130],[269,204,147,137],[311,220,158,139],[351,236,173,148],[389,242,176,152],[422,239,168,151],[457,232,151,136],[484,211,132,121],[506,179,113,109],[525,132,102,97],[533,102,96,95],[551,116,105,102],[559,119,106,104],[563,103,96,95],[548,87,83,81]]
 function front(x,y,lift=0){let k=1;while(k<15&&rows[k][0]<y)k++;let [a,w,d]=rows[k-1],[h,u,v]=rows[k],t=(y-a)/(h-a),r=x/(w+(u-w)*t);return [x,y,-(d+(v-d)*t)*sqrt(max(0,1-r*r))*(1+.44*r*r)-lift]}
 let last
 for(let j=0;j<rows.length;j++){
  let [y,w,d,back]=rows[j],p=ring(a=>{let x=w*sin(a);return [x,y,cos(a)>0?-d*cos(a)*(1+.44*sin(a)**2):-back*cos(a)]})
  if(last)join(j===1||j===18?edge:j===2||j===15||j===19?H:R,last,p);last=p
 }
 const chain=[]
 for(let s of pair){
  // Two pleated bellows pockets per side; edges, gusset, curved flap, enamel snap.
  for(let high of [false,true]){
   let l=high?49:26,r=high?188:157,base=high?322:158,h=high?119:127
   function row(f,d,puff=0,inset=0){return [0,.05,.23,.41,.47,.56,.61,.84,.96,1].map(t=>{
    let x=l+inset+t*(r-l-2*inset),y=base+h*f+(high?22:9)*t+sin(PI*t)*puff
    return front(s*x,y,d+sin(PI*t)*7+(t>.43&&t<.59?4:0))
   })}
   let p=row(.04,-6)
   for(let [f,d,col,curve,narrow] of [[0,19,H,0,5],[.064,28,R,-1,2],[.32,30,R,0,0],[.67,27,R,-2,0],[.94,25,H,0,2],[1,-6,R,0,6]]){
    let q=row(f,d,curve,narrow);join(col,p,q,false)
    for(let k of [0,9]){c(H);g.quad(p[k],q[k],[q[k][0],q[k][1],q[k][2]+36],[p[k][0],p[k][1],p[k][2]+36])}p=q
   }
   p=row(.66,27,-7)
   for(let [f,d,col,curve] of [[.65,39,shadow,-8],[.7,41,edge,-8],[.94,35,R,1],[1,24,R,2],[1.02,-4,R,1]]){let q=row(f,d,curve);join(col,p,q,false);p=q}
   seam(shadow,row(.65,40,-8),2.3);seam(H,row(.067,29,-1,3),1.6)
   let [x,y,z]=front(s*(l+r)/2,base+h*.8+(high?11:5),51)
   line(shadow,[x,y,z+9],[x,y,z-2],12,11);line(R,[x,y,z-2],[x,y,z-4],9,8);line(edge,[x,y+3,z-4],[x,y+3,z-5],4,4,7)
  }
  const welt=rows.slice(0,16).map(([y])=>front(10*s,y,6));seam(H,welt,6);seam(edge,welt.map(([x,y,z])=>[x+s*4,y,z-5]),2)
  seam(H,[[28,431],[62,456],[98,479],[135,496],[163,501]].map(([x,y])=>front(s*x,y,4)),3)
  const cord=[[92,542,-60],[78,528,-97],[64,506,-116],[49,482,-140],[33,456,-162],[19,429,-181],[6,400,-192]].map(([x,y,z])=>[x*s,y,z])
  seam(B,cord,4);chain.push(cord)
 }
 seam(shadow,rows.slice(0,16).map(([y])=>front(0,y,5)),5)
 if(near)for(let y=151;y<506;y+=11){let [x,h,z]=front(0,y,10);b(H,x,h,z,12,5,4,0)}
 for(let cord of chain){
  seam(steel,cord.map(([x,y,z])=>[x,y,z-3]),1.85)
  if(near)for(let j=1;j<cord.length;j++){let a=cord[j-1],q=cord[j];for(let k=0;k<4;k++){let [x,y,z]=a.map((v,h)=>v+(q[h]-v)*k/4);line(shine,[x,y,z-3],[x,y,z-6],3.1,2.4,6)}}
 }
 // Two offset stamped identity plates in black silencers.
 for(let s of pair){
  g.save();g.translate(s*3,401,s>0?-195:-201);g.rotate(.08,s*.11,s>0?.37:-.13);g.translate(0,-25,0)
  let tag=[[-15,-20],[-10,-26],[9,-26],[15,-20],[15,19],[9,26],[-9,26],[-15,19]]
  plate(B,0,6,tag,2);plate(s>0?steel:shine,-3,3,tag.map(([x,y])=>[x*.84,y*.91]),1)
  line(G,[0,16,-4],[0,16,-6],3.7,3.7,9)
  if(near)for(let j=0;j<3;j++)b(steel,5*j-5,-4,-5,2,18-j*4,1,0)
  g.restore()
 }
}
