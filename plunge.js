import {diveCut} from './ferocity'
import {sweepVU,contactVU} from './rideContact'
import {sound} from './heroMix'
import {foes,realmHit} from './realm'
import {damageCrate,damageShark} from './umRate'
import {raycast} from 'lib/ray'
import {scatter} from './fracture'
// radius, strength, descent speed, forward travel speed, turns, hue
const kits=[
 [3,53,23,3,0,52], // baton drop
 [3.6,72,26,2,0,82], // harpoon lunge
 [5,75,32,1,1,37], // flaming headbash
 [5,68,38,5,0,215], // web snare
 [8,84,49,2,0,195], // repulsor
 [7,95,45,0,0,147], // doom seal
 [6,86,32,0,0,24], // optic burst
 [5,95,37,4,1,254], // shield
 [4,90,35,3,1,19], // crossed blades
 [5,85,36,4,0,85], // crescent
 [4.5,95,33,9,0,44], // shoulder charge
 [9,115,52,0,0,49], // bunker buster
 null,[10,120,53,2,0,221], // thunder
 [5,78,39,6,1,350], // spinning heel
 [7,88,41,7,0,112], // pumpkin bomb
 [6,91,43,3,0,298], // tendrils
 [4,108,31,2,0,28], // executioner
 [4,82,34,3,0,183],[3.6,72,38,0,0,64],[4.4,89,42,6,0,46]] // Diamond Drop, tuning pick
const {sin,cos,hypot,min,max,PI}=Math
function mark(p,d,land){if(d.id===20)return diveCut(p,d.yaw,land);let a=p.at,h=d.id,r=land?kits[h][0]:.52,y=a.y-(land?p.size.y*.5-.08:0)
 spawn({strikeRing:land?h+1:0,at:[a.space,a.x,y,a.z],size:[r,r,r],rotation:[0,d.yaw,0],color:[.82,.18,kits[h][5]],passable:true,ends:time.now+(land?.36:.13)})}
