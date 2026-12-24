import {raycast} from 'lib/ray'
import {approach,climb} from './facade'
import {sound} from './heroMix'
const {min,max,sin,cos,hypot,atan2,exp}=Math
const clamp=(n,a,b)=>max(a,min(b,n)), unit=n=>clamp(n,0,1)
const twang='cdn/sfx-short-sharp-elastic-whip-thwip-snap.mp3', surge='cdn/sfx-fast-single-swirling-air-swish.mp3'
function cue(clip,rate=1){sound(clip,null,{group:'sfx',gain:.36,rate})}
function pose(p,id,u=0){let v=p.voyage;v.spPose=id;v.spPhase=unit(u)}
function beat(s,id,d){s.id=id;s.start=time.now;s.duration=d}
function timer(p,s){if(s.id){let f=(time.now-s.start)/s.duration;if(f<1)pose(p,s.id,f);else s.id=0}}
function ignored(t){return t.motion!==undefined||t.locals!==undefined||t.motorArt!==undefined||t.fracture!==undefined}
function cast(a,x,y,z,dx,dy,dz,r){return raycast([a.space,x,y,z],[dx,dy,dz],r,ignored)}
function point(h){return {x:h.x,y:h.y,z:h.z}}
function cords(s,r,l){s.right=r;s.left=l}
function line(p,t,b,wrist,i){
 if(p.voyage.hero===16&&!!b!==!!t)for(let j=0;j<7;j++)spawn({at:[p.at.space,p.at.x+.45*cos(j),p.at.y+.55+.08*j,p.at.z+.45*sin(j)],symbiote:8,size:[.17,.17,.17],ends:time.now+.22,passable:true});if(!b){if(t)destroy(t);return null}
 let a=p.at,u=p.rotation.y,x=wrist?.x??a.x+i*.34*cos(u),y=wrist?.y??a.y+.76,z=wrist?.z??a.z-i*.34*sin(u)
 if(!t)t=spawn({at:[a.space,x,y,z],silkArc:{},passable:true})
 t.at=[a.space,x,y,z];t.silkArc.black=p.voyage.hero===16;t.silkArc.ivory=t.silkArc.black&&p.beast?.cut===5;if(t.silkArc.black)t.silkArc.palm=(i===1?p.beast?.rightPalm:p.beast?.leftPalm)??null;t.silkArc.from=[x,y,z];t.silkArc.to=[b.x,b.y,b.z];return t
}
export function threads(p){let s=p.weaving;if(!s)return
 s.r=line(p,s.r,s.right,p.voyage.hero===16?null:p.spRight,1);s.l=line(p,s.l,s.left,p.voyage.hero===16?null:p.spLeft,-1)
}
export function unthread(p){let s=p.weaving;if(!s)return
 cords(s);threads(p);if(s.mark)destroy(s.mark);p.weaving=null;p.spHasPerch=false;p.spTouchPerch=p.spTouchHold=p.spTouchDive=false;p.spZips=2
}
// Cast through a fan and then down onto the near lip, not through its back wall.
function ledge(p,s,x,z,tilt){let a=p.at,best=null,score=2
 function test(X,Z){let h=cast(a,X,a.y+22,Z,0,-1,0,37);if(!h||h.ny<.42||!h.thing)return
 let hOwner=h.thing,pt=point(h),dx=X-a.x,dz=Z-a.z,d=hypot(dx,dz),dy=pt.y-a.y
 if(d<2||d>43||dx*x+dz*z<d*.78)return
 let k=Math.abs(dx*z-dz*x)/d+Math.abs(atan2(dy,d)-tilt)*.47+d*.006
 if(k>=score)return
 let block=cast(a,a.x,a.y+.65,a.z,dx,dy+1,dz,hypot(d,dy+1)-.84);if(block)return
 score=k;best={...pt,owner:hOwner,real:true}
 }
 for(let i of [0,.22,-.22,.48,-.48]){let u=x-z*i,w=z+x*i
 let h=cast(a,a.x,a.y+.65,a.z,u,clamp(tilt,-.6,.45)+.12,w,42)
 if(h?.thing)test(h.x+u*.45,h.z+w*.45)
 if(!best||i===0)for(let d of [8,17,29])test(a.x+u*d,a.z+w*d)
 }
 for(let t of near(p,39,'cape'))if((t.cape===10||t.cape===28)&&!t.broken)test(t.at.x,t.at.z)
 s.target=best;s.scan=time.now+.13
 if(best){if(!s.mark)s.mark=spawn({style:'width:23px;height:23px;border:2px solid white;border-radius:50%;box-shadow:0 0 4px #001b32, inset 0 0 5px #001b32;background:radial-gradient(circle,#fff 16%,transparent 20%)',at:[a.space,best.x,best.y+.31,best.z]});s.mark.at=[a.space,best.x,best.y+.31,best.z]}
 else if(s.mark){destroy(s.mark);s.mark=null}
}
function forward(m,x,z,speed){m.x=x*speed;m.z=z*speed}
function launch(p,s,x,z,pace,lift){let m=p.motion.move;forward(m,x,z,pace);m.vy=lift;s.pivot=s.zip=s.wall=s.rest=null;s.free=time.now+.38;s.release=-1;beat(s,3,.53);timer(p,s);cue(surge);haptic('soft')}
// Only a first surface hit can supply an end point. The scan directions are
// hints, never destinations. Keep the contact in world space for the whole arc.
function skipLine(t){return ignored(t)||t.player!=null||t['water/body']!==undefined||t.ends>0||t.broken===true}
function contact(a,dx,dy,dz,far){return raycast([a.space,a.x,a.y+.67,a.z],[dx,dy,dz],far,skipLine)}
function intact(a,b){
 if(!b.real||b.owner&&(!b.owner.at||b.owner.at.space!==a.space||b.owner.broken))return false
 let x=b.x-a.x,y=b.y-a.y-.67,z=b.z-a.z,d=hypot(x,y,z)
 if(d<.35||d>59)return false
 let h=contact(a,x,y,z,d+.18)
 return !!h&&h.thing===b.owner&&Math.abs(h.distance-d)<.16
}
function pickLine(p,x,z,side,zip=false){
 let a=p.at,m=p.motion.move,pace=hypot(m.x,m.z),reach=zip?39:53,want=clamp(11+pace*.46,12,25),best=null,rank=-1e5
 // Bias toward the camera with some lead for momentum through a turn.
 if(pace>4){let f=x+.22*m.x/pace,g=z+.22*m.z/pace,l=hypot(f,g);x=f/l;z=g/l}
 function probe(dx,dy,dz){
  let h=contact(a,dx,dy,dz,reach);if(!h||h.distance<4||!h.thing&&!h.scattered&&h.ny>.63)return
  let X=h.x-a.x,Z=h.z-a.z,Y=h.y-a.y,l=hypot(X,Z),ahead=X*x+Z*z,cross=(Z*x-X*z)*side
  if(Y<(zip?1.7:3.05)||l<2.65||ahead<(zip?l*.39:-.08*l)||(!zip&&Y<l*.163))return
  if(h.thing?.at?.parent||Math.abs(h.vx)+Math.abs(h.vy)+Math.abs(h.vz)>.15)return
  let score=6*ahead/l+min(1.5,Y/l)*(zip?1.2:6.4)-Math.abs(l-want)*.22-Math.abs(cross-(zip?3:7))*.21+min(Y,23)*.17
  if(score>rank){rank=score;best={...point(h),owner:h.thing,real:true}}
 }
 for(let theta of [0,.29,-.29,.56,-.56,.89,-.89,1.22,-1.22,1.49,-1.49]){
  let c=cos(theta),u=side*sin(theta);for(let up of (zip?[.17,.42,.86]:[.23,.51,.94,1.53]))probe(x*c-z*u,up,z*c+x*u)
 }
 // Deliberately sight down the thin targets the fan can miss: trunks,
 // utility poles, parapets and the high returns of roadside signs.
 let small=[]
 for(let o of near(p,47,'size','at')){let a0=o.at,d=o.size;if(o.passable||!d||a0.parent||d.y<.28||skipLine(o))continue
  let X=a0.x-a.x,Z=a0.z-a.z,Y=a0.y+d.y*.43-a.y-.67,D=hypot(X,Z)
  if(Y<(zip?1.08:2.38)||D<2.6||X*x+Z*z<.04*D||D>reach||D<Math.min(d.x,d.z)*.45)continue
  small.push({X,Y,Z,k:Math.abs(D-want)+.39*Math.abs((Z*x-X*z)*side-6)-.59*min(19,Y)})
 }
 small.sort((a,b)=>a.k-b.k);for(let o of small.slice(0,15))probe(o.X,o.Y,o.Z)
 return best
}
function swing(p,s,x,z,dt){let m=p.motion.move,a=p.at,v=p.voyage,t=time.now
 if(!s.pivot){
 if(t<s.nextLine)return false
 let side=-(s.hand||-1),pt=pickLine(p,x,z,side)
 if(!pt){s.nextLine=t+.086;return false}
 s.hand=side;s.nextLine=0
 let down=max(0,-m.vy),r=hypot(pt.x-a.x,pt.z-a.z,pt.y-a.y)
 let floor=cast(a,a.x,a.y,a.z,0,-1,0,15),height=floor?max(0,floor.distance-1.24):15
 let clearance=clamp(r-(pt.y-a.y)+2.4-height,0,min(8,r*.45))
 s.pivot={...pt,r,short:clearance,start:t};p.spZips=2;s.id=0
 let kick=min(46,max(14,hypot(m.x,m.z)+2)+down*(s.diving?.87:.46));forward(m,x,z,kick);s.diving=false;cue(twang,side===1?1.08:.94)
 }
 let b=s.pivot,dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,r=max(.01,hypot(dx,dy,dz)),u=t-b.start,along=x*dx+z*dz
 // Pump tangentially; remove radial speed and reel in to clear ground on the first half arc.
 let gain=1-exp(-dt*2.5),pace=hypot(m.x,m.z)
 m.x+=(x*(pace+3)-m.x)*gain;m.z+=(z*(pace+3)-m.z)*gain;m.vy-=32*dt
 let reel=b.short*unit((u+dt)/.48),radial=(dx*m.x+dy*m.vy+dz*m.z)/r
 let pull=clamp((r-b.r+reel)/dt,-4,17)
 let ground=cast(a,a.x,a.y,a.z,0,-1,0,4.6)
 if(ground&&dy>1.2){let rise=clamp((2.95-ground.distance)*3.5,-5,6);pull=max(pull,radial+(rise-m.vy)*r/dy)}
 let adjust=(pull-radial)/r;m.x+=dx*adjust;m.z+=dz*adjust;m.vy+=dy*adjust
 let speed=hypot(m.x,m.z,m.vy);if(speed>48){m.x*=48/speed;m.z*=48/speed;m.vy*=48/speed}
 m.wings=.999;v.spLean=clamp(atan2(along,dy),-.9,.95);v.spPitch=atan2(dy,along);pose(p,s.hand===1?1:2,unit(.5-along/(b.r*1.5)));cords(s,s.hand===1?b:null,s.hand===-1?b:null)
 if(along< -min(b.r*.56,15)||u>2.05||dy<2){s.pivot=null;s.release=t;s.free=t+.49+.49*unit((a.y-18)/13)}
 return true
}
function wallMove(p,s,x,z,run,jump,dt){let a=p.at,m=p.motion.move,w=s.wall,hand=p.walk.move,t=time.now
 if(!w){if(s.noWall>t||m.swims||jump||!run&&hand.forward<.35)return false
 let speed=hypot(m.x,m.z),dx=x*hand.forward-z*hand.right,dz=z*hand.forward+x*hand.right,d=hypot(dx,dz)
 if(d<.12){dx=speed>2?m.x/speed:x;dz=speed>2?m.z/speed:z}else{dx/=d;dz/=d}
 let reach=(run?.81:.56)+dt*speed
 w=approach(p,dx,dz,reach)
 if(!w){let h=cast(a,a.x,a.y+.38,a.z,dx,0,dz,reach)
 if(!h&&!m.airborne&&run){let low=cast(a,a.x,a.y-.44,a.z,dx,0,dz,1.36);if(low&&Math.abs(low.ny)<.48&&speed>3){beat(s,8,.47);m.vy=8;s.free=t+.4;s.noWall=t+.29;cue(surge,1.3)}return false}
 if(!h||Math.abs(h.ny)>.42||dx*h.nx+dz*h.nz>-.25)return false
 let len=hypot(h.nx,h.nz);w={x:-h.nx/len,z:-h.nz/len,f:0}}
 s.wall=w;s.pivot=null;s.id=0;p.spZips=2;cue(surge,1.58)
 }
 let u=w.x,v=w.z
 if(jump){launch(p,s,-u,-v,11,13);s.noWall=t+.4;return true}
 let side=hand.right*(x*u+z*v)+hand.forward*(z*u-x*v),up=hand.forward*(x*u+z*v)-hand.right*(z*u-x*v)
 if(hypot(up,side)<.12){up=run?1:0;side=0}
 else if(Math.abs(up)<.08)up=0
 else if(Math.abs(side)<.08)side=0
 if(w.o)return climb(p,s,w,up,side,run,dt)
 let h=cast(a,a.x,a.y+.14,a.z,u,0,v,1.1)
 if(a.x< -1500){
  // Stay on the outward normal as the glazing bends; keep the capsule in motion/move.
  if(!h)h=cast(a,a.x,a.y-.32,a.z,u,0,v,1.12)
  if(h&&Math.abs(h.ny)<.69){
   let l=hypot(h.nx,h.nz),nx=-h.nx/l,nz=-h.nz/l
   if(nx*u+nz*v>.42){w.x=u=nx;w.z=v=nz}
  }
 }
 if(!h||Math.abs(h.ny)>(a.x< -1500?.69:.48)){s.wall=null;s.noWall=t+.32
 if((up>.05||m.vy>1)&&(a.x>=-1500||!cast(a,a.x,a.y+.6,a.z,0,1,0,1.25))){forward(m,u,v,5);m.vy=8.2;beat(s,8,.45);s.free=t+.34;timer(p,s)}return true}
 if(!m.airborne&&up<-.2){s.wall=null;s.noWall=t+.25;return false}
 let gap=h.distance,lip=cast(a,a.x,a.y+1.08,a.z,u,0,v,1.6);if(lip&&lip.distance<gap)gap=lip.distance
 let speed=run?10:3.9,drift=clamp((gap-.51)*14,-4,5)
 m.x=-v*side*speed+drift*u;m.z=u*side*speed+drift*v;m.vy=up*speed;m.wings=.999
 w.f=(w.f+hypot(up,side)*speed*dt*.36)%1;p.rotation.y=p.voyage.spYaw=atan2(-u,-v);if(hypot(side,up)>.01)w.direction=atan2(side,up);p.voyage.spPitch=w.direction||0;pose(p,run?7:6,w.f);return true
}
export function weave(p,m,dt,right,forwardInput,jump,turn){let v=p.voyage,a=p.at,t=time.now,x=-sin(turn),z=-cos(turn),air=m.airborne&&!m.swims
 if(p.weaving&&p.weaving.space!==a.space)unthread(p)
 let s=p.weaving??(p.weaving={space:a.space,scan:0,release:-2,free:0});cords(s);s.climbing=false;m.wings=0;pose(p,0);v.spLean=0;v.spPitch=mainCamera?.rotation.x||0
 if(!air||s.springHero!==v.hero||jump||s.wall||s.zip||s.rest||s.pivot)s.springFlight=0
 if(!air||p.spZips==null)p.spZips=2
 let run=(v.spHold.held&&!v.umL.held)||p.spTouchHold,dive=v.spDive.held||p.spTouchDive,perch=(v.spPerch.pressed&&!v.umR.held)||p.spTouchPerch;p.spTouchPerch=false
 if(p.spActionUntil>t){let charges=p.spZips;unthread(p);p.spZips=charges;if(air)m.vy-=11*dt;return}
 if(!s.zip&&t>=s.scan)ledge(p,s,x,z,v.spPitch)
 p.spHasPerch=!!s.target&&!s.zip
 if(perch&&s.target&&!s.zip&&s.target.owner?.at&&!s.target.owner.broken){p.spPerchUsed=t;s.zip={...s.target,start:t};s.pivot=s.wall=s.rest=null;s.id=0;cue(twang,1.24)}
 if(s.zip&&(!s.zip.owner?.at||s.zip.owner.broken))s.zip=null
 if(s.zip){let b=s.zip,dx=b.x-a.x,dy=b.y+.925-a.y,dz=b.z-a.z,d=hypot(dx,dy,dz),age=t-b.start
 if(jump&&d<6)b.jump=true
 if(d<.64){s.zip=null;s.rest=t+.27;p.spZips=2;m.x=m.vy=m.z=0;haptic('soft');if(b.jump)jump=true}
 else if(age>1.7)s.zip=null
 else{let speed=min(39,d/dt)/d;m.x=dx*speed;m.vy=(dy+min(3.4,hypot(dx,dz)*.52))*speed;m.z=dz*speed;m.wings=.999;cords(s,b,b);v.spPitch=atan2(dy,hypot(dx,dz));pose(p,5,age*2);return}}
 if(s.rest){if(jump){launch(p,s,x,z,s.rest>t?37:19,14);return}if(s.rest>t||(!forwardInput&&!right&&!air)){pose(p,25);return}s.rest=null}
 if(s.pivot&&!intact(a,s.pivot)){s.pivot=null;s.free=t+.085}
 if(!run&&s.pivot){s.release=t;s.pivot=null}
 if(air&&jump&&(s.pivot||t-s.release<.3)){launch(p,s,x,z,clamp(hypot(m.x,m.z)+9,25,46),clamp(m.vy+9,12,22));return}
 // My timing: a tap is still the standard jump; full power in .88s.
 if(s.springHero!==v.hero||air||m.swims||s.wall)s.coil=null
 if(!air&&!m.swims&&!s.wall&&(jump||s.coil!=null)){
  if(s.coil==null){s.coil=t;s.springHero=v.hero;s.id=0;p.spEmote=null}
  let age=t-s.coil,power=unit((age-.13)/.75)
  if(p.walk.jump.held||p.touchWing){
   pose(p,26,.13+.87*power);let stop=exp(-dt*(5+power*14));m.x*=stop;m.z*=stop
   if(power>=1&&!s.readySpring){s.readySpring=true;cue(twang,v.hero===16?.58:1.4);haptic('soft')}
   return
  }
  s.coil=null;s.readySpring=false;jump=true;s.springPower=power
 }
 if(wallMove(p,s,x,z,run,jump,dt))return
 if(!run||!air)s.nextLine=0
 if(air&&run&&s.free<=t&&!dive&&swing(p,s,x,z,dt)){s.springFlight=0;return}
 s.pivot=null
 let dx=x*forwardInput-z*right,dz=z*forwardInput+x*right
 if(!air){let g=1-exp(-dt*(s.id===10?4:12)),pace=m.swims?5:run?12:6.4
 m.x+=(dx*pace-m.x)*g;m.z+=(dz*pace-m.z)*g;s.diving=false
 if(jump){let force=s.springPower||0;s.springPower=0;m.vy=12.8+force*(v.hero===16?23:v.hero===14?20:21);s.free=t+.16;
 s.flourish=force>.12;if(s.flourish){s.springFlight=force;s.free=t+.34;s.noWall=t+.28;cue(surge,v.hero===16?.62:v.hero===14?1.35:1);haptic('soft');pose(p,27,0)}s.id=0;if(run&&hypot(m.x,m.z)<5)forward(m,x,z,9)}
 }else if(jump&&p.spZips>0&&(s.first=pickLine(p,x,z,1,true))){
 let other=pickLine(p,x,z,-1,true)||s.first;s.twins=[s.first,other];let U=s.first.x+other.x-2*a.x,W=s.first.z+other.z-2*a.z,L=hypot(U,W)||1
 p.spZips--;forward(m,U/L,W/L,min(32,L*1.51));m.vy=4;s.free=t+.23;beat(s,5,.24);cue(twang,1.32)}
 else if(dive&&m.vy<=0){s.springFlight=0;m.vy=max(-51,m.vy-46*dt);m.x*=exp(-dt*2);m.z*=exp(-dt*2);if(!s.diving)cue(surge,.82);s.diving=true;s.id=0;pose(p,4,-m.vy/42);return}
 else if(s.springFlight){
  let input=hypot(dx,dz),pace=10+5*s.springFlight,gain=mainCamera?.eye?.jumpSteering?.value??11
  let weight=1-exp(-dt*(input>.09?gain:.74))
  m.x+=((input>.09?dx*pace:0)-m.x)*weight;m.z+=((input>.09?dz*pace:0)-m.z)*weight
  if(input>.09){let yaw=atan2(-dx,-dz)-p.rotation.y;p.rotation.y+=atan2(sin(yaw),cos(yaw))*weight}
  m.vy=max(-51,m.vy-12*dt)
 }
 else{let speed=max(8,hypot(m.x,m.z)),g=1-exp(-dt*(forwardInput||right?2.3:.22));m.x+=(dx*speed-m.x)*g;m.z+=(dz*speed-m.z)*g;m.vy=max(-51,m.vy-12*dt)}
 if(s.flourish){
  if(s.springHero!==v.hero||jump&&air||s.diving||s.pivot||s.zip||s.wall||m.swims||!air&&!jump)s.flourish=false
  else if(m.vy>10)pose(p,27,unit(1-(m.vy-10)/26))
  else{let phase=unit((10-m.vy)/20);pose(p,28,phase);if(phase>=1)s.flourish=false}
 }
 timer(p,s);if(s.id===5&&s.twins){if(s.twins.every(b=>intact(a,b)))cords(s,...s.twins);else{s.twins=null;s.id=0}}
}
export function afterWeave(p,m,fell){let s=p.weaving;m.wings=0;if(!s||m.airborne||s.wall||s.rest||s.zip)return
 p.spZips=2;if(fell>5&&!m.swims){s.release=-1;s.diving=false;let roll=fell>17&&hypot(m.x,m.z)>5;beat(s,roll?10:9,roll?.49:.3);timer(p,s)}
}
