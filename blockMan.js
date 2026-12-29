import {cheer,handsUp} from './airtime'
import {equipped} from "./outfits"
import {builder} from "./builder"
const {sin,cos,min,max,hypot,PI}=Math
export function playerCube(at,r,skin){let o=spawn({at,rotation:[0,r,0],passable:true,fitting:true});o.bits=[];o.cut=skin?.visualOverride?.blockCut||0;pose(o);return o}
function pose(o,p){if(p)o.cut=equipped(p,builder).visualOverride.blockCut||0;let j=p?.craft||{},m=p?.motion.move,t=time.now,n=0,run=m?min(1,hypot(m.x,m.z)/5):0,w=sin(t*11)*run,sw=m?.swims,fly=j.fly,em=j.emEnd>t?j.em:-1,swing=j.end>t,q=swing?1-(j.end-t)/j.len:0,bow=j.draw||j.release>t,crit=swing&&j.combo===2,hop=em===1||em===3?.115*Math.abs(sin(t*8)):0
function bit(parent,k,x,y,z,a=0,b=0,c=0){if(k<=4)k+=32+8*o.cut+(k===4&&x>0?1:k===3&&x<0?3:0);let u=o.bits[n++];if(!u){u=spawn({cubeCut:k,passable:true,at:[parent,x,y,z],rotation:[a,b,c]});o.bits.push(u)}u.cubeCut=k;u.at=[parent,x,y,z];u.rotation=[a,b,c];return u}
let d=p?.plunge?.id===18?p.plunge:null,land=max(0,((j.dropEnd||0)-t)/.29),drop=d||land,wind=d?max(0,1-(t-d.start)/.115):0
let trunk=bit(o,2,0,1.35+hop-.14*land-(em===0?.21*Math.abs(sin(t*14)):0)-(fly||sw?.38:0),0,drop?-.31-.27*land:fly?-1.15:sw?-.94:crit?-.37*sin(q*PI):0,swing?.38*sin(PI*q*2):0)
bit(trunk,1,0,0,0,drop?-.18:sw||fly?.84:bow?j.pitch||0:0,em===2?.55*sin(t*17):0)
for(let i of [-1,1]){let right=i>0,arm=bit(trunk,3,i*(o.cut===1?.309375:.3375),0,0,drop?(right?.77+1.85*wind:-.75):sw?sin(t*8+i)*1.4+1:fly?-.37:bow||j.burst?1.52+(j.pitch||0):right&&swing?(crit?2.95-2.55*q:1.55+.48*cos(q*PI)):right&&em>=0?em===1?3:em===0?2.3+.4*sin(t*19):1.33+.58*sin(t*8):w*i, right&&swing&&!crit?(j.combo?-1:1)*1.22*cos(PI*q):bow?-.26*i:0,drop?i*.23:fly?i*.55:0)
if((p?.voyage.seat?.motorArt===87||p?.voyage.seat?.motorArt===86||p?.voyage.seat?.motorArt===85)||p?.voyage.seat?.motorArt===84||p?.voyage.seat?.batCar||p?.voyage.seat?.wet||p?.voyage.seat?.xrState)arm.rotation=[1.25-i*(p.voyage.seat.turnInput||0)*.19,i*.26,0];else cheer(p?.voyage.seat,i,arm)
bit(trunk,4,i*.1125,-.675,0,drop?i*(.4+.24*land)+.31:p?.voyage.seat?.motorArt===44?balance(p.voyage.seat).leg(i):(p?.voyage.seat?.motorArt===87||p?.voyage.seat?.motorArt===86||p?.voyage.seat?.motorArt===85)||p?.voyage.seat?.motorArt===84?1.03:p?.voyage.seat?1.48:-i*(fly?0:sw?.43*sin(t*13):w));if(fly)bit(trunk,11,i*.31,0,.16,.31,0,i*.37)
if(right){let k=drop?5:j.burst?7:bow?6:swing?5:em===1?8:em===2&&j.toss?9:em===3?10:0;if(k)bit(arm,k,0,-.614,-.125,drop?-3.42+.98*wind:-1.45)}}while(o.bits.length>n)destroy(o.bits.pop())}
export function step(){for(let p of having('player','voyage')){let o=p.blockRig;if(p.voyage.hero!==18||!p.voyage.inGame||p.crossing||p.deck){if(o){for(let u of o.bits)destroy(u);destroy(o);p.blockRig=null;p.craft=null}continue}if(!o)o=p.blockRig=playerCube([p,0,-.9,0],0);o.at=p.voyage.seat?.motorArt===40?[p,0,-1.15,0]:[p,0,-.9,0];pose(o,p)}}

import {balance} from './balanceRC'
