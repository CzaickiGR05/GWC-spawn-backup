import {streets,runway} from './metro'
export function surveyInk(){let c=new OffscreenCanvas(4096,2560),g=c.getContext('2d');g.scale(1.6,1.6);g.translate(1080,800);g.lineCap='round';g.lineJoin='round';g.fillStyle='#000';g.fillRect(-1080,-800,2560,1600)
function line(row,w,col,dash=[]){g.beginPath();for(let p of row)g.lineTo(...p);g.strokeStyle=col;g.lineWidth=w;g.setLineDash(dash);g.stroke()}
let town=streets.filter(r=>r[0][0]<790);for(let [w,col] of [[24,'#780000'],[19,'#ff0000'],[17.9,'#ffffff'],[17,'#ff0000']])for(let row of town)line(row,w,col)
for(let row of town)line(row,.72,'#ffff00',[6,4]);for(let x of [-190,-116,10,68,160,250,334,420,508,600])for(let z of [-10,64,126,232,286]){g.fillStyle='#ff0000';g.fillRect(x-10,z-10,20,20);g.fillStyle='#ffffff';for(let s of [-1,1])for(let j=-7;j<=7;j+=2){g.fillRect(x+j,z+s*10,1,3);g.fillRect(x+s*10,z+j,3,1)}}
for(let row of streets)if(row[0][0]>=790)line(row,5,'#460000');g.lineCap='butt';line(runway,28,'#ffffff');line(runway,27,'#ff0000');line(runway,1,'#ffffff',[6,5]);return c}
