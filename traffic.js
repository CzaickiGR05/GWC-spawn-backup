import {takes as revoice} from './radioEdits'
import {delivery} from "./delivery"
import {jack} from "./jackLines"
let reply,alternates=[0,0,0,0],dialog
function line(i){if(!jack[i])return;let [who,text,url]=jack[i];let owner=mainCamera?.eye?.own;if(who!=="D"&&(owner?.profileLive||owner?.voyage?.hero!==({Q:1,B:0,P:3})[who]))return;dialog?.stop(.1);dialog=sound(revoice["jack"+i]||url,null,{group:"voice",rate:delivery(who==="Q"?1:who==="P"?3:0)});if(mainCamera?.eye?.own?.voyage?.hideDialogue)return;spawn({text:(who==="B"?"BRODY":who==="Q"?"QUINT":who==="P"?"SPIDER-MAN":"DRIVER")+"   /   "+text,style:"position:absolute;bottom:18%;left:50%;transform:translateX(-50%);font:bold 16px Arial;color:#ffedc9;background:#051727db;padding:8px 14px;max-width:70%;",ends:time.now+(i>3?2:3.5)})}
import {loop} from './geography'
import {settle,pavement} from './chassis'
import {sound} from './heroMix'
import {people} from './locals'
import {act} from 'lib/avatar/acts'
export const schema='u8',local=true
let lanes=[],length=0,active=false
for(let i=1;i<loop.length;i++){let [x,z]=loop[i-1],[u,v]=loop[i],l=Math.hypot(u-x,v-z);lanes.push({x,z,l,d:length,a:(u-x)/l,b:(v-z)/l});length+=l}
function point(d){d=(d%length+length)%length;for(let q of lanes)if(d<q.d+q.l)return [q.x+(d-q.d)*q.a,q.z+(d-q.d)*q.b];return loop[0]}
function route(d,dir,offset){let [x,z]=point(d),[a,b]=point(d-5*dir),[u,v]=point(d+5*dir),r=Math.atan2(a-u,b-v);return [(x*2+a+u)/4+Math.cos(r)*offset,(z*2+b+v)/4-Math.sin(r)*offset,r]}
function driver(t,i){let o=spawn({at:[t,-.45,t.taxi!==undefined?.59:1.14,.09],size:[.49,1.59,.49],rotation:[0,0,0],passable:true,exhibit:0,avatar:{person:people[i%6],grounded:true}});t.driverNo=i;t.driver=o}
export function take(t,p){if(t.taxi!==undefined){t.stolen=true;t.lane=null}let o=t.driver;if(!o)return;line(t.driverNo%2?5:4);let h=p.voyage.hero;reply=![0,1,3].includes(h)?null:{at:time.now+2.1,i:h===3?6:h*2+alternates[h]};if(h<4)alternates[h]^=1;p.nextCue=time.now+6;t.stolen=true;t.pace=t.roadV=0;t.engine?.stop(.2);t.engine=null;t.driver=null;let a=t.rotation.y,x=t.at.x-1.64*Math.cos(a),z=t.at.z+1.64*Math.sin(a);o.at=[1,x,pavement(x,z)+.8,z];o.rotation.y=a-1.57;o.ends=time.now+4;act(o,'0 hands stop, lean back|1 hands wide, shake head x3',{here:true});sound('cdn/sfx-heavy-old-car-door-latch-clunk.mp3',t)}
export function step(dt){if(reply&&time.now>reply.at){line(reply.i);reply=null}let p;for(let o of having('player','voyage'))if(o.player===me)p=o
let car=p?.voyage.seat,at=car?.at||p?.at,ok=p?.voyage.inGame&&(at?.space===1||at?.space===7)&&!p.crossing
if(!ok){if(active)for(let t of having('traffic','motorArt')){t.engine?.stop(.1);if(t.driver)destroy(t.driver);destroy(t)}active=false;return}
if(at.x< -1500){
 if(active){for(let t of having('traffic','motorArt'))if(t.taxi===undefined){t.engine?.stop(.1);if(t.driver)destroy(t.driver);destroy(t)}active=false}
 cityTraffic(p,car,at,dt);return
}
if(!active){active=true;for(let i=0;i<20;i++){let d=(i+.26)*length/20,dir=i%2?-1:1,[x,z,r]=route(d,dir,1.95),t=spawn({traffic:i%3+1,motorArt:0,passable:false,at:[1,x,pavement(x,z),z],rotation:[0,r,0]});t.routeD=d;t.dir=dir;t.offset=1.95;t.cruise=8+i%5;t.roadV=5;driver(t,i)}return}
for(let t of having('traffic','motorArt')){if(t.stolen||!t.dir)continue;let a=t.at,r=t.rotation.y,dist=Math.hypot(at.x-a.x,at.z-a.z),old=t.roadV||0
let audible=p.voyage.mode===3&&dist<23&&old>1&&!t.ruined
if(audible&&!t.engine)t.engine=sound('cdn/sfx-vintage-v8-truck-engine-idle-low-growl-loop.mp3',t,{loop:true,gain:.01});if(t.engine){t.engine.rate=.72+old*.045;if(!audible){t.engine.stop(.12);t.engine=null}else t.engine.gain=.14*Math.min(1,(old-1)/4)*Math.min(1,(23-dist)/14)}
if(t.ruined){t.roadV=0;continue}
if(t.driver&&!t.driver.seated&&t.driver.motion?.body){act(t.driver,'sit',{here:true});t.driver.seated=true}
let speed=trafficPlan(t,dt,old,p,car,dist);if(t.silkBrake>time.now)speed=Math.min(speed,Math.max(0,old-17*dt));t.routeD=gap(t.routeD+speed*t.dir*dt)
let [x,z,yaw]=route(t.routeD,t.dir,t.offset),dif=Math.atan2(Math.sin(yaw-r),Math.cos(yaw-r));a.x=x;a.z=z;t.rotation.y=yaw;t.turnInput=Math.min(1,Math.max(-1,-dif/Math.max(.001,dt)));t.pace=t.roadV=speed
if(dist<55)settle(t,dt,speed,old,dif/dt||0);else{a.y=pavement(x,z);t.spin=(t.spin||0)-speed*dt/.416;t.parked=false}
}}
// Signed distance around the loop. A driver can see the car ahead even once it
// has turned the corner. Opposite lanes are not two intersecting straight rays.
function gap(d){return d-length*Math.round(d/length)}
function bendAt(t){
 let d=t.routeD,dir=t.dir,angle=t.rotation.y
 let a=route(d+dir*9,dir,0)[2],b=route(d-dir*6,dir,0)[2]
 return Math.max(0,1-Math.cos(angle-a),1-Math.cos(angle-b))
}
function lineUp(t,o){
 let along=0,side=0,yaw=0
 for(let i=0;i<3;i++){
  let [x,z,r]=route(t.routeD+along*t.dir,t.dir,0),dx=o.at.x-x,dz=o.at.z-z,c=Math.cos(r),s=Math.sin(r)
  along-=s*dx+c*dz;side=dx*c-dz*s;yaw=r
 }
 return {along,side,yaw}
}
function trafficPlan(t,dt,old,p,car,dist){
 const dir=t.dir,d=t.routeD,curve=Math.min(1,bendAt(t)*1.4),base=1.95
 // Retire an unfinished pass from the former steering law, including cars already queued.
 if(!t.lanePlan){t.bypass=null;t.lanePlan=true;t.offset=Math.max(-2,Math.min(3.55,t.offset??base))}
 if(car?.policeCall&&dist<62)t.yieldUntil=time.now+2
 const pull=time.now<t.yieldUntil
 let target=Math.min(9.85+.14*((t.driverNo%5)-2),10.5-5.1*curve),goal=base,hard=Infinity,head=Infinity,obstacle=null,oncoming=Infinity
 function brake(space,speed,delay){
  hard=Math.min(hard,Math.max(0,space)/Math.max(dt,.001))
  target=Math.min(target,Math.max(0,space/delay),Math.sqrt(speed*speed+11*Math.max(0,space)))
 }
 function checkRoad(o,vehicle){
  if(t===o||!o.at||o.at.space!==t.at.space)return
  if(vehicle&&o.traffic&&o.dir&&!o.stolen&&!o.ruined){
   let f=gap(o.routeD-d)*dir
   if(o.dir===dir){
    if(f>0||(f===0&&o.driverNo<t.driverNo)){
     head=Math.min(head,f)
     let stop=7.3+3.8*curve
     // Already too close in a legacy jam? Let the leader move first.
     brake(f-stop,Math.max(0,o.roadV||0),1.2)
     if(f<45)target=Math.min(target,Math.max(5.8,(o.roadV||0)+.21*(f-23)))
    }
   }else if(f> -10){
    oncoming=Math.min(oncoming,f)
    // A car committed to passing a parked vehicle owns the narrow strip until clear.
    if((o.detour!=null&&o.detour<.85)||o.offset<.84){
     if(f<40)goal=Math.max(goal,3.24)
     if(f>0&&o.detour!=null)brake(f-(o.remaining||0)-6,0,1.2)
    }
   }
   return
  }
  let {along:f,side:l,yaw:r}=lineUp(t,o),a=(o.rotation?.y||0)-r
  let across=vehicle?Math.abs(Math.sin(a)):0,along=vehicle?Math.abs(Math.cos(a)):0
  let width=vehicle?1.25+along*1.09+across*2.49:1.69,front=vehicle?3.6+along*2.61+across*1.13:4.25
  if(f< -front-1||f>34||l+width< -2||l-width>4)return
  let v=vehicle?(o.roadV||0):0
  let sideways=vehicle?-v*Math.sin(a):(o.motion?.move?.x||0)*Math.cos(r)-(o.motion?.move?.z||0)*Math.sin(r)
  let projected=l+sideways*Math.max(0,Math.min(1.2,f/Math.max(4,old)))
  let lo=Math.min(l,projected)-width,hi=Math.max(l,projected)+width
  if(f<=front+1&&f>=-front){if(t.offset<=lo)goal=Math.min(goal,lo-.14);else if(t.offset>=hi)goal=Math.max(goal,hi+.14)}
  if(f<=0||t.offset<=lo||t.offset>=hi)return
  let free=f-front
  brake(free,Math.max(0,v*Math.cos(a)),1.15)
  if(!obstacle||free<obstacle.free)obstacle={o,free,f,front,lo,hi,still:Math.abs(v)<.45&&Math.abs(sideways)<.45}
 }
 for(let o of near(t,65,'motorArt'))checkRoad(o,true)
 if(!car&&dist<36)checkRoad(p,false)
 for(let o of near(t,35,'locals'))checkRoad(o,false)
 if(pull){t.detour=null;goal=3.48;target=Math.min(target,t.offset>3.37?0:3.6)}
 else if(t.detour!=null){
  if(t.remaining<=0){t.detour=null;t.waiting=0}
  else {goal=t.detour;target=Math.min(target,5.6)}
 }else if(obstacle&&obstacle.still&&obstacle.f<16&&head>obstacle.f+7){
  t.waiting=(t.waiting||0)+dt
  if(t.waiting>.87){
   for(let dest of [obstacle.hi+.29,obstacle.lo-.29]){
    if(dest>3.47||dest< -2.04)continue
    if(dest<.85&&oncoming<57)continue
    let end=obstacle.f+obstacle.front+2.35,safe=true
    for(let f=0;f<end+2;f+=3){let [x,z]=route(d+dir*f,dir,dest),[cx,cz]=route(d+dir*f,dir,base);if(Math.abs(pavement(x,z)-pavement(cx,cz))>.55){safe=false;break}}
    if(!safe)continue
    t.detour=goal=dest;t.remaining=end;t.waiting=0;break
   }
  }
 }else t.waiting=0
 let shift=Math.max(-dt*1.55,Math.min(dt*1.55,goal-t.offset))
 t.offset+=shift
 let speed=Math.min(hard,Math.max(old-dt*11,Math.min(target,old+dt*2.85)))
 if(speed<.055)speed=0
 if(t.detour!=null)t.remaining-=speed*dt
 return speed
}

