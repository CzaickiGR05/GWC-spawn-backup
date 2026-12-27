import {sweepDC} from './crossingDC'
import {sound as surfAudio} from './heroMix'
import {level as tideAt} from 'lib/water'
import {pavement} from './chassis'
import {raycast} from 'lib/ray'
import {bleed} from './spatter'
import {pose,limp,knock} from 'lib/motion'
const {sin,cos,min,max,hypot}=Math
import {sound} from './heroMix'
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
 if(hypot(dx-v[0]*along,dy-v[1]*along,dz-v[2]*along)<2.6){
 if(p.voyage.hero){let sign=dx*v[2]-dz*v[0]>0?1:-1;t.dodge={x:sign*v[2],z:-sign*v[0],end:time.now+.44};t.threat=[p.at.x,p.at.z];t.afraid=time.now+3.7;t.fled=false;t.cower=0;t.sheltered=false}
 else panic(t,p.at.x,p.at.z,true)}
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
 return {caught:t,x:o.x+best*v[0],y:o.y+best*v[1],z:o.z+best*v[2]}
}
export function trip(t,x,z){limp(t,true);t.down=time.now+1.85;t.kick=[t.at.x-x,3,t.at.z-z];t.afraid=time.now+4;t.threat=[x,z]}
export function citizen(t,dt){let now=time.now,l=t.locals,a=t.at,p=l.x*2+l.z,age=now+p
 if(t.down){if(t.kick&&t.motion.limp){knock(t,t.hitBone||'chest',t.kick);t.kick=null}if(now>t.down){if(t.roadHP===0){t.roadHP=100;t.wounds=0}limp(t,false,.62);t.down=0;t.cower=now+.67}else return 0}
 for(let o of near(t,7,'motorArt')){if(o.pace>4&&o.roadV){let dx=a.x-o.at.x,dz=a.z-o.at.z,u=sin(o.rotation.y),v=cos(o.rotation.y);if(Math.abs(dx*v-dz*u)>2.15)continue
 t.threat=[o.at.x,o.at.z];t.afraid=now+1.9;t.cower=now+.18}}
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
 if(v.seat||b.riding||p.fallState||b.shorePose||!b.motion?.body)return
 let busy=p.shoulder||p.loadingGun||p.dramatic!=null||t-(p.shotAt??-10)<.55||v.fight.held
 if(m.swims&&!busy){stroke(p,b,m,t);return}
 if(b.paddle){b.paddle=null;b.floatLift=0;for(let bone of ['spine','chest','head','leftHand','rightHand','leftUpperArm','leftLowerArm','rightUpperArm','rightLowerArm'])pose(b,bone,0,0,0,0)}
 if(busy){if(b.emotePose){pose(b,'leftUpperArm',0,0,0,0);pose(b,'leftLowerArm',0,0,0,0);pose(b,'head',0,0,0,0);b.emotePose=false}return}
 if(m.airborne)b.drop=Math.max(b.drop||0,-m.vy)
 else if(b.drop){b.landed=t;b.weight=min(1,b.drop/10);b.drop=0}
 let land=max(0,1-(t-(b.landed??-10))/.32)*(b.weight||0),hurt=v.hp<40,swim=m.swims,air=m.airborne,breath=sin(t*(hurt?4.5:2.1)),idle=hypot(m.x,m.z)<.1
 if(v.hero===1&&p.weaponQuiet>6&&!swim&&(air||land)){
 const rising=Math.tanh(m.vy*.31),balance=1-Math.abs(rising),pull=air?.43:.22*land
 for(let d of [-1,1]){let side=d===1?'right':'left';pose(b,side+'UpperArm',.24+.55*d*rising+.13*balance,0,-d*(.59+.34*balance),pull);pose(b,side+'LowerArm',.61+.32*rising-.21*d*balance,0,0,pull)}
 pose(b,'spine',-.14-.22*land,.09*rising,0,pull);b.emotePose=true;return
 }
 let phase=t*(v.hero?4.4:6),panic=v.panic,w=swim?1:air?.71:land
 pose(b,'spine',swim?-.66:air?-.23:-.5*land-(hurt?.27:0)+breath*.038,0,hurt?.035:0,w||.26)
 pose(b,'head',swim?.48:air?-.18:.04*breath,idle?.24*sin(t*.89):0,0,swim||air?.92:idle?.45:0)
 for(let d of [-1,1]){let side=d===1?'right':'left',s=d*sin(phase);pose(b,side+'UpperArm',swim?1.4+s*(panic?.58:1.24):air?.64+.29*d:.69,0,-d*(swim?.95:air?1.03:.25),w);pose(b,side+'LowerArm',swim?.82+.44*s:.66,0,0,w)}b.emotePose=true}
