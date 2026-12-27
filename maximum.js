import {pressure as vuBlast,hitRide as vuHit} from './damage'
import {damageCrate,damageShark} from './umRate'
import {cancel} from './mercAction'
import {sparks} from './poolFX'
import {alarm,bystander} from './reactions'
import {raycast} from 'lib/ray'
import {foes,realmHit} from './realm'
import {sound} from './heroMix'
export {jab} from './asides'
import {scatter} from './fracture'
import {rebound} from './rebound'
const {sin,cos,min,max,hypot}=Math
function cast(p,y,d,l,offset=0){let a=p.at;return raycast([a.space,a.x+d[0]*offset,a.y+y,a.z+d[2]*offset],d,l,p)}
export function acrobat(p,m,dt,x,z,jump,r){
 const j=p.merc||(p.merc={}),t=time.now,s=sin(r),c=cos(r),X=x*c-z*s,Z=-x*s-z*c,L=hypot(X,Z),d=L?[X/L,0,Z/L]:[-s,0,-c],speed=m.swims?4.4:p.shoulder?3.5:p.voyage.spDodge.held?10.8:7.6
 let g=1-Math.exp(-dt*16);m.x+=(X*speed-m.x)*g;m.z+=(Z*speed-m.z)*g
 if(L>.1||jump||p.shoulder||j.slash>t||j.super>t)j.idle=j.em=0
 if(!m.airborne||m.swims){j.ground=t;j.used=false}
 if(jump&&!(j.super>t))j.want=t+.14
 if(j.want>t&&!j.used){
  let lip=cast(p,-.24,d,1.25)||cast(p,.48,d,1.12)
  if(lip){let reach=lip.distance+.29,a=p.at,top=raycast([a.space,a.x+d[0]*reach,a.y+1.35,a.z+d[2]*reach],[0,-1,0],1.98,p)
   if(top&&top.ny>.65&&top.y-a.y<1.13){let rise=top.y-a.y+.9
    if(rise>.33&&!cast(p,rise-.72,d,reach+.12)&&!cast(p,rise+.68,d,reach+.12)&&!cast(p,.78,[0,1,0],rise+.22)){
     m.vy=Math.sqrt(2*19.5*(rise+.31));j.vault=t+.52;j.over=d;j.want=0;j.used=true;j.drop=0
     sound('cdn/sfx-soft-leather-holster-rustle-small-metal-clasp-click.mp3',p,{gain:.38,rate:1.36})
    }
   }
  }
  if(!j.used&&j.ground>t-.1){m.vy=7.65;j.ground=-1;j.want=0}
 }
 if(j.vault>t&&j.over){m.x=j.over[0]*5.2;m.z=j.over[2]*5.2;m.step=.48}
 if(m.airborne)m.vy-=9.5*dt
 if(m.swims)j.drop=j.roll=j.vault=0
 if(m.vy< -10&&!m.swims)j.drop=t+.24
 if(!m.airborne&&j.drop>t){j.roll=t+.54;j.drop=0;sound('cdn/sfx-heavy-metal-ground-slam.mp3',p,{gain:.26,rate:1.52})}
 if(j.lunge>t){m.x=-s*14;m.z=-c*14}
 if(j.super>t){m.x=0;m.z=0}
 if(j.aim>t||j.slash>t||p.shoulder||j.super>t){p.rotation.y=r;p.faceAimUntil=t+.12}
}
function circle(p,k,size,seconds){let a=p.at,o=spawn({at:[a.space,a.x,a.y-.67,a.z],mercPart:k,passable:true,size:[size,.9,size],ends:time.now+seconds});return o}
export function maximum(p,dt,input,boxes,fish,remove){let j=p.merc||(p.merc={}),v=p.voyage,t=time.now,a=p.at,r=p.strikeYaw??mainCamera.rotation.y,k=mainCamera.rotation.x,d=[-sin(r)*cos(k),sin(k),-cos(r)*cos(k)],f=[-sin(r),0,-cos(r)],m=p.motion.move
if(j.ammo==null)j.ammo=14;
if(p.fallState||v.seat){cancel(j);return}
if(hypot(m.x,m.z)>.35||p.shoulder||j.super>t||j.slash>t||j.load>t||input.fire||input.fight||input.trick||input.ultimate||m.airborne){j.idle=0;j.em=0}else j.idle=(j.idle||0)+dt;if(j.idle>15)j.idle=0
if(j.load&&j.load<=t){j.load=0;j.ammo=14}
let list=(a.space===4||a.space===7||a.space===21&&!p.voyage.story&&p.voyage.destination===10)?[...foes()]:a.space===1?boxes.map(b=>b.t).filter(Boolean):[];if(fish)list.push(fish);for(let u of near(p,100,'motorArt'))list.push(u)
function hit(u,n,um=false){let b=boxes.find(o=>o.t===u),q=u.at,x=q.x-a.x,z=q.z-a.z,l=hypot(x,z)||1;if(b){if(damageCrate(v,b,n,um)<=0){scatter(q.x,q.y,q.z,x/l,z/l,8);remove(u);b.t=null;b.resp=12}}else if(u===fish){damageShark(v,um?v.boss<=5?0:max(1,v.boss-15):max(0,v.boss-n/6),um);u.white.pain=1}else if(u.jewel!==undefined){realmHit(p,q.x,q.y,q.z,2,n,true,um,false,u);if(u.at&&u.jewel!==22&&!u.crimeAuto){u.at.x+=x/l*(um?7:.6);u.at.z+=z/l*(um?7:.6);u.valeNext=t+1.4}}else rebound(p,{thing:u,x:q.x,y:q.y+.7,z:q.z,nx:-x/l,ny:.13,nz:-z/l},[x/l,0,z/l],um);;;j.hitUntil=t+.18;if(!um)sound('cdn/sfx-heavy-body-thud-on-dirt.mp3',p,{gain:.4,rate:1.37})}

if(j.super>t){if(!j.slam&&j.super-t<.79){j.slam=true;let center=[a.space,a.x,a.y-.67,a.z];spawn({poolFX:5,at:center,passable:true,ends:t+.76});sparks(center,true);circle(p,14,14,.3);p.impactTime=t;spawn({passable:true,at:[a.space,a.x,a.y+1,a.z],color:[.64,.26,324],"light/lamp":{intensity:750,range:22,castShadow:false},ends:t+.29});sound('cdn/sfx-heavy-metal-ground-slam.mp3',p,{rate:.67});for(let u of list)if(hypot(u.at.x-a.x,u.at.y-a.y,u.at.z-a.z)<36)hit(u,190,true)}return}
if(input.ultimate&&v.charge>=100){cancel(j);p.shoulder=p.touchAim=false;p.umLeft=75;j.super=t+1.65;j.slam=false;j.aim=j.slash=0;v.charge=0;p.spSafe=t+1.65;sound('cdn/sfx-jet-ignition-booming-whoosh.mp3',p,{rate:.61});return}
// Left shift is also sprint. A moving hold never spends a blink.
if(v.spDodge.pressed)j.press=t
let tap=v.spDodge.released&&j.press!=null&&t-j.press<.22
if(v.spDodge.released)j.press=null
if((input.trick||tap||v.spDodge.pressed&&hypot(m.x,m.z)<.35&&hypot(p.walk.move.forward,p.walk.move.right)<.1)&&!(j.blink>t)){
 let l=8
 for(let y of [-.54,.1,.61])for(let w of [-.22,.22]){
  let q=raycast([a.space,a.x+cos(r)*w,a.y+y,a.z-sin(r)*w],f,8.5,p);if(q)l=min(l,max(0,q.distance-.44))
 }
 cancel(j);p.shoulder=p.touchAim=false;j.blinkPose=t+.17;j.blink=t+1.25;p.spSafe=t+.37
 sparks([a.space,a.x,a.y,a.z]);circle(p,12,1,.17);a.x+=l*f[0];a.z+=l*f[2];p.rotation.y=r
 sparks([a.space,a.x,a.y,a.z]);circle(p,12,1.36,.21)
 spawn({style:'position:absolute;inset:0;background:#b7f9ff41;pointer-events:none',ends:t+.073});sound('cdn/sfx-short-pneumatic-thruster.mp3',p,{rate:1.49})
}
if(j.blinkPose>t){if(input.fight)j.queue=true;return}
if(input.fight&&j.slash>t&&j.slash-t<.34)j.queue=true
if((input.fight||j.queue)&&!(j.slash>t)){
 let combo=j.combo!=null&&j.slash>t-.58?(j.combo+1)%3:0
 cancel(j);p.shoulder=p.touchAim=false;j.combo=combo;j.slash=t+.43;j.contact=t+.185;p.rotation.y=r
 if(j.combo===2)j.lunge=t+.16
 ;;sound('cdn/sfx-metal-disc-fast-whoosh.mp3',p,{rate:1.43-j.combo*.17,gain:.52})
}
if(j.contact&&t>=j.contact){
 j.contact=0
 let connected=false
 for(let side of [-1,1])spawn({poolFX:4,at:[a.space,a.x,a.y+.31,a.z],passable:true,rotation:[0,r+(j.combo===1?side*1.17:0),side*[.47,.09,.9][j.combo]],ends:t+.087})
 for(let u of list){let q=u.at;if(!q)continue;let x=q.x-a.x,z=q.z-a.z;if(hypot(x,q.y-a.y,z)<3.7&&(j.combo===1||x*f[0]+z*f[2]>-.35)){
  let stop=raycast(a,[x,q.y-a.y,z],hypot(x,q.y-a.y,z)-.4,p)?.thing
  if(stop&&stop!==u&&stop.at?.parent!==u)continue
  hit(u,[37,46,82][j.combo]);connected=true
 }}
 if(!connected){let wall=cast(p,.32,f,1.87);if(wall)rebound(p,wall,f)}else{p.impactTime=t-.27;sound('cdn/sfx-metallic-impact-snap.mp3',p,{gain:.47})}
}
if(j.slash>t)return
if(j.load>t){j.pitch=k;return}
if((input.reload&&j.ammo<14)||!j.ammo){j.roll=j.vault=j.em=j.idle=0;j.load=t+.8;j.aim=t+1.08;sound('cdn/sfx-metallic-cylinder-click-open-brass-cases-rattling-and-clack-shut.mp3',p,{rate:1.55});return}
if(p.shoulder||j.aim>t)j.pitch=k
if(!input.fire||j.next>t)return
j.em=j.roll=j.idle=j.vault=0;j.aim=t+.74;j.pitch=k;j.next=t+.165;j.side=j.side===1?-1:1;p.shotAt=j.shot=t;j.ammo--;p.rotation.y=r;;
sound('cdn/sfx-revolver-shot.mp3',p,{gain:.69,rate:j.side===1?1.04:.98})
let o=mainCamera.at,q=raycast(o,d,135,p),surface=q?{...q}:null,dist=q?q.distance:135,target=null
for(let u of list){
 let x=u.at.x-o.x,y=u.at.y-o.y+(u.jewel===22?1.65:u.jewel!==undefined?.84:0),z=u.at.z-o.z,l=x*d[0]+y*d[1]+z*d[2],radius=u===fish?2.25:u.jewel===22?1.58:u.jewel!==undefined?.83:.64
 if(surface?.thing===u||surface?.thing?.at?.parent===u){target=u;break}
 if(u.motorArt!==undefined||l<.4||l>=dist)continue
 if(hypot(x-l*d[0],y-l*d[1],z-l*d[2])<radius){target=u;dist=l}
}
let person=null
if(a.space===1){alarm(a.x,a.z,false);person=bystander(p,o,d,dist)}
if(person){dist=hypot(person.x-o.x,person.y-o.y,person.z-o.z);j.hitUntil=t+.16}
else if(surface&&(surface.thing?.motorArt!==undefined||surface.thing?.at?.parent?.motorArt!==undefined)&&surface.distance<=dist+.1)rebound(p,surface,d)
else if(target)hit(target,49)
else if(surface)rebound(p,surface,d)
let x=a.x+f[0]*.85*cos(k)+cos(r)*j.side*.196,y=a.y+.46+.8*sin(k),z=a.z+f[2]*.85*cos(k)-sin(r)*j.side*.196,X=o.x+d[0]*dist-x,Y=o.y+d[1]*dist-y,Z=o.z+d[2]*dist-z
let rot=[Math.atan2(Y,hypot(X,Z)),Math.atan2(-X,-Z),0]
spawn({poolFX:1,passable:true,at:[a.space,x,y,z],rotation:rot,ends:t+.054})
spawn({mercPart:13,passable:true,at:[a.space,x+X/2,y+Y/2,z+Z/2],rotation:rot,size:[.46,.46,hypot(X,Y,Z)],ends:t+.042})
}
