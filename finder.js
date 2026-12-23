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
const arrow=spawn({style:'',text:'▲'}),map=spawn({style:'display:none',children:[arrow,spawn({style:'position:absolute;top:3px;left:44%;width:12%;text-align:center;background:#041827;border-radius:4px;font: bold 11px Arial;color:#fff0bd;',text:'N'})]})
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
export function track(p){let v=p.voyage;let art=(v.seat?.at||p.at).x>950;if(v.mode!==3||p.relay||p.showroom||!v.inGame){map.style='display:none';return}let rider=v.seat||p.deck?.boat||p;if(rider.at.space===9)return campDial(rider,p);if(art&&!pending)atlas();if(!art&&!ready){for(let b of having('harbor','waterfront')){bake();break}}if(!(art?garden:chart)){map.style="display:none";return}
 const [x,y,w,h]=canvas.safeArea,t=v.seat||p,a=t.at,d=Math.round(Math.max(96,Math.min(194,w*.18,h*.24))),s=d/(art?134:v.seat?238:156),pos=pointer.touch?`right:${canvas.width-x-w+9}px;top:${y+61}px;`:`left:${x+14}px;bottom:${canvas.height-y-h+24}px;`
 map.style=`position:absolute;${pos}width:${d}px;height:${d}px;background:#18475d url("${art?garden:chart}") no-repeat ${d/2-(a.x+(art?-1008:450))*s-2}px ${d/2-(a.z+(art?192:380))*s-2}px / ${(art?384:1200)*s}px ${(art?384:900)*s}px;border-radius:50%;border:2px solid #fff0cd;box-shadow:inset 0 0 12px #001023,0 0 0 3px #062034,0 0 0 5px #cca365,0 0 0 7px #0d2637,0 6px 15px #001523bb;overflow:hidden;pointer-events:none;`
 arrow.style=`position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) rotate(${-t.rotation.y}rad);font: bold 18px Arial;color:#ff5236;text-shadow:0 1px 2px black,0 0 3px black;`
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
function campDial(t,p){let a=t.at;if(!baking&&(!patch||Math.abs(a.x-patch.x0-288)>116||Math.abs(a.z-patch.z0-288)>116))paintCamp(a);advanceCamp?.()
 if(!patch){map.style='display:none';return}
 let [x,y,w,h]=canvas.safeArea,d=Math.round(Math.max(90,Math.min(194,w*.19,h*.25))),s=d/(t===p?151:230),pos=pointer.touch?`right:${canvas.width-x-w+10}px;top:${y+62}px;`:`left:${x+14}px;bottom:${canvas.height-y-h+24}px;`
 map.style=`position:absolute;${pos}width:${d}px;height:${d}px;background:#12354a url("${patch.url}") no-repeat ${d/2-2-(a.x-patch.x0)*s}px ${d/2-2-(a.z-patch.z0)*s}px / ${576*s}px ${576*s}px;border-radius:50%;border:2px solid #fff0cd;box-shadow:inset 0 0 16px #001023,0 0 0 3px #062034,0 0 0 5px #cca365,0 0 0 7px #0d2637;overflow:hidden;pointer-events:none;`
 arrow.style=`position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) rotate(${-t.rotation.y}rad);color:#76ffff;font:bold 18px Arial;text-shadow:0 1px 3px black,-1px -1px 2px black;`
}
