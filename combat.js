import {trace,strikeAt} from './impacts'
import {pose} from 'lib/motion'
import {actor,rigOf} from './actors'
import {act} from 'lib/avatar/acts'
import {hand as grasp} from 'lib/hands'
import {sound} from 'lib/sound'
let gripping=true
let all=[],targets=[],fish,gun,barrel,clock=0,delay=0,combo=0,last=-2,lock=0,freeze=0,ult=0,ammo=6,load=0
function make(n,x,y,z){let t=spawn({tackle:n,at:[1,x,y,z],rotation:[0,0,0],size:[1,1,1],passable:true});all.push(t);return t}
function remove(t){if(t){destroy(t);all=all.filter(a=>a!==t)}}
function fx(t,life,fn){t.lifeFX=life;t.tickFX=fn;return t}
function label(a,text){let t=spawn({at:[1,a.x,a.y+1.5,a.z],text,style:'font:bold 54px sans-serif;color:#ffe899;text-shadow:0 3px 5px black'});all.push(t);fx(t,.88,(u,d)=>u.at.y+=d)}
function spray(a,n,count){for(let i=0;i<count;i++){let x=Math.sin(i*13)*4,z=Math.cos(i*13)*4,y=2+i%7,t=make(n,a.x,a.y,a.z);t.size=n===9?[.019,.096,.019]:[.052,.17,.052];fx(t,n===9?.28:.61,(u,d)=>{u.at.x+=x*d;u.at.y+=(y-=17*d)*d;u.at.z+=z*d;u.rotation.z+=7*d})}}
function line(a,b,n,w,life){let x=b.x-a.x,y=b.y-a.y,z=b.z-a.z,t=make(n,a.x+x/2,a.y+y/2,a.z+z/2);t.size=[w,w,Math.hypot(x,y,z)];t.rotation=[-Math.atan2(y,Math.hypot(x,z)),Math.atan2(x,z),0];fx(t,life)}
function audio(name,where,gain=.89){sound(name,where,{gain})}
export function combat(p,dt,input){let v=p.voyage,q=v.hero,a=p.at
if(v.mode<3||v.hp<=0){if(gun){grasp(actor(p),'right',null);grasp(actor(p),'left',null)}for(let t of all)destroy(t);all=[];targets=[];gun=fish=barrel=null;ammo=6;load=0;p.roundsLeft=6;p.loadingGun=false;v.boss=delay=lock=ult=0;return}if(v.mode!==3)return
if(!mainCamera)return;if((freeze-=dt)>0)dt*=.08
clock+=dt;delay-=dt;lock-=dt;v.cool=Math.max(0,v.cool-dt)
for(let t of all)if(t.lifeFX!==undefined){t.tickFX?.(t,dt);if((t.lifeFX-=dt)<=0)remove(t)}
if(!targets.length)for(let i=0;i<6;i++)targets.push({x:i%2?1.85:-1.85,z:-4-i*4.3,resp:0})
for(let r of targets)if(!r.t&&(r.resp-=dt)<=0){r.t=make(2,r.x,.56,r.z);r.hp=60}
if(input.bell&&!fish){fish=make(1,0,-.8,-43);v.boss=100;fish.ageFX=0;audio('cdn/sfx-loud-brass-ship-bell.mp3',[1,1.9,2.2,-33],1.5)}
if(fish){let f=fish.at,b=fish.ageFX%7;fish.ageFX+=dt*(lock>0?q?.48:0:1);let l=Math.max(0,1-Math.abs(b-5.6)/1.3);f.x=7*Math.sin(b*Math.PI*2/7)*(1-l);f.y=-.93+2.23*l+.2*Math.sin(clock*4);f.z=-43+10*l;fish.rotation.y=Math.cos(b*Math.PI*2/7)*1.3*(1-l);fish.rotation.x=l*.46
if(b<3)fish.warnFX=false;if(b>=3.6&&!fish.warnFX){fish.warnFX=true;label(f,'⚠   LUNGE');audio('cdn/sfx-huge-ocean-splash.mp3',[1,f.x,.35,f.z],1.65)}
if(b<4)fish.biteFX=false;if(l>.86&&!fish.biteFX){fish.biteFX=true;spray(f,10,35);if(a.z< -30&&Math.abs(a.x)<4&&a.y<2){v.hp-=25;v.hit=1;act(actor(p),"hit")}}
if(lock>0&&q){if(!barrel)barrel=make(3,0,0,0);barrel.at=[1,f.x+2,-.88,f.z];line(f,barrel.at,11,.034,.035)}}
if(barrel&&(!fish||lock<=0)){remove(barrel);barrel=null}
if(!q){
 if(load>0){load=Math.max(0,load-dt);if(!load){ammo=6;audio('cdn/sfx-heavy-brass-latch-click.mp3',p)}}
 else if(ammo<6&&(input.reload||(!ammo&&delay<=0))&&ult<=0){load=1.55;audio('cdn/sfx-metallic-cylinder-click-open-brass-cases-rattling-and-clack-shut.mp3',p)}
 p.roundsLeft=ammo;p.loadingGun=load>0
}
let cam=mainCamera,h=cam.rotation.y,k=cam.rotation.x,x=-Math.sin(h),z=-Math.cos(h),hand={x:a.x-z*.24+x*.43,y:a.y+(v.panic?.14:.38)+Math.sin(k)*.39,z:a.z+x*.24+z*.43},melee=clock-last<.31,n=melee?(q?13:8):ult>0&&!q?7:q?6:load>0?12:5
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
if(input.ultimate&&v.charge>=100){act(actor(p),q?'cheer':'throw');v.charge=0;ult=1.6;let tank=make(q?3:4,hand.x,hand.y,hand.z);fx(tank,1.55,(u,d)=>{for(let key of ['x','y','z'])u.at[key]+=(dest[key]-u.at[key])*Math.min(1,d*4);u.rotation.x+=d*5});if(q){let shade=spawn({style:'position:absolute;inset:0;background:#03144088'});all.push(shade);fx(shade,2);for(let i=0;i<6;i++){let a=i*1.047;let c=make(3,dest.x+Math.cos(a)*3,dest.y+6+i,dest.z+Math.sin(a)*3);fx(c,1.55,(u,d)=>{u.at.y=Math.max(dest.y,u.at.y-d*9);u.rotation.x+=d*5;if(u.lifeFX<.25&&!u.burstFX){u.burstFX=true;spray(u.at,9,12)}})}}}
if(ult>0){ult-=dt;if(q&&delay<=0){line(hand,dest,11,.07,.11);spray(dest,9,5);delay=.14}if(ult>0)return;power=true;audio('cdn/sfx-massive-explosion-boom.mp3',[1,dest.x,dest.y,dest.z],2);spray(dest,9,50);for(let i=0;i<32;i++){let j=i*Math.PI/16;line(dest,{x:dest.x+4*Math.cos(j),y:dest.y,z:dest.z+4*Math.sin(j)},9,.1,.2)}}
if(!q&&!power&&(load>0||(!ammo&&!input.fight)))return
if(!power&&(delay>0||!input.fire&&!input.fight))return
let strike=input.fight&&!power,damage=power?150:q?39:16
if(strike){act(actor(p),rigOf(p).swings[(combo+1)%3]);audio('cdn/sfx-baton-air-swoosh-whack.mp3',p);combo=clock-last<1?(combo+1)%3:0;last=clock;delay=.32;damage=18+combo*6;if(Math.hypot(dest.x-a.x,dest.z-a.z)>(box?2.6:5))return}else{delay=q?.78:.23;if(!q){const hitSpot=trace(p,cam,[x*Math.cos(k),Math.sin(k),z*Math.cos(k)],target,box)
 if(hitSpot){dest=hitSpot;box=target=null}
 else if(box)strikeAt('wood',{x:dest.x-x*.5,y:dest.y,z:dest.z-z*.5,nx:-x,ny:0,nz:-z},false)
 p.roundsLeft=--ammo;p.shotAt=time.now;gun.worn.rotation=[raise?-.04:.39,0,0];gun.muzzle={strength:1,seed:clock*17}}audio(q?'cdn/sfx-harpoon-gun-twang.mp3':'cdn/sfx-revolver-shot.mp3',[1,hand.x,hand.y,hand.z],1.1);if(q)line(hand,dest,11,.03,.3)}
if(!target)return
const impact=[1,dest.x,dest.y,dest.z];if(!box||q||strike||power)audio(box?'cdn/sfx-thick-wood-plank-hit-sharp-splinters.mp3':'cdn/sfx-heavy-wet-fleshy-thump-water-splatter.mp3',impact,1.05);freeze=.035;label(dest,String(!box&&power?Math.min(v.boss<=5?v.boss*10:(v.boss-1)*10,150).toFixed(0):damage));if(!box&&!power&&!strike&&!q)strikeAt('water',{x:dest.x,y:dest.y,z:dest.z,nx:0,ny:1,nz:0,quiet:true},false);else if(!box||q||strike||power)spray(dest,box?11:10,9);if(!power)v.charge=Math.min(100,v.charge+12)
if(box){if((box.hp-=damage)<=0){remove(target);box.t=null;box.resp=14;audio('cdn/sfx-wood-crate-smash.mp3',impact,1.45)}}else{v.boss=power&&v.boss>5?Math.max(1,v.boss-15):Math.max(0,v.boss-damage/10);if(!v.boss){label(dest,'HARBOR CLEAR');remove(fish);fish=null}}
}
