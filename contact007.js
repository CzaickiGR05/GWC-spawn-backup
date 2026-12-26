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
 }else if(o.saigon===32){box(0,-1,0,24,10,23);box(0,9,0,21,79,18)}else if(o.saigon!==undefined){for(let j=0;j<3;j++)box((j-1)*7.6,-2,0,7.6,rowPlan(o.saigon,j).h+2,18)}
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
 shells.set(o,parts)
}
let prev,wait=0
export function step(dt){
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
 for(let o of having('northBond','northRange'))hard(o,245)
 for(let o of having('offshore','pelagic'))hard(o,245)
 }
 for(let o of current)if(!live.has(o)&&o.at){o.passable=true;delete o["physics/body"]}
 for(let [o,L] of shells)if(!live.has(o)){for(let t of L)if(t.at)destroy(t);shells.delete(o)}
 current.clear();for(let o of live)current.add(o)
 for(let [o,t] of trunks)if(!trees.has(o)){if(t.at)destroy(t);trunks.delete(o)}
 for(let o of trees)if(!trunks.has(o))trunks.set(o,trunk(o,o.grove007??20+o.fanPalm))
}
