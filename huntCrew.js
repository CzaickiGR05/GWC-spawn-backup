import {rigs} from './actors'
import {costume} from './outfits'
import {cast} from './catalog'
import {forgeBody} from './heroForge'
import {towns} from './towns'
import {pose} from 'lib/motion'
import {bodies} from 'lib/bodies'
const S=Math.sin,C=Math.cos,cl=x=>Math.min(1,Math.max(0,x)),ease=x=>cl(x)**2*(3-2*cl(x))
const kit={flare:1,rifle:2,co2:3,radio:4,hack:5,bat:6,harpoon:7,line:8,cage:8,pinned:9}
export function crew(p,add){
 const r=rigs[1],skin=cast[1].skins[0],start={at:[19,0,-100,0],passable:true,rotation:[0,0,0]}
 const quint=add({...start,size:[r.width,r.height,r.width],heroForge:forgeBody(1,skin),avatar:{grounded:true,person:costume(rigs,1,skin)}})
 const matt=add({...start,...towns(14),heroForge:65,size:[.54,1.8,.54]})
 const tools=[0,1,2].map(()=>add({...start,huntGear:0,bone:0}))
 function animate(b,q,m,t,dt){
  if(p.performer?.avatar)direct(p.performer,b,0,t,dt)
  direct(quint,q,1,t,dt);direct(matt,m,2,t,dt)
 }
 function direct(o,state,i,t,dt){
  if(!o.motion?.body)return
  const a=state.action,f=state.phase||0,k=kit[a]||0,tool=tools[i],bone=bodies.rest(o)?.rig.bones
  if(i)o.at.y+=o.size.y*.5-1
  const turns=o.deckTurns||(o.deckTurns={})
  if(!i&&!o.leaveHunt)o.leaveHunt=()=>{for(let name in turns)pose(o,name,0,0,0,0,false,true);o.deckTurns=o.leaveHunt=null}
  const speed=a==='bat'||a==='hack'?42:19,w=1-Math.exp(-speed*dt)
  function set(name,x,y=0,z=0){let v=turns[name]||(turns[name]=[x,y,z]);v[0]+=(x-v[0])*w;v[1]+=(y-v[1])*w;v[2]+=(z-v[2])*w;pose(o,name,...v,1,false,true)}
  let u=t+i*1.73,sway=S(2.6*u),breath=S(4*u),stride=o.deckStride=(o.deckStride||0)+(state.walk?dt*10:0),walk=o.deckWalk=(o.deckWalk||0)+((state.walk?1:0)-(o.deckWalk||0))*w,step=S(stride)*walk
  let bow=-.07+.036*breath-.12*walk,yaw=.08*step,roll=.073*sway,look=.32*S(u*1.75),pitch=.04*breath,bend=.12,spread=.13
  const aim=Math.max(-.9,Math.min(.92,state.tilt||0)),kick=ease(f*10)*(1-ease((f-.1)*3.8)),hit=ease((f-.35)/.35),chop=ease((f-.28)/.39),pull=S(t*7+f*4),pinned=a==='pinned',brace=a==='brace',shoot=k===1||k===2||k===7
  let angle=-1.57
  if(shoot){look=0;pitch=.52*aim;roll=-.044;bow=-.053+.13*kick;yaw=.03;spread=.19;angle=-1.61+.12*kick}
  if(a==='bat'){yaw=-.68+.26*S(Math.PI*f)+1.17*hit;look=-yaw*.68;bow=.14-.62*hit;pitch=-.22;angle=-.52-.93*hit;spread=.23}
  if(a==='hack'){bow=-.11-.46*chop;yaw=-.33+.67*chop;pitch=-.33;angle=-.83}
  if(a==='co2'){pitch=-.36;look=.12*sway;bow=-.23;angle=-1.69}
  if(a==='radio'){pitch=-.2;look=-.24;angle=-2.72}
  if(a==='wheel'){yaw=.16*sway;bow=-.18-.1*S(t*5);look=.46*S(t*2);pitch=.13}
  if(a==='rescue'||k===8){pitch=-.27;bow=-.42+.27*pull;yaw=.15*pull;bend=.36-.15*pull;angle=-1.8}
  if(brace||pinned){bend=pinned?1.08:.53;spread=.28;bow=pinned?.15:-.47;roll=(pinned?-.32:.17)+.09*sway;pitch=pinned?.24:.14;look=.35*breath}
  if(i)o.at.y-=.78*(1-C(bend))+.032*step*step
  set('hips',0,-.08*step,0);set('spine',bow*.46,yaw*.35,roll*.52);set('chest',bow*.54,yaw*.65,roll*.48);set('head',pitch-.45*bow,look,-roll*.53)
  for(let d of [-1,1]){
   let side=d>0?'right':'left',lift=walk*Math.max(0,d*C(stride)),leg=bend+d*.51*step+.37*lift+.06*d
   set(side+'UpperLeg',leg,-d*.09,d*spread);set(side+'LowerLeg',-2*bend-.73*lift);set(side+'Foot',bend-d*.31*step+.14*lift,0,-d*spread)
   let x=-.12-d*.54*step,y=0,z=-d*(.47-.09*sway),el=.46+.2*walk,tw=0,h=-.09
   if(shoot&&(d>0||k!==1)){x=(d>0?1.32:1.35)+aim+.12*kick;z=-d*.68;y=-d*.13;el=d>0?.56:.45;tw=d>0?.4:-.74;h=-.16}
   if(a==='wheel'){x=.87+.32*d*sway;el=.95-.34*d*sway+.19*S(5*t);z=-d*.56;tw=d*.14}
   if(a==='bat'){x=2.18-.93*hit+.16*d;el=1.14-.72*hit;z=-d*.64;tw=d*.61;y=d*.17;h=-.26}
   if(a==='hack'&&d>0){x=2.07-1.48*chop;el=1.1-.85*chop;tw=.42}
   if(a==='radio'){x=d>0?.38:1.18;el=d>0?2.06:.52;tw=d*.38;z=-d*.62}
   if(a==='co2'){x=d>0?.81:.92;el=d>0?.71:.6;tw=d>0?.14:-.64;z=-d*.68}
   if(a==='rescue'||k===8){x=1.31-.41*pull+.11*d;el=.78+.58*pull;tw=.32*d;z=-d*.57}
   if(brace){x=.94+.36*d*sway;el=.68;z=-d*.17}
   if(pinned){x=d>0?2.25+.31*breath:.43;el=.57+.33*pull;z=-d*.31}
   set(side+'UpperArm',x,y,z);set(side+'LowerArm',el,tw,-d*.13);set(side+'Hand',h,-.11*d)
  }
  if(tool.huntGear!==k)tool.huntGear=k
  if(k&&bone){tool.bone=pinned?bone.chest:bone.rightHand;tool.at=pinned?[o,0,0,0]:[o,-.018,-.077,0];tool.rotation=pinned?[0,0,0]:[angle,0,0]}
 }
 return {quint,matt,animate}
}
