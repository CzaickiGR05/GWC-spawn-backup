import {pose} from 'lib/motion'
// head pitch/yaw/tilt, chest yaw, right then left shoulder/flex/spread
function gestures(h,{q,r,b,l,u}){
 let twitch=q*Math.sin(12*u)
 switch(h){
 case 0:return [.12*q,.71*q-.48*r,.08*l,.24*q,1.03*q,1.03*q,.12*q,0,0,0] // shade eyes
 case 1:return [-.34*q,-.32*q,.18*r,-.2*q,-.18*q,.3*q,0,.59*q,1.58*q,.24*q] // beard
 case 4:return [-.41*q,-.31*q,-.17*r,-.18*r,.69*q,.88*q+.24*r,.22*r,0,0,.11*q]
 case 5:return [.24*q,.52*r,0,-.3*q,-.46*q,.18*q,0,-.46*q,.18*q,0]
 case 6:return [.06*twitch,.45*r,.12*q,.19*r,1.06*q,1.19*q,.24*q,0,0,0]
 case 7:return [-.28*q,.53*q,0,.34*q,.26*r,.71*r,0,.81*q,.96*q,.31*q]
 case 8:return [.09*twitch,-.51*q,.48*q-.31*r,-.21*q,.44*q,.95*q,.95*q,.35*r,.87*r,.93*r]
 case 9:return [.44*q,-.42*r,-.26*r,-.12*r,.17*q,.16*q,.61*q,.17*q,.16*q,.61*q]
 case 10:return [-.32*q+.11*twitch,.47*r,0,.39*r,.52*q,1.07*q,.33*q,.53*q,1.08*q,.32*q]
 case 11:return [-.15*r,-.56*q,.07*q,-.39*q,.21*q,.55*q,.47*q,-.18*r,.48*r,.42*r]
 case 12:return [.36*q,-.23*r,.18*l,.21*r,.15*q,.74*q,.91*q,.15*q,.74*q,.91*q]
 case 13:return [.39*q,.24*r,-.12*r,.31*q,.41*q,.34*q,.21*q,-.24*q,.22*r,.52*q]
 case 15:return [-.28*q+.11*twitch,.61*r,.32*q,.32*q,.52*q,.63*q,.46*q,.42*r,.58*r,.43*r]
 case 16:return [.28*q+.11*twitch,-.71*r,-.32*q,-.3*r,.28*r,.22*r,.63*r,.64*q,.62*q,.42*q]
 default:return [-.18*r,.21*r,-.47*q,.11*r,.14*r,.09*r,.04*r,0,0,0]
 }}
const parts={8:['poolRig','mercPart',20,1,2,4,5],9:['moonRig','moonPart',10,1,2,4,5],10:['gridRig','gridPad',16,1,2,4,5],11:['forge','castSteel',16,1,2,3,6],12:['greenRig','gammaBody',32,0,1,2,4],15:['gobRig','oscorp',32,0,1,2,3],16:['beast','symbiote',16,0,1,3,4],17:['killer','hockey',16,0,1,2,3]}
export function perform(ids){for(let p of having('player','voyage')){
 if(!ids.includes(p.voyage.hero))continue;let idle=p.quiet,h=p.voyage.hero;if(!idle||h===3||h===14)continue
 // A rig's own timed gesture takes priority over the ambient layer.
 if(h===9&&p.luna?.em>time.now)continue
 let {w,b,l,q,r,u}=idle,D=gestures(h,idle),head=[D[0]+.046*b,D[1]+.16*l,D[2]],chest=[.04*b-(h===15||h===16?.21*q:0),D[3]+.08*l,.046*l]
 if(h===9)w*=.26
 function arm(s){let i=s>0?4:7;return [D[i]+.064*b*s,-s*.23*D[i],s*(D[i+2]+.055+.049*b),D[i+1]+.06*l]}
 function move(o,x,y,z){if(!o?.rotation)return;let a=o.rotation;if(h===4||h===5)(p.unpose??=[]).push([o,a.x,a.y,a.z]);
 // These three rigs use last frame's angles as the start of their blend.
 if(h===8||h===9||h===10)(p.restBase??=[]).push([o,a.x,a.y,a.z]);
 o.rotation=[a.x+x*w,a.y+y*w,a.z+z*w]}
 if(h===2){for(let o of p.performer?.bits||[]){let k=o.drake;if(k===1)move(o,.49*q-.31*r,.74*r,.37*q);if(k===4)move(o,.38*q,.62*Math.sin(u*4)*q,0);if([5,6,15,16].includes(k))move(o,.21*r,0,(k>10?-1:1)*(.67*q+.21*q*Math.sin(10*u)))}continue}
 if(h===4||h===5){let o=p.starkRig;if(!o)continue;move(o,...chest);move(o.head,...head);for(let {s,arm:a,hand:f} of o.links){let [x,y,z,e]=arm(s);move(a,x,y,z);move(f,e,0,0)}continue}
 if(parts[h]){let [root,key,n,C,H,A,F]=parts[h],o=[p.poolRig,p.moonRig,p.gridRig,p.forge,p.greenRig,null,null,p.gobRig,p.beast,p.killer][h-8];if(!o)continue
 for(let j of o.bits){let id=[j.mercPart,j.moonPart,j.gridPad,j.castSteel,j.gammaBody,null,null,j.oscorp,j.symbiote,j.hockey][h-8]%n;if(id===C)move(j,...chest);else if(id===H)move(j,...head);else if(id===A||h===12&&id===3||h===15&&id===27){let [x,y,z]=arm(Math.sign(j.at.x));move(j,x,y,z)}else if(id===F||h===12&&id===5||h===15&&id===4){let s=j.at.space?.at?.x>0?1:-1;move(j,arm(s)[3],0,0)}}continue}
 let o=p.performer;if(!o?.avatar)continue
 pose(o,'head',...head,w);pose(o,'chest',...chest,w)
 for(let s of [-1,1]){let side=s>0?'right':'left',[x,y,z,e]=arm(s);pose(o,side+'UpperArm',x,y,z-s*([0,1,6,7,13].includes(h)?.69:.8),w);pose(o,side+'LowerArm',.23+e,0,0,w)}
}}

export function restoreIdle(hero){for(let p of having('player','voyage')){
 if(p.voyage.hero!==hero)continue
 // Put back the unmodified joint angles even on a transition out of idle.
 const base=p.restBase
 if(base){for(let [joint,x,y,z] of base)if(joint.rotation)joint.rotation=[x,y,z];base.length=0}
}}
