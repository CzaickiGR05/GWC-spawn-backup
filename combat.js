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
import {sound} from 'lib/sound'
let salvo=null,gripping=true
let all=[],targets=[],fish,gun,barrel,clock=0,delay=0,combo=0,last=-2,lock=0,freeze=0,ult=0,ammo=6,load=0
function make(n,x,y,z){let t=spawn({tackle:n,at:[1,x,y,z],rotation:[0,0,0],size:[1,1,1],passable:n!==2,...(n===2?{'physics/body':{shape:'box',kinematic:true}}:{})});all.push(t);return t}
function remove(t){if(t){destroy(t);all=all.filter(a=>a!==t)}}
function fx(t,life,fn){t.lifeFX=life;t.tickFX=fn;return t}
function label(a,text){let t=spawn({at:[1,a.x,a.y+1.5,a.z],text,style:'font:bold 54px sans-serif;color:#ffe899;text-shadow:0 3px 5px black'});all.push(t);fx(t,.88,(u,d)=>u.at.y+=d)}
function spray(a,n,count){for(let i=0;i<count;i++){let x=Math.sin(i*13)*4,z=Math.cos(i*13)*4,y=2+i%7,t=make(n,a.x,a.y,a.z);t.size=n===9?[.019,.096,.019]:[.052,.17,.052];fx(t,n===9?.28:.61,(u,d)=>{u.at.x+=x*d;u.at.y+=(y-=17*d)*d;u.at.z+=z*d;u.rotation.z+=7*d})}}
function line(a,b,n,w,life){let x=b.x-a.x,y=b.y-a.y,z=b.z-a.z,t=make(n,a.x+x/2,a.y+y/2,a.z+z/2);t.size=[w,w,Math.hypot(x,y,z)];t.rotation=[-Math.atan2(y,Math.hypot(x,z)),Math.atan2(x,z),0];fx(t,life)}
function audio(name,where,gain=.89){sound(name,where,{gain})}
export function fightStep(p,dt,input){
let v=p.voyage,q=v.hero,a=p.at
if(v.mode<3||v.hp<=0){if(gun){grasp(actor(p),'right',null);grasp(actor(p),'left',null)}for(let t of all)destroy(t);all=[];targets=[];p.dramatic=null;salvo=null;gun=fish=barrel=null;ammo=6;load=0;p.roundsLeft=6;p.loadingGun=false;v.boss=delay=lock=ult=0;return}if(v.mode!==3)return
if(!mainCamera)return;if((freeze-=dt)>0)dt*=.08
clock+=dt;delay-=dt;lock-=dt;v.cool=Math.max(0,v.cool-dt)
for(let t of all)if(t.lifeFX!==undefined){if(t.lifeFX<=dt){remove(t);continue}t.tickFX?.(t,dt);if((t.lifeFX-=dt)<=0)remove(t)}
if(!targets.length)for(let i=0;i<6;i++)targets.push({x:i%2?1.85:-1.85,z:-4-i*4.3,resp:0})
for(let r of targets)if(r.t&&r.t.passable){r.t.passable=false;r.t["physics/body"]={shape:"box",kinematic:true};r.t.at.y=.51}
for(let r of targets)if(!r.t&&(r.resp-=dt)<=0){if(Math.abs(a.x-r.x)<.86&&Math.abs(a.z-r.z)<.86&&a.y<2)continue;r.t=make(2,r.x,.51,r.z);r.hp=60}
if(input.bell&&!fish){fish=make(1,0,-.8,-43);v.boss=100;fish.ageFX=0;audio('cdn/sfx-loud-brass-ship-bell.mp3',[1,1.9,2.2,-33],1.5)}
if(fish){let f=fish.at,b=fish.ageFX%7;fish.ageFX+=dt*(lock>0?q?.48:0:1);let l=Math.max(0,1-Math.abs(b-5.6)/1.3);f.x=7*Math.sin(b*Math.PI*2/7)*(1-l);f.y=-.93+2.23*l+.2*Math.sin(clock*4);f.z=-43+10*l;fish.rotation.y=Math.cos(b*Math.PI*2/7)*1.3*(1-l);fish.rotation.x=l*.46
if(b<3)fish.warnFX=false;if(b>=3.6&&!fish.warnFX){fish.warnFX=true;label(f,'⚠   LUNGE');audio('cdn/sfx-huge-ocean-splash.mp3',[1,f.x,.35,f.z],1.65)}
if(b<4)fish.biteFX=false;if(l>.86&&!fish.biteFX){fish.biteFX=true;spray(f,10,35);if(a.z< -30&&Math.abs(a.x)<4&&a.y<2){hurt(p,25,'SHARK STRIKE',1,5,3)}}
if(lock>0&&q){if(!barrel)barrel=make(3,0,0,0);barrel.at=[1,f.x+2,-.88,f.z];line(f,barrel.at,11,.034,.035)}}
if(barrel&&(!fish||lock<=0)){remove(barrel);barrel=null}
if(!q){
 if(load>0){load=Math.max(0,load-dt);if(!load){ammo=6;audio('cdn/sfx-heavy-brass-latch-click.mp3',p)}}
 else if(ammo<6&&(input.reload||(!ammo&&delay<=0))&&ult<=0){load=1.55;audio('cdn/sfx-metallic-cylinder-click-open-brass-cases-rattling-and-clack-shut.mp3',p)}
 p.roundsLeft=ammo;p.loadingGun=load>0
}
let cam=mainCamera,h=cam.rotation.y,k=cam.rotation.x,x=-Math.sin(h),z=-Math.cos(h),hand={x:a.x-z*.24+x*.43,y:a.y+(v.panic?.14:.38)+Math.sin(k)*.39,z:a.z+x*.24+z*.43},melee=clock-last<.31,n=melee?(q?13:8):ult>0&&!q?5:q?6:load>0?12:5
let changedGun=!gun||gun.worn.by!==actor(p)||gun.tackle!==n;if(changedGun){if(gun){grasp(actor(p),'right',null);grasp(actor(p),'left',null)}remove(gun);gun=spawn({size:[1,1,1],passable:true,tackle:n,sightLock:{grip:rigOf(p).grip},worn:{by:actor(p),on:'rightHand',grip:melee?[0,0,-.004]:[0,rigOf(p).grip,0]}});all.push(gun);gripping=false;}
if(!q&&(n===5||n===12))gun.worn.rotation=[load?-.42:.39*Math.max(0,delay/.23),0,load?-.88:0]
if(n===5){
 if(!gun.muzzle)gun.muzzle={strength:0}
 else gun.muzzle.strength=Math.max(0,1-(time.now-(p.shotAt??-5))/.046)
}
if(input.fire||input.fight)p.faceAimUntil=time.now+.42
const shooter=actor(p),raise=(p.shoulder||input.fire||time.now-(p.shotAt??-5)<.34)&&!melee&&!load&&!input.fight
if(raise||shooter.raised){
 const weight=raise&&input.fire?1:Math.max(0,Math.min(1,(shooter.aimBlend||0)+(raise?1:-1)*dt*8))
 shooter.aimBlend=weight;shooter.raised=weight>0
 for(const bone of ['hips','spine','chest'])pose(shooter,bone,0,0,0,weight)
 const lift=Math.min(.88,Math.max(-1,k))
 pose(shooter,'rightUpperArm',(q?1.25:1.54)+lift,-.12,-.68,weight)
 pose(shooter,'rightLowerArm',q?.54:.29,q?.54:.29,-.16,weight)
 pose(shooter,'rightHand',-.12,-.12,0,weight)
 if(!load&&!melee)gun.worn.rotation=[-.26*weight+(q?0:.22*Math.max(0,delay/.23)),0,0]
}
if(n===5||n===6){
 if(!gun.sightLock)gun.sightLock={grip:rigOf(p).grip}
 else {gun.sightLock.blend=shooter.aimBlend||0;gun.sightLock.kick=q?0:.15*Math.max(0,1-(time.now-(p.shotAt??-1))/.17)**2}
}
const hold=raise||p.shoulder||melee||input.fire||(!p.motion.move.swims && !p.motion.move.airborne && Math.hypot(p.motion.move.x,p.motion.move.z)<.45)
if(hold!==gripping){grasp(actor(p),'right',hold?gun:null,{fade:.12});gripping=hold}
// Release the loop on devices that were playing it before the change.
let best=100,target=null,box=null
function aim(t,r){let b=t.at,X=b.x-cam.at.x,Y=b.y-cam.at.y,Z=b.z-cam.at.z,d=Math.hypot(X,Y,Z),dot=(X*x+Z*z)*Math.cos(k)+Y*Math.sin(k),miss=Math.sqrt(Math.max(0,d*d-dot*dot));if(dot>0&&d<55&&miss<(p.shoulder&&!input.fight&&!input.ultimate?(r?.81+Math.min(.54,d*.022):3.15+d*.02):r?1.35+d*.1:6+d*.19)&&miss/d+(r?0:-.12)<best){best=miss/d+(r?0:-.12);target=t;box=r}}
for(let r of targets)if(r.t)aim(r.t,r);if(fish)aim(fish,null)
let dest=target?target.at:{x:cam.at.x+x*40*Math.cos(k),y:cam.at.y+40*Math.sin(k),z:cam.at.z+z*40*Math.cos(k)}
if(input.trick&&!v.cool){v.cool=10;lock=q?6:2.3;audio('cdn/sfx-rocket-flare-hiss.mp3',[1,hand.x,hand.y,hand.z]);if(!q){let flare=make(9,a.x,a.y+2,a.z);flare.color=[.88,.19,33];flare['light/lamp']={intensity:65,range:22};flare.size=[.18,.18,.18];fx(flare,4,(u,d)=>u.at.y+=d*3);for(let [x,z,text] of [[10,18,'POLICE'],[-6,-15,'SHACK'],[2,-33,'BELL']])label({x,y:3,z},text)}if(fish)label(fish.at,q?'TETHERED':'STUNNED')}
let power=false
if(input.ultimate&&v.charge>=100&&!ult){
 v.charge=0;ult=2.05;act(shooter,q?'cheer':'throw');p.dramatic=0
 if(!target&&fish){target=fish;dest=fish.at}
 if(!target){let reach=14;dest={x:a.x+x*reach,y:a.z+z*reach< -36?-.87:.68,z:a.z+z*reach}}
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
 if(ult<.51&&was>=.51){act(shooter,'throw');audio(q?'cdn/sfx-harpoon-gun-twang.mp3':'cdn/sfx-revolver-shot.mp3',p,1.45);p.shotAt=time.now}
 if(ult>0)return
 ult=0;power=true;p.impactTime=time.now;p.dramatic=null;salvo=null
 shock(dest.x,dest.y,dest.z,7);burstNear(dest.x,dest.y,dest.z,5);for(let t of near([1,dest.x,dest.y,dest.z],5,"motorArt"))wound(t,110,-1);let spot=[1,dest.x,dest.y+.45,dest.z];audio('cdn/sfx-massive-explosion-boom.mp3',spot,2)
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
let strike=input.fight&&!power,damage=power?150:q?39:16
if(power){}else if(strike){act(actor(p),rigOf(p).swings[(combo+1)%3]);audio('cdn/sfx-baton-air-swoosh-whack.mp3',p);combo=clock-last<1?(combo+1)%3:0;last=clock;delay=.32;damage=18+combo*6;if(Math.hypot(dest.x-a.x,dest.z-a.z)>(box?2.6:5))return}else{delay=q?.78:.23;if(!q){const hitSpot=trace(p,cam,[x*Math.cos(k),Math.sin(k),z*Math.cos(k)],target,box)
 if(hitSpot){dest=hitSpot;box=target=null}
 else if(box)strikeAt('wood',{x:dest.x-x*.5,y:dest.y,z:dest.z-z*.5,nx:-x,ny:0,nz:-z},false)
 p.roundsLeft=--ammo;p.shotAt=time.now;gun.worn.rotation=[raise?-.04:.39,0,0];gun.muzzle={strength:1,seed:clock*17}}audio(q?'cdn/sfx-harpoon-gun-twang.mp3':'cdn/sfx-revolver-shot.mp3',[1,hand.x,hand.y,hand.z],1.1);if(q){let spot=trace(p,cam,[x*Math.cos(k),Math.sin(k),z*Math.cos(k)],target,box);if(spot){dest=spot;target=null}line(hand,dest,11,.03,.3)}}
if(!target)return
const impact=[1,dest.x,dest.y,dest.z];if(!box||q||strike||power)audio(box?'cdn/sfx-thick-wood-plank-hit-sharp-splinters.mp3':'cdn/sfx-heavy-wet-fleshy-thump-water-splatter.mp3',impact,1.05);freeze=.035;label(dest,String(!box&&power?Math.min(v.boss<=5?v.boss*10:(v.boss-1)*10,150).toFixed(0):damage));if(!box&&!power&&!strike&&!q)strikeAt('water',{x:dest.x,y:dest.y,z:dest.z,nx:0,ny:1,nz:0,quiet:true},false);else if(!box||q||strike||power)spray(dest,box?11:10,9);if(!power)v.charge=Math.min(100,v.charge+12)
if(box){if((box.hp-=damage)<=0){drop(impact,3);scatter(target.at.x,target.at.y,target.at.z,x,z,power?12:5);remove(target);box.t=null;box.resp=14;audio('cdn/sfx-wood-crate-smash.mp3',impact,1.45)}}else{v.boss=power&&v.boss>5?Math.max(1,v.boss-15):Math.max(0,v.boss-damage/10);if(!v.boss){label(dest,'HARBOR CLEAR');remove(fish);fish=null}}
}
export function holster(p){if(gun){grasp(actor(p),'right',null);grasp(actor(p),'left',null);remove(gun);gun=null;gripping=false}}
