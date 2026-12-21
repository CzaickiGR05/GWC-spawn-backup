import {bleed} from './spatter'
import {pose,limp,knock} from 'lib/motion'
const {sin,cos,min,max,hypot}=Math
import {sound} from 'lib/sound'
let lastCry=-10
function panic(t,x,z,close){
 let now=time.now,first=!(t.afraid>now)
 t.afraid=max(t.afraid||0,now+6+Math.random()*5);t.threat=[x,z]
 if(first){t.cower=now+.24+Math.random()*.61;t.fled=false;t.startle=now+Math.random()*.18}
 if(close&&now>(t.startledUntil||0)){t.startle=now;t.cower=now+.45;t.startledUntil=now+2.6}
 if(close&&now-lastCry>2.3){lastCry=now;sound('cdn/sfx-short-startled-adult-gasp-of-fear.mp3',t,{gain:.55,rate:.9+.21*Math.random()})}
}
export function alarm(x,z,blast){for(let t of near([1,x,1,z],blast?32:37,'locals')){let d=hypot(t.at.x-x,t.at.z-z);if(t.down)continue
 panic(t,x,z,blast||d<6);if(blast&&d<5)trip(t,x,z)}}
// Compare the visible projectile path with the head, upper body and legs. Cover shortens the path first.
export function bystander(p,o,v,limit){let best=limit,who,bone
 for(let t of having('locals')){if(t.down)continue
 let dx=t.at.x-o.x,dy=t.at.y-o.y,dz=t.at.z-o.z,H=t.size.y,duck=t.cower>time.now
 let along=dx*v[0]+dy*v[1]+dz*v[2];if(along<.35||along>limit+1)continue
 if(hypot(dx-v[0]*along,dy-v[1]*along,dz-v[2]*along)<2.6)panic(t,p.at.x,p.at.z,true)
 let scale=duck?.77:1
 for(let [y,w,h,name] of [[.43,.145,.113,'head'],[.19,.245,.226,'chest'],[-.028,.198,.126,'hips'],[-.292,.174,.218,'leftUpperLeg']]){
 let Y=dy+H*((y+.5)*scale-.5),r=H*h*scale,k=w*w/(r*r),A=1+(k-1)*v[1]*v[1],B=dx*v[0]+k*Y*v[1]+dz*v[2],D=B*B-A*(dx*dx+Y*Y*k+dz*dz-w*w);if(D<0)continue
 let dist=(B-Math.sqrt(D))/A;if(dist<.3||dist>=best)continue;best=dist;who=t;bone=name
 }}
 if(!who)return null
 let t=who,now=time.now;t.wounds=(t.wounds||0)+1;t.injured=now+31;t.hitBone=bone;t.afraid=now+17;t.threat=[p.at.x,p.at.z];t.fled=false
 trip(t,p.at.x,p.at.z);t.kick=[v[0]*1.8,.23+v[1],v[2]*1.8];t.afraid=now+17
 t.down=now+(t.wounds>1||bone==='head'?35:bone==='chest'?6.5:2.3)
 t.manner='down';sound('cdn/sfx-heavy-body-thud-on-dirt.mp3',t,{gain:.57,rate:1.17});
 bleed(o.x+best*v[0],o.y+best*v[1],o.z+best*v[2],v)
 return {x:o.x+best*v[0],y:o.y+best*v[1],z:o.z+best*v[2]}
}
function trip(t,x,z){limp(t,true);t.down=time.now+1.85;t.kick=[t.at.x-x,3,t.at.z-z];t.afraid=time.now+4;t.threat=[x,z]}
export function citizen(t,dt){let now=time.now,l=t.locals,a=t.at,p=l.x*2+l.z,age=now+p
 if(t.down){if(t.kick&&t.motion.limp){knock(t,t.hitBone||'chest',t.kick);t.kick=null}if(now>t.down){limp(t,false,.62);t.down=0;t.cower=now+.67}else return 0}
 for(let o of near(t,7,'motorArt')){if(o.pace>4&&o.roadV){let dx=a.x-o.at.x,dz=a.z-o.at.z,u=sin(o.rotation.y),v=cos(o.rotation.y);if(Math.abs(dx*v-dz*u)>2.15)continue
 if(hypot(dx,dz)<1.99){trip(t,o.at.x,o.at.z);return 0}t.threat=[o.at.x,o.at.z];t.afraid=now+1.9;t.cower=now+.18}}
 let wounded=t.injured>now,scared=t.afraid>now&&!(t.startle>now),duck=t.cower>now||scared&&t.sheltered,hello=false,look=0
 if(!scared&&!wounded)for(let o of near(t,4,'voyage')){if(o.voyage.seat||o.voyage.mode!==3)continue;let delta=Math.atan2(a.x-o.at.x,a.z-o.at.z)-t.rotation.y;look=sin(delta)*.8;if(!t.greet||now>t.greet+14)t.greet=now;hello=now<t.greet+1.4;break}
 let idle=!scared&&(hello||sin(age*.39)>.987),w=duck?1:scared?.53:hello?.98:0
 pose(t,'head',duck?-.57:.08*sin(age*2),look,0,duck||idle||look?1:0)
 pose(t,'spine',duck?-.79:-.27,0,duck?.23:0,scared?1:0)
 for(let d of [-1,1]){let side=d===1?'right':'left',wave=hello&&d===1
 pose(t,side+'UpperArm',duck?1.8:wave?1.77:.44+d*.87*sin(age*12),0,-d*(duck?.45:wave?1.21:.37),hello&&!wave?0:w)
 pose(t,side+'LowerArm',duck?1.86:wave?1.06:1.31,0,wave?.49*sin(age*13):0,hello&&!wave?0:w)
 pose(t,side+'UpperLeg',.91,0,-.19*d,duck?.84:0);pose(t,side+'LowerLeg',-1.29,0,0,duck?.84:0)}
 if(wounded&&!duck){pose(t,'spine',-.38,0,.14,.83);pose(t,'leftUpperArm',.48,-.38,.19,1);pose(t,'leftLowerArm',1.75,-.87,0,1);pose(t,'head',-.23,.17,0,.65)}
 if(scared&&!duck){let along=(a.x-t.threat[0])*l.u+(a.z-t.threat[1])*l.v;if((l.phase%2>1)!==(along<0)&&!t.fled)l.phase=2-(l.phase%2);t.fled=true
 if(l.phase%1>.991)t.sheltered=true
 }else if(!scared){t.sheltered=false;t.fled=false}
 t.manner=duck?'cover':wounded?'limp':scared?'flee':hello?'wave':idle?'rest':'walk';return duck||idle?0:wounded?.86+.41*sin(age*8):scared?2.85+.42*sin(p):1}

