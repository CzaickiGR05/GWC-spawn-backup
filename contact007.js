import {roads} from './atlas007'
import {rowPlan} from './saigon'
// Physical mesh only in the play bubble. Keep distant scenery cheap and
// leaves, particle systems, water, beams and lettering out of the solver.
export const schema='bool',local=true
const current=new Set(),trunks=new Map()
function trunk(o,n){
 let palm=n>=20,h=palm?10.7+.82*(n%10):n>=10?7+1.6*(n%10):5+n%5
 let r=palm?.24:n>=10?.33:.36
 return spawn({contact007:true,at:[o,0,h*.5-.45,0],size:[2*r,h+.9,2*r],passable:false,'physics/body':{shape:'box',fixed:true}})
}
const shells=new Map()
function fit(o){let parts=[],i=o.boulevards007,id=o.royale
 function box(x,y,z,w,h,d,r=0){parts.push(spawn({contact007:true,passable:false,at:[o,x,y+h/2,z],rotation:[0,0,r],size:[w,h,d],'physics/body':{fixed:true,shape:'box'}}))}
 if(i<40){let j=i>>2,n=i%4,h=(j===6?6+n*4:j<2?2+n%2:3+n)*3.55
 box(0,-6,0,15.6,h+6,14);box(0,h,0,16.5,.43,14.8);box(0,-5,0,16.8,5.19,15.2)
 if(j<2){for(let s of [-1,1])box(4*s,h+2,0,9.7,j?.69:.42,16,-s*.45);box(-5,h,3,1.4,5,1.4)}else box(2,h,1,6,2.5,5)
 if(j>0)box(0,3.55,7.63,14,.2,1.3)
 if(j>=2)for(let s of [-1,1])box(s*4.3,2.85,7.85,5.7,.25,1.8)
 }else if(o.saigon===32){box(0,-1,0,24,10,23);box(0,9,0,21,79,18)}else if(o.saigon!==undefined){for(let j=0;j<3;j++){let {kind,h}=rowPlan(o.saigon,j),x=(j-1)*7.6;box(x,-3,0,7.6,h+3,18);if([0,4,6].includes(kind)){for(let s of [-1,1])box(x+s*1.95,h+.65,0,4.3,.26,18.6,-s*.35)}else{box(x,h,0,7.79,.39,18.45);if(kind%2)box(x+1,h,-2,4,2.34,6)}}}
 else if(i>=60){box(0,.22,0,1.92,.76,4.69);box(0,.95,.22,1.72,.56,2.56)}else if(i>=50)box(0,.04,0,.43,1.72,.33)
 else if(id===14){for(let j=-5;j<=5;j++)box(j*8,-7,0,8,20+(j*73+420)%12,13)}
 else if(id===2){box(0,.15,0,10,.6,10);box(0,.7,0,2,2.6,2)}
 else if(id===16){box(0,-1,0,6,4,18);box(0,3,0,6,1,13)}
 else if(id===12)box(0,0,0,.35,2.35,.35)
 else if(id===11)box(0,0,0,1.24,1.13,1.16)
 else if(id===10)box(0,0,0,3.5,1,1.57)
 else if(id===7)box(0,0,0,2,4,.29)
 else if(id===5||id===6)box(0,0,0,.8,2,.16)
 else if(id===4)box(0,0,0,1.52,1.07,.83)
 else if(o.motorway===90)box(0,5.96,-73.5,64,.18,453)
 if(o.motorway>=1&&o.motorway<=3){let [[x,z],[u,v]]=roads[o.motorway],D=Math.hypot(u-x,v-z),n=Math.ceil(D/8),r=Math.atan2(u-x,v-z),y=[0,13,8,10][o.motorway]
 for(let j=1;j<=n;j++)for(let side of [-1,1]){
 let a=(u-x)*j/n,b=(v-z)*j/n,c=side*Math.cos(r),d=-side*Math.sin(r)
 if(j%7===0)box(a+6*c,y-43,b+6*d,3.4,43,3.4)
 if(o.motorway===1&&(j===Math.round(n/6)||j===Math.round(n*5/6))){box(a+11*c,y-40,b+11*d,3.5,99,3.5);parts.push(spawn({contact007:true,at:[o,a,y+(side>0?50:19),b],size:[22,2.8,2.8],rotation:[0,r,0],passable:false,'physics/body':{shape:'box',fixed:true}}))}
 }}
 let k=o.consulate
 if(o.dolphin){
 box(0,-.89,-18.74,30,.89,62.52);box(0,-.86,-60,26,.86,20);box(0,-5.22,-91,16,.82,10)
 function ramp(x,y,z,w,d,h){box(x,y-.32,z,w,.32,Math.hypot(h,d));parts[parts.length-1].rotation.x=Math.atan(h/d)}
 ramp(0,3.5,-17,5,26,7);ramp(0,-2.19,-78,5,16,-4.38)
 for(let s of [-1,1]){box(s*6.52,6.74,-21.95,4.13,.26,15.9);ramp(s*6.5,7.85,-10.5,4,7,-1.7);box(18.8*s,-8,-13,7,7.4,63);box(15*s,-8,-57,3,7,23);box(15.9*s,-.4,-17,1,10,52,s*.735)}
 box(0,6.66,-31.65,16.98,.34,3.3);box(0,8.34,2.5,18,.36,19)
 }
 if(k===6){for(let s of [-1,1])box(s*17,-2,0,9,13,13);box(0,5,9,29,2.1,4);box(0,54,-95,5,1.3,120);for(let j=0;j<4;j++)box(119*Math.sin(j*Math.PI/2),-15,-155+119*Math.cos(j*Math.PI/2),4,114,4)}
 if(o.pelagic===3||o.pelagic===11)for(let j=-3;j<=3;j++)box(j*13,-4,-55+6*Math.cos(j),15,o.pelagic===11?58+21*Math.cos(2*j):42+13*Math.sin(j),15)
 if(k===25){box(0,-2,0,65,26,49);box(0,24,0,40,142,40);box(0,166,0,26,15,26)}
 if(k===10){for(let s of [-1,1]){box(21*s,0,-63,32,8.5,24);box(4*s,0,-56,2,9,10);for(let j=0;j<4;j++)for(let x of [10,22])box(x*s,0,-9-j*10,3.72,1.19,1.89)}box(0,6,-56,11.7,14,11);box(0,0,-75,75,8,1.1)}
 if(k===5){box(0,-.4,-5,67,9.4,32);box(0,0,12,17,14,14)}
 if(k===22){box(0,0,-4,68,19,60);box(0,19,-5,40,15,41)}
 if(k===21)box(0,0,-2,27,6,15)
 if(k===23){box(0,0,8,39,10,12);for(let x of [-15,0,15])box(x,0,10,9,14,11)}
 if(k===14||k===24){let z=k===14?-151:-8,y=k===14?-10:0;box(0,y,z,69,13,24);box(0,y+13,z-3,39,8,16);if(k===14){box(0,-20,-151,91,10,51);for(let s of [-1,1])box(s*32,0,-2,16,12,31)}}
 if(k===8){for(let s of [-1,1])box(s*24,-1,0,21,9,61);for(let j=0;j<10;j++)box(0,8+j*3,0,69-j*5,3,61-j*5)}
 if(k===9){box(0,0,-4,43,12,17);for(let s of [-1,1])box(s*18,0,9,8,15,12)}
 if(k===27){box(0,0,-12,71,10,18);for(let s of [-1,1])box(s*29,0,8,13,6,28)}
 if(k===26)box(0,.05,0,5,.14,74)
 if(k>=30){box(0,1,7,10,.51,46);box(0,1,29,34,.56,4);for(let s of [-1,1]){box(s*11,-.84,19,5,2.7,15);box(s*11,1.78,18,4,2.4,10)}}
 if(o.northRange===31)box(0,-4.5,0,4,3,3)
 shells.set(o,parts)
}
let prev,wait=0,refitSea=true
export function step(dt){
 if(refitSea){refitSea=false;for(let t of having("contact007"))destroy(t);trunks.clear();shells.clear()}
 let a;for(let p of having('player','voyage'))if(p.player===me&&p.voyage.inGame)a=p.voyage.seat?.at||p.at
 if(a?.space!==15)a=null
 wait-=dt
 if(a&&prev&&wait>0&&Math.hypot(prev[0]-a.x,prev[1]-a.z)<6)return
 if(!a&&!prev)return
 prev=a?[a.x,a.z]:null;wait=.08
 const live=new Set(),trees=new Set()
 function hard(o,r){if(Math.hypot(o.at.x-a.x,o.at.z-a.z)>r+(current.has(o)?24:0))return
 live.add(o);if(!shells.has(o))fit(o);if(o.passable!==false)o.passable=false;}
 if(a){
 for(let o of near([15,a.x,a.y,a.z],320,'district007')){
 if(o.grove007!==undefined){if(Math.hypot(o.at.x-a.x,o.at.z-a.z)<145)trees.add(o)}
 else if(o.boulevards007!==undefined||o.saigon!==undefined)hard(o,o.boulevards007>=50?95:195)
 }
 for(let o of having('station007','at')){
 if(o.fanPalm!==undefined&&Math.hypot(o.at.x-a.x,o.at.z-a.z)<145)trees.add(o)
 if(o.royale!==undefined&&o.royale!==9)hard(o,o.royale===0?235:155)
 if(o.motorway!==undefined)hard(o,Infinity)
 }
 for(let o of having('embassy','consulate'))hard(o,o.consulate===6?380:265)
 for(let o of having('northBond','northRange'))hard(o,245)
 for(let o of having('offshore','dolphin'))hard(o,225)
 for(let o of having('offshore','pelagic'))hard(o,245)
 }
 for(let o of current)if(!live.has(o)&&o.at){o.passable=true;}
 for(let [o,L] of shells)if(!live.has(o)){for(let t of L)if(t.at)destroy(t);shells.delete(o)}
 current.clear();for(let o of live)current.add(o)
 for(let [o,t] of trunks)if(!trees.has(o)){if(t.at)destroy(t);trunks.delete(o)}
 for(let o of trees)if(!trunks.has(o))trunks.set(o,trunk(o,o.grove007??20+o.fanPalm))
}
