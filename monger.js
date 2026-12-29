import {cheer,handsUp} from './airtime'
import {stane} from './foundry'
import {equipped} from './outfits'
import {sound} from './heroMix'
const {sin,cos,hypot,min,max,exp,PI}=Math
export function forge(at,yaw,skin){let o=spawn({at,rotation:[0,yaw,0],fitting:true,passable:true});o.cut=skin?.visualOverride?.steelCut||0;o.bits=[];pose(o,{},0);return o}
function pose(o,j,dt,p){let t=time.now,n=0,air=j.lift||0,bank=j.bank||0,drive=j.surge||0,fall=j.drop||0,speed=j.speed||0,walk=sin(j.phase||0)*speed,jet=j.jet,dash=j.dash>t,fire=j.aim>t,ult=j.ult>t,em=j.em>t?j.sign:-1,h=j.swing>t?sin(PI*(j.swing-t)/j.duration):0,slam=h&&j.combo>0?h:0,lean=fire?0:dash?-.68:slam?-.88*slam:air*(-.07-.49*drive+.13*fall+.021*sin(t*3))-.05*speed
function bit(parent,k,x,y,z,a=0,b=0,c=0,size=1){let u=o.bits[n++],id=k+(k<=8?16*(o.cut||0):0)+(j.ice?128:0);if(!u){u=spawn({castSteel:id,passable:true,at:[parent,x,y,z],rotation:[a,b,c]});o.bits.push(u)}u.castSteel=id;u.at=[parent,x,y,z];u.rotation=[a,b,c];if(k===2)u.size=[1.13,1.13,1.13];if(k===1)u.size=[1.18,1.28,1.18];if(k>=9)u.size=[size,size,size];return u}
let body=bit(o,1,0,fire?1.27:1.27+.048*Math.abs(walk)-.25*slam-(j.land>t?.12*sin((j.land-t)*10):0),0,lean,h&&!slam?sin((j.swing-t)*8):0,fire?0:-bank*.32)
bit(body,2,0,1.53,-.194,-lean*.8,em===2?.6*sin(t*10):0,em===3?.11*sin(t*17):0)
bit(body,10,0,.75,-.67,0,0,0,ult?min(4,(2.85-j.ult+t)*1.4):.001)
o.spin=(o.spin||0)+dt*(fire||em===0?min(45,10+150*(t-(j.wind||0))):0)
for(let s of [-1,1]){let up=bit(body,3,s*.716,.971,0,fire?PI/2+(j["elev"+s]??j.pitch??0):slam?2.84*slam:em===1?1.25+.19*sin(t*8):dash?.76:h&&s===1?1.68:-.13-s*.53*walk-air*(.12+.22*drive)+.24*fall,em===1?s*(.82+.24*sin(t*8)):fire?(j["turn"+s]||0):0,s*(fire?0:.27+air*.13+.31*fall)+bank*.18),arm=bit(up,s>0?4:5,0,-.385,0,fire?0:em===1?.66:.41-air*.18);if(s>0){let gun=bit(arm,6,.187,-.102,0,0,o.spin);let scale=o.cut===6&&!fire&&em!==0?.001:1;gun.size=[scale,scale,scale]};if(fire&&j.flash>t&&j.side===s)spawn({at:[arm,s*.187,s>0?-.77:-.52,0],castSteel:10,size:[.55,.55,.55],passable:true,ends:t+.012})
let thigh=bit(body,7,s*.263,-.055,0,.21+s*.75*walk-lean+.43*slam+air*(-.12+s*.08-.41*drive+.06*sin(t*2.6+s))+.23*fall,0,s*(.21-.09*air)+bank*.15),shin=bit(thigh,8,0,-.53,0,-.36-.65*max(0,-walk*s)-.84*slam+air*(.18-.19*drive)-.28*fall);let bell=bit(shin,9,0,-.68,.185,0,0,0,jet||dash?.86+.15*sin(t*60):.001);if((jet||dash)&&p){spawn({bootWash:{age:0,seed:t*37+s,core:true},at:[bell,0,-.18,0],ends:t+.02,passable:true});if(!(bell.next>t)){bell.next=t+.048;spawn({at:[p,s*.54,-1.8,.23],bootWash:{age:0,seed:t*29+s,core:false,skirt:true},passable:true,ends:t+.56});let r=p.rotation.y,a=p.at,x=s*.5,z=.47;spawn({at:[a.space,a.x+x*cos(r)+z*sin(r),a.y-1.56,a.z+z*cos(r)-x*sin(r)],bootWash:{age:0,seed:t*47+s,core:false},passable:true,ends:t+1.05,color:[.96,.03,60]})}}} }
import {perform as restingCast} from './habits'
export function step(dt){baseCastStep(dt);restingCast([11])}
function baseCastStep(dt){for(let cloud of having("bootWash"))cloud.bootWash.age+=dt;for(let p of having('player','voyage')){let v=p.voyage,o=p.forge,own=p.player===me;if(v.hero!==11||!v.inGame||p.deck||p.crossing){if(o){for(let b of o.bits)destroy(b);destroy(o);p.forge=p.steel=null;p.radio?.stop(.1);if(own)p.size=[.6,1.8,.6]}continue}
if(own&&p.size.y<3)p.size=[1.2,3.05,1.2];if(!o)o=p.forge=forge([p,0,-1.525,0],0)
if(own&&v.mode===3)v.staneHours+=dt/3600;o.cut=equipped(p,stane).visualOverride.steelCut||0;let j=p.steel||(p.steel={}),m=p.motion.move,t=time.now;let flying=m.airborne||j.jet,blend=1-exp(-dt*9),r=p.rotation.y
 function smooth(key,x){j[key]=(j[key]||0)+(x-(j[key]||0))*blend}
 smooth('lift',flying?1:0);smooth('bank',flying?(m.x*cos(r)-m.z*sin(r))/24:0);smooth('surge',flying?(-m.x*sin(r)-m.z*cos(r))/24:0);smooth('drop',flying&&!j.jet?min(1,max(0,-m.vy/10)):0)
 j.speed=flying?0:(1-j.lift)*min(1,hypot(m.x,m.z)/5);j.phase=(j.phase||0)+dt*j.speed*7
if(j.em>t&&j.sign===2&&own&&!(j.steam>t)){j.steam=t+.25;spawn({at:[p,.99,1,0],passable:true,ends:t+.2,"fx/emit":{mist:3,out:2,lasts:.5}})}if(j.em>t&&own)o.rotation.y=mainCamera.rotation.y+PI-p.rotation.y;else o.rotation.y=0
pose(o,j,dt,p);if(v.seat?.motorArt===44){o.at=[p,0,-p.size.y*.5,0];let z=balance(v.seat);for(let l of o.bits){let k=l.castSteel%16,s=Math.sign(l.at.x)||1;if(k===7)l.rotation=[z.leg(s),0,0];if(k===8)l.rotation.x=z.knee(s);if(k===3)l.rotation=[.15,0,z.arm(s)]}}else if(v.seat?.modular){let j=v.seat.modular;o.at=[p,0,-1.04,.05];for(let l of o.bits){let k=l.castSteel%16,s=Math.sign(l.at.x)||1;if(k===7)l.rotation=[1.22+s*sin(3.14159*j.mount)-(s<0?.84*j.foot:0),-s*.22,.16*s];if(k===8)l.rotation.x=-1.58+(s<0?j.foot:0);if(k===3)l.rotation=[.77,0,-s*.15]}}else if(v.seat){o.at=[p,0,(v.seat.motorArt===87||v.seat.motorArt===86||v.seat.motorArt===85)||v.seat.batCar?-1.51:-1.02,0];for(let l of o.bits){let k=l.castSteel%16;if(k===7)l.rotation=[1.52,0,0];if(k===8)l.rotation.x=-1.28;if(k===3){l.rotation=[.89,0,0];cheer(v.seat,Math.sign(l.at.x),l)}}}else o.at=[p,0,-1.525,0];if(j.shells)j.shells=j.shells.filter(f=>{let u=t-f.t;if(!f.shell.at)return false;f.shell.at=[p.at.space,f.x+u*3*cos(f.r),f.y+u-7*u*u,f.z-u*3*sin(f.r)];f.shell.rotation.x=u*26;return true});if(j.flights)j.flights=j.flights.filter(f=>{let q=(t-f.start)/f.dur;if(q>=1){if(v.mode===3)f.land();return false}f.fly(q);return true})}}
export function stomp(p,m,dt,x,z,jump,r){let j=p.steel||(p.steel={}),t=time.now,d=j.dash>t,g=1-exp(-dt*6),a=p.at
if(jump&&!m.airborne)m.vy=9
let jet=m.airborne&&(p.walk.jump.held||p.touchWing)&&a.y<920
if(jet&&!j.jet)sound('cdn/sfx-heavy-jet-ignition-roar.mp3',p);j.jet=jet
if(a.y>860&&!j.ice)sound('cdn/sfx-short-warning-beep.mp3',p);j.ice=a.y>860
if(jet)m.vy+=(16-m.vy)*g+9.81*dt;else if(m.airborne)m.vy=max(-24,m.vy-5*dt)
if(m.swims)j.hard=0;else if(m.vy< -7)j.hard=t+.16;if(!m.airborne&&j.hard>t){p.impactTime=t-.21;j.land=t+.31;j.hard=0;sound('cdn/sfx-heavy-metal-ground-slam.mp3',p)}
let speed=jet?24:5.1;m.x+=((x*cos(r)-z*sin(r))*speed-m.x)*g;m.z+=((-x*sin(r)-z*cos(r))*speed-m.z)*g;if(d){m.x=-24*sin(j.yaw);m.z=-24*cos(j.yaw)}if(j.ult>t)m.x=m.z=0;if(d||p.shoulder||j.swing>t||jet){p.rotation.y=r;p.faceAimUntil=t+.1}}

import {balance} from './balanceRC'
