import {recoverTrees} from './fieldDamage'
import {rowPlan} from './saigon'
import {sites,roads,height,deckHeight,clearance,zoneAt} from './atlas007'
export const local=true,schema='bool'
const {floor,sin,cos,hypot,abs,atan2,PI}=Math,paths=[],busy=new Map(),zone=['scotland','alps','riviera','istanbul','udaipur','jungle','saigon','ocean']
let tick=0
function add(list,x,y,z,r,opts){let o=spawn({at:[15,x,y,z],rotation:[0,r,0],district007:true,passable:true,...opts});list.push(o);return o}
function clear(list){for(let o of list)destroy(o)}
function reserve(x,z,p){return sites.some(([,a,b],i)=>abs(x-a)<p+(i===2?107:i===28?102:i===6?133:65)&&abs(z-b+(i===28?75:i===6?127:34))<p+(i===28?249:i===6?184:59))}
// The skyline, planting and street collision have different lifetimes. Keep
// the original lot survey (including its RNG state at the first tree).
const plots=new Map(),green=new Map(),solids=new Map(),survey=new Map()
function lotsAt(X,Z){let key=X*1024+Z,old=survey.get(key);if(old)return old
 let seed=10000000+(X+198)*14713+(Z+105)*7331,R=()=>((seed=seed*16807%2147483647)/2147483647),lots=[]
 for(let k=0;k<16;k++){let x=X*112+k%4*28+14,z=Z*112+floor(k/4)*28+14,y=height(x,z),b=zone.indexOf(zoneAt(x,z));if(y<3||y>159||reserve(x,z,13))continue
 let d=clearance(x,z),urban=b===3||b===6||b===4||b===5&&x< -1260&&x> -1840&&z<1050||b===2;if(d<23||d>(urban?147:54)||R()>(urban?.87:.27))continue
 let yaw=0,best=Infinity;for(let j=0;j<12;j++){let a=j*PI/6,q=clearance(x+16*sin(a),z+16*cos(a));if(q<best){best=q;yaw=a}}
 if([[-9,9],[9,9],[9,-9],[-9,-9]].some(([a,c])=>abs(y-height(x+a,z+c))>2.2))continue
 let n=floor(R()*4);if(b===6){let r=Math.round(yaw/(PI/2))*PI/2;lots.push([x,z,y,r,100+(x*7+z*11+13*n+98763)%24])}else lots.push([x,z,y,yaw,b*4+n])}
 // The sides of the square face inward. Leave room for the arch and the lanes behind it.
 function row(dx,dz,r,index){let x=1584+dx,z=480+dz;if(floor(x/112)===X&&floor(z/112)===Z)lots.push([x,z,height(x,z),r,index+100])}
 for(let s of [-1,1])for(let j=0;j<4;j++)row(s*52,1-25*j,-s*PI/2,11+j*2+s)
 row(-54,-102,0,32)
 for(let i=-1;i<=1;i++)row(i*25,-97,0,6+i)

 let data={seed,lots};survey.set(key,data);return data}
function skyline(X,Z){let list=[];for(let [x,z,y,r,i] of lotsAt(X,Z).lots)add(list,x,y,z,r,i>=100?{saigon:i-100}:{boulevards007:i});return list}
function walls(X,Z){let list=[];for(let [x,z,y,r,i] of lotsAt(X,Z).lots){
  function body(dx,w,h,d){add(list,x+dx*cos(r),y+(h-2)*.5,z-dx*sin(r),r,{passable:false,size:[w,h+2,d],'physics/body':{shape:'box',fixed:true}})}
  if(i===132)body(0,23,86,20)
  else if(i>=100)for(let j=0;j<3;j++)body((j-1)*7.6,7.6,rowPlan(i-100,j).h,18)
  else body(0,15.6,10,14)
 }return list}
function grove(X,Z){let list=[],{seed,lots}=lotsAt(X,Z),R=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let k=0;k<31;k++){let x=X*112+R()*112,z=Z*112+R()*112,y=height(x,z);if(y<1.9||y>171||reserve(x,z,3)||clearance(x,z)<14||lots.some(([u,v])=>hypot(x-u,z-v)<16))continue;let b=zone.indexOf(zoneAt(x,z));if(b===0&&R()>.35||b!==5&&b!==1&&R()>.44)continue;let n=floor(R()*4);add(list,x,y,z,R()*6,{grove007:b<2?10+n:b>2&&R()<.18?20+n:(b===5?5:0)+n})}
 return list}
