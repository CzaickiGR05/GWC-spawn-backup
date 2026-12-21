import {pose,limp,knock} from 'lib/motion'
const {sin,cos,min,max,hypot}=Math
export function alarm(x,z,blast){for(let t of near([1,x,1,z],blast?28:17,'locals')){let d=hypot(t.at.x-x,t.at.z-z);if(t.down)continue
 t.afraid=time.now+(blast?4:2)+Math.random();t.cower=time.now+.35+Math.random()*.55;t.threat=[x,z]
 if(blast&&d<5)trip(t,x,z)}}
function trip(t,x,z){limp(t,true);t.down=time.now+1.85;t.kick=[t.at.x-x,3,t.at.z-z];t.afraid=time.now+4;t.threat=[x,z]}
export function citizen(t,dt){let now=time.now,l=t.locals,a=t.at,p=l.x*2+l.z,age=now+p
 if(t.down){if(t.kick&&t.motion.limp){knock(t,'chest',t.kick);t.kick=null}if(now>t.down){limp(t,false,.62);t.down=0;t.cower=now+.67}else return 0}
 for(let o of near(t,7,'motorArt')){if(o.pace>4&&o.roadV){let dx=a.x-o.at.x,dz=a.z-o.at.z,u=sin(o.rotation.y),v=cos(o.rotation.y);if(Math.abs(dx*v-dz*u)>2.15)continue
 if(hypot(dx,dz)<1.99){trip(t,o.at.x,o.at.z);return 0}t.threat=[o.at.x,o.at.z];t.afraid=now+1.9;t.cower=now+.18}}
 let scared=t.afraid>now,duck=t.cower>now,hello=false,look=0
 if(!scared)for(let o of near(t,4,'voyage')){if(o.voyage.seat||o.voyage.mode!==3)continue;let delta=Math.atan2(a.x-o.at.x,a.z-o.at.z)-t.rotation.y;look=sin(delta)*.8;if(!t.greet||now>t.greet+14)t.greet=now;hello=now<t.greet+1.4;break}
 let idle=!scared&&(hello||sin(age*.39)>.987),w=duck?1:scared?.53:hello?.98:0
 pose(t,'head',duck?-.57:.08*sin(age*2),look,0,duck||idle||look?1:0)
 pose(t,'spine',duck?-.79:-.27,0,duck?.23:0,scared?1:0)
 for(let d of [-1,1]){let side=d===1?'right':'left',wave=hello&&d===1
 pose(t,side+'UpperArm',duck?1.8:wave?1.77:.44+d*.87*sin(age*12),0,-d*(duck?.45:wave?1.21:.37),hello&&!wave?0:w)
 pose(t,side+'LowerArm',duck?1.86:wave?1.06:1.31,0,wave?.49*sin(age*13):0,hello&&!wave?0:w)
 pose(t,side+'UpperLeg',.91,0,-.19*d,duck?.84:0);pose(t,side+'LowerLeg',-1.29,0,0,duck?.84:0)}
 if(scared&&!duck){let along=(a.x-t.threat[0])*l.u+(a.z-t.threat[1])*l.v;if((l.phase%2>1)!==(along<0)&&!t.fled){l.phase=2-(l.phase%2);t.fled=true}}else t.fled=false
 t.manner=duck?'cover':scared?'flee':hello?'wave':idle?'rest':'walk';return duck||idle?0:scared?3.32:1}
export function expression(p,b){let m=p.motion.move,v=p.voyage,t=time.now
 if(v.seat||b.riding||p.fallState||!b.motion?.body)return
 let busy=p.shoulder||p.loadingGun||p.dramatic!=null||t-(p.shotAt??-10)<.55||v.fight.held
 if(busy){if(b.emotePose){pose(b,'leftUpperArm',0,0,0,0);pose(b,'leftLowerArm',0,0,0,0);pose(b,'head',0,0,0,0);b.emotePose=false}return}
 if(m.airborne)b.drop=Math.max(b.drop||0,-m.vy)
 else if(b.drop){b.landed=t;b.weight=min(1,b.drop/10);b.drop=0}
 let land=max(0,1-(t-(b.landed??-10))/.32)*(b.weight||0),hurt=v.hp<40,swim=m.swims,air=m.airborne,breath=sin(t*(hurt?4.5:2.1)),idle=hypot(m.x,m.z)<.1
 let phase=t*(v.hero?4.4:6),panic=v.panic,w=swim?1:air?.71:land|| (hurt?.56:0)
 pose(b,'spine',swim?-.66:air?-.23:-.5*land-(hurt?.27:0)+breath*.038,0,hurt?.11:0,w||.32)
 pose(b,'head',swim?.48:air?-.18:.04*breath,idle?.24*sin(t*.89):0,0,swim||air?.92:idle?.45:0)
 for(let d of [-1,1]){let side=d===1?'right':'left',s=d*sin(phase);pose(b,side+'UpperArm',swim?1.4+s*(panic?.58:1.24):air?.64+.29*d:.69,0,-d*(swim?.95:air?1.03:.25),w);pose(b,side+'LowerArm',swim?.82+.44*s:hurt?1.56:.66,hurt&&!swim?-.64*d:0,0,w)}b.emotePose=true}
