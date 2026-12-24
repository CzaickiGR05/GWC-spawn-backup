import {sites,lines,lake} from "./cunningham"
import {stamp} from './crests'
import {worlds,LevelManager} from './catalog'
import {roads,paths,ponds,coast,spit} from './geography'
import {ports} from './ports'
import {vale} from './vale'
let chart,ready=false,garden,pending=false
function atlas(){pending=true;let sheet=new OffscreenCanvas(1536,1536),g=sheet.getContext('2d');g.scale(4,4);g.translate(192,192);g.fillStyle='#392f53';g.fillRect(-192,-192,384,384)
for(let x=-107;x<108;x++)for(let z=-107;z<108;z++){let r=Math.hypot(x,z);if(r>107)continue;let h=vale(x,z),road=Math.min(Math.abs(x-2*Math.sin(z*.12)),Math.abs(z-.15*x+2*Math.sin(x*.14)));g.fillStyle=h<.12?'#42bdd6':r<13||road<2.7?'#f5d595':`hsl(${147-h*2},38%,${31+h*.95+5*Math.sin(h*2)+7*(vale(x+1,z)-h)}%)`;g.fillRect(x,z,1,1)}
function dot(x,z,r,c){g.fillStyle=c;g.beginPath();g.arc(x,z,r,0,7);g.fill()}
for(let b of having('realm','jewel')){let k=b.jewel,x=b.at.x-1200,z=b.at.z;g.save();g.translate(x,z);g.rotate(-b.rotation.y);if(k===1||k===6||k===10||k===2){let w=k===1?10:k===2?4:6,d=k===1?4:k===6?1.6:k===2?16:20;g.fillStyle=k===6?'#093e31':'#fff2c6';g.fillRect(-w/2,-d/2,w,d)}if(k===0||k===8||k===4){dot(0,0,4,'#ffda79');dot(0,0,3,k===4?'#35ebff':'#7146ac')}if(k===7)dot(0,0,1.7,'#18573b');g.restore()}
for(let [x,z,s] of [[-5,0,'★'],[-52,61,'⚔'],[68,60,'◆'],[38,-33,'≈'],[0,-68,'♜'],[50,28,'✿'],[-59,-12,'✦']]){dot(x,z,6,'#ffc766');dot(x,z,5,'#382451');g.font='bold 8px serif';g.textAlign='center';g.fillStyle='#fff7ca';g.fillText(s,x,z+2.7)}for(let m of LevelManager.missions)if(m.start?.[0]===4)stamp(g,worlds[1],m.start[1]-1200,m.start[2]+10,18);sheet.convertToBlob().then(b=>garden=URL.createObjectURL(b))}
import {routes} from './lanes'
const box=(style,text='')=>spawn({style,text}),arrow=box(''),land=box(''),dots=Array.from({length:16},()=>box('display:none')),map=spawn({style:'display:none',children:[land,box(`position:absolute;inset:0;background:repeating-radial-gradient(circle,transparent 0 11.7%,#a4e8ff38 12% 12.6%),linear-gradient(90deg,transparent 49.7%,#95cfee45 50%,transparent 50.4%),linear-gradient(transparent 49.7%,#95cfee45 50%,transparent 50.4%);box-shadow:inset 0 0 12px #010710;border-radius:50%;`),box(`position:absolute;inset:3%;border-radius:50%;border:1px dashed #aeccdf80;mask:radial-gradient(closest-side,transparent 94%,black 95%);`),...dots,arrow,...['N','E','S','W'].map((k,i)=>box(`position:absolute;left:${50+40*Math.sin(i*1.571)}%;top:${50-40*Math.cos(i*1.571)}%;transform:translate(-50%,-50%);color:${i?'#bed4e3':'white'};font:bold 1em Arial;text-shadow:0 1px 3px black`,k))]})
export function dialSize(){let [x,y,w,h]=canvas.safeArea;return Math.round(pointer.touch?Math.min(104,w*.216,h*.215):Math.max(86,Math.min(170,w*.145,h*.21)))}
let winter
function town(){let c=new OffscreenCanvas(2600,1400),g=c.getContext('2d');g.translate(1300,700);g.strokeStyle='#94cbe1';g.lineWidth=7;for(let road of routes){g.beginPath();for(let [x,z] of road)g.lineTo(x,z);g.stroke()}c.convertToBlob().then(b=>winter=URL.createObjectURL(b));winter=''}
function bake(){ready=true;let sheet=new OffscreenCanvas(2400,1800),g=sheet.getContext('2d');g.scale(2,2);g.translate(450,380);g.fillStyle='#18475d';g.fillRect(-450,-380,1200,900);g.lineJoin='round';g.lineCap='round'
 function path(nodes,line,w,fill){g.beginPath();for(let [x,z] of nodes)g.lineTo(x,z);if(fill){g.closePath();g.fillStyle=fill;g.fill()}g.lineWidth=w;g.strokeStyle=line;g.stroke()}
 for(let shape of [coast,spit]){path(shape,'#397789',15,'#547566');path(shape,'#e8cea0',5,'#547566')}
 for(let [x,z,u,v] of ponds){g.fillStyle='#18475d';g.beginPath();g.ellipse(x,z,u,v,0,0,7);g.fill()}
 for(let a of paths)path(a,'#c9b88b',2)
 for(let a of roads)path(a,'#253a39',10)
 for(let a of roads)path(a,'#f5eccd',7)
 for(let b of having('harbor','waterfront')){let k=b.waterfront;if(k===0||k>=7||k===1||k===2){g.save();g.translate(b.at.x,b.at.z);g.rotate(-b.rotation.y);g.fillStyle=k>=8?'#283e42':'#aa8767';if(k===0)g.fillRect(-2,-18,4,36);else g.fillRect(-4,-3,8,6);g.restore()}}
 g.fillStyle='#ffd679';g.font='bold 16px Arial';for(let m of LevelManager.missions)if(m.start?.[0]===1){let [,x,z]=m.start;g.fillText('★',x-6,z+6);stamp(g,worlds[0],x,z+16,24)}for(let a of ports){g.beginPath();g.arc(a.x,a.z,3.7,0,7);g.fillStyle='#ffbd5d';g.fill();g.strokeStyle='#412719';g.lineWidth=1;g.stroke()}
 sheet.convertToBlob().then(b=>chart=URL.createObjectURL(b))}