for(let [i,path]of roads.entries()){let l=0,list=[];for(let j=1;j<path.length;j++){let [x,z]=path[j-1],[u,v]=path[j],d=hypot(u-x,v-z);list.push({l,x,z,c:(u-x)/d,s:(v-z)/d});l+=d}paths.push({i,list,l})}
function streets(a,t){let used=new Set();for(let {i,list,l} of paths)for(let j=0;j<l/91;j++){
 let k=i*1000+j,f=(t*(9+i%6)+j*94+i*129)%(l*2),d=f<l?f:l*2-f,h=f<l?1:-1,q=list[0];for(let e of list){if(e.l>d)break;q=e}let x=q.x+q.c*(d-q.l)-q.s*3.8*h,z=q.z+q.s*(d-q.l)+q.c*3.8*h;if(hypot(x-a.x,z-a.z)>485||d<6||d>l-6)continue
 let y=deckHeight(x,z)+.15,rot=atan2(-q.c*h,-q.s*h);used.add(k);let o=busy.get(k);if(!o){o=add([],x,y,z,rot,{boulevards007:60+k%4});busy.set(k,o)}if(o.brake007>t){o.delay007=(o.delay007||0)+.045;continue}
 if(o.delay007){let delay=o.delay007;let f2=(f-delay*(9+i%6)+2*l)%(2*l),d2=f2<l?f2:2*l-f2;let q2=list[0];for(let e of list){if(e.l>d2)break;q2=e}let h2=f2<l?1:-1;x=q2.x+q2.c*(d2-q2.l)-q2.s*3.8*h2;z=q2.z+q2.s*(d2-q2.l)+q2.c*3.8*h2;y=deckHeight(x,z)+.15;rot=atan2(-q2.c*h2,-q2.s*h2);q=q2;h=h2}
 o.at=[15,x,y,z];o.rotation.y=rot;o.rotation.x=Math.atan((deckHeight(x+q.c*h*2,z+q.s*h*2)-deckHeight(x-q.c*h*2,z-q.s*h*2))/4)}
 for(let [i,[,x,z,y]]of sites.entries()){if([0,6,13,18,28,29].includes(i)||hypot(x-a.x,z-a.z)>245)continue;for(let j=0;j<(i===10?19:i===2?15:8);j++){let k=-1000-i*20-j,h=j%2?1:-1,r=(t*.067+j*2.399+i),X=x+h*((i===2?29:19)+13*sin(r)),Z=z+(i===2?1:7.4)+j%3*1.24,Y=height(X,Z),rot=cos(r)*h>0?-PI/2:PI/2;if(i===10&&j>=7){X=x+h*(j<11?4: j<15?15:28)+.55*sin(r*2);Z=z-25+19*sin(r);Y=7.1;rot=cos(r)>0?PI:0}
 if(clearance(X,Z)<10.7||Y<1)continue;used.add(k);let o=busy.get(k);if(!o){o=add([],X,Y,Z,rot,{boulevards007:50+(i+j)%10});busy.set(k,o)}let panic=o.flee007;if(panic){let u=3.65-(panic.until-t);if(u>=3.65)o.flee007=null;else{let d=4.7*Math.min(1,u/.85,(3.65-u)/2.14),xx=X+panic.dx*d,zz=Z+panic.dz*d;let yy=height(xx,zz);if(abs(yy-Y)<.65){X=xx;Z=zz;Y=yy;rot=atan2(-panic.dx,-panic.dz)+(u>1.51?PI:0);Y+=.075*abs(sin(u*12))}}}
 o.at=[15,X,Y+(i===2?.19:0)+.024*sin(t*11+j),Z];o.rotation.y=rot}}
 for(let [k,o]of busy)if(!used.has(k)){destroy(o);busy.delete(k)}}
// One sorted queue per layer. Re-plan only at a cell crossing. The outer
// buffer lets a fast flyer turn back before we retire the last row.
function stream(layer,X,Z,reach,make,budget){
 if(layer.cx!==X||layer.cz!==Z){
  layer.cx=X;layer.cz=Z
  for(let [key,L] of layer)if((L.x-X)**2+(L.z-Z)**2>(reach+2)**2){clear(L);layer.delete(key)}
  const queue=[]
  for(let x=Math.max(-28,X-reach);x<=Math.min(27,X+reach);x++)for(let z=Math.max(-16,Z-reach);z<=Math.min(15,Z+reach);z++){
   const d=(x-X)**2+(z-Z)**2,key=x*1024+z
   if(d<=reach*reach&&!layer.has(key))queue.push({x,z,key,d})
  }
  layer.pending=queue.sort((a,b)=>b.d-a.d)
 }
 while(layer.pending.length&&budget-->0){let {x,z,key}=layer.pending.pop(),L=make(x,z);L.x=x;L.z=z;layer.set(key,L)}
}
let live=false,marketAdopt=false
export function step(dt){if(!marketAdopt){marketAdopt=true;for(let t of having('district007'))destroy(t);busy.clear();survey.clear();for(let l of [plots,green,solids]){l.clear();l.cx=null}}
 let a;for(let p of having('player','voyage'))if(p.player===me&&p.voyage.inGame)a=p.voyage.seat?.at||p.at
 if(a?.space!==15){if(live){for(let layer of [plots,green,solids]){for(let L of layer.values())clear(L);layer.clear();layer.cx=null;layer.pending=[]}clear(busy.values());busy.clear();live=false}return}
 live=true;recoverTrees(dt)
 tick-=dt;if(tick<=0){tick=.035;streets(a,time.now)}let X=floor(a.x/112),Z=floor(a.z/112)
 stream(solids,X,Z,4,walls,9)
 stream(plots,X,Z,25,skyline,42)
 stream(green,X,Z,11,grove,10)
}
