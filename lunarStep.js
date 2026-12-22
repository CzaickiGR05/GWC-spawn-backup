import {sound} from 'lib/sound'
import {raycast} from 'lib/ray'
const {sin,cos,exp,hypot,sqrt,min,max}=Math
export function stalk(p,m,dt,x,z,jump,yaw){
 const a=p.at,pro=p.voyage.hero===10,j=pro?p.grid||(p.grid={}):p.luna||(p.luna={}),v=p.voyage,t=time.now,held=p.walk.jump.held||p.touchWing,ult=j.ult>t,dash=j.dash>t
 const s=sin(yaw),c=cos(yaw),u=x*c-z*s,w=-x*s-z*c,len=hypot(u,w),d=len?[u/len,0,w/len]:[-s,0,-c]
 if(!m.airborne||m.swims){j.lip=t;j.used=false;j.startAir=t}
 if(jump&&!ult)j.request=t+.15
 if(j.request>t&&j.lip>t-.11&&!m.swims){m.vy=pro?10.4:8.45;j.request=j.lip=0;j.startAir=t}
 if((held||j.request>t)&&!ult&&!m.swims&&len>.18&&!j.used){
  const ray=(y,l)=>raycast([a.space,a.x,a.y+y,a.z],d,l,p)
  let h=ray(-.47,1.04)||ray(.27,.95)||ray(.84,.79)
  if(h){let r=h.distance+.38,edge=raycast([a.space,a.x+r*d[0],a.y+1.61,a.z+r*d[2]],[0,-1,0],2.35,p)
   if(edge&&edge.ny>.66){let rise=edge.y-a.y+.9
    if(rise>.36&&!ray(rise-.73,r+.2)&&!ray(rise+.68,r+.2)&&!raycast([a.space,a.x,a.y+.78,a.z],[0,1,0],rise+.32,p)){
     m.vy=sqrt(40*(rise+.28));j.over=d;j.vault=t+.58;j.used=true;j.request=0
     sound('cdn/sfx-heavy-canvas-flap.mp3',p,{gain:.47,rate:1.25})
    }
   }
  }
 }
 let glide=!pro&&!!(m.airborne&&!m.swims&&held&&!ult&&!dash&&!(j.vault>t)&&!(j.swing>t)&&m.vy<2.1)
 if(glide&&!j.glide)sound('cdn/sfx-heavy-canvas-flap.mp3',p,{gain:.66,rate:.8})
 j.glide=glide
 let pace=m.swims?4.3:p.shoulder?3.65:pro?10.5:glide?14.7:v.spDodge.held?10.4:6.9,g=1-exp(-dt*(glide?4.6:m.airborne?7:13))
 m.x+=((glide&&!len?-s:u)*pace-m.x)*g;m.z+=((glide&&!len?-c:w)*pace-m.z)*g
 if(glide)m.vy+=(-1.73-m.vy)*(1-exp(-dt*11))+9.81*dt
 else if(m.airborne)m.vy-=10*dt
 if(j.vault>t&&j.over){m.step=.48;m.x=j.over[0]*5.45;m.z=j.over[2]*5.45}
 if(ult){m.x=m.z=0;if(m.airborne)m.vy=9.81*dt}
 else if(dash||j.drive>t){let speed=dash?22:9;m.x=-sin(j.yaw)*speed;m.z=-cos(j.yaw)*speed;if(dash&&m.airborne)m.vy=9.81*dt}
 if(!m.airborne&&j.hard>t){if(pro)sound("cdn/sfx-heavy-armor-ground-impact.mp3",p);j.land=t+.29;j.hard=0}
 if(m.vy< -8)j.hard=t+.22
 if(dash||j.swing>t||ult||p.shoulder||j.aim>t||glide){p.rotation.y=dash||ult||j.swing>t?j.yaw:yaw;p.faceAimUntil=t+.1}
}
