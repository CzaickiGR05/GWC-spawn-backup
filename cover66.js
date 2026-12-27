// Two exposures on the same miniature soundstage behind the archive.
import {knight} from './knight'
import {makeJaws,poseJaws,dropJaws} from './jaws66'
export const film66=l=>l?.leadCharacterId===32&&l.releaseYear===1966
const cases=[{},{}]
let stage,armed=false
function build(){
 const hero=knight([66,800,20,800],Math.PI-.21,{slot:6});hero.actor=true
 const b=hero.bits
 b[0].rotation=[0,0,.09];b[1].rotation=[-.33,-.38,0];b[2].size=[1,1,1]
 // screen left, reach for the ladder
 b[13].rotation=[2.91,0,.16];b[14].rotation=[.29,0,0]
 b[3].rotation=[.76,0,-.91];b[4].rotation=[1.46,0,0]
 b[11].rotation=[.18,0,-.23];b[12].rotation=[-.1,0,0]
 b[21].rotation=[1.03,0,.18];b[22].rotation=[-1.53,0,0]
 b[23].rotation=[-.64,.77,0]
 const ladder=[]
 for(let i=-4;i<6;i++)ladder.push(spawn({bell66:3,passable:true,at:[66,799.38,22.21-i*.325,800.10]}))
 const fish=makeJaws();poseJaws(fish,802.30,17.94,799.52,1.83,.81,0,.25,.95)
 return {fish,hero,ladder,n:0,frame:0}
}
function clear(){
 const {fish,hero,ladder}=stage
 for(const b of [...hero.bits,hero,...ladder])destroy(b)
 dropJaws(fish);if(stage.owner?.caseCam===stage.cam)stage.owner.caseCam=stage.prev;stage=null
}
function develop(im,c,w,h){
 const plate=new OffscreenCanvas(w,h),g=plate.getContext('2d'),s=Math.min(im.width/w,im.height/h)
 g.drawImage(im,(im.width-w*s)/2,(im.height-h*s)/2,w*s,h*s,0,0,w,h);im.close()
 // Do not commit an exposure before the model pipelines have warmed up.
 const strip=g.getImageData(Math.floor(w*.24),Math.floor(h*.25),Math.floor(w*.5),Math.floor(h*.6)).data
 let ink=0,gold=0
 for(let i=0;i<strip.length;i+=12){if(strip[i]<80&&strip[i+1]<80&&strip[i+2]<104)ink++;if(strip[i]>150&&strip[i+1]>111&&strip[i+2]<strip[i]*.65)gold++}
 if(ink<85||gold<8){if((c.misses=(c.misses||0)+1)>14)c.nodes=[];return}
 const wash=g.createLinearGradient(0,0,0,h);wash.addColorStop(0,'#0073da99');wash.addColorStop(.45,'#36a8ff00');wash.addColorStop(.78,'#00297600');wash.addColorStop(1,'#020b36bf');g.fillStyle=wash;g.fillRect(0,0,w,h)
 if(h>w){
  g.translate(300,118);g.rotate(-.093);g.scale(.91,1.35);g.font='900 124px Arial';g.textAlign='center';g.lineJoin='round'
  for(let y=13;y>=0;y-=2){g.strokeStyle='#101433';g.lineWidth=18;g.strokeText('BATMAN',0,39+y,570);g.fillStyle='#e8442d';g.fillText('BATMAN',0,39+y,570)}
  g.fillStyle='#ffe642';g.fillText('BATMAN',0,39,570)
  g.resetTransform();g.font='bold 25px Arial';g.textAlign='center';g.fillStyle='#fff6db';g.fillText('A D A M   W E S T     ★     B U R T   W A R D',300,861)
 }
 return plate.convertToBlob().then(file=>{c.src=URL.createObjectURL(file)})
}
function tick(){
 if(!stage&&!cases[0].nodes?.length&&!cases[1].nodes?.length)return
 const wants=cases.map(c=>{if(c.nodes)c.nodes=c.nodes.filter(n=>n.b.style!==undefined);if(c.src&&c.nodes?.length){for(let n of c.nodes)n.b.style=n.style+image(c);c.nodes=[]}return c.nodes?.length})
 if(!stage&&!wants.some(Boolean))return
 const cam=mainCamera
 if(!cam||cam.eye?.own?.voyage?.mode!==6||cam.eye.own.leadLens||!wants.some(Boolean)){if(stage)clear();return}
 if(!stage)stage=build()
 const i=wants[0]?0:1,c=cases[i],w=i?900:600,h=i?490:900
 if(stage.i!==i){stage.frame=0;stage.i=i}
 const height=(i?2.94:3.65)*Math.max(1,w/h*canvas.height/canvas.width)
  const player=cam.eye.own
 if(!stage.owner){stage.owner=player;stage.prev=player.caseCam;stage.cam={}}
 stage.cam.at=[66,800.24,i?20.84:20.97,807];stage.cam.r=[0,0,-.14];stage.cam.f=2*Math.atan(height/14);player.caseCam=stage.cam
 if(cam.at.space!==66){if((stage.wait=(stage.wait||0)+1)>30)clear();return}
 if(c.pending||++stage.frame<(stage.n?8:32))return
 stage.frame=0;stage.n++;c.pending=true
 createImageBitmap(canvas,{hud:false}).then(im=>develop(im,c,w,h)).catch(()=>{c.nodes=[]}).finally(()=>{c.pending=false})
}
const image=c=>`background:url("${c.src}") center/cover no-repeat;`
export function print66(style,i){
 const c=cases[i],b=spawn({style:style+(c.src?image(c):'background:linear-gradient(155deg,#1b77b9,#72d8fa 60%,#11427c);')})
 if(!c.src){if(!c.nodes?.length)c.misses=0;(c.nodes??=[]).push({b,style});if(!armed){armed=true;on('frame',tick)}}
 return b
}
