import {institute} from './institute'
import {sites,height,clearance} from './atlas007'
export const schema='bool',local=true
let active=new Map(),firstMarket=true,rebuildWalls=15
const ids=[5,6,8,9,10,14,21,22,23,24,25,26,27]
const lots={5:[0,-47],6:[0,-30],8:[0,0],9:[12,-39],10:[0,0],14:[0,-28],21:[-21,-55],22:[0,-42],23:[-20,-43],24:[0,-38],25:[-29,-45],26:[0,-38],27:[0,-35]}
const labels={5:'K A P A L I Ç A R Ş I',6:'J A N U S',8:'OLYMPATEC MEDITATION INSTITUTE',9:'PALACIO NACIONAL',21:'YEREBATAN SARNICI',23:'S İ R K E C İ',}
function harbour(i,x,z){let score=1e9,pos
 for(let j=0;j<96;j++){let a=j*Math.PI/48,c=Math.cos(a),s=Math.sin(a),ok=true;for(let r=90;r<Math.min(500,score);r+=6){let X=x+s*r,Z=z+c*r;if(height(X,Z)>1.6||height(X-15*s,Z-15*c)<.7)continue;if(height(X+22*s,Z+22*c)>-1||clearance(X,Z)<23||clearance(X-14*s,Z-14*c)<20)continue;score=r;pos=[X,Z,a];break}}
 return pos}
let ports
export function step(){if(firstMarket||rebuildWalls){rebuildWalls=false;firstMarket=false;for(let i of [8,10,25]){for(let t of active.get(i)||[])destroy(t);active.delete(i)}}let a;for(let p of having('player','voyage'))if(p.player===me&&p.voyage.inGame){let b=p.voyage.seat?.at||p.at;if(b.space===15)a=b}
 if(!a){for(let row of active.values())for(let o of row)destroy(o);active.clear();return}
 if(!ports)ports=[5,9,10,26].map(i=>harbour(i,sites[i][1],sites[i][2]))
 for(let i of [...ids,30,31,32,33]){let [,x,z,y]=sites[i]||[],yaw=0;if(i>=30){if(!ports[i-30])continue;[x,z,yaw]=ports[i-30];y=0}else{x+=lots[i][0];z+=lots[i][1]}
 let d=Math.hypot(a.x-x,a.z-z),row=active.get(i),reach=i===25?4000:i>29?1580:2930
 if(d>reach+80&&row){for(let o of row)destroy(o);active.delete(i);continue}
 if(d<reach&&!row){row=[spawn({embassy:true,consulate:i,at:[15,x,y,z],rotation:[0,yaw,0],passable:true})];active.set(i,row)}
 if(!row)continue
 if(d<(i===6?365:i===14||i===8?260:154)&&row.length===1){row[0].passable=false
 if(i===8){institute(null,(u,v,w,L,H,D,r=0)=>row.push(spawn({embassy:true,passable:false,at:[15,x+u,y+v+H/2,z+w],rotation:[r,0,0],size:[L,H,D],'physics/body':{shape:'box',fixed:true}})));for(let u of [-24,0,20,31,43])for(let w of [-29,-47,-65])row.push(spawn({embassy:true,passable:true,at:[15,x+u,y+8,z+w-46],color:[.91,.043,220],'light/lamp':{range:23,intensity:110,castShadow:false}}))}
 if(i===10||i===25){if(i===10)for(let s of [-1,1])for(let j=0;j<4;j++)row.push(spawn({embassy:true,passable:true,at:[15,x+s*9,y+4.1,z-9-j*10],color:[.8,.16,46],'light/lamp':{intensity:72,range:11,castShadow:false}}))}
 let [h,b,w]=({5:[7,22,110],6:[6,11,83],8:[8.92,10.05,81],9:[9,13,86],21:[5,9,71],23:[9,17,125],25:[8,25,99]})[i]||[4,7,100]
 if(labels[i])row.push(spawn({embassy:true,passable:true,at:[15,x,y+h,z+b+.4],rotation:[0,0,0],text:labels[i],style:`font:900 ${w}px ${i===8?"sans-serif":"Georgia"};letter-spacing:.09em;color:${i===8?"#ddc4a9":"#ffdf90"};text-shadow:0 0 10px #d55613,0 2px 3px #140e1b;white-space:pre`}))
 row.push(spawn({embassy:true,passable:true,at:[15,x,y+h-1,z+b+2],color:[.83,.14,i===10?340:i===25||i===6?203:67],'light/lamp':{range:13,intensity:i===8?2:44,castShadow:false}}))}
 if(d>(i===6?400:i===14||i===8?300:190)&&row.length>1){row[0].passable=true;for(let o of row.splice(1))destroy(o)}
 }}
