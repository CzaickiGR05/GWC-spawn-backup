import {links} from './dcAtlas'
import {lane} from './ridgeDrive'
// Stream short runs, spaced apart to leave the view between them clear.
let points=[],index=new Set(),cursor=0,claimed=new Set(),live=new Map()
function layout(){function add(x,z,y=6.09){let key=Math.round(x/3)+':'+Math.round(z/3);if(index.has(key))return;index.add(key);points.push({x,y,z})}
 for(let [x,z,X,Z] of links){let L=Math.hypot(X-x,Z-z),u=(X-x)/L,w=(Z-z)/L
 for(let j=60;j<L;j+=120){let k=Math.round((x+u*j)*7+(z+w*j)*13)/60
 let gap=k%3===0?13.04:3.4;if((k%5===0)&&L<180)continue
 for(let i=-2;i<=2;i++){let d=j+i*6.4;add(x+u*d+w*gap,z+w*d-u*gap,gap>10?6.21:6.08)}}}
 for(let i=2;i<lane.length;i+=4){let q=lane[i];add(q.x-780,q.z-660,6.2+q.h)}
 for(let i=0;i<6;i++){add(-180,-20-i*4.15);add(892+i*3.5,576);add(889+i*4,-383);add(-296-i*4,94);add(-666+i*3.8,570);add(-297+i*7,785)}
 for(let [x,z,h] of [[300,180,162],[-180,-60,56],[420,180,47],[300,-180,121]])for(let j=-3;j<=3;j++)add(x+j*5.5,z+34,h+15-1.83*j*j)
}
export function bankTrail(p,on,gold){if(!on){for(let [,o] of live)if(o.at)destroy(o);live.clear();return}
 if(!points.length)layout();let a=p.voyage.seat?.at||p.at,t=time.now
 for(let i=0;i<45;i++){let q=points[cursor];cursor=(cursor+1)%points.length;let o=live.get(q),D=(q.x-a.x)**2+(q.z-a.z)**2+(q.y-a.y)**2
 if(o){if(!o.at){live.delete(q);claimed.add(q)}else if(D>176*176&&!o.flight.pull){live.delete(q);destroy(o)}}
 else if(!claimed.has(q)&&D<141*141){let b=gold(q.x,q.z,q.y);live.set(q,b)}}}
