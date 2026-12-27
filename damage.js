import {smashDC,blastDC} from './impactDC'
import {raycast} from 'lib/ray'
import {oilStep,punctureTank} from './slick'
import {panes,crack} from './safetyGlass'
import {kickVU} from './loadVU'
import {depthCharge} from './depthCharge'
import {earnUM,objectHit} from './umRate'
import {drop} from './gannoid'
import {stress} from './coach'
import {shock} from './trauma'
import {dent} from './puncture'
import {burstNear,tireHit} from './blowout'
import {sound} from './heroMix'
import {byId} from './fleet'
export const schema={burn:'f32',wear:'f32',engine:'f32',left:'f32',right:'f32',nose:'f32',tail:'f32',glass:'f32'},local=true
export function wound(t,n,z,side=0,y=1,panel=null){if(t?.coaster||!t?.at||t.motorArt===undefined||t.ruined)return
if(t.batCar)n*=[.69,.69,.87,.55,.37][t.batCar.style];if(t.kryptonJet)n*=t.kryptonJet.field?.08:.62;kickVU(t,side,z,n);stress(t,n,z,side,panel);let boat=byId.get(t.motorArt).sea,critical=boat?z>.6&&y<2.3:z<-.75&&y<1.48||z>1.36&&y<1.18

t.harm=Math.min(100,(t.harm||0)+n*.48);t.heat=(t.heat||0)+(critical?n:n*.08);
let def=byId.get(t.motorArt),end=z/def.l,zoneKey=y>(boat?3.2:def.w<.6?1.04:1.22)?'glass':end<-.45?'nose':end>.45?'tail':side<0?'left':'right'
let panelHP=t.damage||t.initialDent||{};panelHP.wear=t.harm/100;let old=panelHP[zoneKey]||0
panelHP[zoneKey]=Math.min(1,old+n/(zoneKey==='glass'?32:85))
if(critical||def.w<.6&&y<.8)panelHP.engine=Math.min(1,(panelHP.engine||0)+n/98)
if(old<1&&panelHP[zoneKey]>=1){let at=[t.at.space,t.at.x,t.at.y+y,t.at.z];sound(zoneKey==='glass'?'cdn/sfx-small-glass-crack-tinkling-shards.mp3':'cdn/sfx-heavy-dull-vehicle-body-collision.mp3',at,{gain:.55})}
if(!t.damage){t.initialDent=panelHP;t.damage=panelHP}
if(t.heat>=95&&!t.fuse){t.fuse=time.now+1.65;t.originZ=Math.sign(z)||-1;t.originX=Math.sign(side)||1}}
export function hitRide(t,h,n){if(t?.at?.space===21&&t.dcForm!==undefined&&smashDC(t,n,-(h.nx||0)*n*.086,-(h.nz||0)*n*.086,{x:h.x,y:h.y,z:h.z}))return true;let car=t?.at?.parent||t;if(car?.dbFive?.rise>.74&&(h.x-car.at.x)*Math.sin(car.rotation.y)+(h.z-car.at.z)*Math.cos(car.rotation.y)>.55){spawn({at:[car.at.space,h.x,h.y,h.z],color:[.92,.17,68],'fx/emit':{glow:4,dust:1,out:5,lasts:.19},ends:time.now+.12,passable:true});return true}let cap=t?.filler;if(cap)t=t.at.parent;if(t?.safetyGlass){crack(t,n,h);return true}let wheel=t?.rolling!==undefined?t:null;let part=t?.coach!==undefined?t:null;if(part)t=t.at.parent;if(t?.rolling!==undefined)t=t.at.parent;if(t?.motorArt===undefined)return false;if(!t.ruined&&!wheel)punctureTank(t,h,cap);if(t.ruined||tireHit(t,h,wheel))return true;if(part){let r=t.rotation,c=Math.cos(r.y),s=Math.sin(r.y),x=h.x-t.at.x,z=h.z-t.at.z;dent(part,{x:x*c-z*s,y:h.y-t.at.y,z:x*s+z*c,nx:h.nx*c-h.nz*s,ny:h.ny,nz:h.nx*s+h.nz*c})}else dent(t,h);let dx=h.x-t.at.x,dz=h.z-t.at.z,c=Math.cos(t.rotation.y),s=Math.sin(t.rotation.y);let prior=t.harm||0;wound(t,n,dx*s+dz*c,dx*c-dz*s,h.y-t.at.y,part);if(t.harm>prior)objectHit(t,t.harm-prior);return true}
// Local engine seams, then secondary fuel/cabin fire outlets. Parent the source, not released smoke.
const vents={44:[[.052,.086,-.15],[-.059,.084,-.136],[.04,.088,.15]],
 42:[[0,2.4,-9.1],[-4.32,3.64,-2.8],[4.32,3.64,-2.8]],
 40:[[.52,.32,-.82],[-.54,.32,-.8],[0,.31,.82]],
 0:[[.39,1.34,-1.53],[-.46,1.32,-1.78],[.7,.58,1.94]],
 1:[[-.51,1.69,2.95],[.56,1.68,3.56],[.12,1.75,4.37]],
 8:[[.38,1.04,1.68],[-.41,1.02,1.84],[0,.73,1.18]],
 16:[[.42,.97,-1.27],[-.43,.94,-1.46],[.11,.85,1.78]],
 24:[[.19,.53,-.18],[-.18,.51,.08],[0,.78,-.25]],
 26:[[.16,.47,.47],[-.17,.44,.38],[0,.68,.51]],
 30:[[.53,1.39,-1.93],[-.51,1.38,-2.11],[-.88,.56,1.74]]}
