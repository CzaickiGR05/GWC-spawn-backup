import {towns} from './towns'
import {motion,play,stop,pose} from 'lib/motion'
import {bodies} from 'lib/bodies'
const S=Math.sin,C=Math.cos,cl=x=>Math.max(0,Math.min(1,x)),ease=x=>cl(x)**2*(3-2*cl(x))
const clips=new Map()
// All hand targets and props use the performer's local frame, metres from centre.
function rifle(a,f){
 const drop=a==='reload'?ease(f*4)*ease((1-f)*4):0
 const angle=a==='perch'?-.46:a==='reload'?-.22*drop:f
 return [.135-.1*drop,.534-.255*drop+.29*S(angle),-.045-.296*C(angle),angle]
}
function hands(a,d,f){
 if(a==='rifle'||a==='perch'||a==='reload'){
  const [x,y,z,r]=rifle(a,f),right=d>0,reach=a==='reload'&&right?ease((f-.16)*4)*ease((.89-f)*5):0
  const h=(right?-.042:-.01)+reach*(.23+.084*C(14*f)),w=right?.049-.12*reach:-.172
  return [x+(right?.043:-.06)+.075*reach,y+h*C(r)-w*S(r),z+h*S(r)+w*C(r)]
 }
 if(a==='carry')return [d*.28,.155,-.31]
 if(a==='throw'){let q=ease(f*3.6),u=ease((f-.39)*1.65);return [d*(.28+.13*u),.155+.51*q-.54*u,-.31-.32*q+.31*u]}
 if(a==='grab'){let q=ease(f*2.1),u=ease((f-.46)*1.9);return [d*(.32-.15*q+.11*u),.13-.37*q+.395*u,-.23-.26*q+.18*u]}
 if(a==='climb'||a==='brace'){let q=f*6.283+(d>0?0:Math.PI);return a==='brace'?[d*.104,.691+d*.127,-.337]:[d*.159,.691+.332*S(q),-.362+.076*Math.max(0,C(q))]}
 if(a==='swim')return [d*.232,.23,-.68]
 let q=d*S(f*6.283);return a==='scramble'?[d*(.5-.18*q),.374+.24*q,-.32+.18*q]:[d*.39,.147-.053*q,-.26+.245*q]
}
function reach(rig,a){
 let id=clips.get(a);if(id)return id
 id=motion(rig,'last stand '+a,1,(m,t,f)=>{
  for(let d of [-1,1]){let name=(d>0?'right':'left')+'Hand',[x,y,z]=hands(a,d,a==='rifle'?2.8*f-1.4:f)
   m.ik(name,x/1.82,y/1.82,z/1.82);m.pole(name,d*.32,a==='climb'||a==='swim'?.24:-.04,.01)
  }
 },{keys:2,loop:true,blends:a==='reload'?23:15});clips.set(a,id);return id
}
export function lastCrew(p,add){
 const start={at:[20,0,-120,0],rotation:[0,0,0],passable:true}
 const matt=add({...start,...towns(14),heroForge:65,size:[.54,1.8,.54]})
 const gun=add({...start,huntGear:0}),metal=add({...start,lastGear:0}),tank=add({...start,lastGear:0}),clip=add({...start,lastGear:0})
 let hero,stride=0,pace=0
 function reset(o){if(!o?.motion?.body)return
  if(o.lastReach)stop(o,o.lastReach,0);o.lastReach=null
  for(let k in o.lastTurns)pose(o,k,0,0,0,0,false,true);o.lastTurns=null
 }
 function clear(){reset(hero);reset(matt);hero=null}
 function animate({action:a,walk,phase:f=0,tilt=0,t,dt,heading,pitch,roll}){
  let b=p.performer
  if(b!==hero){reset(hero);hero=b}
  if(!b?.motion?.body)return
  if(heading!=null)b.rotation=[a==='climb'||a==='brace'?pitch:0,heading,0]
  if(a==='swim')b.at=[20,p.at.x,p.at.y-.13,p.at.z]
  let shoot=a==='rifle',reload=a==='reload',held=shoot||reload||a==='perch',swim=a==='swim',brace=a==='brace',climb=a==='climb'||brace
  let kick=shoot?ease(f*26)*ease((.29-f)*4):0,aim=Math.max(-1.4,Math.min(1.4,tilt+.138*kick))
  pace+=((walk||a==='scramble'?1:0)-pace)*(1-Math.exp(-dt*14));stride+=dt*1.56*pace
  let h=shoot?(aim+1.4)/2.8:climb?f/.93%1:a==='wade'||a==='scramble'?stride%1:cl(f)
  let [x,y,z,r]=held?rifle(a,aim*(+shoot)+f*(+reload)):[-.075,.246,.224,1.57]
  const first=a==='grab'&&p.inquiry?.stage==='intro',hide=swim||a==='scramble'||first&&f<.32
  gun.huntGear=hide?0:2;metal.lastGear=hide?0:3
  if(!swim){gun.at=[b,x,y,z+kick*.048];gun.rotation=held?[r,0,0]:[1.03,-1.57,1.57]
   if(first){let q=ease((f-.32)*1.82),swing=S(q*Math.PI)
    gun.at=[b,.19-.265*q+.32*swing,-.19+.436*q+.42*swing,-.51+.734*q]
    gun.rotation=[1.03*q,-1.57,1.57*q]
   }
   metal.at=[gun,0,0,0]}
  tank.lastGear=a==='carry'?1:0;if(tank.lastGear)tank.at=[b,0,.226,-.403]
  clip.lastGear=reload&&f<.58?2:0
  if(clip.lastGear){clip.at=[b,x+.77*f,y+.13+f*(2.66-6*f),z-.079+.16*f];clip.rotation=[25*f,11*f,18*f]}
  function direct(o,u){
   const rig=bodies.rest(o)?.rig;if(!rig)return
   let id=reach(rig,a);if(o.lastReach!==id){if(o.lastReach)stop(o,o.lastReach,.077);o.lastReach=id}
   play(o,id,{blend:h,here:true,fade:.076})
   const turns=o.lastTurns||(o.lastTurns={}),w=1-Math.exp(-dt*(held?33:18))
   function set(name,x,y=0,z=0){const v=turns[name]||(turns[name]=[x,y,z]);v[0]+=(x-v[0])*w;v[1]+=(y-v[1])*w;v[2]+=(z-v[2])*w;pose(o,name,...v,1,false,true)}
   let sway=S(3.3*u),step=S(6.283*stride)*pace,pull=S(h*6.283),dip=a==='grab'?S(Math.PI*f):0
   let bow=swim?-.49:held?.34*aim-.05+.087*kick:brace?-.32:climb?-.09:a==='throw'?-.12-.31*S(f*Math.PI):a==='scramble'?.13:-.136-.58*dip
   if(!held&&!swim){let side=S(heading||0),face=C(heading||0);bow+=.32*((pitch||0)*face+(roll||0)*side)}
   let twist=held?-.148:climb?.166*pull:.153*step,bank=brace?.14*sway:climb?.125*pull:.04*sway
   set('hips',swim?-.19:0);set('spine',bow*.43,twist*.36,bank*.5);set('chest',bow*.57+.018*S(5*u),twist*.64,bank*.5)
   set('head',swim?.92:held?(reload?-.41:aim*.61):climb?.42:-.22*dip+.043*sway-.44*bow,held?-twist:swim?(o===matt?1:-1)*(.44+.14*S(2*u)):.28*S(1.6*u),-bank)
   for(let d of [-1,1]){
    let side=d>0?'right':'left',lift=Math.max(0,d*C(stride*6.283))*pace
    let bend=held?.39+d*.172:brace?.63:climb?.56-.35*d*pull:.21+.24*dip+.44*lift
    let thigh=bend+(climb?.34:held?.13:step*d*.55),shin=-1.88*bend
    if(swim){thigh=-.81+d*.36*S(9*u);shin=-.29-.22*d*S(9*u-1.1)}
    set(side+'UpperLeg',thigh,-d*.17,d*(held?.33:.19));set(side+'LowerLeg',shin);set(side+'Foot',swim?-.41:bend*.75)
   }
  }
  direct(b,t);if(swim&&matt.motion?.body)direct(matt,t+1.72)
 }
 return {matt,animate,clear}
}
