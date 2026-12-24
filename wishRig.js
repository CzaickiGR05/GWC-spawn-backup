import {equipped} from './outfits'
import {nikki} from './wishProfile'
import {raycast} from 'lib/ray'
const {sin,cos,min,max,hypot,atan2}=Math
export function freeman(at,r,skin){let o=spawn({at,rotation:[0,r,0],passable:true,fitting:true});o.lookSlot=skin?.slot||1;o.bits=[];pose(o,null,.016);return o}
function pose(o,p,dt){let t=time.now,j=p?.wish||{},v=p?.voyage,m=p?.motion.move,seat=v?.seat,air=m?.airborne&&!seat,vel=m&&!seat?hypot(m.x,m.z):0,run=min(1,vel/5),phase=o.nikkiPhase=(o.nikkiPhase||0)+dt*vel*2.8,b=sin(phase)*run,q=j.end>t?(j.end-t)/j.len:0,h=sin(q*3.14),hit=j.combo,um=j.um>t,slam=um?Math.pow(max(0,cos((j.um-t-.24)*15.708)),3):0,cast=j.cast>t?sin((j.cast-t)*9):0,em=j.em>t?j.gesture:-1,idle=!run&&!air&&!seat&&!h&&!um&&!cast&&em<0,cycle=t%16,fidget=idle&&(cycle<4||cycle>8&&cycle<10),lapse=idle&&cycle>13&&cycle<13.62,turn=p?.rotation.y||0,yaw=atan2(sin(turn-(o.nikkiYaw??turn)),cos(turn-(o.nikkiYaw??turn))),snap=j.snap>t,land=(air?0:max(0,(o.nikkiLanding||0)-t))*4;o.nikkiYaw=turn
if(air)o.nikkiLanding=t+.22
let n=0;function bit(k,parent,x,y,z,u=0,r=0,w=0){if(k<11)k+=20*((o.lookSlot||1)-1);if(!Number.isFinite(y))y=k%20===0?.914:0;let i=n++,l=o.bits[i]??=spawn({nightCut:k,at:[parent,x,y,z],rotation:[u,r,w],passable:true}),a=1-Math.exp(-dt*(um||h||cast?43:17));l.at=[parent,x,y,z];let R=l.rotation;l.rotation=[R.x+(u-R.x)*a,R.y+(r-R.y)*a,R.z+(w-R.z)*a];return l}
let dip=.14*(land||0)+.12*lapse+.055*h+.04*absB()+.12*Number(j.drop||0)+.12*slam+.18*max(0,(j.wake||0)-t),base=seat?.93:.914-dip,twist=h*(hit===2?0:hit?-1:1)*(2*q-1)*2.3+.6*cast
function absB(){return Math.abs(b)}
let hip=bit(0,o,.012*sin(t*2),base,0,0,b*.16,.033*sin(t*2)),body=bit(1,hip,0,.026+.006*sin(t*5),0,-.06-.26*run-.4*slam-.32*h-.22*lapse-(seat?.1:0),twist,-yaw*1.8+.06*b)
if(p&&idle&&!(o.scan>t)){o.scan=t+.36;let a=[...near(p,5,'at')].find(b=>b!==p&&(b.player||b.riot||b.cape));if(a){o.watch=t+1.1;let r=atan2(p.at.x-a.at.x,p.at.z-a.at.z)-turn;o.gaze=max(-.7,min(.7,atan2(sin(r),cos(r))))}}
let head=bit(2,body,0,.604,-.02,.08+run*.21-.42*lapse+(m?.swims||p?.at.space===11?.16:0)+.18*(v?.hit||0),em===2?.47*sin(t*6):o.watch>t?o.gaze:.14*sin(t*1.76),snap?.26:fidget||em===0?.05:.018*sin(t*3))
for(let i=0;i<2;i++){let s=i?1:-1;bit(3+i,body,0,.604,-.02,-.012*run-.025*slam+.009*sin(t*6+s),max(-.074,min(.074,yaw*.58+twist*.055+head.rotation.y*.087)),.013*s+.045*b+.038*sin(3*t)*h);bit(10,hip,s*.181,0,.047,b*.5+.12*sin(t*5))
let reach=seat||air||um||j.drop,clasp=fidget||em===0||em===1||em===2,hand=bit(5,body,s*.179,.403,0,um?1.48+slam*.35:seat?1.16:air?1.22:clasp?.48:em===3&&i?.62:i&&(cast||snap)?1.68:hit===2&&h?2.95*h:.08-s*b*.81+h*(i===hit?2.13:.55),clasp?s*.52:0,s*(clasp?-.09:em===2?-.6:(o.lookSlot===5||o.lookSlot===2?.19:.14)+run*.05+h*.29)),wrist=bit(6,hand,0,-.278,0,um?.18:reach?.49:clasp?1.44:em===3&&i?2.22:.21+run*.94+h*.75+cast*.36,em===0&&i?.4*sin(t*17):reach||h||cast||clasp?0:-s*.042,clasp?-s*(em===1?.34*sin(19*t):cycle>8?.12*sin(t*27):0):0)
if(!i)o.grip=wrist
let bend=air?(j.drop?1.48:.92+s*.38):land*.91+.77*max(0,s*cos(phase))*run,thigh=bit(7,hip,s*.089,0,0,seat?1.52:b*s*.83+bend*.66+dip*2,0,s*.043),shin=bit(8,thigh,0,-.403,0,seat?-1.32:-bend-dip*4),boot=bit(9,shin,0,-.403,0,seat?-.2:bend*.34+dip*2-.53*s*b)
if(p&&!air&&!seat&&vel<.3){let a=p.at,l=raycast([a.space,a.x+s*.13*cos(turn),a.y-.55,a.z-s*.13*sin(turn)],[0,-1,0],.65,p);if(l)boot.at.y+=max(-.08,min(.08,l.y-a.y+.9))}}
if(um&&j.um-t>.21){let brick=bit(11,o.grip,0,-.348,-.046,-1.56,.1,0)}else if(o.bits[n])destroy(o.bits.pop())}
export function step(dt){for(let p of having('player','voyage')){let v=p.voyage,o=p.wishRig;if(v.hero!==23||!v.inGame||p.crossing){if(o){for(let b of o.bits)destroy(b);destroy(o);p.wishRig=null;p.wish=null}continue}let skin=equipped(p,nikki);if(o&&o.lookSlot!==skin.slot){for(let b of o.bits)destroy(b);destroy(o);o=null}if(!o)o=p.wishRig=freeman([p,0,-.9,0],0,skin);pose(o,p,dt)}}
