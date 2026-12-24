// Village grid. Coordinates are block centres relative to each pin, north is -Z.
export const hamlets=[[0,103],[-94,-155],[-175,-54]]
export function street(x,z){
 for(let i=0;i<3;i++){
  let a=Math.abs(x-hamlets[i][0]),b=Math.abs(z-hamlets[i][1]);if(a>29||b>29)continue
  if(Math.max(a,b)>=28)return null
  if(Math.max(a,b)>=26)return true
  if(a<=4&&b<=4)return true
  if(a<=1||b<=1||a<=17&&Math.abs(b-16)<=1||b<=17&&Math.abs(a-16)<=1)return true
  return (Math.abs(a-9)<=1&&(b<=5||b>=17&&b<=21))||(Math.abs(b-8)<=1&&a>=17&&a<=21)
 }
 return null
}
// x,z, quarter-turns (south, west, north, east), floor plan
const common=[[-9,-10,0,'chapel'],[9,-9,0,'smith'],[-9,8,2,'field'],[9,8,2,'field'],[-23,8,3,'hall'],[23,8,1,'cabin'],[-23,-8,3,'cabin'],[23,-8,1,'hall'],[-9,-23,0,'cabin'],[9,-23,0,'field'],[-9,23,2,'hall'],[9,23,2,'cabin']]
export const plots=hamlets.map((_,i)=>common.map(([x,z,r,k],j)=>{
 if(i===1){x=-x;r=(4-r)%4;if(j===2||j===9)k='cabin';if(j===4)k='field'}
 if(i===2){if(j===7||j===10)k='ruin';if(j===3)k='hall'}
 return [x,z,r,k]
}))
export const axes=[[1,0],[0,1],[-1,0],[0,-1]]
export function lot(i,plot){let [x,z,r,k]=plot,[u,v]=axes[r],X=hamlets[i][0]+x+.5,Z=hamlets[i][1]+z+.5
 return (a,b)=>[X+a*u-b*v,Z+a*v+b*u]}
