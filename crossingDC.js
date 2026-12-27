import {sound} from './heroMix'
import {raycast} from 'lib/ray'
import {carStrike} from './impactDC'
const {abs,sin,cos,min,max,hypot:H}=Math
export function sweepDC(car,x,z,r,v,u,def){let loss=carStrike(car,x,z,r,v,u,def),s=sin(r),c=cos(r),speed=H(v,u)
 if(speed<.7)return loss
 for(let t of near(car,def.l+4,'dcForm')){if(!t.walker||t.fallDC)continue;let a=t.at,dx=a.x-x,dz=a.z-z,side=dx*c-dz*s,along=-dx*s-dz*c,sign=side<0?-1:1
 if(abs(side)>def.w+.33||abs(along)>def.l+.29||abs(a.y-car.at.y)>1.84)continue
 let f=.52*min(27,speed)/speed,fling=sign*min(4,.8+.16*speed);t.passable=true;t.fallDC={x:f*(u*c-v*s)+fling*c,z:f*(-v*c-u*s)-fling*s,y:min(5.3,speed*.35+.92),born:time.now,sign,ground:6.19,rest:min(15,2.1+speed*.38),roll:0}
 car.shock=min(.62,.034*speed);loss*=.947;sound('cdn/sfx-heavy-body-thud-on-dirt.mp3',t,{gain:min(.93,speed*.079),rate:1.16-min(.38,speed*.022)})}
 return loss}
export function fallDC(t,now,horizontal,origin){let f=t.fallDC,dt=min(.066,max(0,now-(f.prev??now))),a=t.at,r=t.rotation;f.prev=now;let speed=H(f.x,f.z),d=now-f.born
 if(speed>.12){let h=raycast([21,a.x,a.y+.61,a.z],[f.x/speed,0,f.z/speed],dt*speed+.31,q=>q===t||q.walker||q.player||q.motorArt!==undefined);if(h){f.x*=-.19;f.z*=-.19}else{a.x+=f.x*dt;a.z+=f.z*dt}}
 let hit=raycast([21,a.x,6.65,a.z],[0,-1,0],1.12,q=>q===t||q.walker||q.player||q.motorArt!==undefined);if(hit)f.ground=hit.y
 f.roll=min(1,f.roll+dt*2.67);let stand=max(0,min(1,(d-f.rest)*1.8)),lean=f.roll*(1-stand);r.z=f.sign*lean*1.55;r.x=.26*sin(d*6)*lean*Math.exp(-d*.88);r.y+=dt*speed*.32
 a.y+=(f.y-=dt*17.8)*dt;let floor=f.ground+.31*lean,grip=a.y<=floor?6.4:.72;if(a.y<=floor){a.y=floor;f.y=f.y< -1?-f.y*.22:0}f.x*=Math.exp(-dt*grip);f.z*=Math.exp(-dt*grip)
 if(stand>=1){t.diff=(horizontal?a.x:a.z)-origin+60-now*t.rate;t.fallDC=null;t.passable=false;t.rejoin=true;r.x=r.z=0}}