// Sweep the bumper and sides along this accepted movement, including reverse and drift.
export function pedImpact(car,X,Z,a,v,u,def){
 if(car.at.space===21)return sweepDC(car,X,Z,a,v,u,def)
 let speed=hypot(v,u),loss=1;if(speed<.02)return loss
 let s=sin(a),c=cos(a),b=car.at,dx=X-b.x,dz=Z-b.z,du=dx*c-dz*s,dv=-dx*s-dz*c,w=def.w+.265,l=def.l+.247
 for(let t of near(car,l+3+hypot(dx,dz),'locals')){
 let x=t.at.x-b.x,z=t.at.z-b.z,y=t.at.y-b.y,side=x*c-z*s,along=-x*s-z*c
 if(y<-.18||y>(def.sea?3.2:2.48)||t.down||t.hitAgain>time.now)continue
 let lo=0,hi=1
 for(let [d,r,h] of [[side,du,w],[along,dv,l]]){if(Math.abs(r)<.000001){if(Math.abs(d)>h)hi=-1;continue}let i=(d-h)/r,j=(d+h)/r;lo=max(lo,min(i,j));hi=min(hi,max(i,j))}
 if(lo>hi)continue
 let lat=side-du*lo,dist=along-dv*lo,edge=w-Math.abs(lat)<l-Math.abs(dist),out=lat<0?-1:1
 if((edge?lat*du:dist*dv)<0)continue
 let glance=edge?1:Math.pow(Math.abs(lat)/w,3),hit=speed*(1-.56*glance),right=out*(.6+min(5,speed*(.09+.28*glance))),vx=(u*c-v*s)*.61+c*right,vz=(-v*c-u*s)*.61-s*right
 if(speed<1.35){let push=w+.06-Math.abs(side-du);t.at.x+=c*out*push;t.at.z-=s*out*push;panic(t,X,Z,false);continue}
 let damage=min(100,max(1,Math.round(.43*hit*hit+hit)))
 t.roadHP=max(0,(t.roadHP??100)-damage);t.injured=time.now+18+damage*.23;t.hitAgain=time.now+2;t.fled=false;t.sheltered=false
 trip(t,X,Z);t.manner='down';t.hitBone=edge?'chest':'hips';t.kick=[vx*.54,min(3,.27*hit),vz*.54];t.down=time.now+(t.roadHP?1.35+.095*damage:35);t.afraid=t.down+7
 t.skidHit={vx,vy:min(4.6,.21*hit),vz,car};car.shock=min(.68,.033*hit);loss*=.954
 sound('cdn/sfx-heavy-dull-vehicle-body-collision.mp3',t,{gain:min(1,.18+.07*hit),rate:1.13})
 if(damage>26)bleed(t.at.x,t.at.y,t.at.z,[vx/speed,.1,vz/speed])
 for(let o of near(t,14,'locals'))if(o!==t&&!o.down)panic(o,X,Z,false)
 }return loss
}
export function slideVictim(t,dt){let f=t.skidHit,h=t.hooked
 if(h){let p=h.owner
 if(!p?.at||!p.voyage?.inGame||!p.voyage.hero||p.voyage.hp<=0||p.voyage.seat||!t.down||time.now>=h.end)t.hooked=null
 else if(time.now>=h.start){let dx=p.at.x-t.at.x,dz=p.at.z-t.at.z,r=hypot(dx,dz)
 if(r<1.55)t.hooked=null
 else{let force=min(13,(r-1.3)*5)
 if(!h.taut){h.taut=true;knock(t,t.hitBone||'chest',[dx*3/r,1.1,dz*3/r]);sound('cdn/sfx-fishing-reel-fast-ratcheting-pull.mp3',p,{gain:.45})}
 f=t.skidHit={vx:dx*force/r,vz:dz*force/r,vy:f?.vy??1.3,car:p}
 }}if(!t.hooked&&f){f.vx*=.22;f.vz*=.22}}
 if(!f||dt<=0)return
 let a=t.at,speed=hypot(f.vx,f.vz),x=a.x+dt*f.vx,z=a.z+dt*f.vz
 if(speed>.15&&raycast([1,a.x,a.y-.31,a.z],[f.vx/speed,0,f.vz/speed],dt*speed+.23,o=>o===f.car||o===t||o===t.solidNPC||!!o.coach||o.rolling!==undefined)){x=a.x;z=a.z;f.vx*=-.14;f.vz*=-.14}
 let floor=pavement(x,z)+t.size.y/2,y=a.y+(f.vy-=dt*10.7)*dt,drag=Math.exp(-.45*dt)
 if(y<=floor){y=floor;drag=Math.exp(-4*dt);if(f.vy< -1.55){sound('cdn/sfx-heavy-body-thud-on-dirt.mp3',t,{gain:.57});f.vy*=-.17}else f.vy=0;if(speed<.17||!t.down)t.skidHit=null}
 f.vx*=drag;f.vz*=drag;t.at=[1,x,y,z]
}

