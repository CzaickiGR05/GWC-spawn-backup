import {smokedPanel} from './colliderUI'
export const backdrop='background:#050917;color:#dff5ff;font-family:Arial,sans-serif;'
export const coastUI='background:#091322;color:#dff5ff;font-family:Arial,sans-serif;'
export const glass='border-top:1px solid #93dfff88;'+smokedPanel+'color:#dff5ff;'
export const pill='padding:.68em 1.45em;font-weight:600;letter-spacing:.06em;white-space:nowrap;border-bottom:1px solid #9ddfff6b;&:hover{filter:brightness(1.2)}&:active{transform:scale(.96)}'
export const hudPlate=''+smokedPanel+'border-top:1px solid #93dfff88;border-bottom:3px solid #050f19;color:#dff5ff;box-shadow:0 6px 20px #01061366;'
const spectrum=['#ff5837','#ffb33c','#f6edbe','#4bd6cb','#75aafe','#bd89ed']
export function collider(){return spawn({style:'position:absolute;inset:0;pointer-events:none;',children:['top','bottom'].map((side,n)=>spawn({style:`position:absolute;left:0;right:0;${side}:0;height:1.15vmin;display:flex;transform:rotate(${180*n}deg);background:#06121c;overflow:hidden;`,children:spectrum.map((c,i)=>spawn({style:`width:${[33,21,15,12,11,8][i]}%;background:${c};transform:skewX(-36deg);border-right:.5vmin solid #06121c;`}))}))})}
// Six channels etched into the same frequency scale: controller, screen, record, book, reel, orbit.
export function channels(){let art=new OffscreenCanvas(1440,132),g=art.getContext('2d');for(let i=0;i<6;i++){
 g.save();g.translate(92+250*i,64);g.fillStyle=g.strokeStyle=spectrum[i];g.lineWidth=7;g.lineCap='round';g.lineJoin='round';function dot(x,y,r){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}function ring(x,y,r){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.stroke()}function path(...pts){g.beginPath();for(let j=0;j<pts.length;j+=2)g.lineTo(pts[j],pts[j+1]);g.stroke()}
 if(i===0){g.beginPath();g.moveTo(-30,-26);g.bezierCurveTo(-53,-26,-65,65,-36,32);g.lineTo(-21,16);g.lineTo(21,16);g.bezierCurveTo(64,66,54,-26,30,-26);g.closePath();g.stroke();path(-33,-5,-14,-5);path(-24,-14,-24,5);dot(18,0,5);dot(31,-10,5)}
 if(i===1){g.strokeRect(-43,-24,86,58);path(-16,-41,0,-24,16,-41);path(-31,41,-24,36);path(31,41,24,36);dot(31,-7,4);dot(31,7,4);g.strokeRect(-32,-14,47,38)}
 if(i===2){ring(0,0,40);ring(0,0,15);dot(0,0,4);for(let a of [0,Math.PI]){g.beginPath();g.arc(0,0,28,a+.3,a+1.4);g.stroke()}}
 if(i===3){path(0,33,-43,22,-43,-32,0,-20,43,-32,43,22,0,33,0,-20);path(-31,-14,-12,-9);path(31,-14,12,-9)}
 if(i===4){ring(0,0,40);for(let j=0;j<5;j++)dot(23*Math.sin(j*1.257),-23*Math.cos(j*1.257),8);path(0,40,46,40)}
 if(i===5){ring(0,0,30);g.beginPath();g.ellipse(0,0,56,13,-.6,0,Math.PI*2);g.stroke();dot(-34,-30,6)}
 if(i<5){g.lineWidth=3;for(let j=0;j<12;j++){let x=69+j*10;path(x,-5,x,j%4?4:12)}}g.restore()}
 const row=spawn({style:'display:none'});art.convertToBlob().then(blob=>{const url=URL.createObjectURL(blob);if(row.style!==undefined)row.style=`position:absolute;right:5%;top:3%;width:min(49vw,78vh);height:7vh;background:url('${url}') no-repeat left center/contain;pointer-events:none`});return row}
// Etched brass compass or collider rings. Decorative layer only.
export function dial(sea,place){const ink=sea?'#f9cc81':'#82efff',parts=[];const add=(style,text='')=>parts.push(spawn({style:'position:absolute;pointer-events:none;'+style,text}))
for(let i of [0,2,6,13,15,29,40])add(`inset:${i}%;border:${i===6?'3px dashed':'1px solid'} ${ink};border-radius:50%;`)
for(let i=0;i<48;i++)add(`left:49.9%;top:3%;width:${i%6?'.22':'.7'}%;height:${i%6?4:9}%;background:${ink};transform-origin:50% ${i%6?1175:522.22}%;transform:rotate(${i*7.5}deg);`)
if(sea){for(let i=0;i<8;i++)add(`left:48%;top:22%;width:4%;height:28%;border-radius:100% 0;background:linear-gradient(90deg,${ink} 50%,#62d3d4 51%);transform-origin:50% 100%;transform:rotate(${i*45}deg);`);['N','E','S','W'].forEach((t,i)=>add(`top:${48-38*Math.cos(i*1.571)}%;left:${48+38*Math.sin(i*1.571)}%;font:bold 2vmin Georgia;color:${ink};`,t))}
return spawn({style:`position:absolute;pointer-events:none;${place}`,children:parts})}
export function rim(sea){let color=sea?'#f1bc73':'#95ebff';return spawn({style:`position:absolute;inset:1.6vmin;pointer-events:none;border:1px solid ${color}70;box-shadow:0 0 0 4px #00162e55;`,children:[0,1,2,3].map(i=>spawn({style:`position:absolute;${i<2?'top':'bottom'}:-3px;${i%2?'right':'left'}:-3px;width:12vmin;height:6px;background:repeating-linear-gradient(115deg,${color} 0 9px,transparent 10px 14px);`}))})}
