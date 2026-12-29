import {contempt} from './contempt'
import {ring} from './ringKit'
import {nightKit} from './nightKit'
import {superKit} from "./superKit"
import {magnet,resetField} from './polarity'
import {submit as alpineCue} from "./principal"
import {red} from './savoy'
import {single} from "./singleMission"
import {shocking} from "./commander"
import {fieldKit} from "./fieldKit"
import {radFight} from "./radFight"
import {stretchFight} from './sling'
import {wreck} from './wreck'
import {brave} from './threeRules'
import {ferocity,stowClaws} from './ferocity'
import {trail,scramble} from './ascent'
import {mine} from "./mine"
import {sweepVU,contactVU} from './rideContact'
import {depthCharge} from './depthCharge'
import {currents} from "./waterForce"
import {plunge} from './plunge'
import {guide} from './closeFight'
import {damageCrate,damageShark} from './umRate'
import {cleave} from "./cleave"
import {savage} from './symFight'
import {terror} from './pumpkin'
import {strike as stormStrike} from './odinFight'
import {smash} from './rage'
import {vengeance} from './moonFight'
import {maximum} from "./maximum"
import {shieldFu} from "./liberty"
import {optic} from "./optic"
import {realmHit,targetRealm} from "./realm"
import {ports} from './ports'
import {drop} from './gannoid'
import {scatter} from './fracture'
import {shock,hurt} from './trauma'
import {burstNear} from './blowout'
import {wound} from './damage'
import {trace,strikeAt} from './impacts'
import {pose} from 'lib/motion'
import {actor,rigOf} from './actors'
import {act} from 'lib/avatar/acts'
import {hand as grasp} from 'lib/hands'
import {sound} from './heroMix'
let salvo=null,gripping=true
let all=[],targets=[],fish,gun,barrel,delay=0,combo=0,lock=0,freeze=0,ult=0,ammo=6,load=0
function make(n,x,y,z){let t=spawn({tackle:n,at:[n===2?1:mainCamera.at.space,x,y,z],rotation:[0,0,0],size:[1,1,1],passable:n!==2,...(n===2?{'physics/body':{shape:'box',kinematic:true}}:{})});all.push(t);return t}
function remove(t){if(t){destroy(t);all=all.filter(a=>a!==t)}}
function fx(t,life,fn){t.lifeFX=life;t.tickFX=fn;return t}
function label(a,text){let t=spawn({at:[mainCamera.at.space,a.x,a.y+1.5,a.z],text,style:'font:bold 54px sans-serif;color:#ffe899;text-shadow:0 3px 5px black'});all.push(t);fx(t,.88,(u,d)=>u.at.y+=d)}
function spray(a,n,count){for(let i=0;i<count;i++){let x=Math.sin(i*13)*4,z=Math.cos(i*13)*4,y=2+i%7,t=make(n,a.x,a.y,a.z);t.size=n===9?[.019,.096,.019]:[.052,.17,.052];fx(t,n===9?.28:.61,(u,d)=>{u.at.x+=x*d;u.at.y+=(y-=17*d)*d;u.at.z+=z*d;u.rotation.z+=7*d})}}
function line(a,b,n,w,life){let x=b.x-a.x,y=b.y-a.y,z=b.z-a.z,t=make(n,a.x+x/2,a.y+y/2,a.z+z/2);t.size=[w,w,Math.hypot(x,y,z)];t.rotation=[-Math.atan2(y,Math.hypot(x,z)),Math.atan2(x,z),0];fx(t,life)}
function audio(name,where,gain=.89){sound(name,where,{gain})}
import {weapons} from './iron'
import {silkFight,endSilk} from './silkFight'
import {flame} from './flame'
import {siege} from './siege'
import {linebacker} from './gridFight'
export function fightStep(p,dt,input){
if(dt>0)currents(p,input)
let v=p.voyage,q=v.hero,a=p.at
if(p.polarity&&(q!==30||v.hp<=0||v.mode<3))resetField(p);if(v.mode<3||v.hp<=0){if(q>=27)p.mi6=null;stowClaws(p);p.plunge=null;p.closeLink=null;endSilk(p);p.roar?.stop(.1);p.roar=null;p.power=p.gates=0;p.fireState=null;p.weaponQuiet=0;if(gun&&q<2){grasp(actor(p),'right',null);grasp(actor(p),'left',null)}for(let t of all)destroy(t);all=[];targets=[];p.dramatic=null;salvo=null;gun=fish=barrel=null;ammo=6;load=0;p.roundsLeft=6;p.loadingGun=false;v.boss=delay=lock=ult=0;return}if(v.mode!==3)return
if(!mainCamera)return;if((freeze-=dt)>0)dt*=.08
p.weaponClock=(p.weaponClock||0)+dt
let clock=p.weaponClock,last=p.lastSwing??-2
delay-=dt;lock-=dt
v.cool=Math.max(0,v.cool-dt)
for(let t of all)if(t.lifeFX!==undefined){if(t.lifeFX<=dt){remove(t);continue}t.tickFX?.(t,dt);if((t.lifeFX-=dt)<=0)remove(t)}
if(a.space===1&&a.x<950&&!targets.length)for(let i=0;i<6;i++)targets.push({x:i%2?1.85:-1.85,z:-4-i*4.3,resp:0})
for(let r of targets)if(r.t&&r.t.passable){r.t.passable=false;r.t["physics/body"]={shape:"box",kinematic:true};r.t.at.y=.51}
for(let r of targets)if(!r.t&&(r.resp-=dt)<=0){if(Math.abs(a.x-r.x)<.86&&Math.abs(a.z-r.z)<.86&&a.y<2)continue;r.t=make(2,r.x,.51,r.z);r.hp=60}
if(input.bell&&!fish){fish=spawn({white:{},at:[1,0,-.8,-43],rotation:[0,0,0],size:[8,8,8],passable:true});all.push(fish);v.boss=100;fish.ageFX=0;audio('cdn/sfx-loud-brass-ship-bell.mp3',[1,1.9,2.2,-33],1.5)}
if(fish){let f=fish.at,b=fish.ageFX%7;fish.ageFX+=dt*(fish.silkStop>time.now?0:lock>0?q?.48:0:1);let l=Math.max(0,1-Math.abs(b-5.6)/1.3);if(!fish.white||fish.size.x<7){let age=fish.ageFX;remove(fish);fish=spawn({white:{},at:[1,0,-.8,-43],rotation:[0,0,0],size:[8,8,8],passable:true});fish.ageFX=age;all.push(fish);return}let rig=fish.white,dir=b*Math.PI*2/7,raise=l*l*(3-2*l),bank=Math.sin(dir)
 f.x=7*bank*(1-raise);f.y=-.94+2.14*raise+.13*Math.sin(clock*4);f.z=-43+7.65*raise;fish.rotation.y=Math.cos(dir)*1.34*(1-raise);fish.rotation.x=-raise*(.32-.19*Math.tanh((b-5.58)*6));fish.rotation.z=.21*bank*(1-raise)+rig.pain*.16
 rig.beat+=dt*(lock>0?2.1:4.96+raise*4.7);rig.turn=bank*(1-raise);rig.rush=raise;rig.pain=Math.max(0,rig.pain-dt*3.3);rig.bite=.118+.037*Math.sin(rig.beat*.83)+.845*Math.min(1,Math.max(0,(b-4.61)*1.85))*Math.max(0,Math.min(1,(5.6-b)*5.6))
 if(b<3)fish.warnFX=false;if(b>=3.6&&!fish.warnFX){fish.warnFX=true;label(f,'⚠   LUNGE');audio('cdn/sfx-huge-ocean-splash.mp3',[1,f.x,.35,f.z],1.65)}
if(b<4)fish.biteFX=false;if(l>.86&&!fish.biteFX){fish.biteFX=true;spray(f,10,35);if(a.z< -30&&Math.abs(a.x)<4&&a.y<2){hurt(p,25,'SHARK STRIKE',1,5,3)}}
if(lock>0&&q&&barrel){let t=6-lock,u=Math.min(1,t/.53);barrel.at=[1,barrel.fromX*(1-u)+(f.x+2.6)*u,barrel.fromY*(1-u)+(-.81+.15*Math.sin(clock*5))*u+Math.sin(u*Math.PI)*2,barrel.fromZ*(1-u)+f.z*u];barrel.rotation=[u*7.52+.2*Math.sin(t*4),t,.3*Math.cos(t*6)];line(f,barrel.at,11,.046,.05);if(t>=.53&&!barrel.splashed){barrel.splashed=true;strikeAt('water',{x:f.x+2.6,y:-1.34,z:f.z,nx:0,ny:1,nz:0},false)}}}
if(q<21&&plunge(p,input,targets,fish,remove)){
 if(q===20&&fish&&!v.boss){lastDive(fish);fish=null}
 if(q===19)trail(p,dt,p.plunge?{}:input,targets,fish,remove);else if(q===18)mine(p,dt,{},targets,fish,remove)
 return
}
if(q<20)guide(p,input);else {p.closeLink=null;p.strikeYaw=undefined}
if(q>=3){if(gun){remove(gun);gun=null}if(barrel){remove(barrel);barrel=null}
 if(q===46||q===45||q===44||q===43||q===42||q===41||q===40||q===39||q===37||q===38){stillKit(p,dt,input,targets,fish,remove);return}if(q===36){mallKit(p,dt,input,targets,fish,remove);return}if(q===35){scavenge(p,dt,input,targets,fish,remove);return}if(q===34){contempt(p,dt,input,targets,fish,remove);return}if(q===33){ring(p,dt,input,targets,fish,remove);return}if(q===32){nightKit(p,dt,input,targets,fish,remove);return}if(q===31){superKit(p,dt,input,targets,fish,remove);return}if(q===30){magnet(p,dt,input,targets,fish,remove);return}if(q>=27){fieldKit(p,dt,input,targets,fish,remove);let j=p.mi6;if(j?.sayAt&&j.sayAt<=time.now){j.sayAt=0;if(q===29)alpineCue(p,29,"back","rail",red.dialogue.combatQuips.slice(0,1));else if(q===28)alpineCue(p,28,"back","snow",single.dialogue.combatQuips.slice(0,1));else shocking(p)}if(j?.shot>0)p.shotAt=j.shot}else if(q===26)radFight(p,dt,input,targets,fish,remove);else if(q===25)stretchFight(p,dt,input,targets,fish,remove);else if(q===24)parrFight(p,dt,input,targets,fish,remove);else if(q===23)devotion(p,dt,input,targets,fish,remove);else if(q===22)wreck(p,dt,input,targets,fish,remove);else if(q===21)brave(p,dt,input,targets,fish,remove);else if(q===20)ferocity(p,dt,input,targets,fish,remove);else if(q===19)trail(p,dt,p.plunge?{}:input,targets,fish,remove);else if(q===18)mine(p,dt,input,targets,fish,remove);else if(q===17)cleave(p,dt,input,targets,fish,remove);else if(q===16)savage(p,dt,input,targets,fish,remove);else if(q===15)terror(p,dt,input,targets,fish,remove);else if(q===13)stormStrike(p,dt,input,targets,fish,remove);else if(q===12)smash(p,dt,input,targets,fish,remove);else if(q===11)siege(p,dt,input,targets,fish,remove);else if(q===10)linebacker(p,dt,input,targets,fish,remove);else if(q===9)vengeance(p,dt,input,targets,fish,remove);else if(q===8)maximum(p,dt,input,targets,fish,remove);else if((q===7||q===4)&&shieldFu(p,dt,input,targets,fish,remove)){}else if(q===6)optic(p,dt,input,targets,fish,remove);else if(q>=4&&q!==14)weapons(p,dt,input,targets,fish,remove);else silkFight(p,dt,input,targets,fish,remove)
 if(fish&&!v.boss){lastDive(fish);fish=null}return}
if(q===2){if(gun){remove(gun);gun=null}flame(p,dt,input,targets,fish,remove);if(fish&&!v.boss){lastDive(fish);fish=null}return}
if(barrel&&(!fish||lock<=0||!q)){remove(barrel);barrel=null}
if(!q){
 if(load>0){load=Math.max(0,load-dt);if(!load){ammo=6;audio('cdn/sfx-heavy-brass-latch-click.mp3',p)}}
 else if(ammo<6&&(input.reload||(!ammo&&delay<=0))&&ult<=0){load=1.55;audio('cdn/sfx-metallic-cylinder-click-open-brass-cases-rattling-and-clack-shut.mp3',p)}
 p.roundsLeft=ammo;p.loadingGun=load>0
}
let cam=mainCamera,h=p.strikeYaw??cam.rotation.y,k=cam.rotation.x,x=-Math.sin(h),z=-Math.cos(h),hand={x:a.x-z*.24+x*.43,y:a.y+(v.panic?.14:.38)+Math.sin(k)*.39,z:a.z+x*.24+z*.43},melee=clock-last<.32||input.fight&&delay<=0&&!load&&!ult,n=melee?(q?13:(clock-last<.32?combo:clock-last<1?combo+1:0)%2?18:8):ult>0&&!q?5:q?6:load>0?12:5
if(input.fire||input.fight||input.trick||input.ultimate)p.faceAimUntil=time.now+.42
const shooter=actor(p),raise=(p.shoulder||input.fire||time.now-(p.shotAt??-5)<.34)&&!melee&&!load&&!input.fight
clearIdle(shooter)
const swimming=p.motion.move.swims&&!raise&&!melee&&!load&&!ult
const busy=raise||input.trick||input.ultimate||input.fight||melee||load||ult||input.reload||input.fire
if(busy||swimming||p.weaponQuiet==null)p.weaponQuiet=0
else p.weaponQuiet+=dt
const duration=q?1.04:.79,progress=(p.weaponQuiet-5)/duration
const folding=progress>=0&&progress<1
let stow=swimming||progress>=.71
if(shooter.restingArm&&(!stow||swimming))releaseRest(shooter)
if(stow){
 if(gun){
  if(!swimming&&folding)sound('cdn/sfx-soft-leather-holster-rustle-small-metal-clasp-click.mp3',p,{gain:.26,rate:q?.86:1})
  grasp(shooter,'right',null,{fade:.14});grasp(shooter,'left',null,{fade:.14});gripping=false
  remove(gun);gun=null
  for(const bone of ['leftUpperArm','leftLowerArm','leftHand','rightUpperArm','rightLowerArm','rightHand'])pose(shooter,bone,0,0,0,0)
 }
}else{
let changedGun=!gun||gun.worn.by!==actor(p)||gun.tackle!==n;if(changedGun){if(gun){grasp(actor(p),'right',null);grasp(actor(p),'left',null)}remove(gun);gun=spawn({size:[1,1,1],passable:true,tackle:n,sightLock:{grip:rigOf(p).grip},worn:{by:actor(p),on:'rightHand',grip:melee?[0,0,-.004]:[0,rigOf(p).grip,0]}});all.push(gun);gripping=false;}
if(!q&&(n===5||n===12))gun.worn.rotation=[load?-.42:.39*Math.max(0,delay/.23),0,load?-.88:0]
if(n===5){
 if(!gun.muzzle)gun.muzzle={strength:0}
 else gun.muzzle.strength=Math.max(0,1-(time.now-(p.shotAt??-5))/.046)
}
}
if(shooter.putAway&&!folding){
 for(let bone of ['rightUpperArm','rightLowerArm','rightHand','chest'])pose(shooter,bone,0,0,0,0)
 shooter.putAway=false
}
if(folding){
 const f=Math.min(1,progress/.71),ease=f*f*(3-2*f),lift=Math.sin(f*Math.PI),mix=Math.min(1,progress*5,(1-progress)*3.45)
 shooter.putAway=true
 pose(shooter,'chest',-.08,q?-.31:.23,.065,mix)
 pose(shooter,'rightUpperArm',q?.19+.42*lift-.63*ease:.34*lift-.35*ease,-.19,-.29-.31*lift,mix)
 pose(shooter,'rightLowerArm',.35+.58*lift+.51*ease,.16+.27*ease,-.16,mix)
 pose(shooter,'rightHand',-.39*ease,.18*ease,0,mix)
 if(gun)gun.worn.rotation=[(q?-.86:-1.32)*ease,.1*lift,-.14*ease]
}
// Quint: let the same gait and idle animation drive both arms. The fold
// already fades out; don't replace it with a permanent weapon-side pose.
if(stow&&!swimming&&q&&shooter.restingArm)releaseRest(shooter)
if(stow&&!swimming&&!q){
 if(!shooter.restingArm){grasp(shooter,'right','relaxed',{fade:.13});shooter.restingArm=true}
 const stepSpeed=Math.min(1,Math.hypot(p.motion.move.x,p.motion.move.z)/3.4),swing=Math.sin(clock*9)*stepSpeed
 const w=Math.min(1,(progress-.71)/.29)
 if(w>0){
 pose(shooter,'rightUpperArm',-.065+.32*swing+.026*Math.sin(clock*2),0,-.60,w)
 pose(shooter,'rightLowerArm',.14+.18*stepSpeed,0,0,w)
 pose(shooter,'rightHand',.03,0,0,w)
 }
}
const stride=p.motion.move
if(!stride.stands||stride.swims||Math.hypot(stride.x,stride.z)>.1||busy||p.deck||v.hit>0||p.idleBlock>time.now){shooter.stillFor=0;shooter.nextIdle=7}
else shooter.stillFor=(shooter.stillFor||0)+dt
if(stow&&!swimming&&!folding&&shooter.stillFor>=(shooter.nextIdle||7)){
 let age=shooter.stillFor-(shooter.nextIdle||7)
 if(age<4.6)shoreIdle(shooter,age,q,!!shooter.secondIdle)
 else {shooter.secondIdle=!shooter.secondIdle;shooter.nextIdle=shooter.stillFor+(shooter.secondIdle?8:11)}
}
if(gun&&!folding&&!busy&&q&&!shooter.raised)gun.worn.rotation=[0,0,0]
if(raise||shooter.raised){
 const weight=raise&&input.fire?1:Math.max(0,Math.min(1,(shooter.aimBlend||0)+(raise?1:-1)*dt*8))
 shooter.aimBlend=weight;shooter.raised=weight>0
 for(const bone of ['hips','spine','chest'])pose(shooter,bone,0,0,0,weight)
 const lift=Math.min(.88,Math.max(-1,k))
 pose(shooter,'rightUpperArm',(q?1.25:1.54)+lift,-.12,-.68,weight)
 pose(shooter,'rightLowerArm',q?.54:.29,q?.54:.29,-.16,weight)
 pose(shooter,'rightHand',-.12,-.12,0,weight)
 if(gun&&!load&&!melee)gun.worn.rotation=[-.26*weight+(q?0:.22*Math.max(0,delay/.23)),0,0]
}
if(gun&&(n===5||n===6)){
 if(!gun.sightLock)gun.sightLock={grip:rigOf(p).grip}
 else {gun.sightLock.blend=shooter.aimBlend||0;gun.sightLock.kick=q?0:.15*Math.max(0,1-(time.now-(p.shotAt??-1))/.17)**2}
}
if(q&&raise){pose(shooter,'leftUpperArm',1.23+k,.22,.57,shooter.aimBlend);pose(shooter,'leftLowerArm',.64,-.74,.2,shooter.aimBlend)}
if(load){let t=1-load/1.55,w=Math.sin(t*Math.PI);pose(shooter,'rightUpperArm',.57,-.21,-.56,w);pose(shooter,'rightLowerArm',1.24,.72,0,w);pose(shooter,'leftUpperArm',.68,.31,.61,w);pose(shooter,'leftLowerArm',1.01+.21*Math.sin(t*16),-.85,.1,w);pose(shooter,'head',-.48,0,0,w)}
const hold=!stow&&!folding&&(raise||p.shoulder||melee||input.fire||(!p.motion.move.swims && !p.motion.move.airborne && Math.hypot(p.motion.move.x,p.motion.move.z)<.45))
if(hold!==gripping){grasp(actor(p),'right',hold?gun:null,{fade:.12});gripping=hold}
// Release the loop on devices that were playing it before the change.
let best=100,target=null,box=null
function aim(t,r){let b=t.at,X=b.x-cam.at.x,Y=b.y-cam.at.y,Z=b.z-cam.at.z,d=Math.hypot(X,Y,Z),dot=(X*x+Z*z)*Math.cos(k)+Y*Math.sin(k),miss=Math.sqrt(Math.max(0,d*d-dot*dot));if(dot>0&&d<55&&miss<(p.shoulder&&!input.fight&&!input.ultimate?(r?.81+Math.min(.54,d*.022):3.15+d*.02):r?1.35+d*.1:6+d*.19)&&miss/d+(r?0:-.12)<best){best=miss/d+(r?0:-.12);target=t;box=r}}
for(let r of targets)if(r.t)aim(r.t,r);if(fish)aim(fish,null)
let dest=target?target.at:{x:cam.at.x+x*40*Math.cos(k),y:cam.at.y+40*Math.sin(k),z:cam.at.z+z*40*Math.cos(k)}
if(input.trick&&!v.cool&&!ult&&!load){
 v.cool=10;lock=fish?(q?6:2.3):0;act(shooter,'throw');p.castTime=time.now
 if(!q){
 audio('cdn/sfx-rocket-flare-hiss.mp3',p);let flare=make(17,hand.x,hand.y,hand.z);flare.color=[.817,.235,30];flare.rotation=[1.33,h,0];flare['light/lamp']={intensity:94,range:24,castShadow:false};flare['fx/emit']={fire:1.6,smoke:.33,glow:.75,out:.21,push:[0,.63,0],lasts:3.65};let marks=[...ports.map(r=>({x:r.x,z:r.z,name:r.name})),{x:1.9,z:-33,name:'SHARK BELL'}].filter(r=>Math.hypot(r.x-a.x,r.z-a.z)<80);let sx=a.x,sz=a.z
 fx(flare,4,(u,d)=>{let t=4-u.lifeFX;u.at.y=hand.y+11*t-2.13*t*t;u.at.x=hand.x+x*t*2;u.at.z=hand.z+z*t*2;u.rotation.x=1.35-t*.41;u.light.lamp.intensity=84*Math.min(1,u.lifeFX*2);for(let r of marks)if(Math.hypot(r.x-sx,r.z-sz)<t*40&&!r.marked){label({x:r.x,y:Math.max(hand.y,2),z:r.z},r.name+'  ·  '+Math.round(Math.hypot(r.x-sx,r.z-sz))+' m');r.marked=true}})
 for(let r of targets)if(r.t&&Math.hypot(r.x-sx,r.z-sz)<32)label(r.t.at,'◇')
 }else{
 audio('cdn/sfx-harpoon-gun-twang.mp3',p);let u=make(3,hand.x,hand.y,hand.z)
 if(fish){barrel=u;u.fromX=hand.x;u.fromY=hand.y;u.fromZ=hand.z}
 else {let end=target?{x:dest.x,y:dest.y+.99,z:dest.z}:{x:a.x+x*7,y:a.y-.53,z:a.z+z*7};fx(u,3.2,(m,d)=>{let t=3.2-m.lifeFX,f=Math.min(1,t/.59,m.lifeFX/.5);m.at.x=hand.x+(end.x-hand.x)*f;m.at.y=hand.y+(end.y-hand.y)*f+Math.sin(f*Math.PI)*1.8;m.at.z=hand.z+(end.z-hand.z)*f;m.rotation=[f*7.79,.4*t,.17*Math.sin(t*6)];line({x:a.x,y:a.y+.25,z:a.z},m.at,11,.026,.044)})}
 }if(fish)label(fish.at,q?'TETHERED':'STUNNED')
}
if(time.now-(p.castTime??-5)<.52&&!raise){let w=Math.sin((time.now-p.castTime)*6);pose(shooter,'leftUpperArm',q?1.36:2.43,.22,.52,w);pose(shooter,'leftLowerArm',.34,-.25,.13,w)}
let power=false,crime=a.space===21&&!p.voyage.story&&p.voyage.destination===10
if(input.ultimate&&v.charge>=100&&!ult){
 p.umLeft=75;v.charge=0;ult=2.05;act(shooter,'throw');p.dramatic=0
 if(crime||a.space===15||a.x>950||a.space===13||a.space===7){let foe=targetRealm(p);if(foe)dest=foe.at;else if(crime)dest={x:a.x+x*14,y:a.y-.8,z:a.z+z*14}}if(!target&&fish){target=fish;dest=fish.at}
 if(!crime&&a.x<950&&!target){let reach=14;dest={x:a.x+x*reach,y:a.z+z*reach< -36?-.87:.68,z:a.z+z*reach}}
 if(box)dest={x:dest.x,y:dest.y,z:dest.z};salvo={target,box,dest};audio(q?'cdn/sfx-heavy-ship-horn-over-rattling-anchor-chain.mp3':'cdn/sfx-fast-metallic-whirling-whoosh-cinematic-riser.mp3',p,1.35)
 let sx=a.x,sy=a.y+.6,sz=a.z
 for(let i=0;i<(q?6:1);i++){
  let ang=i*1.0472,b=make(q?3:4,sx,sy,sz);b.size=q?[1,1,1]:[.67,.67,1];
  fx(b,2.05,(u,d)=>{if(!Number.isFinite(dest.x)){u.lifeFX=0;return}
   let t=2.05-u.lifeFX,m=Math.min(1,t/1.72),s=m*(2-m),r=4*Math.sin(Math.PI*m),w=ang+t*2.9
   u.at.x=sx+(dest.x-sx)*s+Math.cos(w)*r*(q?1:.19);u.at.z=sz+(dest.z-sz)*s+Math.sin(w)*r*(q?1:.19);u.at.y=sy+(dest.y-sy)*s+Math.sin(m*Math.PI)*(q?2.8+Math.sin(w):2.15)+.48
   u.rotation=[m*10+ang,w,t*2];if(q&&t>.35&&t<1.72)line(u.at,dest,11,.024,.045)
  })
 }
}
if(ult>0&&salvo){
 dest=salvo.dest;target=salvo.target;box=salvo.box;let was=ult;ult-=dt;p.dramatic=2.05-ult
 let weight=Math.min(1,(2.05-ult)*3,Math.max(0,ult)*5);pose(shooter,'chest',q?.27:-.08,q?.39:0,0,weight);pose(shooter,'rightUpperArm',(q?1.25:1.54)+k,-.12,-.68,weight);pose(shooter,'rightLowerArm',q?.54:.29,q?.54:.29,-.16,weight);pose(shooter,'leftUpperArm',q?1.42:1.22,.24,.49,weight);pose(shooter,'leftLowerArm',.68,-.65,0,weight);if(gun.sightLock)gun.sightLock.blend=weight
 if(ult<.51&&was>=.51){line(hand,dest,q?11:9,.025,.14);audio(q?'cdn/sfx-harpoon-gun-twang.mp3':'cdn/sfx-revolver-shot.mp3',p,1.45);p.shotAt=time.now}
 if(ult>0)return
 ult=0;power=true;p.impactTime=time.now;p.dramatic=null;salvo=null
 shock(dest.x,dest.y,dest.z,7);burstNear(dest.x,dest.y,dest.z,5);for(let t of near([mainCamera.at.space,dest.x,dest.y,dest.z],5,"motorArt"))wound(t,110,-1);if(depthCharge(mainCamera.at.space,dest.x,dest.y,dest.z))return;let spot=[mainCamera.at.space,dest.x,dest.y+.45,dest.z];audio('cdn/sfx-massive-explosion-boom.mp3',spot,2)
 let flash=make(15,...spot.slice(1));flash['light/lamp']={range:15,intensity:130};flash.color=q?[.85,.11,208]:[.87,.17,56];flash['fx/emit']={fire:q?0:9,mist:q?7:1,smoke:q?0:2,glow:.5,out:8,push:[0,6,0],lasts:.24};fx(flash,.36,(u,d)=>u.light.lamp.intensity*=Math.exp(-14*d))
 for(let i=0;i<18;i++){
 let w=i*2.4,r=.6+i*.123,b=make(15,...spot.slice(1)),h=.46+i%5*.15
 b.billow={seed:w,sea:q?1:0};fx(b,.46+h*.46,(u,d)=>{let s=1-u.lifeFX/(.46+h*.46),f=Math.sin(s*3.14)*h*2.6;u.billow.phase=s;u.at.x=spot[1]+Math.cos(w)*r*s;u.at.z=spot[3]+Math.sin(w)*r*s;u.at.y=spot[2]+s*h*(q?5:3);u.size=[f,q?f*2:f,f]})
 }
 for(let i=0;i<110;i++){
 let w=i*2.4,r=2+Math.random()*11,b=make(q?10:i%4?9:11,...spot.slice(1)),vy=2+Math.random()*12;b.rotation=[w,0,w];b.size=[.03,.07+Math.random()*.35,.035];fx(b,.55+Math.random()*.84,(u,d)=>{u.at.x+=Math.sin(w)*r*d;u.at.z+=Math.cos(w)*r*d;u.at.y+=(vy-=19*d)*d;u.rotation.x+=d*6;r*=Math.exp(-1.7*d)})
 }
 if(dest.z< -35)for(let i=0;i<8;i++)strikeAt('water',{x:dest.x+2*Math.cos(i*.785),y:-1.34,z:dest.z+2*Math.sin(i*.785),nx:0,ny:1,nz:0,quiet:true},false)
}
if(!q&&!power&&(load>0||(!ammo&&!input.fight)))return
if(!power&&(delay>0||!input.fire&&!input.fight))return
let strike=input.fight&&!power,damage=power?150:q?39:16;if(strike)sweepVU(p,{x:a.x+x,y:a.y,z:a.z+z},.77,q?12:6)
if(crime||a.space===15||a.x>950||a.space===13||a.space===7){let foe=targetRealm(p);if(power)realmHit(p,dest.x,dest.y+1,dest.z,6,150,true,true,true);else if(strike)realmHit(p,a.x+x,a.y,a.z+z,2.1,26,combo===1,false);else if(foe){if(crime)dest={x:foe.at.x,y:foe.at.y+1,z:foe.at.z};realmHit(p,foe.at.x,foe.at.y+1,foe.at.z,.48,damage,q,false,false,crime?foe:null)}}if(power){}else if(strike){audio('cdn/sfx-baton-air-swoosh-whack.mp3',p);combo=clock-last<1?(combo+1)%3:0;act(shooter,rigOf(p).swings[combo]);p.lastSwing=clock;delay=.32;
 if(!q&&combo%2===0){let lamp=make(15,hand.x,hand.y,hand.z);lamp.color=[1,.035,92];lamp.rotation=[k,h,0];lamp['light/lamp']={angle:.74,intensity:39,range:11,castShadow:false};fx(lamp,.31,(u,d)=>{u.rotation.y=h+(u.lifeFX-.15)*5;u.light.lamp.intensity=39*Math.sin(u.lifeFX*10)})}damage=18+combo*6;if(Math.hypot(dest.x-a.x,dest.z-a.z)>(box?2.6:5))return}else{delay=q?.78:.23;if(!q){const hitSpot=trace(p,cam,[x*Math.cos(k),Math.sin(k),z*Math.cos(k)],target,box)
 if(hitSpot){dest=hitSpot;box=target=null}
 p.roundsLeft=--ammo;p.shotAt=time.now;gun.worn.rotation=[raise?-.04:.39,0,0];gun.muzzle={strength:1,seed:clock*17}}audio(q?'cdn/sfx-harpoon-gun-twang.mp3':'cdn/sfx-revolver-shot.mp3',p,1.1);if(q){let spot=trace(p,cam,[x*Math.cos(k),Math.sin(k),z*Math.cos(k)],target,box);if(spot){dest=spot;target=null}p.shotAt=time.now;let dx=dest.x-hand.x,dy=dest.y-hand.y,dz=dest.z-hand.z,r=Math.hypot(dx,dy,dz),span=Math.max(.087,Math.min(.34,r/88)),bolt=make(16,hand.x,hand.y,hand.z);bolt.size=[1.6,1.6,1];bolt.rotation=[Math.atan2(dy,Math.hypot(dx,dz)),Math.atan2(-dx,-dz),0];if(spot?.caught){let victim=spot.caught,wait=span+.16,life=wait+Math.min(2.65,.49+r/12),hook={owner:p,start:time.now+wait,end:time.now+life};victim.hooked=hook;victim.down=Math.max(victim.down,hook.end+1.35);delay=life
 fx(bolt,life,(u,d)=>{if(!victim.at||victim.hooked!==hook){u.lifeFX=0;return}
 let age=life-u.lifeFX,j=Math.min(1,age/span),src={x:p.at.x-z*.24+x*.43,y:p.at.y+.33,z:p.at.z+x*.24+z*.43},X=victim.at.x-src.x,Y=victim.at.y-victim.size.y*.5+.31+(spot.y-victim.at.y+victim.size.y*.5-.31)*Math.max(0,1-age/.44)-src.y,Z=victim.at.z-src.z,R=Math.hypot(X,Y,Z),k=j*Math.max(0,1-.67/Math.max(1,R));u.at=[p.at.space,src.x+X*k,src.y+Y*k,src.z+Z*k];u.rotation=[Math.atan2(Y,Math.hypot(X,Z)),Math.atan2(-X,-Z),0];line(src,u.at,11,.02,.038)})}
 else fx(bolt,.62,(u,d)=>{let f=Math.min(1,(.62-u.lifeFX)/span)*Math.max(0,1-.73/Math.max(1,r));u.at=[p.at.space,hand.x+dx*f,hand.y+dy*f,hand.z+dz*f];if(u.lifeFX>.25)line(hand,u.at,11,.028,.044)})}}
if(!target)return
const impact=[mainCamera.at.space,dest.x,dest.y,dest.z];if(!box||q||strike||power)audio(box?'cdn/sfx-thick-wood-plank-hit-sharp-splinters.mp3':'cdn/sfx-heavy-wet-fleshy-thump-water-splatter.mp3',impact,1.05);freeze=.035;label(dest,String(!box&&power?Math.min(v.boss<=5?v.boss*10:(v.boss-1)*10,150).toFixed(0):damage));if(!box&&!power&&!strike&&!q)strikeAt('water',{x:dest.x,y:dest.y,z:dest.z,nx:0,ny:1,nz:0,quiet:true},false);else if(!box||q||strike||power)spray(dest,box?11:10,9);;
if(box){if(damageCrate(v,box,damage,power)<=0){drop(impact,3);scatter(target.at.x,target.at.y,target.at.z,x,z,power?12:5);remove(target);box.t=null;box.resp=14;audio('cdn/sfx-wood-crate-smash.mp3',impact,1.45)}}else{if(fish?.white)fish.white.pain=1;damageShark(v,power&&v.boss>5?Math.max(1,v.boss-15):Math.max(0,v.boss-damage/10),power);if(!v.boss){label(dest,'HARBOR CLEAR');lastDive(fish);fish=null}}
}
// Change performers without ending encounters, refilling ammo or resetting target damage.
export function leaveKit(p){stowClaws(p);
 endSilk(p);holster(p);p.roar?.stop(.06);p.roar=null;p.gates=p.power=0
 if(p.fireState){for(const f of p.fireState.shots||[])if(f.o?.at)destroy(f.o);p.fireState=null}
 combo=load=freeze=ult=0;salvo=null;p.dramatic=null;p.loadingGun=false;p.roundsLeft=ammo
}
function releaseRest(b){
 if(!b?.restingArm)return
 b.restingArm=false;grasp(b,'right',null)
 for(const bone of ['rightUpperArm','rightLowerArm','rightHand'])pose(b,bone,0,0,0,0)
}
export function holster(p){if(p.voyage.hero>=2)return;let b=actor(p);clearIdle(b);b.stillFor=0;b.nextIdle=7;releaseRest(b);p.weaponQuiet=6.2;if(gun){grasp(actor(p),'right',null);grasp(actor(p),'left',null);remove(gun);gun=null;gripping=false}}
function clearIdle(b){
 if(!b.shorePose)return
 for(let bone of ['head','chest','spine','leftUpperArm','leftLowerArm','rightUpperArm','rightLowerArm'])pose(b,bone,0,0,0,0)
 b.shorePose=false
}
function shoreIdle(b,t,q,second){
 b.shorePose=true
 const ease=(start,d)=>{let x=Math.max(0,Math.min(1,(t-start)/d));return x*x*(3-2*x)},w=ease(0,.76)*(1-ease(3.65,.95)),wave=Math.sin(t*3.8)
 const set=(bone,x,y,z)=>pose(b,bone,x,y,z,w)
 if(q&&!second){
 // Open the chest and roll the shoulders back without lifting past shoulder level.
 const pulse=(x)=>{let u=Math.min(1,Math.max(0,x));return u*u*u*(10+u*(-15+6*u))}
 const arc=(delay)=>pulse((t-delay)/1.65)*(1-pulse((t-2.24-delay)/1.77))
 const lift=arc(.12),roll=Math.sin((t-.25)*1.52)*lift
 set('head',.12*lift,-.14*roll,-.09*roll)
 set('spine',.046*lift,0,.035*roll);set('chest',.085*lift,.057*roll,.04*roll)
 for(let d of [-1,1]){
  let side=d>0?'right':'left',reach=arc(.13+.12*d)
  set(side+'UpperArm',-.06-.26*reach+.085*roll,.06*d*reach,-d*(.55+.62*reach))
  set(side+'LowerArm',.19+.27*arc(.31+.11*d),0,0)
 }
 }else if(q){
 // Loosen the elbows, shake the salt off both sleeves.
 set('head',-.49,.31-.62*ease(1.52,.84),.09);set('chest',-.18,0,.04*wave)
 for(let d of [-1,1]){let side=d>0?'right':'left',beat=Math.sin(t*10+d)*.19;set(side+'UpperArm',.44+beat,0,-d*(.83+.08*wave));set(side+'LowerArm',.51-beat*1.5,0,0)}
 }else if(!second){
 let scan=.79-1.5*ease(1.27,.67)+.33*ease(3,.28)
 set('head',.09+.055*wave,scan,.075);set('chest',.02,scan*.48,-.06);set('spine',-.1,scan*.18,0)
 set('leftUpperArm',.68,.14,.72);set('leftLowerArm',1.72,-.41,.12)
 }else{
 // Impatient glance at his wrist.
 set('head',-.55+.5*ease(2.85,.39),.48,.14);set('chest',-.13,.22,.08)
 set('leftUpperArm',.67,.17,.72);set('leftLowerArm',1.1+.08*wave,-.95,.1)
 }
}
function lastDive(t){let y=t.at.y,r=t.rotation.y,x=t.at.x,z=t.at.z,w=0
 audio('cdn/sfx-startled-heavy-sea-splash.mp3',t,1.4)
 fx(t,5.4,(o,dt)=>{let u=5.4-o.lifeFX,k=Math.min(1,u/1.52),sink=Math.max(0,u-2.4),thrash=Math.max(0,1-u/2)
 o.white.beat+=dt*(1+15*thrash);o.white.turn=thrash*Math.sin(u*13);o.white.pain=thrash;o.white.bite=.6*thrash;o.white.rush=0
 o.rotation=[.44*Math.sin(5*u)*thrash-.28*sink,r+.19*Math.sin(3*u),Math.PI*k*k*(3-2*k)+.23*Math.sin(9*u)*thrash];o.at.y=y+(-1.29-y)*Math.min(1,u*3)+.94*Math.sin(Math.PI*k)-sink*sink*.87;o.at.x=x-Math.sin(r)*u*.48;o.at.z=z-Math.cos(r)*u*.48
 if(u>w&&u<2.8){w=u+.22;spawn({at:[o.at.space,o.at.x,-1.18,o.at.z],passable:true,'water/wake':{wide:3},'fx/emit':{mist:1+4*thrash,out:3,push:[0,5,0]},ends:time.now+.35})}})}

import {parrFight} from './train'
import {devotion} from './wishFight'

import {stillKit} from './stillKit'
import {mallKit} from './mall'
import {scavenge} from './scavenger'
