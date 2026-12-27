import {blastDC,smashDC} from './impactDC'
// Local to the player like Gotham traffic. Never hand a Gotham target to story space 21.
import {raycast} from 'lib/ray'
import {earnUM} from './umRate'
import {sound} from './heroMix'
import {flash,impact} from './incidentArt'
const {hypot:H,min,max,sin,cos,abs}=Math
export function onBeat(p){let v=p?.voyage;return v?.inGame&&v.destination===10&&!v.story&&!p.inquiry&&(v.seat?.at||p.at)?.space===21}
export function suspects(p){let e=p?.gcpd;if(!e||e.cleared||!onBeat(p)||p.voyage.mode!==3)return [];return e.targets.filter(o=>o.at&&!o.valeDead&&!o.inCab)}
export function lineClear(a,b,ignore){let x=b.x-a.x,y=b.y-a.y,z=b.z-a.z,d=H(x,y,z);if(d<.52)return true;return !raycast([21,a.x,a.y,a.z],[x/d,y/d,z/d],d-.44,ignore)}
export function sight(p){let c=mainCamera,r=c.rotation.y,k=c.rotation.x,a=c.at,best=Infinity,mark
 for(let o of suspects(p)){let b=o.at,x=b.x-a.x,y=b.y+1-a.y,z=b.z-a.z,d=H(x,y,z),l=y*sin(k)-(x*sin(r)+z*cos(r))*cos(k),miss=Math.sqrt(max(0,d*d-l*l)),width=o.crimeAuto?2.25:.93,score=miss/(width+.032*d)+d*.002
 if(l>0&&d<104&&score<1.13&&score<best&&lineClear(a,{x:b.x,y:b.y+1,z:b.z},p)){mark=o;best=score}}
 return mark}
export function intervene(p){let e=p.gcpd;if(!e||e.cleared||e.engaged||!onBeat(p))return;e.engaged=true;e.since=e.age;e.canUse=false;p.gothamFight=true;e.fresh=true}
export function intent(p,I,full){let e=p.gcpd;if(!onBeat(p))return
 if(full&&I.ultimate)blastDC(p.at.x,p.at.y,p.at.z,15,210)
 else if(I.fight||I.fire||I.trick){let now=time.now,cam=mainCamera,melee=I.fight,k=melee?0:cam.rotation.x,r=cam.rotation.y,x=-sin(r)*cos(k),y=sin(k),z=-cos(r)*cos(k),a=melee?p.at:cam.at
  if(!(p.carPunch>now)){let h=raycast([21,a.x,a.y,a.z],[x,y,z],melee?3.35:120,p),power=melee?(p.motion.move.airborne?89:43):I.trick?25:21
   if(h?.thing&&smashDC(h.thing,power,x*power*.116,z*power*.116,{x:h.x,y:h.y,z:h.z}))p.carPunch=now+(melee?.26:.18)}}
 if(!e||e.cleared)return
 if(full&&I.ultimate)e.ultAt=time.now
 if(e.engaged||!(I.fire||I.trick||I.ultimate&&full||I.fight&&p.motion.move.airborne))return
 let a=p.at;for(let o of suspects(p)){let b=o.at;if(H(b.x-a.x,b.y+1-a.y,b.z-a.z)<(I.ultimate&&full?19:I.fire?12:8)&&lineClear(a,{x:b.x,y:b.y+1,z:b.z},p)){intervene(p);break}}
}
export function inflict(p,o,n,strong,um,assist=false){let e=p.gcpd,t=time.now,a=o?.at,b=p.voyage.seat?.at||p.at
 if(!e||e.cleared||!a||o.valeDead||!(n>0)||o.inCab)return false
 if(!assist)intervene(p)
 if(assist)n=min(n,max(0,o.valeHP-1))
 // One 15% allowance per activation, including delayed, repeating and reflected hits.
 if(o.crimeKind==='boss'&&um){let key=e.ultAt??-1;if(o.ultKey!==key||key<0&&t>(o.umExpires||0)){o.ultKey=key;o.umExpires=t+8;o.budget=o.valeHP<=.05*o.maxCrime?o.maxCrime:min(.15*o.maxCrime,o.valeHP-1)}n=min(n,o.budget);o.budget-=n}
 if(n<=0)return false
 n=min(n,o.valeHP);o.valeHP-=n;let dead=o.valeDead=o.valeHP<=.001
 if(!assist){p.enemyHitAt=t;p.impactTime=t;if(!um)earnUM(p.voyage,min(7,n*.22))}
 if(o.crimeAuto){let car=e.car;car.damage=1-o.valeHP/o.maxCrime;car.tire=car.tire||car.damage>.34;car.slowUntil=t+(p.voyage.hero===3?2.25:.44);if(dead)car.bail=true}
 else{let heavy=o.crimeKind==='boss'||o.crimeKind==='heavy',dx=a.x-b.x,dz=a.z-b.z,f=min(1.8,n*.037)*(heavy?.36:1)/max(.1,H(dx,dz));if(!assist){o.kx=dx*f;o.kz=dz*f}
 if(dead){o.downAt=e.age;o.yields=!heavy&&!strong&&n<20;o.silkAir=null;o.at.y=o.floorY}
 if(dead||!heavy||n>=29||um){o.hitAt=t;o.valeWind=0;o.attack=null;o.next=e.age+(heavy?.38:.77);o.stagger=t+(heavy?.15:.31)}}
 if(dead||!(o.nextSpark>t)){
  o.nextSpark=t+.17
  let pos=[21,a.x,a.y+(o.crimeAuto?.77:1.23),a.z];impact(pos,o.crimeAuto,dead)
  sound(o.crimeAuto?dead?'cdn/sfx-car-crash-heavy-metal-garage-door-crumple.mp3':'cdn/sfx-metallic-impact-snap.mp3':dead?'cdn/sfx-heavy-punch-smack.mp3':'cdn/sfx-heavy-leather-punch-impact.mp3',pos,{gain:assist?.21:.53,rate:dead?.79:1})
  if(!assist){let label=dead?(o.crimeAuto?'DISABLED':o.yields?'SURRENDER':'KO'):'−'+Math.ceil(n);flash(o,label,dead)}
 }
 return true
}
export function crimeHit(p,x,y,z,r,n,strong,um,only){let hit=false
 for(let o of suspects(p)){if(only&&only!==o)continue;let a=o.at
 if(!only){let d=H(a.x-x,max(0,abs(a.y+.92-y)-.82),a.z-z);if(d>r+(o.crimeAuto?1.83:.41))continue}
 if(inflict(p,o,n,strong,um))hit=true}
 return hit}