// High-detail chassis near the action. The same car carries damage and ownership.
function cityTraffic(p,car,at,dt){
 for(let t of having('taxi','ny')){
 let a=t.at,d=Math.hypot(a.x-at.x,a.z-at.z,a.y-at.y),lane=t.lane
 if(t.stolen)continue
 if(d<55&&t.motorArt===undefined){
 t.motorArt=0;t.traffic=10+t.taxi;t.passable=false
 if(lane){driver(t,Math.abs(lane[0]+lane[2]));t.driver.ny=true}
 }
 if(d>76&&t.motorArt!==undefined&&!t.ruined&&!t.damage&&!t.heat&&!t.flats){
 t.engine?.stop(.1);t.engine=null;if(t.driver){destroy(t.driver);t.driver=null}
 for(let o of [...(t.rims||[]),...(t.panels||[])])if(o?.at)destroy(o)
 t.rims=t.panels=t.contacts=null;t.parked=false;t.rotation.x=t.rotation.z=0
 delete t.motorArt;delete t.traffic;t.passable=true
 }
 if(!lane)continue
 let [x,s,j,cross,start,len,limit]=lane,old=t.roadV??limit,goal=limit,hard=100,axis=cross?'x':'z',side=cross?'z':'x'
 if(t.driver&&!t.driver.seated&&t.driver.motion?.body){act(t.driver,'sit',{here:true});t.driver.seated=true}
 if(d<72){
 function avoid(o,foot){if(o===t||!o.at||Math.abs(o.at.y-a.y)>2.6)return
 let ahead=(a[axis]-o.at[axis])*s,across=Math.abs(a[side]-o.at[side]);if(ahead<=0||ahead>31)return
 let perpendicular=!foot&&Math.abs(Math.sin(t.rotation.y-o.rotation.y))>.65
 if(perpendicular&&o.lane&&o.roadV>0&&!o.ruined){let f=(o.at[side]-a[side])*o.lane[1];if(f< -4||f>ahead+4||f>4&&(ahead+1<f||Math.abs(ahead-f)<=1&&!cross))return}
 else if(across>(foot?1.54:perpendicular?3.6:2.21))return
 let gap=Math.max(0,ahead-(foot?3.3:perpendicular?4.3:5.65));hard=Math.min(hard,gap/Math.max(.001,dt));goal=Math.min(goal,gap*1.25,Math.sqrt(16*gap))}
 for(let o of near(t,35,'motorArt'))avoid(o,false)
 if(!car)avoid(p,true)
 for(let o of near(t,18,'avatar'))if(o.ny&&o.lane)avoid(o,true)
 if(car?.policeCall&&d<35)goal=0
 }
 if(t.silkBrake>time.now)goal=0
 let speed=t.ruined?0:Math.min(hard,Math.max(old-dt*15,Math.min(goal,old+dt*3.6)))
 if(speed<.06)speed=0
 let audible=d<23&&speed>1&&p.voyage.mode===3
 if(audible&&!t.engine)t.engine=sound('cdn/sfx-vintage-v8-truck-engine-idle-low-growl-loop.mp3',t,{loop:true,gain:.01})
 if(t.engine){if(!audible){t.engine.stop(.1);t.engine=null}else{t.engine.gain=.1*Math.min(1,(23-d)/14);t.engine.rate=.75+speed*.04}}
 a[axis]-=s*speed*dt;if(a[axis]<start)a[axis]+=len;if(a[axis]>start+len)a[axis]-=len
 t.roadV=t.pace=speed
 if(d<35&&t.motorArt!==undefined&&!t.ruined){if(a.y<-.3){a.y=pavement(a.x,a.z);t.sink=0}settle(t,dt,speed,old,0)}else if(!t.ruined){a.y=pavement(a.x,a.z);t.spin=(t.spin||0)-speed*dt/.416}
 }
}