export function expression(p,b){let m=p.motion.move,v=p.voyage,t=time.now
 if(v.seat||b.riding||p.fallState||!b.motion?.body)return
 let busy=p.shoulder||p.loadingGun||p.dramatic!=null||t-(p.shotAt??-10)<.55||v.fight.held
 if(busy){if(b.emotePose){pose(b,'leftUpperArm',0,0,0,0);pose(b,'leftLowerArm',0,0,0,0);pose(b,'head',0,0,0,0);b.emotePose=false}return}
 if(m.airborne)b.drop=Math.max(b.drop||0,-m.vy)
 else if(b.drop){b.landed=t;b.weight=min(1,b.drop/10);b.drop=0}
 let land=max(0,1-(t-(b.landed??-10))/.32)*(b.weight||0),hurt=v.hp<40,swim=m.swims,air=m.airborne,breath=sin(t*(hurt?4.5:2.1)),idle=hypot(m.x,m.z)<.1
 let phase=t*(v.hero?4.4:6),panic=v.panic,w=swim?1:air?.71:land
 pose(b,'spine',swim?-.66:air?-.23:-.5*land-(hurt?.27:0)+breath*.038,0,hurt?.035:0,w||.26)
 pose(b,'head',swim?.48:air?-.18:.04*breath,idle?.24*sin(t*.89):0,0,swim||air?.92:idle?.45:0)
 for(let d of [-1,1]){let side=d===1?'right':'left',s=d*sin(phase);pose(b,side+'UpperArm',swim?1.4+s*(panic?.58:1.24):air?.64+.29*d:.69,0,-d*(swim?.95:air?1.03:.25),w);pose(b,side+'LowerArm',swim?.82+.44*s:.66,0,0,w)}b.emotePose=true}
