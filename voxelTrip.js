import {promptKey,cueGlass as actionGlass} from './interactGlass'
import {hearths,populate,resident,market,useStation} from './market'
import {cueGlass,keyGlass} from './interactGlass'
import {structures} from './blocks'
import {sites,ground,zone} from './overworld'
export const schema='bool',local=true
let noiseBed,windLevel,windFilter
let items=[],last=-1,banner,until=0,hum,ctx,vol
function add(at,data){let o=spawn({voxelTrip:true,at,...data});items.push(o);return o}
export function step(dt){let p=mainCamera?.eye?.own,v=p?.voyage,a=v?.seat?.at||p?.deck?.boat?.at||p?.at;if(!v?.inGame||a?.space!==10){if(items.length){for(let o of items)destroy(o);items=[];last=-1;if(banner)destroy(banner);banner=null;for(let node of [vol,windLevel])if(node){node.gain.cancelScheduledValues(ctx.currentTime);node.gain.value=0}}return}
// Reconcile the actual island, not flags left behind by a live edit.
if(!items.length||!(items.auditAt>time.now)){
 if(!items.length&&p.at.x===42&&p.at.z===62)mainCamera.eye.look.tilt=.22
 const tiles=[],villagers=[],gardenTiles=[];let sea
 items=[]
 for(let o of having('voxelTrip','at')){
  if(o.at.space!==10)continue
  if(o.quarry!==undefined){if(tiles[o.quarry]){destroy(o);continue}tiles[o.quarry]=o}
  else if(o.water?.body){if(sea){destroy(o);continue}sea=o}
  else if(o.eyeblossom!==undefined){if(gardenTiles[o.eyeblossom]){destroy(o);continue}gardenTiles[o.eyeblossom]=o}
  else if(o.trader||o.route) villagers.push(o)
  items.push(o)
 }
 for(let id=0;id<768;id++)if(!tiles[id])add([10,id%16*36-288,0,Math.floor((id%256)/16)*36-288],{quarry:id,passable:false})
 for(let x=11;x<=14;x++)for(let z=5;z<=8;z++){
  let id=x+z*16;if(!gardenTiles[id])add([10,x*36-288,0,z*36-288],{eyeblossom:id,passable:true})
 }
 if(!sea)add([10,0,-41.35,0],{passable:false,color:[.48,.16,255],size:[1800,80,1800],'water/body':{clear:11,waves:[.08,.16]}})
 if(!items.some(o=>o.fieldwork!==undefined))populate(add)
 if(!items.some(o=>o.cottage))hearths(add)
 for(let i=0;i<10;i++){let o=villagers[i]||add([10,0,6,102],{trader:true,rotation:[0,0,0],passable:true});o.route=i+1}
 // Derive light anchors from existing source blocks, not the biome or the player.
 if(!items.some(o=>o.blockLamp))structures((x,y,z,w,h,d,k)=>{
  let lamp=k===21&&h>.2&&h<2&&d<=1.51
  if(k!==12&&k!==20&&!lamp)return
  let portal=k===20,level=portal?9.4:lamp?4.2:6.6
  let o=add([10,x,y+(portal?h*.42:h+.23),z],{passable:true,color:portal?[.75,.165,299]:[.9,.141,lamp?79:52],'light/lamp':{range:portal?7:5.4,intensity:level,castShadow:false}})
  o.blockLamp=level;o.hot=k!==20
 },true)
 items.auditAt=time.now+1
}
let {x,z}=a,r=Math.hypot(x,z),k=zone(x,z),i=sites.findIndex(([,u,w],j)=>Math.hypot(x-u,z-w)<(j===0?66:35));if(r>306){a.x*=1-dt*.14;a.z*=1-dt*.14}
for(let o of items)if(o.hot&&Math.abs(o.at.x-x)<23&&Math.abs(o.at.z-z)<23){let t=time.now*8+o.at.z*.44;o.light.lamp.intensity=o.blockLamp*(1+.076*Math.sin(t)+.053*Math.cos(t*1.62))}
for(let o of items){if(o.route)resident(o);if(o.hinge)market(o,x,z,a.y,dt)}
for(let o of having('voxelTrip'))if(o.spark){o.at.x+=o.spark[0]*dt;o.at.z+=o.spark[2]*dt;o.at.y+=o.spark[1]*dt;o.spark[1]-=dt*11}
let station=useStation(x,a.y,z,v,banner?.press?.pressed)
if(i!==last){last=i;until=time.now+3.2}let gate=Math.hypot(x-137,z-104)<5||Math.hypot(x-210,z-167)<5
if(gate&&(v.use.pressed||banner?.press?.pressed)&&!v.seat){p.at=k===9?[10,135,ground(135,98)+1,98]:[10,210,25,174];p.motion.move.vy=0;page.moment('Beyond the End portal',3,3)}
if(!banner)banner=spawn({press:{},style:'display:none'});banner.style=v.mode===3&&(station||gate||i>=0&&time.now<until)?cueGlass+'top:14%;':'display:none';banner.text=station?station:gate?promptKey(v)+'   /   '+(k===9?'Return to shore':'Enter The End'):i>=0?'MINECRAFT    /    '+sites[i][0]:''
if(!ctx){ctx=new AudioContext();vol=ctx.createGain();vol.gain.value=0;vol.connect(ctx.destination);hum=ctx.createOscillator();hum.connect(vol);hum.start();let buf=ctx.createBuffer(1,44100,22050),samples=buf.getChannelData(0);for(let q=0;q<samples.length;q++)samples[q]=Math.sin(q*6.5123+q*q*.0411);noiseBed=ctx.createBufferSource();noiseBed.buffer=buf;noiseBed.loop=true;windLevel=ctx.createGain();windFilter=ctx.createBiquadFilter();noiseBed.connect(windFilter);windFilter.connect(windLevel);windLevel.connect(ctx.destination);noiseBed.start()}
windFilter.frequency.value=k===5?830+270*Math.sin(time.now):k===8?2300:290;let air=Math.min(1,Math.max(0,(Math.hypot(x-210,z-167)-39)/24));windLevel.gain.setTargetAtTime(air*(k===5?.06:k===8?.038:.012),ctx.currentTime,.15);if(k===7||k===4)hum.frequency.value=k===7?71:92+Math.sin(time.now*11)*12;vol.gain.setTargetAtTime((k===7||k===4)?.018+.009*Math.sin(time.now*2):0,ctx.currentTime,.09);
if([9,13,8,4,5].includes(k)&&Math.random()<dt*32){let o=spawn({trader:false,at:[10,x+Math.random()*28-14,a.y+Math.random()*9,z+Math.random()*28-14],passable:true,size:[.13,.09,.12],color:k===13?[.85,.15,354]:k===9?[.61,.26,312]:k===8?[.8,.2,42]:[.95,0,0],'shape/box':true,ends:time.now+4,voxelTrip:true});o.drift=k===13?-1:.65}for(let o of having('voxelTrip'))if(o.drift){o.at.y+=dt*o.drift;o.at.x+=dt*.52}}
