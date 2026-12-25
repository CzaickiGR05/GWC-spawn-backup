import {balance} from "./balanceRC"
import {cheer,handsUp} from './airtime'
import {equipped} from './outfits'
import {wade} from './wade'
import {reachBar} from './scooterPose'
import {state,cancel} from './mercAction'
import {remarks,quiet} from './asides'
const {sin,cos,PI,min,max,abs,hypot}=Math
function ease(n){let a=min(1,max(0,n));return a*a*(3-2*a)}
export function mannequin(at,r,skin){let root=spawn({fitting:true,passable:true,at,rotation:[0,r,0]});root.bits=[];root.cut=skin?.visualOverride?.poolCut||0;pose(root);return root}
function pose(root,p,dt){
 const v=p?.voyage,m=p?.motion?.move,t=time.now,j=p?.merc||{},act=p?j.action:'rest'
 const seat=act==='ride',scoot=seat&&v.seat?.motorArt===26,yaw=scoot?v.seat.barYaw||0:0,bike=seat&&(v.seat?.motorArt===24||v.seat?.motorArt===80),swim=act==='swim',air=act==='air'||act==='vault',run=act==='stride'||swim?min(1,hypot(m.x,m.z)/6):0,phase=j.phase||0,step=sin(phase)*run
 const em=act==='emote'?j.face:-1,look=em>=0||act==='aside',slash=act==='slash',sw=slash?1-(j.slash-t)/.43:0,cut=sin(sw*PI),sweep=ease((sw-.12)/.56),spin=slash&&j.combo===1,heavy=slash&&j.combo===2
 const gun=act==='gun'||act==='load',fire=max(0,1-(t-(j.shot??-10))/.17)**2,cosmic=act==='cosmic'?1-(j.super-t)/1.65:0,grow=cosmic?ease(min(cosmic*3.8,(1-cosmic)*3)):0,S=1+grow*4,roll=act==='roll'?1-(j.roll-t)/.54:0,vault=act==='vault'?sin(PI*(j.vault-t)/.52):0
 const blink=act==='blink'?ease((j.blinkPose-t)/.17):0
 let stride=step,strafe=0
 if(gun&&m&&!m.airborne){let yaw=p.rotation.y;stride=-sin(phase)*(m.x*sin(yaw)+m.z*cos(yaw))*.126;strafe=sin(phase)*(m.x*cos(yaw)-m.z*sin(yaw))*.115}
 const suitId=root.cut||0
 let oSide=0,n=0
 function part(parent,k,x,y,z,a=0,b=0,d=0,w=1,h=1,l=1){
  let o=root.bits[n++],model=k+20*(k===10?0:suitId)
  if(suitId===30&&k!==10){
   model=1200+k+(oSide>0?20:0)
   if(k===1&&!seat)y-=.085
   if(k===2){y+=.043;z-=.068}
   if(k===3){x*=1.54;y=.032;z=-.179;b*=1.45}
   if(k===4&&!scoot){x*=1.318;y+=.014;d+=oSide*.075}
   if(k===5&&!scoot)y+=.037
   if(k===6)x*=1.37
   if(k===7&&!seat)y+=.085
   if(k===9&&!gun){x*=1.74;y-=.044}
   if(k===15){x*=1.23;y+=.018;z+=.082}
  }
  // Independent torn sleeves, lenses and mismatched pauldrons.
  if((suitId===20||suitId===21||suitId===22||suitId===26)&&(k===3||k===4||k===5)&&(k===5?oSide:x)>0)model+=600
  if(!o){o=spawn({mercPart:model,passable:true,rotation:[0,0,0],at:[parent,x*S,y*S,z*S]});root.bits.push(o)}
  if(o.mercPart!==model)o.mercPart=model
  // Track only a single target per bone. Interpolate through the shortest arc,
  // never mix two live animations (or interpolate across a weapon reparent).
  if(!scoot&&p&&dt>0&&k<=7&&o.at.parent===parent&&act!=='cosmic'&&act!=='roll'&&!spin&&root.lastAction!=='cosmic'&&root.lastAction!=='roll'){
   let rate=slash||gun?46:act==='air'||act==='vault'||act==='blink'?33:24,amount=1-Math.exp(-dt*rate)
   let r=o.rotation,blend=(now,next)=>now+Math.atan2(sin(next-now),cos(next-now))*amount
   a=blend(r.x,a);b=blend(r.y,b);d=blend(r.z,d)
  }
  o.at=[parent,x*S,y*S,z*S];o.rotation=[a,b,d];o.size=[w*S,h*S,l*S];return o
 }
 let crouch=sin(roll*PI),slam=cosmic?ease((cosmic-.42)*9)*grow:0,breath=.006*sin(t*2.8)*(1-run),shake=em===3?sin(t*22):0,shim=em===1?sin(t*11):0,hurt=act==='hurt'?1:0
 let lean=scoot?-.19:seat?(bike?-.28:-.04):swim?-1.12*run:gun?-.04:-.165*run-.54*vault-.64*(em===3?1:0)-.84*slam-roll*2*PI-(heavy?.38:.13)*cut+hurt*.45-blink*.63
 let torso=part(root,1,.062*shim,scoot?.132:seat?.9:swim?1.12+.035*sin(t*6):.9+breath+.031*abs(step)-.21*crouch-.32*slam-.11*cut-.21*blink+.019*shake,swim?.22*run:0,lean,spin?sweep*2*PI:gun?0:.105*step+(slash?.46*sin(sw*2*PI):0),yaw*.16+.118*shim+.14*vault+.035*shake)
 let head=part(torso,2,0,.694+.002*sin(t*3),-.007,scoot?.165:swim?.84*run:gun?.04+(j.pitch||0)*.6:.13*run+(em===3?.55:0)-.48*crouch+(bike?.21:0)+.12*sin(t*9)*Number(em===1),scoot?yaw*.58:em===2?.49*sin(t*12):.045*sin(t),look?.18+.04*sin(t*4):0)
 for(let s of [-1,1]){let lens=slash||gun?.57:em===2?s===1?1.5:.41:em===3?.42:j.surprise>t?1.82:look?1.42:1;part(head,3,.05*s,.011,-.126,0,-s*.28,.13*s,1,lens,1)}
 for(let s of [-1,1]){
  let a=-.62*step*s-.1,b=0,d=s*.14,e=.29+.65*run,f=0,g=0,recoil=j.side===s?fire:0,point=false
  if(blink){a=-.84;d=s*.46;e=.16}
  if(air){d=s*(.49+.22*vault);a=.21+.9*vault;e=.26}
  if(swim){a=t*5+s*PI/2;d=s*.58;e=.4}
  if(seat){a=bike?1.32:.98;e=bike?.36:.53;d=s*.03;b=s*(bike?-.08:.08)}
  if(em===0&&s===1){a=.49;d=1.83;e=.32;g=.9+.62*sin(t*14)}
  if(em===1||em===3&&s===1||look&&em<0&&s===1){a=(em===3?2.18:1.46);e=.42+.13*sin(t*10);d=.05*s;b=.19*s;point=true}
  if(em===2){a=1.28+.14*s;b=s*.13;e=1.43;f=s*1.49;g=-s*.23}
  if(gun){a=1.29+recoil*.27+(j.pitch||0);b=s*.066;e=.32;d=0}
  if(crouch){a+=1.1*crouch;e+=1.28*crouch}
  if(slash){
   a=heavy?2.72-1.85*sweep:spin?1.15+.28*s:1.56+s*.43*sin(sw*PI*2);d=s*(spin?.47:.22);b=s*(spin?-1.28:(heavy?-.78:-1.31)+(heavy?1.59:2.58)*sweep);e=.22+.43*(1-cut)
  }
  if(cosmic){a=2.92-1.85*slam;e=.12;d=s*.38}
  if(scoot){[a,b,e]=reachBar(v.seat,s,.937,lean,yaw*.16,.246,.421,.295,.33);d=0}
  oSide=s
  let arm=part(torso,4,s*.246,.421,0,a,b,d),fore=part(arm,5,0,-.295,0,e,f,g)
cheer(v?.seat,s,arm,fore)
  let thigh=v?.seat?.motorArt===44?balance(v.seat).leg(s):scoot?1.38:seat?(bike?1.49:1.57):swim?.19*s*sin(t*9):air?.69+.5*s+vault*.71:stride*s*.95+.12+1.41*crouch+2.15*slam+.39*cut+blink*.85
  let knee=v?.seat?.motorArt===44?balance(v.seat).knee(s):scoot?-1.275:seat?(bike?-1.58:-1.22):swim?-.31:air?-1-.41*vault:-.16-.86*max(0,-stride*s)-1.93*crouch-1.78*slam-.52*cut-1.33*blink
  let leg=part(torso,6,.108*s,-.038,0,thigh,0,scoot?s*.03-yaw*.16:strafe*s+s*(bike?.185:.06+.19*cut+.22*slam));part(leg,7,0,-.408,0,knee)
  let draw=slash?min(1,sw*9,(1-sw)*9):0
  if(draw>.04)part(fore,8,0,-.416,0,(heavy?1.04:spin?.13:.48)*cos(sw*PI)+(1-draw)*1.87,0,s*(spin?.07:.13))
  else part(torso,15,s*.25,.542,.157,0,0,-s*.605)
  if(gun)part(fore,9,0,-.316,-.016,-1.57+recoil*.31+(j.load>t?(j.load-t)*7.854:0));else part(leg,9,s*.104,-.087,0,-PI*.5)
  const finger=point?1:.001;part(fore,16,0,-.394,-.041,0,0,0,.52*finger,5.2*finger,2*finger)
  part(leg,17,0,0,0,0,s<0?PI:0)
 }
 let h=cosmic&&suitId!==24?1:.0001;part(head,10,0,0,0,0,0,0,h,h,h)
}
import {perform as restingCast,restoreIdle} from './habits'
export function step(dt){restoreIdle(8);baseCastStep(dt);restingCast([8])}
function baseCastStep(dt){for(let p of having('player','voyage')){
 let v=p.voyage,o=p.poolRig
 if(!v.inGame||v.hero!==8||p.deck||p.crossing){if(o){if(p.player===me)quiet();for(let u of o.bits)destroy(u);destroy(o);p.poolRig=null;p.merc=null}continue}
 const skin=equipped(p,wade)
 if(!o)o=p.poolRig=mannequin([p,0,-.9,0],0,skin)
 o.cut=skin.visualOverride.poolCut||0
 let j=p.merc||(p.merc={}),m=p.motion.move;if(p.player===me)remarks(p,j,dt)
 j.phase=(j.phase||0)+dt*min(15,hypot(m.x,m.z)*2.38);o.at=v.seat?.motorArt===26?[v.seat,0,.805,.18]:[p,0,-.9,0]
 j.action=state(p,j,time.now)
 if(j.action==='ride'||j.action==='hurt'){cancel(j);j.press=null}
 if(j.action==='gun'||j.action==='load'||j.action==='slash'||j.action==='cosmic'){j.roll=j.vault=j.drop=0}
 if(j.action==='swim'||j.action==='stride'||j.action==='air'||j.action==='gun'||j.action==='load'||j.action==='vault')j.em=j.idle=0
 let face=j.action==='emote'||j.action==='aside' ,yaw=face?mainCamera.rotation.y+PI+.16-p.rotation.y:0
 let diff=yaw-o.rotation.y;if(!face&&j.action!=="rest"&&j.action!=="stride")o.rotation.y=0;else o.rotation.y+=Math.atan2(sin(diff),cos(diff))*(1-Math.exp(-dt*(face?15:27)))
 pose(o,p,dt);o.lastAction=j.action
}}