export function descend(p,m){let d=p.plunge,h=p.voyage.hero;if(!d)return
 if(d.id!==h||d.space!==p.at.space||m.swims||p.voyage.seat){p.plunge=null;return}
 let t=time.now,u=t-d.start,k=kits[h],f=min(1,u/.34),r=d.yaw
 m.vy=u<.085?2:-k[2];m.x=-sin(r)*k[3]*max(0,1-u*2);m.z=-cos(r)*k[3]*max(0,1-u*2)
 p.rotation.y=r+2*PI*f*k[4];p.faceAimUntil=0
 if(t>d.next){d.next=t+.042;mark(p,d,false)}
 let v=p.voyage,j=[null,null,null,null,null,null,null,null,null,p.luna,p.grid,p.steel,null,p.storm][h]
 if(j){j.yaw=r;j.combo=2;j.duration=.57;j.swing=t+.51-.27*f;j.contact=0;j.fly=false}
 if(h===17){v.jCombo=2;v.jSwing=t+.6-.31*f}
 if(h===16){v.vnCombo=2;v.vnHit=t+.42-.21*f}
 if(h===8&&p.merc){p.merc.combo=2;p.merc.slash=t+.36-.2*f}
 if(h===3||h===14){v.spPose=h===14?15:16;v.spPhase=.25+.45*f;v.spPitch=-.6;p.spBusyUntil=t+.09}
 if(h===4||h===5){v.hover=false;v.jet=0;if(p.armor)p.armor.slam=true}
 if(h===15)v.gobFly=true
 if(h===2&&p.fireState){p.fireState.combo=0;p.fireState.end=t+.26}
}
export function plunge(p,input,boxes,fish,remove){let v=p.voyage,h=v.hero,a=p.at,m=p.motion.move,t=time.now,d=p.plunge
 if(d&&(d.id!==h||d.space!==a.space||v.seat||p.fallState||m.swims)){p.plunge=d=null}
 if(h===20&&p.feral?.hot>t)return false
 if(h===19&&p.peak?.cook||h===12||v.seat||p.fallState||m.swims)return false
 if(!d){if(!input.fight||input.ultimate||!m.airborne||p.at.parent!=null||p.diveCool>t)return false
 if(h===18){let j=p.craft??={};if(j.burst)return false
 j.fly=false;j.draw=j.release=j.buffer=j.end=j.hit=j.emEnd=j.toss=0}
 if(h===20){let j=p.feral??={};j.end=j.hit=j.queue=j.run=j.leap=j.hold=j.idleEnd=j.emEnd=0;j.blades=t+5}
 if(h===19&&p.peak){p.peak.wall=false;p.peak.hit=p.peak.end=0}
 p.closeLink=null;p.strikeYaw=undefined
 d=p.plunge={start:t,space:a.space,id:h,yaw:mainCamera.rotation.y,next:0}
 sound('cdn/sfx-metal-disc-fast-whoosh.mp3',p,{gain:.63,rate:44/kits[h][2]})
 }
 if(m.airborne)return true
 p.plunge=null;p.diveCool=t+.32;p.impactTime=t-.08
 if(h===18){let j=p.craft??={};j.dropEnd=t+.29;j.chips=true
 sound('cdn/sfx-sharp-metallic-impact-ping-and-ring.mp3',p,{rate:1.65,gain:.3})}
 if(h===19&&p.peak){p.peak.land=t+.32;p.peak.chips=true}
 if(h===15)v.gobFly=false
 if(h===3||h===14){v.spPose=0;if(p.silkKit)p.silkKit.pose=0}
 if((h===4||h===5)&&p.armor)p.armor.slam=p.armor.wave=false
 const [radius,base]=kits[h],power=h===20&&p.feral?.surge>t?base*1.35:base;sweepVU(p,a,radius,power);mark(p,d,true)
 sound(h===13?'cdn/sfx-thunder-rolling-through-a-stone-temple.mp3':h===6||h===4?'cdn/sfx-punchy-sci-fi-energy-cannon-blast-sharp-crack-low-thump.mp3':h===8||h===17||h===9?'cdn/sfx-heavy-swing-whoosh-thud.mp3':h===11||h===7||h===10?'cdn/sfx-heavy-metal-ground-slam.mp3':'cdn/sfx-heavy-body-thud-on-dirt.mp3',p,{rate:min(1.35,6/radius),gain:.92})
 spawn({at:[a.space,a.x,a.y-p.size.y*.5+.1,a.z],passable:true,'fx/emit':{dust:radius*4,out:radius,lasts:.37,fire:h===2||h===15?23:0},ends:t+.15})
 let list=a.space===7||a.space===4||a.space===21&&!p.voyage.story&&p.voyage.destination===10?foes():boxes.map(b=>b.t);if(fish)list=[...list,fish]
 for(let o of list){let b=o?.at;if(!b||o.valeDead||a.space!==b.space)continue
 let x=b.x-a.x,z=b.z-a.z,l=hypot(x,z)||.01
 if(l>radius||Math.abs(b.y-a.y)>3||raycast([a.space,a.x,a.y,a.z],[x/l,0,z/l],max(.01,l-(h===20?.88:.5)),p))continue
 let n=l>radius*.72?Math.round(power*.7):power
 if(o===fish){damageShark(v,max(0,v.boss-n/6),false);o.white.pain=1}
 else if(o.jewel!==undefined){realmHit(p,b.x,b.y,b.z,2,n,true,false,h===2||h===15,o);if(o.at&&!o.valeDead){if(h===3||h===16)o.silkStop=t+1.6;else o.stung=t+.55;if(h===19)o.silkAir={start:t,span:.59,height:1.55}}}
 else{let box=boxes.find(s=>s.t===o);if(box&&damageCrate(v,box,n,false)<=0){scatter(b.x,b.y,b.z,x/l,z/l,8);remove(o);box.t=null;box.resp=12}}
 }
 ;;return true
}