// Leave the directional kick and full-body pitch to locomotion. Blend the
// shoulder and wrist accents with its stroke rather than pinning both arms.
function stroke(p,b,m,t){
 const panic=!p.voyage.hero, a=p.at, s=b.paddle||(b.paddle={clock:0,last:t,drive:0,beat:-1})
 const dt=Math.min(.06,t-s.last);s.last=t
 s.drive+=(Math.min(1,Math.hypot(m.x,m.z)/(panic?1.15:2.3))-s.drive)*(1-Math.exp(-dt*7))
 const f=s.drive; s.clock+=dt*((panic?4.8:2.9)+f*(panic?2.45:1.61));let q=s.clock
 const beat=Math.floor(q/Math.PI),roll=Math.sin(q),lift=Math.cos(2*q-.7),turn=p.rotation.y
 b.floatLift=.037-.018*f+lift*(panic?.043:.026)
 pose(b,'spine',-.11-.11*f,.12*roll,f*roll*.12,.44)
 pose(b,'chest',-.08,roll*(panic?.18:.32),.086*roll,.56)
 pose(b,'head',.15+f*.55+.055*lift,panic?.32*Math.sin(q*.49):.34*Math.max(0,roll)*f,.09*roll,.66)
 for(let d of [-1,1]){
  const side=d===1?'right':'left',pull=d*roll,recover=d*Math.cos(q),wide=.96+.25*lift
  pose(b,side+'UpperArm',.74+pull*.28+f*(.48+pull*(panic?.48:.96)),d*.18*recover,-d*(wide+f*(.52*recover-.32)),panic?.69:.38)
  pose(b,side+'LowerArm',.72+.28*recover+f*(.23-.37*pull),-d*.31,0,panic?.64:.37)
  pose(b,side+'Hand',-.23+.17*pull,.23*d*recover,0,.58)
 }
 if(beat===s.beat)return;s.beat=beat
 const d=beat%2?-1:1,c=Math.cos(turn),u=Math.sin(turn),x=a.x+d*.45*c-u*f*.41,z=a.z-d*.45*u-c*f*.41,y=tideAt(1,x,z);if(!(y<0&&y>-2))return
 let at=[1,x,y+.08,z],power=.31+.53*f+(panic?.16:0)
 spawn({at,passable:true,strikeFX:{shape:2,speed:[0,-.73,0],life:.22},'water/wake':{wide:.115+.092*power},ends:t+.22})
 surfAudio('cdn/sfx-short-footstep-splash-in-surf.mp3',at,{gain:.23*power,rate:.78+.11*d+.23*f})
 for(let i=0;i<12;i++){let l=.017+.018*Math.sin(i*2.43)**2;spawn({at,passable:true,strikeFX:{shape:4,speed:[power*(d*c*.55+Math.cos(i*2.4)),power*(.75+i*.13),power*(Math.sin(i*2.4)-d*u*.55)],life:.42},ends:t+.42,size:[l,l*1.33,l],rotation:[0,0,d*.35],color:[.93,.024,211]})}
}