export function track(p){let v=p.voyage;if(v.mode!==3||p.vuPlacement||p.relay||p.showroom||!v.inGame||p.poolGame){map.style='display:none';return}
 let t=v.seat||p.deck?.boat||p,a=t.at,[x,y,w,h]=canvas.safeArea,d=dialSize(),r=t===p?156:238,s=d/r,url,X=0,Z=0,W,H
 if(a.space===4){if(!pending)atlas();url=garden;X=1008;Z=-192;W=H=384}
 if(a.space===1){if(!ready)bake();url=chart;X=-450;Z=-380;W=1200;H=900}
 if(a.space===9){if(!baking&&(!patch||Math.abs(a.x-patch.x0-288)>116||Math.abs(a.z-patch.z0-288)>116))paintCamp(a);advanceCamp?.();if(patch){url=patch.url;X=patch.x0;Z=patch.z0;W=H=576}}
 if(a.space===11){if(winter===undefined)town();url=winter;X=-1300;Z=-700;W=2600;H=1400}
 map.style=`position:absolute;z-index:2;pointer-events:none;left:${x+14}px;bottom:${canvas.height-y-h+14+(pointer.touch?Math.min(170,h*.35):0)}px;width:${d}px;height:${d}px;font-size:${Math.max(8,d*.074)}px;border-radius:50%;overflow:hidden;background:radial-gradient(#194357,#081422eb 69%);border:1px solid #90afc5;box-shadow:0 0 0 2px #101c2c,0 0 0 3px #99c3da9e,0 3px 14px #02091ddd;`
 land.style=url?`position:absolute;inset:0;opacity:.46;filter:grayscale(.8);mix-blend-mode:luminosity;background:url("${url}") no-repeat ${d/2-(a.x-X)*s}px ${d/2-(a.z-Z)*s}px / ${W*s}px ${H*s}px;`:'display:none'
 let n=0;for(let o of near(t,r*.42,'motorArt')){if(o===t||n===dots.length)continue;dots[n++].style=`position:absolute;left:${d/2+(o.at.x-a.x)*s-2}px;top:${d/2+(o.at.z-a.z)*s-2}px;width:4px;height:4px;border-radius:50%;background:#edbcff;`}
 while(n<dots.length)dots[n++].style='display:none'
 arrow.style=`position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) rotate(${-t.rotation.y}rad);width:13%;height:16%;background:#83ffff;clip-path:polygon(50% 0,100% 100%,50% 75%,0 100%);`
}
let patch,baking=false,advanceCamp
function paintCamp(a){
 baking=true
 let x0=Math.round(a.x)-288,z0=Math.round(a.z)-288,c=new OffscreenCanvas(576,576),g=c.getContext('2d');g.translate(-x0,-z0)
 let cursor=x0;advanceCamp=()=>{let end=Math.min(cursor+24,x0+576);for(;cursor<end;cursor+=3)for(let z=z0;z<z0+576;z+=3){let x=cursor,h=lake(x,z);g.fillStyle=h< -9?'#113549':h< -3?'#164960':h< -1.35?'#296578':h<1?'#c3ac7a':h<3?'#59735d':h<8?'#395d4c':h<16?'#305141':'#223f38';g.fillRect(x,z,3,3)}if(cursor<x0+576)return;advanceCamp=null
 g.beginPath();for(let [x,z,u,v] of lines){g.moveTo(x,z);g.lineTo(x+u,z+v)}g.lineJoin=g.lineCap='round';g.strokeStyle='#182e35';g.lineWidth=11;g.stroke();g.strokeStyle='#dbc698';g.lineWidth=6;g.stroke()
 for(let [x,z,w,d] of [[140,620,18,12],[171,624,8,10],[143,674,8,10],[122,675,8,10],[166,675,8,10],[155,594,3,31]]){g.fillStyle='#ead7a2';g.fillRect(x-w/2,z-d/2,w,d);g.strokeStyle='#142b32';g.lineWidth=1;g.strokeRect(x-w/2,z-d/2,w,d)}
 for(let [name,x,z] of sites){g.fillStyle='#ed704b';g.beginPath();g.moveTo(x,z-6);g.lineTo(x+6,z);g.lineTo(x,z+6);g.lineTo(x-6,z);g.closePath();g.fill();g.strokeStyle='#fff2cb';g.stroke();g.font='bold 11px Arial';g.textAlign='center';g.lineWidth=3;g.strokeStyle='#102430';g.strokeText(name,x,z+20);g.fillStyle='#fff1c8';g.fillText(name,x,z+20)}
 c.convertToBlob().then(b=>{let old=patch;patch={x0,z0,url:URL.createObjectURL(b)};baking=false;if(old)URL.revokeObjectURL(old.url)})}
}
