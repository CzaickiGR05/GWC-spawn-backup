import {cheer as coasterCheer,handsUp} from './airtime'
import {equipped} from './outfits'
import {scout} from './summit'
const {sin,cos,min,max,hypot,PI}=Math
export function hiker(at,r,skin){let o=spawn({at,rotation:[0,r,0],passable:true,fitting:true});o.cut=skin?.visualOverride?.summitCut||0;o.bits=[];pose(o);o.rotation.y=r;return o}
function pose(o,p){if(p)o.cut=equipped(p,scout).visualOverride.summitCut||0;let n=0,t=time.now,j=p?.peak||{},m=p?.motion.move,run=m?min(1,hypot(m.x,m.z)/5):0,w=sin(t*12)*run,e=j.emEnd>t?j.em:-1,air=m?.airborne,sw=m?.swims,cl=j.wall,step=cl?sin(t*12):w,cook=j.cook>t,drop=p?.plunge||j.land>t,attack=j.end>t,q=attack?1-(j.end-t)/j.len:0,slam=attack&&j.combo===2,aim=p?.shoulder||j.cast>t,idle=p&&!run&&!air&&!sw&&!cl&&!attack&&!aim&&!cook&&e<0?t%14:0,peek=idle>11,strap=idle>5&&idle<7,cheer=e===1?Math.abs(sin(t*9)):0,laugh=e===3?sin(t*22):0
function bit(parent,k,x,y,z,a=0,b=0,c=0){if(k<=6||k===19)k+=32*o.cut;let u=o.bits[n++];if(!u){u=spawn({summitPart:k,passable:true,at:[parent,x,y,z],rotation:[a,b,c]});o.bits.push(u)}u.summitPart=k;u.at=[parent,x,y,z];u.rotation=[a,b,c];return u}
o.rotation.y=cook?-1.22*min(1,(4+t-j.cook)*3,(j.cook-t)*3):0
let body=bit(o,4,0,.81+.014*sin(t*3)+.046*Math.abs(w)+cheer*.044-(sw?.29:cook||j.land>t?.15:0),0,sw?-.97:cook?-.54:drop?-.32:-run*.15+.06*laugh,attack?.53*sin(PI*q*2):0,sw||p?.coldScout?.044*sin(t*44):0)
let head=bit(body,1,0,.534,0,peek?.29:sw?.91:aim?(j.pitch||0)*.55:e===0?.1:cook?-.27:0,peek?.42*sin(t*2):0,e===2?.15:0)
bit(head,2,-.133,e===2?.204:.136,-.314,0,-.4);bit(head,3,.133,.113,-.322,0,.4)
for(let i of [-1,1]){let R=i>0,a=cl?2.35+i*step*.66:sw?1.46+i*1.44*sin(t*7):cook?1.02+i*.42*sin(t*23):drop?R?.47:1.25:attack&&R?slam?2.94-2.44*q:1.38+.56*sin(PI*q):aim&&R?1.67+(j.pitch||0)+(j.cast>t?(j.cast-t)*2:0):R&&(e===0||peek)?2.64:e===1?2.47+cheer*.56:strap?2.12:e===2?.28:step*i*.87,b=attack&&R&&j.combo===1?1.43*cos(PI*q):R&&(e===0||peek)?.51:strap?.55*i:0
let arm=bit(body,5,.265*i,.147,0,a,b,i*(e===2?-.23:cl?.31:.16));bit(body,6,.121*i,-.32,0,p?.voyage.seat?.motorArt===44?balance(p.voyage.seat).leg(i):p?.voyage.seat?1.47:cook?.96:air&&!cl&&!sw?.41+i*.56:-step*i*.78)
coasterCheer(p?.voyage.seat,i,arm)
if(R){if(drop||attack&&!slam)bit(arm,drop||j.combo===0?8:9,0,-.38,0,drop?-.47:0);else if(aim&&!attack&&!cook)bit(arm,10,0,-.38,0,-1.57);if(slam)bit(arm,7,0,-.56,0)}}
if(!slam){let pack=bit(body,7,0,.027+.09*cheer,.237);if(o.cut===5)pack.size=[.68,.72,.61];else if(pack.size)pack.size=[1,1,1];if(j.packed&&!cook){let pan=bit(pack,11,0,-.04,.21,1.57);pan.size=[.46,.46,.46]}}
if(cook){let u=4+j.cook*-1+t,boil=u>=.8&&u<2.2,boom=u>=2.2&&u<3.2,recover=u>=3.2,grab=min(1,max(0,(u-3.2)*3)),put=min(1,u*3),hand=o.bits[6],left=o.bits[4];head.summitPart=(boil?17:1)+32*o.cut
body.rotation.x=boil?.12+.1*sin(t*18):recover?-.22-.16*sin(t*23):-.38
if(recover){hand.rotation.z=-.76*Math.abs(sin(t*16));bit(hand,15,0,-.14,0)}
hand.rotation.x=u<.5?-1.7:recover?1.9+.46*sin(t*26):1.21+.22*sin(t*19);left.rotation.x=boil?2.24+.46*sin(t*17):recover?.9:1.1
if(boil){let spoon=bit(hand,18,0,-.38,0,-1.18,.38*sin(t*19),-.48);bit(left,19,0,-.42,0)}
let pan=bit(o,11,0,.20+.37*(1-put)+grab*.52,.38*grab-.71*(1-grab),0,0,grab*1.52);pan.size=[.68,.68,.68]
if(u>.32&&u<3.1){let fall=min(1,(u-.32)/.48),s=boom?1+2.6*(u-2.2):.72;let skull=bit(o,12,.34*(1-fall),.46+(1-fall)*.67+.62*sin(fall*PI)+.033*sin(t*37)+(s-.72)*.58,.32-1.04*fall,.08*sin(t*33),mainCamera.rotation.y-p.rotation.y-o.rotation.y+.21*sin(t*16),.12*sin(t*27));skull.size=[s,s*(1+.1*sin(t*27)),s];let jaw=bit(skull,13,0,-s*(boom?.17:.139+.031*cos(t*49)),0);jaw.size=[s,s,s];for(let i of [-1,1]){let mist=bit(skull,23,i*.094*s,s*(.06+.12*((t*5+i*.27)%1)),.171*s);mist.size=[s,s,s]}if(boom){for(let i of [-1,1])bit(skull,20,i*.09*s,.017*s,.14*s);let ring=bit(o,21,0,.16,-.71),d=min(12.5,(u-2.2)*21);ring.size=[d,d,d]}}
if(boil)for(let i=0;i<9;i++)bit(o,22,.142*sin(i*2.4),.35+.13*((t*4+i*.37)%1)**4,-.71+.142*cos(i*2.4))}
while(o.bits.length>n)destroy(o.bits.pop())}
export function step(dt){for(let p of having('player','voyage')){let v=p.voyage,o=p.scoutRig;if(v.hero!==19||v.seat?.motorArt===42||!v.inGame||p.crossing){if(o){for(let u of o.bits)destroy(u);destroy(o);p.scoutRig=p.peak=null}continue}if(p.peak&&(v.seat||p.deck||v.hp<=0||p.fallState)){p.peak.wall=false;p.peak.vault=p.peak.catchUntil=0}if(!o)o=p.scoutRig=hiker([p,0,-.9,0],0);p.coldScout=p.motion.move.swims||p.at.space===9&&time.now%6<1;pose(o,p);if(p.player===me&&v.mode===3)v.scoutHours+=dt/3600}}

import {balance} from './balanceRC'
