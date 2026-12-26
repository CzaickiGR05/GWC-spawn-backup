// Physical mesh only in the play bubble. Keep distant scenery cheap and
// leaves, particle systems, water, beams and lettering out of the solver.
export const schema='bool',local=true
const current=new Set(),trunks=new Map()
function trunk(o,n){
 let palm=n>=20,h=palm?10.7+.82*(n%10):n>=10?7+1.6*(n%10):5+n%5
 let r=palm?.24:n>=10?.33:.36
 return spawn({contact007:true,at:[o,0,h*.5-.45,0],size:[2*r,h+.9,2*r],passable:false,'physics/body':{shape:'box',fixed:true}})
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
 live.add(o);if(o.passable!==false)o.passable=false;if(!o["physics/body"])o["physics/body"]={fixed:true}}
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
 current.clear();for(let o of live)current.add(o)
 for(let [o,t] of trunks)if(!trees.has(o)){if(t.at)destroy(t);trunks.delete(o)}
 for(let o of trees)if(!trunks.has(o))trunks.set(o,trunk(o,o.grove007??20+o.fanPalm))
}