function zone(t,i,boat){return [t,...(vents[t.motorArt]||[[0,.1,0],[0,.14,0],[0,.2,0]])[i%3]]}
function outlet(t,i){let [x,y,z]=(vents[t.motorArt]||[[0,.1,0],[0,.14,0],[0,.2,0]])[i%3],r=t.rotation,c=Math.cos,s=Math.sin,u=x*c(r.z)-y*s(r.z),h=y*c(r.z)+x*s(r.z),v=z*c(r.x)+h*s(r.x);return [t.at.space,t.at.x+u*c(r.y)+v*s(r.y),t.at.y+h*c(r.x)-z*s(r.x),t.at.z+v*c(r.y)-u*s(r.y)]}
export function pressure(space,x,y,z,r,strength=168,source=null){
 if(space===21)blastDC(x,y,z,r,strength);burstNear(x,y,z,r*.59,space)
 for(let car of near([space,x,y,z],r+6,'motorArt')){
 if(car===source||car.ruined||car.fuse)continue
 const f=byId.get(car.motorArt);if(!f)continue
 const dx=x-car.at.x,dz=z-car.at.z,c=Math.cos(car.rotation.y),s=Math.sin(car.rotation.y),u=dx*c-dz*s,v=dx*s+dz*c,h=y-car.at.y
 const d=Math.hypot(Math.max(0,Math.abs(u)-f.w),Math.max(0,Math.abs(v)-f.l),Math.max(0,Math.abs(h-.85)-.85));if(d>=r)continue
 let n=strength*(1-d/r)**1.55*(f.sea?.54:1);if(n<2)continue
 for(let o of car.windowsVU||[])crack(o,n*.74);wound(car,n,v,u,Math.min(1,h));if(!source)objectHit(car,n)
 if(n>88||car.harm>=100&&n>40){car.heat=120;car.fuse=time.now+.25+d*.085+Math.random()*.29;car.originZ=Math.sign(v)||1;car.originX=Math.sign(u)||1}
 }}
