import {foes} from './realm'
import {raycast} from 'lib/ray'
const {sin,cos,atan2,hypot,abs,min,max}=Math
export function guide(p,input){
 const a=p.at,m=p.motion.move,t=time.now,v=p.voyage,c=mainCamera,r=c.rotation.y
 p.strikeYaw=undefined
 if(input.trick||input.fire||input.ultimate||v.seat||m.swims||p.fallState||p.at.parent||v.hover||v.hero===15&&v.gobFly||p.weaving||p.closeLink?.hero!==v.hero&&p.closeLink){p.closeLink=null;return}
 let link=p.closeLink
 if(input.fight&&!link?.waiting){
  const stick=p.walk.move,x=stick.right,z=stick.forward,steer=hypot(x,z)>.32,yaw=steer?r-atan2(x,z):r,reach=c.eye?.meleeReach?.value||3.8
  let best=Infinity,target=null,distance=0
  for(let o of foes()){
   let b=o.at;if(!b||b.space!==a.space||o.valeDead||o.baggedUntil>t||abs(b.y+.9-a.y)>1.35)continue
   let dx=b.x-a.x,dz=b.z-a.z,d=hypot(dx,dz);if(d>reach||d<.1)continue
   let dot=-(sin(yaw)*dx+cos(yaw)*dz)/d
   if(steer&&dot<-.25&&d>1.9)continue
   let score=d+(1-dot)*(steer?3.4:1.18)-(o.valeWind>t?.65:0)-(link?.target===o&&link.end>t?.32:0)
   if(score>=best||raycast([a.space,a.x,a.y,a.z],[dx/d,0,dz/d],max(.05,d-.28),p))continue
   best=score;target=o;distance=d
  }
  if(target){
   let step=m.airborne?0:min(1.8,max(0,distance-1.55)),delay=step/12
   if(step>.05){let k=step/distance,b=target.at;if(!raycast([a.space,a.x+(b.x-a.x)*k,a.y,a.z+(b.z-a.z)*k],[0,-1,0],p.size.y*.5+.5,p))delay=0}
   link=p.closeLink={hero:v.hero,target,start:t,from:p.rotation.y,fire:t+delay,end:t+delay+.4,waiting:true}
  }else p.closeLink=link=null
 }
 if(!link||link.end<t){p.closeLink=null;return}
 const b=link.target.at
 if(!b||link.target.valeDead){if(link.waiting)input.fight=true;p.closeLink=null;return}
 const angle=atan2(a.x-b.x,a.z-b.z),turn=angle-link.from
 link.angle=p.strikeYaw=angle
 const f=min(1,(t-link.start+.015)/.115);link.face=link.from+atan2(sin(turn),cos(turn))*f*(2-f)
 if(link.waiting){input.fight=t>=link.fire;if(input.fight)link.waiting=false}
}
export function footwork(p,dt){let l=p.closeLink,m=p.motion.move
 if(!l?.waiting||!l.target.at||m.airborne||l.fire<=time.now||dt<=0)return
 let d=hypot(p.at.x-l.target.at.x,p.at.z-l.target.at.z),speed=min(13,max(0,d-1.45)/max(dt,l.fire-time.now))
 const prior=[m.x,m.z];m.x=-sin(l.angle)*speed;m.z=-cos(l.angle)*speed;return prior
}