export function townBlocks(B){
 for(let i=0;i<3;i++){
  let [x,z]=hamlets[i],cold=i===1,lost=i===2,oak=cold?41:38,log=cold?42:39,rock=lost?51:40
  function build(plot){
   let [X,Z,r,k]=plot,at=lot(i,plot)
   function b(a,h,c,w,H,d,m,pass=false){let [u,v]=at(a,c);B(u,6+h,v,r%2?d:w,H,r%2?w:d,m,pass)}
   function torch(a,h,c){if(lost)return;b(a,h,c,.14,.51,.14,27,true);b(a,h+.51,c,.15,.17,.15,49,true);b(a,h+.68,c,.09,.09,.09,21,true)}
   const pair=[-1,1]
   function stairs(d,w){b(0,0,d+.75,w,1,.5,rock);b(0,0,d+1.25,w,.5,.5,rock)}
   function gable(w,d,y,wall,broken=false){
    for(let j=0;j<=w+1;j++){
     let a=w+1-j,t=y+j
     if(j>0&&a>.5)for(let s of pair)b(0,t-1,s*d,2*a-1,1,1,wall)
     if(j>0&&a>0)for(let s of pair)for(let t0 of pair)b(s*a,t-1,t0*d,1,.5,1,wall)
     if(a===0){if(!broken){b(0,t-.5,0,1,1.5,2*d+3,oak);for(let s of pair)b(0,t-1,s*d,1,.5,1,wall)}continue}
     for(let s of pair){
      if(broken&&(j+s)%3===0)continue
      let l=lost&&s>0&&j%3===1?2:0,D=2*d+3-l
      b(s*a,t-.5,-l/2,1,1,D,oak);b(s*(a-.25),t+.5,-l/2,.5,.5,D,oak)
      if(cold){b(s*(a+.25),t+.5,0,.5,.09,D,8,true);b(s*(a-.25),t+1,0,.5,.09,D,8,true)}
     }
    }
    if(cold&&Number.isInteger(w))b(0,y+w+2,0,1,.09,2*d+3,8,true)
   }
   // Double door, dressed reveals, torch pair. Leaves move separately.
   function front(w,d,H,m){
    stairs(d,3)
    for(let s of pair){b(s*(w+.5)/2,1,d,w-1.5,2,1,m);torch(s*1.76,2.28,d+.58)}
    b(0,3,d,2*w-1,H-3,1,m)
   }
   function home(w,d){
    let H=4,wall=k==='cabin'?oak:rock
    b(0,0,0,2*w+1,1,2*d+1,rock);b(0,1.001,0,2*w-1,.032,2*d-1,oak,true)
    for(let s of pair){for(let t of pair)b(s*w,1,t*d,1,H-1,1,log)
     b(s*w,1,0,1,1,2*d-1,wall);b(s*w,3,0,1,1,2*d-1,wall)
     for(let t of pair)b(s*w,2,t*(d+1)/2,1,1,d-2,wall)
     if(!lost)b(s*w,2,0,.14,1,3,44)
    }
    front(w,d,H,wall);b(0,1,-d,2*w-1,H-1,1,wall)
    gable(w,d,H,wall,k==='ruin')
    // Bed, pillow, two-tone chest with latch and a work table.
    b(1,1,1-d,2,.3,.92,log);b(1.27,1.3,1-d,1.46,.26,.92,cold?17:16);b(.27,1.3,1-d,.54,.26,.92,8)
    b(1-w,1,1-d,.94,.83,.92,31);b(1-w,1.58,1-d,.96,.08,.94,23);b(1-w,1.45,1.49-d,.14,.25,.08,14)
    if(w===3){b(-2,1,1,1,1,1,log);b(-2,2,1,1,.1,1,oak)}
    torch(0,2.68,.61-d)
   }
   if(k==='cabin'||k==='hall'||k==='ruin')home(k==='cabin'?2.5:3,k==='hall'?4:3)
   if(k==='chapel'){
    // Nave and raised crenellated tower, yellow slit windows through the stone.
    b(0,0,0,5,1,11,rock);front(2,5,5,rock)
    b(0,1,-5,5,5,1,rock);b(0,5,5,5,1,1,rock);b(0,6,5,3,5,1,rock)
    for(let s of pair){
     for(let q of [-3,0,3]){b(s*2,1,q,1,1,1,rock);b(s*2,2,q,.24,2,1,43);b(s*2,4,q,1,2,1,rock)}
     for(let q of [-4,-1,2])b(s*2,1,q+.5,1,5,2,rock)
     b(s*2,1,4.5,1,4,2,rock)
     for(let a of [1,3,5])b(s*2,6,a,1,5,1,rock)
     for(let a of [2,4]){b(s*2,6,a,1,1,1,rock);b(s*2,7,a,.24,2,1,43);b(s*2,9,a,1,2,1,rock)}
     for(let q of [-5,-2,1,5]){b(s*3,0,q,1,2,1,rock);b(s*3,2,q,1,.5,1,rock);if(q===5)torch(s*3,2.5,q)}
     for(let j=0;j<2;j++)b(s*(2-j),6+j,-2.5,1,1,6,rock)
     for(let j of [-2,0,2])b(s*2,11,3+j,1,1,1,rock)
     b(0,11,3+s*2,1,1,1,rock);b(s,1,-1,.7,.66,3,oak)
    }
    b(0,6,1,3,5,1,rock);b(0,10,3,3,1,3,rock);b(0,6,-2.5,1,2,6,rock)
    b(0,1,-4,3,1,1,48);torch(0,2,-4);torch(0,11,3)
    b(0,8.8,5.51,.86,1.62,.08,43)
   }
   if(k==='smith'){
    b(0,0,0,11,1,9,rock);stairs(4,5)
    // East workshop, open-front forge under a slab canopy.
    for(let s of pair){b(2.5,1,4*s,6,3,1,oak);for(let a of [0,5])b(a,1,s*3,1,3,1,log)}
    b(5,1,0,1,3,5,oak);b(0,1,-1,1,3,3,oak);b(0,3,1.5,1,1,2,oak)
    b(4,1,-2,1,1,2,31);b(2.5,2,4.52,2,1,.09,44)
    for(let j=0;j<4;j++)for(let s of pair){b(2.5+s*(3.5-j),3.5+j,0,1,1,11,oak);b(2.5+s*(3.25-j),4.5+j,0,.5,.5,11,oak);if(j<3)b(2.5,4+j,0,6-j*2,1,9,oak)}
    b(-3,4,0,5,1,9,rock);for(let s of pair){b(-3,5,s*4,5,.5,1,48);b(-5,5,s*1.75,1,.5,3.5,48);b(-5,1,s*4,.42,3,.42,log)}
    b(-3,1,-4,5,3,1,rock);b(-5,1,-1,1,1,5,rock);b(-5,3,-1,1,1,5,rock)
    for(let q=-3;q<2;q+=.5)b(-5,2,q,.13,1,.12,53)
    b(-3,1,-2,3,.66,3,12);b(-3,1,0,3,1,1,rock)
    b(-2,2,-3,2,2,1,53);for(let q of [2,3]){b(-2,q+.14,-2.49,1.5,.59,.03,23);b(-2,q+.16,-2.46,1.16,.2,.04,49)}
    b(-4,5,-2,2,1,2,rock);b(-4,6,-2,1,.8,1,rock);torch(-3,5,2);torch(1,2.4,4.59)
    b(-3,1,2,.78,.26,.74,53);b(-3,1.26,2,.55,.38,.48,23);b(-3,1.64,2,1.18,.31,.66,53)
   }
   if(k==='field'){
    for(let s of pair){b(s*5,0,0,1,.69,7,log);b(0,0,s*3,9,.69,1,log);b(0,0,s*1.5,9,.61,2,45)}
    b(0,0,0,9,.55,1,46);for(let s of pair){b(-4,.61,-2+s*.42,1,1,.16,oak);b(-4+s*.42,.61,-2,.16,1,.68,oak)}b(-4,.61,-2,.68,.73,.68,45)
   }
   if(k==='square'){
    for(let s of pair){b(.82*s,0,0,.33,2,.46,53);b(.82*s,0,0,.47,.32,.56,48);b(.82*s,1.78,0,.42,.25,.5,48)}
    b(0,1.63,0,1.37,.24,.23,27);b(0,1.38,0,.2,.25,.2,47);b(0,.72,0,.78,.68,.78,47);b(0,.55,0,1,.17,1,47);b(0,.45,0,.24,.1,.24,53)
    for(let s of pair)for(let t of pair){let a=s*3,h=t*5+3;b(a,0,h,.38,3,.38,log);b(a,3,h,1,1,1,oak);for(let u of pair){torch(a+.58*u,3.28,h);torch(a,3.28,h+.58*u)}}
    for(let s of pair)for(let t of pair){let a=s*14,c=3+t*14;b(a,0,c,2,1,2,52);b(a-.5,1,c+.5,1,1,1,52)}
   }
  }
  build([0,-3,0,'square']);for(let plot of plots[i])build(plot)
 }
}
