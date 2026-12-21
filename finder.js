import {roads,paths,ponds,coast,spit} from './geography'
import {ports} from './ports'
let chart,ready=false
const arrow=spawn({style:'',text:'▲'}),map=spawn({style:'display:none',children:[arrow,spawn({style:'position:absolute;top:3px;left:44%;width:12%;text-align:center;background:#041827;border-radius:4px;font: bold 11px Arial;color:#fff0bd;',text:'N'})]})
function bake(){ready=true;let sheet=new OffscreenCanvas(2400,1800),g=sheet.getContext('2d');g.scale(2,2);g.translate(450,380);g.fillStyle='#18475d';g.fillRect(-450,-380,1200,900);g.lineJoin='round';g.lineCap='round'
 function path(nodes,line,w,fill){g.beginPath();for(let [x,z] of nodes)g.lineTo(x,z);if(fill){g.closePath();g.fillStyle=fill;g.fill()}g.lineWidth=w;g.strokeStyle=line;g.stroke()}
 for(let shape of [coast,spit]){path(shape,'#397789',15,'#547566');path(shape,'#e8cea0',5,'#547566')}
 for(let [x,z,u,v] of ponds){g.fillStyle='#18475d';g.beginPath();g.ellipse(x,z,u,v,0,0,7);g.fill()}
 for(let a of paths)path(a,'#c9b88b',2)
 for(let a of roads)path(a,'#253a39',10)
 for(let a of roads)path(a,'#f5eccd',7)
 for(let b of having('harbor','waterfront')){let k=b.waterfront;if(k===0||k>=7||k===1||k===2){g.save();g.translate(b.at.x,b.at.z);g.rotate(-b.rotation.y);g.fillStyle=k>=8?'#283e42':'#aa8767';if(k===0)g.fillRect(-2,-18,4,36);else g.fillRect(-4,-3,8,6);g.restore()}}
 for(let a of ports){g.beginPath();g.arc(a.x,a.z,3.7,0,7);g.fillStyle='#ffbd5d';g.fill();g.strokeStyle='#412719';g.lineWidth=1;g.stroke()}
 sheet.convertToBlob().then(b=>chart=URL.createObjectURL(b))}
export function track(p){let v=p.voyage;if(p.at.x>950||v.mode!==3||p.showroom||!v.inGame){map.style='display:none';return}if(!ready){for(let b of having('harbor','waterfront')){bake();break}}if(!chart)return
 const [x,y,w,h]=canvas.safeArea,t=v.seat||p,a=t.at,d=Math.round(Math.max(96,Math.min(194,w*.18,h*.24))),s=d/(v.seat?238:156),pos=pointer.touch?`right:${canvas.width-x-w+9}px;top:${y+61}px;`:`left:${x+14}px;bottom:${canvas.height-y-h+24}px;`
 map.style=`position:absolute;${pos}width:${d}px;height:${d}px;background:#18475d url("${chart}") no-repeat ${d/2-(a.x+450)*s-2}px ${d/2-(a.z+380)*s-2}px / ${1200*s}px ${900*s}px;border-radius:50%;border:2px solid #fff0cd;box-shadow:inset 0 0 12px #001023,0 0 0 3px #062034,0 0 0 5px #cca365,0 0 0 7px #0d2637,0 6px 15px #001523bb;overflow:hidden;pointer-events:none;`
 arrow.style=`position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) rotate(${-t.rotation.y}rad);font: bold 18px Arial;color:#ff5236;text-shadow:0 1px 2px black,0 0 3px black;`
}
