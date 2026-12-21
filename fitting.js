// A long lens keeps the head-on turntable and the small off-axis portrait camera aligned.
// The latter is a separate rig behind the opaque collection panel, photographed without the HUD.
import {rigs} from './actors'
import {animate} from './wings'
import {costume} from './outfits'
import {pose} from 'lib/motion'
export const schema='bool',local=true
const cache=new Map(),pending=new Set()
const stock=['cdn/value.fedda4375c94c03efda084e567954b6acdba051b7a444132f547b4605793ce01.webp','cdn/value.5140b201d7dc5bf455ff32b56f536396de7b9b62d45ffcf7e708ba417da850f4.webp','cdn/value.251decf6eaae9cbcca050d53e9cce2d6f2ad66506a2844951e4044fd9259eace.webp']
// Same turntable lens, .94 inspection and +.29 yaw, cropped 448 × 384 from the 3D stage.
const proofs={
 "brody_default": "cdn/value.a42a224c9c4b05dc677a2556e2cf67b2e474277e3dc0fe1c20cbbac7ba2a27ed.webp",
 "brody_beach": "cdn/value.402bb745770f8f9da129a63396244388b7a7d4ec90600ceb9f98c6e2bb4b0cb7.webp",
 "brody_raft": "cdn/value.28a3dcb05eb1e35bc04cec9a88da92642f707949e7b8080ba5ac9f3bead9d2a0.webp",
 "brody_patrol": "cdn/value.1a8b95e82c4852a0aa42d2a7e9e9d4aeec3f5b6eb842b61af929fb0be008a8d5.webp",
 "brody_summer": "cdn/value.9b633c0ec884f86d3adb501ef7f2a39b1cd1be368a6cbe9877c6913ebacc9515.webp"
}
export function bust(i,s){return s.thumbnailAsset||proofs[s.id]||cache.get(s)||(s.isDefault?stock[i]:null)}
function locate(x,y,k){let d=canvas.height*k/(2*Math.tan(.155)),dy=(y-canvas.height/2)*k
 return [(x-canvas.width/2)*k,50-Math.sin(.112)*d-Math.cos(.112)*dy,-Math.cos(.112)*d+Math.sin(.112)*dy]}
function drop(actor){if(!actor)return;if(actor.mount){destroy(actor.mount);actor.mount=null}let b=actor.performer;if(b){for(let o of b.bits||[])destroy(o);destroy(b);actor.performer=null}}
function model(slot,i,skin,point,height,turn){
 if(slot.previewSkin!==skin){drop(slot);slot.previewSkin=skin}
 let [x,y,z]=point,base=y-height
 if(i===2){Object.assign(slot,{at:{x,y:base+.9,z},size:{y:1.8},rotation:{y:turn},motion:{move:{x:0,z:0}},walk:{move:{right:0}},voyage:{hero:2,hit:0},restStart:time.now});animate(slot)}
 else {let r=rigs[i],center=base+r.height/2
 if(!slot.mount)slot.mount=spawn({fitting:true,passable:true,at:[5,x,base,z],rotation:[0,turn,0]})
 slot.mount.at=[5,x,base,z];slot.mount.rotation.y=turn
 if(!slot.performer)slot.performer=spawn({brine:!!skin.visualOverride?.drenched,fitting:true,passable:true,at:[slot.mount,0,r.height/2,0],avatar:{grounded:true,sheltered:true,person:costume(rigs,i,skin)},rotation:[0,0,0],size:[r.width,r.height,r.width]})
 let b=slot.performer;b.avatar.grounded=true
 pose(b,'chest',-.017+.013*Math.sin(time.now*2),.036,0,.56);pose(b,'head',-.024,.06*Math.sin(time.now*.74),.016,.62)
 }
 return [5,x,base,z]
}
export function cleanup(s){drop(s.actor);drop(s.photo);if(s.disc)destroy(s.disc);if(s.cyclo)destroy(s.cyclo);s.closed=true}
function shoot(s,skin,x,y,l){pending.add(skin);let W=canvas.width,H=canvas.height
 createImageBitmap(canvas,{hud:false}).then(im=>{
 const sheet=new OffscreenCanvas(384,336),ctx=sheet.getContext('2d');let sx=im.width/W,sy=im.height/H
 ctx.drawImage(im,(x-l*.5)*sx,(y-l*.4375)*sy,l*sx,l*.875*sy,0,0,384,336);im.close();return sheet.convertToBlob({type:'image/webp',quality:.94})
 }).then(file=>{if(!s.closed&&file?.size){cache.set(skin,URL.createObjectURL(file));s.refresh=true}else s.failed.add(skin)}).catch(()=>{s.failed.add(skin)}).finally(()=>pending.delete(skin))
}
export function spin(s,dt){
 if(!s.cyclo)s.cyclo=spawn({studioWall:true,passable:true,at:[5,0,22,-240],size:[520,164,.1]})
 let {cx,cy,sw,sh,bx,by,bw}=s.layout,i=s.i,dragon=i===2,z=s.zoom
 let k=Math.max((dragon?1.83:2.32)/sh,(dragon?2.52:1.37)/sw)*(1-z)+Math.max((dragon?.93:.68)/sh,(dragon?1.12:.72)/sw)*z
 let focus=(dragon?.69:.98)+z*(dragon?.19:.50),pos=locate(cx,cy,k)
 if(dragon){pos[0]+=Math.sin(s.angle)*z*.46;pos[2]+=Math.cos(s.angle)*z*.46}
 s.cameraAt=[5,-pos[0],50-pos[1]+60,-pos[2]]
 s.cameraAt[2]+=focus;let at=model(s.actor,i,s.skin,[0,60+focus,0],focus,s.angle),r=dragon?2.53:1.94
 if(!s.disc)s.disc=spawn({plinth:true,at,size:[r,r,r],passable:true});s.disc.at=at
 if(!s.photo)s.photo={}
 let next=s.queue[0]
 if(next){
 if(bust(i,next)||s.failed.has(next)){s.queue.shift();drop(s.photo);s.age=0;return}
 let spot=locate(bx,by,(dragon?1.19:.65)/bw),yaw=Math.PI+Math.atan2(spot[0],-spot[2])-.19
 if(dragon){spot[0]+=Math.sin(yaw)*.44;spot[2]+=Math.cos(yaw)*.44}
 model(s.photo,i,next,[spot[0]-pos[0],spot[1]-pos[1]+60+focus,spot[2]-pos[2]],dragon?.885:rigs[i].height-.235,yaw)
 s.age=(s.age||0)+dt
 if(s.age>.53&&!pending.has(next)&&mainCamera.at.space===5)shoot(s,next,bx,by,bw)
 }
}
