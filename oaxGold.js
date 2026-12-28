import {height,routes} from './sierra'
// The same pickup and wallet as Gotham. Leave stretches of uninterrupted
// road between strings, and remember finds across fast travel and the VU desk.
const bins=new Map(),shown=new Map(),found=new Set()
let cell,lastPoll=-1
const key=(x,z)=>x+z*128
export function chartGold(){let list=[]
 function point(x,z,y=height(x,z)){
  if(y<.25||list.some(a=>(a.x-x)**2+(a.z-z)**2+(a.y-y)**2<12))return
  list.push({x,y,z})
 }
 function run(x,z,u,v,n,y){for(let j=0;j<n;j++)point(x+j*u,z+j*v,y)}
 // Fountain loop, between the stalls and out along the west avenue.
 for(let j=0;j<8;j++)point(155+6*Math.sin(.785398*j),221+6*Math.cos(.785398*j))
 run(140,232,-4.7,0,6);run(132,219,0,-6.5,6);run(132,175,0,-8,5)
 run(91,228,-6.7,0,6);run(22,228,-6.7,0,5);run(238,200,0,7.4,5);run(195,276,8,0,4)
 // Ticket line onto the arena steps, an arc through each ring.
 run(-28,247,0,-4,5);point(-28,223,6.78);point(-28,219,6.78);point(-28,213);point(-28,209)
 run(366,199,0,-4.35,3);point(366,184,6.78);point(366,179)
 // Cloister, transept, outer yard and field.
 run(-510,-18,0,-5.8,5);run(-519,-45,4.5,0,5);run(-519,-55,4.5,0,5)
 run(-521,6,-5,0,4);run(-515,-75,5,0,4)
 // Pool, camp, river oasis, ranchos and fishing jetty.
 run(588,376,0,-5,6);run(581,344,4.7,0,4);run(437,56,4.3,0,4);point(442,43)
 for(let j=0;j<7;j++){let a=j*.78-.78;point(-350+6.6*Math.cos(a),-185-6.6*Math.sin(a),13.23)}
 run(-360,174,5.7,0,7);run(-332,152,0,4.6,4);run(-569,281,-4.613,2.421,16,5.16)
 run(-582,266,5.8,0,6);run(-569,275,0,-5.9,2)
 for(let x of [-99,12,113])run(x,362,5.45,0,5)
 run(-81,-4,6.45,0,6);run(14,-4,6.45,0,6)
 // Each landing uses the actual cut height, never the valley floor underneath.
 for(let [u,v,h] of [[0,25,3],[-28,25,12],[-28,17,12],[21,17,29.5],[21,-21,42.5],[13,-21,42.5],[13,12,54],[-19,12,65],[-19,-15,73.5],[-11,-15,73.5],[-11,8,80.5],[11,8,87],[11,-11,92.5],[-3,-11,96],[-3,1,96]])point(604+u,-431+v,30+h)
 for(let [id,path] of routes){let offset=36,n=0
  for(let j=1;j<path.length;j++){
   let [x,z]=path[j-1],[u,v]=path[j],d=Math.hypot(u-x,v-z)
   while(offset<d){let t=offset/d,X=x+(u-x)*t,Z=z+(v-z)*t
    if(id===1){X-=2.45*(v-z)/d;Z+=2.45*(u-x)/d}
    point(X,Z);offset+=++n%5?6.1:105
   }
   offset-=d
  }
 }
 return list
}
export function valleyTrail(p,on,gold){
 if(!on){for(let [q,t] of shown){if(t.at)destroy(t);else found.add(q)}shown.clear();cell=undefined;return}
 if(!bins.size)for(let q of chartGold()){let k=key(Math.floor(q.x/80),Math.floor(q.z/80));if(!bins.has(k))bins.set(k,[]);bins.get(k).push(q)}
 const a=p.voyage.seat?.at||p.deck?.boat?.at||p.at,x=Math.floor(a.x/80),z=Math.floor(a.z/80),k=key(x,z)
 if(k===cell&&time.now-lastPoll<.21&&time.now>=lastPoll)return
 lastPoll=time.now;cell=k
 const d=q=>(q.x-a.x)**2+(q.z-a.z)**2+(q.y-a.y)**2
 for(let [q,t] of shown){if(!t.at){found.add(q);shown.delete(q)}else if(d(q)>135**2&&!t.flight.pull){shown.delete(q);destroy(t)}}
 for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){
  let bin=bins.get(key(x+i,z+j));if(!bin)continue
  for(let q of bin)if(!found.has(q)&&!shown.has(q)&&d(q)<108**2)shown.set(q,gold(q.x,q.z,q.y))
 }
}
