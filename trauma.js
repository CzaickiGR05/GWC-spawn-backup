import {defend} from "./liberty"
import {injury,buildsHP,immune} from './durability'
import {bleed} from './spatter'
import {demolition} from './fracture'
import {move} from 'lib/motion/move'
import {limp,knock} from 'lib/motion'
import {sound} from './heroMix'
export const schema='range'
const launch=spawn({trauma:{value:1,min:.5,max:1.65}})
export function hurt(p,n,cause,x,z,lift){let v=p.voyage;if(immune(p))return;if(v.hero===46&&p.peace?.guard>time.now){p.peace.reflect=true;return}if(v.hero===44&&/flash|blind|illusion/i.test(cause))return;if([40,44,45].includes(v.hero)&&p.ringState?.shield>time.now){p.ringState.reflect=true;return}if(v.hero===30&&p.polarity?.shield>time.now){if(/bullet|shot|metal|gun|dart|blade|round|missile/i.test(cause))p.polarity.reflect={x,z};return}if(v.hero===29&&p.mi6?.magnet>time.now&&/bullet|shot|metal|gun|dart|blade|round|missile/i.test(cause)){spawn({qPulse:3,at:p.at,size:[1,1,1],passable:true,ends:time.now+.18});return}if(v.hero===7&&defend(p,n,cause,x,z))return;if(v.hero===5&&p.armor?.ward)return;if(v.hero>=3&&(p.spSafe>time.now||v.hero!==6&&cause==='HARD FALL'))return;if(v.hp<=0||v.mode!==3||me.god||p.player!==me)return
 if(v.hero===34&&p.crown){let j=p.crown;if(j.lock>time.now)return;if(j.guard>time.now){j.guard=0;j.counter=true;return}if(j.armor>time.now)n*=.31}
 if(v.hero===24&&p.parr){let j=p.parr;if(j.ram>time.now)return;if(j.guard&&x*Math.sin(j.r)+z*Math.cos(j.r)>=0){v.hp=Math.max(0,v.hp-injury(v,n,cause)*.09);if(n>=12)v.charge=Math.min(100,v.charge+n*.7);v.hit=.25;return}}
 if(v.hero===23&&p.wish?.until>time.now&&n<20){v.hp-=Math.min(3,Math.max(0,v.hp-10));v.charge=Math.min(100,v.charge+14);return}
 n=injury(v,n,cause);if(n<=0)return;v.hp=Math.max(0,v.hp-Math.max(1,Math.round(n)));v.hit=1;p.impactTime=time.now;p.reason=cause;p.lastHurt=time.now
 if(v.hero===20&&v.hp>0&&(p.feral?.surge>time.now||p.feral?.hot>time.now))return
 if(v.hero<2&&n>=17)bleed(p.at.x,p.at.y,p.at.z,[0,.15,0],!v.hp)
 if((n<17&&!(cause==='BLAST'&&n>=8&&v.hero>=2)||v.seat)&&v.hp){if(cause!=='BAILOUT')return;v.hit=.09+n*.018;p.impactTime=-10;p.lastHurt=null}
 let m=p.motion.move,scale=(lift>0?launch.trauma.value:.55)*(buildsHP[v.hero]||buildsHP[0])[4]
 p.fallState={vx:x*scale+(lift>0?m.x*.55:0),vz:z*scale+(lift>0?m.z*.55:0),vy:Math.max(0,lift)*scale,until:time.now+Math.min(2,.78+n*.017),kick:[x,lift,z],start:time.now}
 if(!v.hp)page.moment(cause,3,1)
}
export function shock(x,y,z,r,space=mainCamera.at.space){if(space===1)demolition(x,y,z);for(let p of having('voyage','player'))if(p.player===me){let b=p.voyage.seat?.at||p.at,dx=b.x-x,dz=b.z-z,d=Math.hypot(dx,dz,b.y-y),s=1-d/r;if(s<=0||b.space!==space)continue;if(Math.hypot(dx,dz)<.4){dx=-Math.sin(p.rotation.y);dz=-Math.cos(p.rotation.y)}let k=(2+9*s)/Math.max(.4,Math.hypot(dx,dz));hurt(p,122*s,'BLAST',dx*k,dz*k,1+5.7*s)}}
export function reset(p){if(p.performer?.motion?.limp)limp(p.performer,false,0);p.fallState=null;p.reason='';p.lastHurt=null}
export function tumble(p,dt){let f=p.fallState,b=p.performer,v=p.voyage;if(!f)return false
 if(!v.seat&&(v.hero>=2||!b?.at)){
  // No avatar ragdoll on the suit. Drive the capsule through knockback and recovery.
  let m=p.motion.move,t=time.now
  if(!f.started){m.vy=f.vy;f.started=true;f.until=t+(v.hero===4?.25:.38);if(v.hero===4){v.jet=0;if(p.armor)p.armor.slam=false}}
  if(!Number.isFinite(f.until))f.until=t+.38
  let drag=Math.exp(-dt*(m.airborne?.74:6));m.x=f.vx*=drag;m.z=f.vz*=drag;m.y=0;m.hands=false
  move(p,dt);f.flying=m.airborne&&t-f.start<2
  if(v.hero===3){v.spPose=19;v.spPhase=Math.min(1,(t-f.start)/.52)}v.hit=Math.max(0,v.hit-dt*2)
  if(v.hp>0&&(t>f.until&&(!f.flying||v.hero===4)||t-f.start>1.35)){p.fallState=null;m.step=.32}
  return true
 }
 if(!b?.at||v.seat)return false
 let m=p.motion.move
 if(!f.started){m.vy=f.vy;if(!f.bail)limp(b,true);f.started=true;if(!f.bail)sound('cdn/sfx-heavy-body-thud-on-dirt.mp3',null,{gain:.6})}
 if(f.bail&&!f.free&&time.now-f.start>.115){limp(b,true);f.free=time.now;f.kick=null}
 if(f.free&&f.landed&&!f.rising&&b.motion.limp){
 let age=time.now-f.free,s=Math.max(.1,Math.hypot(f.vx,f.vz)),x=f.vx/s,z=f.vz/s,k=Math.min(5,1+s*.26)
 if(!f.roll){knock(b,'chest',[(x+.55*z)*k,-1.6,(z-.55*x)*k]);knock(b,'hips',[-x,1.1,-z]);f.roll=true}
 else if(age>.075&&!f.flung){knock(b,'leftUpperArm',[z*3,-2,-x*3]);knock(b,'rightUpperLeg',[-x*2,2,-z*2]);f.flung=true}
 }
 if(!f.rising){
 let drag=Math.exp(-dt*(m.swims?7:m.airborne||m.vy>0?.16:f.bail?2.35:4.5))
 f.vx*=drag;f.vz*=drag;m.x=f.vx;m.z=f.vz;m.step=.04;m.hands=false
 let bx=p.at.x,bz=p.at.z,down=m.vy
 move(p,dt)
 if(dt>0&&time.now-f.start>.095){let x=(p.at.x-bx)/dt,z=(p.at.z-bz)/dt;if(Math.abs(x)<Math.abs(f.vx)*.29)f.vx*=-.15;if(Math.abs(z)<Math.abs(f.vz)*.29)f.vz*=-.15}
 if(f.bail&&!f.landed&&!m.airborne&&m.vy<=0&&(m.stands||m.swims)){
 f.landed=time.now;f.until=Math.max(f.until,time.now+.55);let loss=m.swims||v.hero>=3?0:Math.round(injury(v,f.damage||0,'BAILOUT'))
 if(!me.god&&loss){v.hp=Math.max(0,v.hp-loss);v.hit=Math.min(.85,loss*.024);p.impactTime=time.now;p.lastHurt=time.now;if(loss>=17)bleed(p.at.x,p.at.y,p.at.z,[0,.15,0],!v.hp)}
 if(!m.swims)sound('cdn/sfx-heavy-body-thud-on-dirt.mp3',null,{gain:.76,rate:.85})
 }
 if(m.airborne||m.vy>0){f.flying=true;f.until=Math.max(f.until,time.now+.47)}else if(f.flying){f.flying=false;f.vx*=f.bail?.81:.61;f.vz*=f.bail?.81:.61;if(!f.bail&&!m.swims&&down< -2){sound('cdn/sfx-heavy-body-thud-on-dirt.mp3',null,{gain:.76,rate:.85});v.hit=.52;if(down< -5&&!f.bounced){m.vy=-down*.15;f.bounced=true}}}
 }
 if(!f.bail&&f.kick&&b.motion.limp&&time.now>f.start+.06){if(!v.hp){let a=p.rotation.y;knock(b,'rightUpperArm',[1.3,-1,1]);knock(b,'hips',[-.85,-1.8,.3]);knock(b,'chest',[1.1+Math.sin(a)*2.3,-.4,Math.cos(a)*2.3])}knock(b,'chest',f.kick.map(n=>n*.49));knock(b,'hips',f.kick.map(n=>-n*.13));f.kick=null}
 if((!f.bail||f.landed)&&time.now>f.until&&v.hp>0){if(!f.rising){m.x=m.z=0;limp(b,false,.62);f.rising=true}if(time.now>f.until+.62){p.fallState=null;return false}}
 v.hit=Math.max(0,v.hit-dt*2.2);return true}