function blast(t,boat){
 pressure(t.at.space,t.at.x,t.at.y+1,t.at.z,7,162,t);for(let k of ["nose","tail","left","right","engine","glass"])t.damage[k]=1;t.ruined=true;t.damage.burn=1;t.blazing=time.now+11
 let b=t.at,r=t.rotation;drop([b.space,b.x,b.y+1,b.z],12)
 shock(b.x,b.y+1,b.z,11,b.space);t.kick={y:b.y,x:r.x,z:r.z,turn:r.y,vy:boat?1.15:3.25,age:0,bounces:0}
 const distance=b.space!==mainCamera.at.space?Infinity:Math.hypot(mainCamera.at.x-b.x,mainCamera.at.y-b.y,mainCamera.at.z-b.z)
 let level=Math.min(1,16/Math.max(1,distance))
 if(depthCharge(b.space,b.x,b.y+.3,b.z,1.25)){t.blazing=0;return}
 if(distance<120){
 t.kick.vol=level
 sound('cdn/sfx-cinematic-vehicle-detonation-sharp-crack-sub-bass-fireball-roar-metal-debris-raining-down-long-tail.mp3',null,{gain:level*1.18})
 sound('cdn/sfx-massive-explosion-boom.mp3',null,{gain:level*.74,rate:1.24,group:'sfx'})
 sound('cdn/sfx-massive-explosion-boom.mp3',null,{gain:level*.77,rate:.48,group:'sfx'})
 sound('cdn/sfx-heavy-dull-vehicle-body-collision.mp3',[b.space,b.x,b.y+2,b.z],{gain:1.9,rate:1.25})}
 for(let p of having('voyage'))if(p.player===me&&distance<23)p.impactTime=time.now
 for(let i=0;i<96;i++){
 let a=i*2.4,r=3+Math.random()*8,at=outlet(t,i)
 spawn({passable:true,at,rotation:[a,a,0],color:i%3?[.87,.19,54]:[.26,.04,60],size:i%3?[.03,.04,.39]:[.24,.18,.13],strikeFX:{shape:i%3?1:5,life:1.4,speed:[Math.sin(a)*r,3+Math.random()*11,Math.cos(a)*r]},ends:time.now+1.4})}
 for(let j=0;j<6;j++){
 let at=outlet(t,j)
 spawn({damage:{},passable:true,at,color:[.89,.16,60],'light/lamp':{range:12,intensity:21,castShadow:false},'fx/emit':{fire:6,smoke:3,glow:.45,out:6,push:[0,6,0],lasts:1.6},ends:time.now+.42})
 for(let k=0;k<4;k++){let a=j*4+k,sz=boat?4.6:3.35;spawn({damage:{},billow:{seed:a},passable:true,at:[b.space,at[1]+Math.cos(a),at[2]+k*.32,at[3]+Math.sin(a)],size:[sz,sz,sz],ends:time.now+.93})}}
}
function recoil(t,dt,boat){let k=t.kick;k.age+=dt;
 if(k.vol&&k.age>.18&&!k.shatter){k.shatter=true;sound('cdn/sfx-small-glass-crack-tinkling-shards.mp3',null,{gain:k.vol*.46,rate:.68})}
 if(k.vol&&k.age>.42&&!k.tail){k.tail=true;sound('cdn/sfx-sharp-metallic-impact-ping-and-ring.mp3',null,{gain:k.vol*.33,rate:.51})}
 let b=t.at,r=t.rotation;k.vy-=dt*9.81;b.y+=k.vy*dt
 if(b.y<=k.y){b.y=k.y;if(k.vy< -1){sound('cdn/sfx-heavy-dull-vehicle-body-collision.mp3',null,{gain:.45*(k.vol||0)/(1+k.bounces),rate:.85+k.bounces*.13});k.bounces++}k.vy=-k.vy*.32}
 let q=k.age,scale=boat?.4:1,fall=Math.exp(-Math.max(0,q-(boat?.6:1.23))*4)
 r.x=k.x-(t.originZ||1)*scale*.42*Math.sin(q*3.6)*fall
 r.z=k.z+(t.originX||1)*scale*.68*Math.sin(q*3.15)*fall
 r.y=k.turn+scale*.21*Math.min(1,q*1.1)*(t.originX||1)
 if(q>2.6){if(!t.airWreck)b.y=k.y;r.x=k.x;r.z=k.z;t.kick=null}}
export function step(dt){oilStep(dt,wound);for(let o of having('safetyGlass'))if(!o.at.parent?.at)destroy(o)
for(let t of having('motorArt','at')){panes(t);if(t.ruined&&!t.glassOut){t.glassOut=true;for(let o of t.windowsVU||[])crack(o,100)}}
for(let d of having('puncture'))if(!d.at.parent?.at)destroy(d);for(let t of having('motorArt','damage')){if(!dt||!t.heat)continue
 let boat=byId.get(t.motorArt).sea
 if(t.fuse&&!t.ruined&&time.now>t.fuse)blast(t,boat)
 if(t.airWreck&&t.ruined){
 let b=t.at,h=raycast([b.space,b.x,b.y+.3,b.z],[0,-1,0],1200,t),floor=Math.max(-1.18,h?.y??-1.18)
 if(t.kick)t.kick.y=Math.min(t.kick.y,floor)
 else if(b.y>floor){t.dropV=(t.dropV||0)+dt*9.81;b.y=Math.max(floor,b.y-t.dropV*dt)}
}
 if(t.kick)recoil(t,dt,boat)
 if(!(t.depth>.7)&&(t.heat>32||t.harm>55)&&(!t.ruined||t.blazing>time.now)&&time.now>(t.puff||0)){
 t.puff=time.now+.18
 let bike=t.motorArt===24||t.motorArt===26,scale=bike?.47:boat?1.32:1
 for(let i=0;i<(t.ruined?3:bike?1:2);i++){
 let at=zone(t,i),power=scale*(t.ruined?Math.min(1,t.blazing-time.now):.6)
 spawn({damage:{},passable:true,at,color:[.79,.19,48],'fx/emit':{fire:t.fuse?3.2*power:0,smoke:1.14*power,out:.31*scale,push:[0,2.1,0],lasts:.46},ends:time.now+.19})
 if(t.fuse){let w=.78*scale;spawn({damage:{},passable:true,at,billow:{seed:i+time.now},size:[w,w*1.65,w],ends:time.now+.68})}
 }}}
for(let o of having('billow','damage')){o.billow.phase=1-(o.ends-time.now)/.93;o.at.y+=dt*(o.at.parent?1.1:3)}}
