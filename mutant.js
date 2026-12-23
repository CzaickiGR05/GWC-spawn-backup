import {strain} from './session20'
import {sound,effort} from './heroMix'
import {raycast} from 'lib/ray'
import {scents} from './wildSense'
const {min,max,hypot,sin,cos}=Math
const snikt='cdn/sfx-three-spring-loaded-steel-blades-snikt-metallic-quick-slice-ring.mp3',close='cdn/sfx-short-mechanical-blade-slide-shut-clack.mp3',knit='cdn/sfx-soft-organic-tendons-knitting-wet-leather-creaking-brief.mp3',scrape='cdn/sfx-steel-blades-scraping-across-stone-short.mp3'
// Healing rate in HP/s is my pick. Only damaging blows reset the delay.
export function mutation(p,dt){
 let v=p.voyage,j=p.feral??={},t=time.now,m=p.motion.move,a=p.at,alive=v.hp>0,on=v.mode===3&&alive&&!p.crossing&&!p.showroom&&!p.fittingRoom
 scents(p,on&&!v.seat&&j.surge>t)
 if(!on){if(!alive)p.feral=null;return}
 if(v.hp<(j.hp??100)-.001){j.after=t+3.5;j.partial=0}
 j.healing=v.hp<100&&(j.surge>t||!(j.after>t))
 if(j.healing){
  j.partial=(j.partial||0)+dt*(j.surge>t?16:8)
  if(j.partial>=1){v.hp=min(100,v.hp+Math.floor(j.partial));j.partial%=1}
  if(!v.seat&&!(j.steam>t)){
   j.steam=t+.31
   spawn({at:[a.space,a.x+.18*sin(t*15),a.y+.23,a.z+.14*cos(t*9)],passable:true,ends:t+.105,'fx/emit':{mist:.23,out:.07,push:[0,.51,0],lasts:.26}})
   if(!(j.knit>t)){j.knit=t+1.52;sound(knit,p,{gain:.17,rate:.91+.15*sin(t)})}
  }
 }
 j.hp=v.hp
 let busy=v.seat||p.fallState||p.plunge||m.airborne||m.swims||p.shoulder||j.emEnd>t||j.surge>t||j.hot>t||j.end>t||j.leap>t||v.hit>.05||hypot(m.x,m.z)>.2
 if(busy){j.rest=0;j.idleEnd=0}else if((j.rest=(j.rest||0)+dt)>9){j.rest=0;j.idle=(j.idle||0)%3+1;j.idleEnd=t+2;if(j.idle===1)j.blades=t+2.12}
 if(!v.seat&&m.swims&&!(j.breath>t)){j.breath=t+4.5;effort(strain[0],p,{gain:.58})}
 if(j.idleEnd>t&&j.lastIdle!==j.idleEnd){j.lastIdle=j.idleEnd;if(j.idle!==1)effort(strain[j.idle===2?2:1],p,{gain:.56})}
 if(v.seat)j.blades=0
 const drawn=!v.seat&&(j.blades>t||j.surge>t||j.hot>t||j.grip>t||p.plunge!=null)
 if(drawn&&!j.out)sound(snikt,p,{gain:.75})
 if(!drawn&&j.out)sound(close,p,{gain:.4})
 j.out=drawn
}
// Catch a real short lip in front of the capsule, never a player or car.
export function hookLedge(p,m,forward){
 const j=p.feral,t=time.now,a=p.at
 if(!j||j.leap>t||p.plunge||m.swims||p.fallState||j.hot>t)return
 if(j.grip>t){let u=j.grip-t;m.x=j.mx*(u>.15?.55:5.4);m.z=j.mz*(u>.15?.55:5.4);m.vy=u>.15?5.8:1.2;return}
 if(forward<.48||!m.airborne||m.vy>5||m.vy< -12||j.retry>t)return
 let r=mainCamera.rotation.y,x=-sin(r),z=-cos(r),o=raycast([a.space,a.x,a.y-.42,a.z],[x,0,z],.78,p)
 if(!o||Math.abs(o.ny)>.35||o.thing?.player||o.thing?.motorArt!=null)return
 let h=raycast([a.space,a.x+x*(o.distance+.21),a.y+.69,a.z+z*(o.distance+.21)],[0,-1,0],1.21,p)
 if(!h||h.ny<.6||raycast([a.space,a.x,a.y+.74,a.z],[x,0,z],1,p))return
 j.mx=x;j.mz=z;j.grip=t+.25+max(0,.69-h.distance+.33)*.17;j.retry=t+.75;j.blades=t+1.2;p.rotation.y=r;m.vy=6
 sound(scrape,p,{gain:.48});spawn({at:[a.space,a.x+x*o.distance,a.y+.69-h.distance,a.z+z*o.distance],ends:t+.13,passable:true,color:[.9,.16,69],'fx/emit':{glow:6,out:1.35,push:[-x,1,-z],lasts:.24}})
}
