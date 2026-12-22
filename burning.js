import { spread } from "./kindling"
import {sound} from 'lib/sound'
export const schema='bool',local=true
let crackle
export function step(dt){spread(dt);for(let p of having('player','voyage'))if(p.player===me){
 let v=p.voyage,a=v.seat?.at||p.at,now=time.now,wet=p.motion.move.swims||a.y< -1,active=v.mode===3&&v.hp>0&&(a.space===7||a.space===1||a.space===4),heat=0
 if(active&&!wet){for(let f of near(a,3,'fx/emit')){
 if(f.drake===10||f.burning||f.tackle===17||f.fx.emit.fire<.55)continue
 let b=f.at,r=Math.min(1.42,.74+.19*f.fx.emit.fire)
 if(Math.hypot(a.x-b.x,a.z-b.z)<r&&a.y-b.y<1.82&&b.y-a.y<1.07)heat=1
 }}
 if(heat)p.alight=now+2.65
 let k=Math.min(1,((p.alight||0)-now)/1.9)
 if(!active||wet||k<=0){if(wet&&active&&k>0){sound('cdn/sfx-hot-steam-hiss.mp3',p,{gain:.42});spawn({burning:true,passable:true,at:[a.x >950?4:1,a.x,a.y+.55,a.z],'fx/emit':{mist:2,push:[0,2,0]},ends:now+.27})}
 p.alight=0;if(crackle){crackle.stop(.18);crackle=null}if(p.firelight){destroy(p.firelight);p.firelight=null}continue}
 if(!crackle)crackle=sound('cdn/sfx-close-flickering-crackling-flames-loop.mp3',null,{gain:.28,loop:true});crackle.gain=.28*k
 let y=a.y+(v.seat?1.02:p.fallState?-.53:0),r=p.rotation.y
 if(!p.firelight)p.firelight=spawn({burning:true,passable:true,at:[a.x >950?4:1,a.x,y,a.z],color:[.8,.19,49],'light/lamp':{intensity:1.6,range:3,castShadow:false},size:[.28,.38,.28],'fx/emit':{fire:.24,smoke:.15,push:[0,2,0]}})
 else {let f=p.firelight;f.at=[a.x >950?4:1,a.x,y,a.z];f.light.lamp.intensity=k*(.73+.23*Math.sin(now*33));f.fx.emit.fire=k*.28;f.fx.emit.smoke=.44*k}
 if(now>(p.emberAt||0)){p.emberAt=now+.095;for(let j of [-1,1]){let d=.21*j,o=.1+Math.random()*.11,h=Math.random()*.71-.32
 let x=a.x+d*Math.cos(r)+o*Math.sin(r),z=a.z-d*Math.sin(r)+o*Math.cos(r)
 spawn({burning:true,passable:true,at:[x >950?4:1,x,y+h,z],size:[.15*k,.39*k,.3],billow:{seed:now+j},ends:now+.24})
 }}
 }
 for(let f of having('burning','billow')){f.billow.phase=1-(f.ends-time.now)/.24;f.at.y+=dt*1.6}
}
