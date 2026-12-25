import {balance} from './balanceRC'
import {cheer as coasterCheer,handsUp} from './airtime'
import {spector} from './spector'
import {equipped} from './outfits'
import {reachBar} from './scooterPose'
import {drape} from './moonCape'
import {hushMoon} from './lunarLines'
import {raycast} from 'lib/ray'
const {sin,cos,exp,hypot,min,max,abs,PI,atan2}=Math
function smooth(x){x=min(1,max(0,x));return x*x*(3-2*x)}
export function statue(at,yaw,skin){let root=spawn({at,rotation:[0,yaw,0],fitting:true,passable:true});root.cut=skin?.visualOverride?.moonCut||0;root.bits=[];root.open=0;animate(root,null,0);return root}
function animate(root,p,dt){
 let m=p?.motion.move,v=p?.voyage,j=p?.luna||{},t=time.now,ride=v?.seat,scoot=ride?.motorArt===26,bike=(ride?.motorArt===24||ride?.motorArt===80),swim=!ride&&m?.swims,air=!ride&&!swim&&m?.airborne,hurt=p?.fallState
 let guard=!ride&&j.dash>t,ult=!ride&&j.ult>t?2.85-j.ult+t:0,slash=!ride&&j.swing>t,heavy=slash&&j.combo===2,spin=slash&&j.combo===1,shoot=!ride&&(j.aim>t||p?.shoulder)&&!guard&&!slash&&!ult
 let face=!hurt&&!ride&&!air&&!swim&&!shoot&&!guard&&!ult&&!slash&&j.em>t?j.sign:-1,em=face>=0,idle=face===4,cheer=face===1,chuckle=face===3,bow=idle?smooth((t-j.spoke)*3)*smooth((j.em-t)*5):0
 if(j.stop>t&&p&&!ult)return
 root.open+=((air&&j.glide&&!slash&&!guard&&!ult?1:0)-root.open)*(1-exp(-dt*11))
 const glide=root.open,pace=m&&!ride?min(1,hypot(m.x,m.z)/6.4):0,phase=j.phase||0,step=sin(phase)*pace,land=j.land>t&&!air?sin((j.land-t)*PI/.29):0,vault=air&&j.vault>t?sin((j.vault-t)*PI/.58):0
 let u=slash?1-(j.swing-t)/j.duration:0,cut=sin(u*PI),sw=smooth((u-.14)*1.63),slam=ult?smooth((ult-1.16)*3.55)*smooth((2.7-ult)*1.65):0,flick=shoot?smooth((t-(j.shot??-1))/.132)*smooth((.237-t+(j.shot??-1))/.124):0
 let shift=shoot?-.23*(j.side||1)*flick:spin?sw*PI*2:heavy?0:slash?.61*sin(u*4*PI):-.105*step
 let lean=scoot?-.19:ride?bike?-.29:-.04:hurt?.52:guard?-.84:ult?-.95*slam:swim?-.96*pace:air?-.2-.66*glide-.49*vault:shoot?-.097:idle?-.12*bow:-.05-.18*pace-.31*land-(heavy?.91*smooth((u-.34)*4)*cut:.19*cut)
 let crouch=guard?.19:ult?.288*slam:air?0:.155*land+(heavy?.172:.074)*cut,breath=(.006*sin(t*2.34)+.002*sin(t*4.51))*(1-pace),bar=scoot?ride.barYaw||0:0
 let n=0
 function part(parent,k,x,y,z,a=0,b=0,c=0,size=1,fx=0){let o=root.bits[n++]
  if(!o){o=spawn({...(fx?{crescent:fx}:{moonPart:(root.cut===16&&x>0&&k===4?3:root.cut===16&&parent.moonPart===163&&k===5?8:k)+10*root.cut}),at:[parent,x,y,z],passable:true,rotation:[a,b,c]});root.bits.push(o)}
  if(fx&&o.crescent!==fx)o.crescent=fx
  if(dt&&k&&!scoot&&!spin&&o.at.parent===parent){let fade=1-exp(-dt*(slash||shoot||guard?46:19)),r=o.rotation,lerp=(x,y)=>x+atan2(sin(y-x),cos(y-x))*fade;a=lerp(r.x,a);b=lerp(r.y,b);c=lerp(r.z,c)}
  o.at=[parent,x,y,z];o.rotation=[a,b,c];if(fx)o.size=[size,size,size];else if(k===1)o.size=[1.064,1,1.055];else if(k===4||k===5)o.size=[1.088,1,1.08];return o
 }
 let torso=part(root,1,0,scoot?.132:ride?.9:swim?1.06+.033*sin(t*4):.9+breath+.029*abs(step)-crouch+(chuckle?.012*sin(t*22):0),swim?.19*pace:0,lean,shift,bar*.16+.118*vault+(glide?p.walk.move.right*-.16*glide:0))
 let head=part(torso,2,0,.689,-.032,shoot?.11+(j.pitch||0)*.64:idle?-.5*bow:guard?.66:ult?.46:air?.19+glide*.61:swim?.74*pace:chuckle?-.11+.064*sin(t*19):ride?-.73*lean:.13*pace+.035*sin(t*1.74),scoot?bar*.6:idle?.26*sin((t-j.spoke)*3):face===2?.21*sin(t*5):spin?0:-shift*.58+.036*sin(t*.96),face===2?.32:chuckle?.11:0)
 part(torso,9,0,0,-.125,ride?1.41:.22+pace*.45+.11*sin(phase*2)+.76*glide+cut*.29,0,.13*step)
 for(let s of [-1,1]){
  let a=-.12-.7*step*s,b=0,c=.16*s,e=.29+.75*pace,f=0,g=0,w=.0001,roll=0
  if(air){a=.36+.62*vault;c=s*(.63+glide*.93);e=.19}
  if(swim){a=t*5+s*PI/2;c=s*.66;e=.44}
  if(guard||face===0){a=.79+.119*s;b=s*.09;c=-.135*s;e=1.94;f=s*1.11;g=s*.04}
  if(idle){a=.49;e=1.66+.09*s;b=s*.19;f=s*.19;g=-s*.28}
  if(cheer&&s===1){a=.53;e=1.69;w=.69;roll=t*12}
  if(ult){a=2.66-1.62*slam;c=s*(.71-.59*slam);e=.18+.41*slam}
  if(slash){let swipe=smooth((u-(s<0?.077:.419))*3.26);a=heavy?2.92-1.87*smooth((u-.31)*3.8):spin?1.39+.16*s:1.497+.44*cos(swipe*PI);b=s*(heavy?.41:spin?-1.29:-1.44+2.65*swipe);c=s*.18;e=spin&&s<0?1.68:.25+.41*(1-cut);w=1.12*smooth(u*6)*smooth((1-u)*6);roll=s*(.73-swipe*1.3)}
  if(shoot){let throwing=j.side===s;a=throwing?.65+flick*(.78+(j.pitch||0)):.42;b=s*(throwing?.68*(1-flick):.31);e=throwing?1.77-1.58*flick:1.28;c=.12*s;w=throwing&&j.release>t?.63:.0001}
  if(hurt){a=-.55;c=s*.68;e=.39}
  if(ride?.motorArt===44){a=.15;c=balance(ride).arm(s);e=.32}else if(ride){a=bike?1.37:1.13;e=bike?.35:.52;c=s*.045;b=s*.09;if(scoot){[a,b,e]=reachBar(ride,s,.937,lean,bar*.16,.244,.435,.308,.35);c=0}}
  let upper=part(torso,4,s*.234,.435,0,a,b,c),fore=part(upper,5,0,-.308,0,e,f,g)
coasterCheer(ride,s,upper,fore)
  let thigh=ride?.motorArt===44?balance(ride).leg(s):ride?scoot?1.38:bike?1.51:1.59:swim?.18*s*sin(t*9):air?.85+.51*s+.55*vault-.93*glide:step*s*.934+.14+crouch*5.33+(guard?s*.53:0),bend=ride?.motorArt===44?balance(ride).knee(s):ride?scoot?-1.275:bike?-1.59:-1.2:swim?-.39:air?-1.15-.41*vault+.73*glide:-.19-.95*max(0,-step*s)-crouch*6.4
  let leg=part(torso,6,.102*s,-.04,0,thigh-lean*.63,0,s*(bike?.2:ride?.046:.085+cut*.21+slam*.14));part(leg,7,0,-.403,0,bend)
  part(fore,0,0,-.35,-.032,.09,0,roll,max(.0001,w),spin?2:1)
 }
 let draw=slash?u*5.8:shoot&&j.release>t?(t-j.shot)*11.4:cheer?(t-j.spoke)*6:2
 part(torso,0,draw<1?smooth(draw)*.22*(j.side||1):0,.351,-.187-.15*smooth(draw),0,0,t*6,draw<1?.59*sin(draw*PI):.0001,1)
 part(root,0,0,.87,0,0,t*20,0,guard?1:.0001,4)
 if([1,5,12,13,14,15,16,17,20].includes(root.cut)){for(let s of [-1,1])part(root,0,s*.86,1.15,.08,.11,s*.09,0,Math.max(.0001,glide),5)}else drape(root,torso,p,dt,glide)
 if(!p)return
 if(!root.glow){root.glow=spawn({fitting:true,passable:true,at:[torso,0,.56,-.35],color:[.94,.03,212],'light/lamp':{intensity:0,range:1.65,castShadow:false}});root.bits.push(root.glow)}
 if(!(root.check>t)){let q=p.at;root.dark=q.space===6||q.space===7&&q.x< -7000||!ride&&!!raycast([q.space,q.x,q.y+.89,q.z],[0,1,0],12,p);root.check=t+.39}
 root.glow['light/lamp'].intensity=ride?0:ult?24:guard||slash||draw<1?4:root.dark?1.6:.12
}
import {perform as restingCast,restoreIdle} from './habits'
export function step(dt){restoreIdle(9);baseCastStep(dt);restingCast([9])}
function baseCastStep(dt){for(let p of having('player','voyage')){
 let v=p.voyage,o=p.moonRig,own=p.player===me
 if(v.hero!==9||!v.inGame||p.deck||p.crossing){if(o){for(let b of o.bits)destroy(b);destroy(o);p.moonRig=null;p.luna=null;if(own)hushMoon()}continue}
 let skin=equipped(p,spector)
 if(o&&o.cut!==(skin.visualOverride.moonCut||0)){for(let b of o.bits)destroy(b);destroy(o);o=null}
 if(!o)o=p.moonRig=statue([p,0,-.9,0],0,skin)
 o.at=v.seat?.motorArt===26?[v.seat,0,.805,.18]:[p,0,-.9,0]
 let m=p.motion.move,j=p.luna||(p.luna={}),t=time.now
 if(v.seat||p.fallState||v.hp<=0){j.glide=false;j.em=j.swing=j.aim=j.ult=j.dash=j.contact=j.release=j.repeat=j.idle=j.strike=0;j.queue=false}
 if(own){if(v.mode!==3&&j.em>t){hushMoon();j.em=0}
 if(j.flights?.length)j.flights=j.flights.filter(f=>{let q=(t-f.start)/f.dur;if(q>=1){if(v.mode===3&&v.hp>0&&!v.seat)f.land();return false}f.fly(q);return true})}
 j.phase=(j.phase||0)+dt*min(15,hypot(m.x,m.z)*2.19)
 let em=j.em>t&&own&&j.sign!==4,turn=em?mainCamera.rotation.y+PI-.15-p.rotation.y:0,diff=turn-o.rotation.y
 o.rotation.y+=atan2(sin(diff),cos(diff))*(1-exp(-dt*(em?11:28)))
 animate(o,p,dt)
}}
