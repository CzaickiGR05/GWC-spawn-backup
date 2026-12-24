import {smokedPanel} from './colliderUI'
import {sound} from 'lib/sound'
import {submit,landed} from './principal'
import {S as L} from './stripeVoice'
import {gremlin,animate,goneGremlin} from './stripeRig'
import {smash,breakable} from './fracture'
import {plow} from './takeover'
import {raycast} from 'lib/ray'
import {damageCrate,damageShark} from './umRate'
import {realmHit,foes} from './realm'
import {hurt} from './trauma'
const {sin,cos,hypot,min,max,abs,atan2}=Math
import {hour as nowFalls,wet as wetFalls} from './falls'
export function wreck(p,dt,input,boxes,fish,remove){let v=p.voyage,a=v.seat?v.seat.at:p.at,m=p.motion.move,j=p.alpha??={},t=time.now,r=mainCamera.rotation.y,k=mainCamera.rotation.x,space=a.space,mob=j.pack??=[],hour=space===11?nowFalls():(j.hour=((j.hour??16)+dt/10)%24),night=hour<6
function say(i){submit(p,22,'emote',i,[L[i]])}
function fx(b,n=1,green=false){spawn({at:[space,b.x,b.y,b.z],ends:t+.23,passable:true,color:green?[.72,.2,143]:[.94,.14,82],'fx/emit':{smoke:n*.24,glow:n*2,push:[0,2,0],lasts:.44}})}
function cue(i,rate=1){sound(['cdn/sfx-soft-cartoon-bubble-pop.mp3','cdn/sfx-tiny-mischievous-creature-giggles.mp3','cdn/sfx-rubber-band-twang.mp3','cdn/sfx-heavy-swing-whoosh-thud.mp3','cdn/sfx-camera-shutter-flash.mp3','cdn/sfx-fizzy-sizzle.mp3'][i],p,{gain:.58,rate})}
function ring(b,R){let o=spawn({at:[space,b.x,b.y,b.z],passable:true,scales:13,ends:t+.56});(j.rings??=[]).push({o,R,end:t+.56})}
if(j.rings)j.rings=j.rings.filter(({o,R,end})=>{if(end<=t||!o.at)return false;let s=R*(1-(end-t)/.56);o.size=[s,s,s];return true})
let sun=having('light/sun')[0],rr=sun?.rotation,dy=-sin(rr?.x??-.8),dx=sin(rr?.y??1)*cos(rr?.x??-.8),dz=cos(rr?.y??1)*cos(rr?.x??-.8),eye=[space,a.x,a.y+.23,a.z]
function lightAt(a){
 let origin=[space,a.x,a.y+(v.seat?.motorArt===44?.58:.23),a.z],skip=o=>o===p||o===v.seat
 let exposed=(space!==11||hour>=6&&hour<18.5)&&space!==9&&space!==6&&dy>0&&(sun?.light.sun.intensity||0)>1&&!raycast(origin,[dx,dy,dz],150,skip)
 function visible(l,power,range){let x=l.at.x-origin[1],y=l.at.y-origin[2],z=l.at.z-origin[3],d=hypot(x,y,z);if(d>range||power<4*d*d)return false;if(d<.27)return true;let h=raycast(origin,[x/d,y/d,z/d],d-.22,skip);return !h||h.thing===l}
 if(space===11&&!exposed)for(let l of having('runningLight')){let car=l.at.space;if(!car?.at||car===v.seat||car.at.space!==11||l.at.z>=0||l.runningLight.power<2)continue;let r=car.rotation.y,X=a.x-car.at.x,Z=a.z-car.at.z,D=-X*sin(r)-Z*cos(r)+l.at.z;if(D>0&&D<8&&abs(X*cos(r)-Z*sin(r)-l.at.x)<.44+D*.38&&abs(car.at.y-a.y)<1.7){exposed=true;break}}
 if(!exposed)for(let l of near(origin,10,'light/lamp')){let lamp=l.light.lamp;if(lamp.intensity>=15&&visible(l,lamp.intensity,min(9,lamp.range||9))){exposed=true;break}}
 if(!exposed)for(let l of near(origin,5,'fx/emit')){let f=l.fx.emit.fire;if(f>.08&&visible(l,120*f,4)){exposed=true;break}}
 if(space===11&&!exposed)for(let [x,z] of [[-480,128],[-541,-51],[600,-146]])if(hypot(x-a.x,z-a.z)<3&&a.y<9&&!raycast(origin,[0,1,0],2,skip))return true
 return exposed}
if(!(j.scan>t)){j.scan=t+.12;j.bright=lightAt(a);for(let b of mob)b.sun=lightAt(b.at)}
let bright=j.bright;j.heat=min(1,max(0,(j.heat||0)+dt*(bright?1.35/14:-.65)))
if(bright){if(!(j.warn>t)){say(31+Math.floor(Math.random()*2));j.warn=t+19}if(!(j.steam>t)){fx(a,p.alphaRig?.cut===2?1.65:.9,true);cue(5);j.steam=t+.6}if(j.heat>=1&&!(j.tick>t)){j.tick=t+.8;if(v.hp>15)v.hp=max(15,v.hp-6)}}
let wet=space===11&&wetFalls(a.x,a.y,a.z)||v.seat?.depth>.03||m.swims||a.y<(v.seat?-.45:.29)&&space===1||space===7&&hypot(a.x+5163,a.z+1504)<76&&a.y<90.59||space===7&&hypot(a.x+5000,a.z+1510)<4&&a.y<90||p.splashAt>t-.5

let list=[...(space===1?boxes.map(x=>x.t):foes()),fish].filter(b=>b?.at&&b.at.space===space&&!b.valeDead),dist=b=>hypot(b.at.x-a.x,b.at.z-a.z,b.at.y-a.y);list.sort((x,y)=>dist(x)-dist(y))
function hit(b,n,um=false){if(!b?.at)return;let u=b.at,box=boxes.find(x=>x.t===b);if(b===fish){damageShark(v,um?v.boss<=5?0:max(1,v.boss-15):max(0,v.boss-n/8),um);b.white.pain=1}else if(box){if(damageCrate(v,box,n,um)<=0){remove(b);box.t=null;box.resp=12}}else if(breakable(b))smash(b,n,-sin(r),-cos(r),!um);else realmHit(p,u.x,u.y+.6,u.z,2,n,true,um,false,b);landed(p);cue(3,1.4);j.focus=b;j.until=t+3}
if(wet&&!(j.pop>t)&&mob.length<4){say(33);j.pop=t+5;cue(0);fx(a,3,true);let count=min(4-mob.length,1+Math.floor(Math.random()*3));for(let i=0;i<count;i++){let b=gremlin([space,a.x,a.y+.2,a.z],0,null,true);b.born=t;b.offset=i*2.1+r;b.next=t+1;mob.push(b);spawn({scales:14,at:[p,(i-1)*.1,.1,.15],passable:true,ends:t+.4})}}
let frenzy=j.frenzy>t
for(let i=mob.length-1;i>=0;i--){let b=mob[i],u=b.at,h=t-b.born;if(u.space!==space||h>1&&b.sun||dist(b)>48){fx(u,4,true);cue(1,1.8);goneGremlin(b);mob.splice(i,1);continue}let target=j.until>t&&list.includes(j.focus)?j.focus:list.find(o=>dist(o)<8)||[...near(a.space?[space,a.x,a.y,a.z]:p,6,'cape')].find(breakable),q=target?.at||a,ang=b.offset+t*.85,x=q.x-u.x+(target?0:1.6*sin(ang)),z=q.z-u.z+(target?0:1.6*cos(ang)),d=hypot(x,z)||.01,s=min(d,dt*(frenzy?9:5));b.rotation.y=atan2(-x,-z);u.x+=x/d*s;u.z+=z/d*s;let floor=raycast([space,u.x,u.y+1.2,u.z],[0,-1,0],4,p);u.y=h<.8?a.y+.78*sin(h*3.92):max(wet?a.y-.38:-999,floor?u.y+1.2-floor.distance:a.y-.42);animate(b);if(target&&d<1.1&&t>b.next){hit(target,12);b.next=t+(frenzy?.42:1);cue(1)}}
if(j.snack){j.snack=false;if(night)j.frenzy=t+9;say(night?34:16)}
if(input.trick)j.press=t
if(j.press&&v.spDodge.held&&t-j.press>.19&&t-j.press<1){j.dash=t+.14;m.x=-sin(r)*12;m.z=-cos(r)*12}
if(j.press&&!v.spDodge.held){if(t-j.press<.23&&!v.cool){j.howl=t+.52;v.cool=5;ring(a,7);sound('cdn/sfx-ferocious-reptile-shriek.mp3',p);j.focus=list[0];j.until=t+5;if(night){j.frenzy=t+9;say(34)}for(let o of list)if(dist(o)<7){o.silkStop=t+2;o.valeNext=t+2;o.valeWind=0}}j.press=0}
if(!v.seat&&(j.cab||input.ultimate&&v.charge>=100)){if(!j.cab){v.charge=0;say(3)}plow(p,j,list,hit,fx);return}
if(j.drop&&!m.airborne){j.drop=false;j.land=t+.17;m.vy=4;ring(a,4);cue(3);for(let b of list)if(dist(b)<4)hit(b,48)}
if(input.fight&&m.airborne&&!m.swims){j.drop=true;m.vy=-24}else if(input.fight&&!(j.end>t)){j.combo=t-j.end<.8?(j.combo+1)%3:0;j.duration=frenzy?.18:.29;j.end=t+j.duration;cue(3,1.6);let b=list[0];if(j.combo===1){m.x=-sin(r)*8;m.z=-cos(r)*8}if(b&&dist(b)<2.65){p.rotation.y=atan2(a.x-b.at.x,a.z-b.at.z);hit(b,[17,26,38][j.combo]);if(j.combo===2&&b.at){b.silkStop=t+1;if(b.floorY!=null)b.at.y+=1.2}}for(let o of near(p,2,'cape'))smash(o,42,-sin(r),-cos(r))}
if((input.fire||!v.seat&&v.umR.held&&!v.umL.held)&&!(j.arrow>t)){j.arrow=t+.32;j.fire=t+.23;p.rotation.y=r;sound('cdn/sfx-spinning-metal-saw-blade-whoosh.mp3',p);let dir=[-sin(r)*cos(k),sin(k),-cos(r)*cos(k)],c=mainCamera.at,wall=raycast([space,c.x,c.y,c.z],dir,72,p),best=wall?.distance??72;for(let b of list){let x=b.at.x-c.x,y=b.at.y+.6-c.y,z=b.at.z-c.z,d=x*dir[0]+y*dir[1]+z*dir[2];if(d>0&&d<best+1&&hypot(x-dir[0]*d,y-dir[1]*d,z-dir[2]*d)<(b===fish?3:1))hit(b,32)}let end=[c.x+best*dir[0],c.y+best*dir[1],c.z+best*dir[2]],o=spawn({scales:12,at:[space,a.x,a.y+.12,a.z],rotation:[0,r,0],passable:true,ends:t+2});(j.shots??=[]).push({o,end,wall})}
if(j.shots)j.shots=j.shots.filter(({o,end,wall})=>{if(!o.at)return false;let u=o.at,x=end[0]-u.x,y=end[1]-u.y,z=end[2]-u.z,d=hypot(x,y,z);if(d<dt*53){if(wall){fx(u,3);smash(wall.thing,65,x,z);cue(2)}destroy(o);return false}o.rotation.y+=dt*48;u.x+=x/d*dt*53;u.y+=y/d*dt*53;u.z+=z/d*dt*53;return true})
if(v.seat)return
if(!j.hud)j.hud=spawn({style:'position:absolute;left:3%;top:max(106px,16%);@media(max-height:500px){top:8px;left:8%};'+smokedPanel+'border-left:2px solid #90e4ff;padding:7px 12px;color:#dff5ff;font:600 clamp(10px,1.14vmin,14px) Arial;line-height:1.55;pointer-events:none;white-space:pre;pointer-events:none',text:''});j.hud.text=`SHRIEK ${v.cool>0?Math.ceil(v.cool)+'s':'READY'}    ☀  BURN ${Math.round(j.heat*100)}%    ◒  HORDE ${mob.length}/4    ◷  ${frenzy?'FRENZY':night?'AFTER MIDNIGHT':hour<18.5?'DAY':'EVENING'}  ${Math.floor(hour)}:${String(Math.floor(hour%1*60)).padStart(2,'0')}`
}
