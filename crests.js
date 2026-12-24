import {smokedPanel} from './colliderUI'
import {worlds,LevelManager} from './catalog'
// One insignia per franchise. Pick by mission world, never the visitor's costume.
const cache={}
function bite(g){
 // paired bone arches, barbed hinge spurs and two interlocking tooth rows
 g.beginPath();g.moveTo(0,-43);g.bezierCurveTo(-18,-45,-34,-24,-40,2);g.lineTo(-43,14);g.quadraticCurveTo(0,55,43,14);g.lineTo(40,2);g.bezierCurveTo(34,-24,18,-45,0,-43);g.fillStyle='#1f101e';g.fill();g.lineWidth=5;g.strokeStyle='#ff4739';g.stroke()
 for(let sign of [-1,1]){g.save();g.scale(sign,1)
  piece(g,'#fff2ca',[[0,-44],[13,-41],[25,-32],[34,-18],[39,-4],[46,1],[41,8],[34,3],[26,-13],[16,-25],[6,-30],[0,-32]])
  piece(g,'#ffe2ae',[[46,7],[41,20],[24,33],[6,41],[-1,40],[-1,32],[19,25],[32,17],[36,11]])
  for(let [x,y,b,c,i,j] of [[0,-34,10,-31,3,-15],[10,-31,19,-25,10,-11],[19,-25,26,-17,16,-9],[26,-17,32,-7,21,-4],[32,-7,37,3,27,2],[37,4,41,10,32,10],[36,16,27,21,27,9],[27,21,18,27,17,11],[18,27,9,31,9,14],[9,31,-1,33,2,16]]){
   piece(g,'#fffbe3',[[x,y],[b,c],[i,j]]);piece(g,'#ffb672',[[b,c],[(x+2*b)/3,(y+2*c)/3],[i,j]])
  }
  g.restore()
 }
}
function piece(g,c,ps){g.fillStyle=c;g.beginPath();for(let p of ps)g.lineTo(...p);g.closePath();g.fill()}
function hoard(g){for(let side of [-1,1]){g.save();g.scale(side,1)
 piece(g,'#ffcf62',[[12,-7],[27,-32],[49,-39],[42,-24],[46,-9],[36,-10],[41,2],[29,0],[29,12],[15,6]])
 piece(g,'#ce5b37',[[19,-8],[31,-28],[44,-34],[35,-16],[38,-14],[29,-14],[34,-3],[22,-7]])
 piece(g,'#fef0ba',[[0,-20],[14,-20],[26,-2],[0,38]])
 piece(g,'#9f52ff',[[0,-16],[13,-16],[21,-3],[0,30]])
 piece(g,'#5822a8',[[8,-3],[21,-3],[0,30]])
 piece(g,'#ffbdff',[[0,-16],[9,-4],[0,30]])
 piece(g,'#fffce9',[[0,-49],[3,-39],[12,-36],[3,-33],[0,-24]])
 g.restore()}}
const themes={Jaws:{paint:bite,glow:'#ff3c20'},Spyro:{paint:hoard,glow:'#c864ff'}}
export function stamp(g,world,x,y,size){let theme=themes[world?.franchise];if(!theme)return
 g.save();g.translate(x,y);g.scale(size/128,size/128);let glow=g.createRadialGradient(0,0,9,0,0,64);glow.addColorStop(0,theme.glow);glow.addColorStop(.62,theme.glow+'be');glow.addColorStop(1,theme.glow+'00');g.fillStyle=glow;g.fillRect(-64,-64,128,128);theme.paint(g);g.restore()}
export function crest(world,size,extra=''){
 let key=world?.franchise,theme=themes[key];if(!theme)return null
 let data=cache[key];if(!data){data=cache[key]={wait:[]};let c=new OffscreenCanvas(384,384);stamp(c.getContext('2d'),world,192,192,384);c.convertToBlob().then(blob=>{data.url=URL.createObjectURL(blob);for(let [o,css] of data.wait)if(o.style!==undefined)o.style=css+`background:center / contain no-repeat url("${data.url}");`;data.wait=[]})}
 let css=`pointer-events:none;position:absolute;width:${size}px;height:${size}px;left:50%;transform:translateX(-50%);${extra}`
 let node=spawn({style:css+(data.url?`background:center / contain no-repeat url("${data.url}");`:'')});if(!data.url)data.wait.push([node,css]);return node
}
let pins=new Map()
export function pinsNear(p,enabled){let a=p.at
 for(let m of LevelManager.missions){if(!m.start)continue
  let [sp,x,z]=m.start,b=pins.get(m.id)
  if(!enabled||sp!==a.space||Math.hypot(a.x-x,a.z-z)>60){if(b){destroy(b);pins.delete(m.id)}continue}
  if(!b){let w=worlds.find(q=>q.space===sp),art=crest(w,132,'top:51px;animation:gleam 2.3s ease-in-out infinite alternate;@keyframes gleam{from{opacity:.78;transform:translate(-50%,0)}to{opacity:1;transform:translate(-50%,6px)}}')
   b=spawn({at:[sp,x,2.69,z],style:'height:188px;pointer-events:none;',children:[spawn({text:'★   '+(m.id===1?m.name.toUpperCase():m.name),style:`white-space:nowrap;${smokedPanel}color:#dff5ff;font:bold 28px Arial;padding:9px 16px;border-radius:5px;border-bottom:4px solid ${themes[w?.franchise]?.glow||'#ffcf61'};`}),...(art?[art]:[])]});pins.set(m.id,b)
  }
 }
}
