import {height} from './atlas007'
import {streets,coast,isle,loop,runway} from "./metro"
import {column} from './land/ground'
export const regions={22:[0,0,1950],21:[40,-40,2250],15:[0,0,6144],14:[215,0,2770],13:[0,0,730],1:[140,95,900],4:[1200,0,240],7:[-6100,2100,10800],9:[0,0,4700],10:[0,0,560],11:[0,0,2600]}
import {routes as oxRoads} from './sierra'
const store={}
export function sample(space,x,z){let h=space===15?height(x,z):column(x,z,space);return Math.max(0,Math.min(.16,h/regions[space][2]*(space===15?2:space===7?3:space===9?6:1.65)))}
export function relief(space){if(store[space])return store[space];let b=store[space]={},[x,z,w]=regions[space],c=new OffscreenCanvas(1440,1200),g=c.getContext('2d');g.translate(720,600);let j=-64
 b.draw=()=>{for(let k=0;k<12&&j<=64;k++,j++){let prev=null;g.beginPath();for(let i=-64;i<=64;i++){let h=sample(space,x+w*i/128,z+w*j/128),u=i*11,v=j*8-h*1408;if(h<=0){prev=null;continue}if(!prev)g.moveTo(u,v);else g.lineTo(u,v);prev=true;g.fillStyle=`rgba(43,${120+Math.min(115,h*1400)},205,.28)`;g.fillRect(u,v,11,10)}g.strokeStyle=j%6?'#75dcff77':'#afffff';g.lineWidth=j%6?1:2;g.stroke()}if(j>64){b.draw=null;if(space===22)for(let [kind,row] of oxRoads){g.beginPath();for(let [a,d] of row)g.lineTo((a-x)*1408/w,(d-z)*1024/w-1408*sample(22,a,d));g.strokeStyle=kind===1?'#ffda85':'#ebae75';g.lineWidth=kind===1?3:1;g.stroke()}if(space===14){let trace=(row,color,d)=>{g.beginPath();for(let [a,b] of row)g.lineTo((a-x)*1408/w,(b-z)*1024/w-1408*sample(14,a,b));g.strokeStyle=color;g.lineWidth=d;g.stroke()};for(let r of [coast,isle])trace([...r,r[0]],"#75efff",2);for(let row of streets){trace(row,"#143c55",6);trace(row,"#addef2",2)}trace(runway,"white",7);trace(loop,"#ffc462",3)}c.convertToBlob().then(f=>b.url=URL.createObjectURL(f))}}
 return b}
