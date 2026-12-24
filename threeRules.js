import {smokedPanel} from './colliderUI'
import {sound} from 'lib/sound'
import {submit,landed} from './principal'
import {L} from './mogVoice'
import {raycast} from 'lib/ray'
import {damageCrate,damageShark} from './umRate'
import {realmHit,foes} from './realm'
import {hurt} from './trauma'
const {sin,cos,hypot,min,max,abs,atan2}=Math
import {hour as nowFalls,wet as wetFalls} from './falls'
export function brave(p,dt,input,boxes,fish,remove){let v=p.voyage,a=v.seat?.motorArt===44?v.seat.at:p.at,m=p.motion.move,j=p.mog??={},t=time.now,r=mainCamera.rotation.y,k=mainCamera.rotation.x,space=a.space,mob=j.mob??=[],hour=space===11?nowFalls():(j.hour=((j.hour??16)+dt/10)%24),night=hour<6
function say(i){submit(p,21,'emote',i,[L[i]])}
function fx(b,n=1,green=false){spawn({at:[space,b.x,b.y,b.z],ends:t+.23,passable:true,color:green?[.72,.2,143]:[.94,.14,82],'fx/emit':{smoke:n*.24,glow:n*2,push:[0,2,0],lasts:.44}})}
function cue(i,rate=1){sound(['cdn/sfx-soft-cartoon-bubble-pop.mp3','cdn/sfx-tiny-mischievous-creature-giggles.mp3','cdn/sfx-rubber-band-twang.mp3','cdn/sfx-heavy-swing-whoosh-thud.mp3','cdn/sfx-camera-shutter-flash.mp3','cdn/sfx-fizzy-sizzle.mp3'][i],p,{gain:.58,rate})}
function ring(b,R){let o=spawn({at:[space,b.x,b.y,b.z],passable:true,plush:12,ends:t+.56});(j.rings??=[]).push({o,R,end:t+.56})}
if(j.rings)j.rings=j.rings.filter(({o,R,end})=>{if(end<=t||!o.at)return false;let s=R*(1-(end-t)/.56);o.size=[s,min(3,s),s];return true})
let sun=having('light/sun')[0],rr=sun?.rotation,dy=-sin(rr?.x??-.8),dx=sin(rr?.y??1)*cos(rr?.x??-.8),dz=cos(rr?.y??1)*cos(rr?.x??-.8),eye=[space,a.x,a.y+.23,a.z]
if(input.trick)j.press=t
if(j.press&&v.spDodge.held&&t-j.press>.21){j.roll=t+.18;j.heat=0;p.spSafe=t+.17;if(!m.airborne&&hypot(m.x,m.z)<3){m.x=-sin(r)*10;m.z=-cos(r)*10}}
if(j.press&&!v.spDodge.held){if(t-j.press<=.24&&!v.cool){v.cool=6;j.song=t+1.75;j.dry=t+5;ring(a,7);if(night){say(30);j.no=t+1.4}else{say(21);v.hp=min(100,v.hp+17)}for(let b of mob)b.stun=t+3;for(let b of foes())if(b.at&&hypot(b.at.x-a.x,b.at.z-a.z)<7)b.silkStop=t+3;if(fish&&hypot(a.x-fish.at.x,a.z-fish.at.z)<9)fish.silkStop=t+3}j.press=0}
// The feeding clock is not the world's sun. Crystal Lake's directional light is moonlight.
if(space===9){hour=18+(hour%12);hour%=24;night=hour<6}
if(j.skySpace!==space||!(j.scan>t)){
 j.skySpace=space;j.scan=t+.1
 let origin=[space,a.x,a.y+(v.seat?.motorArt===44?.58:.23),a.z],skip=o=>o===p||o===v.seat
 j.sun=space!==9&&space!==6&&dy>0&&(sun?.light.sun.intensity||0)>1&&!raycast(origin,[dx,dy,dz],150,skip)
 function visible(l,power,range){let x=l.at.x-origin[1],y=l.at.y-origin[2],z=l.at.z-origin[3],d=hypot(x,y,z);if(d>range||power<4*d*d)return false;if(d<.27)return true;let h=raycast(origin,[x/d,y/d,z/d],d-.22,skip);return !h||h.thing===l}
 if(space===11&&!j.sun)for(let l of having('runningLight')){let car=l.at.space;if(!car?.at||car===v.seat||car.at.space!==11||l.at.z>=0||l.runningLight.power<2)continue;let r=car.rotation.y,X=a.x-car.at.x,Z=a.z-car.at.z,D=-X*sin(r)-Z*cos(r)+l.at.z;if(D>0&&D<8&&abs(X*cos(r)-Z*sin(r)-l.at.x)<.44+D*.38&&abs(car.at.y-a.y)<1.7){j.sun=true;break}}
 if(!j.sun)for(let l of near(origin,10,'light/lamp')){let lamp=l.light.lamp;if(lamp.intensity>=15&&visible(l,lamp.intensity,min(9,lamp.range||9))){j.sun=true;break}}
 if(!j.sun)for(let l of near(origin,5,'fx/emit')){let f=l.fx.emit.fire;if(f>.08&&visible(l,120*f,4)){j.sun=true;break}}
}
let bright=j.sun&&!(j.roll>t||j.flash>t);if(bright&&!j.bright&&!(j.warn>t)){say(27+Math.floor(Math.random()*2));j.warn=t+23}j.bright=bright;j.heat=bright?min(1,(j.heat||0)+dt/14):max(0,(j.heat||0)-dt*1.6);if(j.heat===1&&!(j.tick>t)){j.tick=t+2;if(v.hp>20)v.hp=max(20,v.hp-2);fx(a);cue(5);j.no=t+.2}
let wet=space===11&&wetFalls(a.x,a.y,a.z)||v.seat?.depth>.03||m.swims||a.y<(v.seat?-.45:.29)&&space===1||space===7&&hypot(a.x+5163,a.z+1504)<76&&a.y<90.59||space===7&&hypot(a.x+5000,a.z+1510)<4&&a.y<90||p.splashAt>t-.5
if(wet&&!(j.dry>t||j.pop>t)&&mob.length<4){say(29);j.no=t+.55;j.pop=t+6;cue(0);fx(a);let count=min(4-mob.length,1+Math.floor(Math.random()*3));for(let i=0;i<count;i++){let b=spawn({at:[space,a.x,a.y+.15,a.z],rotation:[0,0,0],plush:8,passable:true,size:[.34,.34,.34]});Object.assign(b,{born:t,angle:r+i*2.094+3,hits:32,next:t+3,baseY:a.y-.36});mob.push(b)}}
for(let i=mob.length-1;i>=0;i--){let b=mob[i],u=b.at;if(!u||u.space!==space||hypot(u.x-a.x,u.z-a.z)>50){destroy(b);mob.splice(i,1);continue}let age=t-b.born,x=a.x-u.x,z=a.z-u.z,d=hypot(x,z)||.01
if(age<1.65){let h=age/1.65;u.x+=sin(b.angle)*dt*1.65;u.z+=cos(b.angle)*dt*1.65;u.y=b.baseY+.42+sin(h*3.14)*.83+.04*sin(t*53);let s=.3+h*.57;b.size=[s,s,s];continue}
if(b.plush===8){b.plush=9;cue(1);fx(u)}if(space===11&&night&&b.plush===9&&age>2){let nearFood=[[-623.77,-59],[593,100],[583,-141]].find(([X,Z])=>hypot(u.x-X,u.z-Z)<25);if(nearFood){let [X,Z]=nearFood,D=hypot(u.x-X,u.z-Z);if(D>1&&age<9){u.x+=(X-u.x)/D*5*dt;u.z+=(Z-u.z)/D*5*dt;continue}}}if(night&&b.plush===9&&age>2.4){b.plush=11;b.hatch=t+3;cue(0,.65)}if(b.plush===11){let s=1+.14*sin(t*11);b.size=[s,s,s];if(t<b.hatch)continue;b.plush=10;b.hits=76;fx(u,4,true);cue(1,.65);page.moment('Never feed them after midnight')}
let g=b.plush===10,s=g?1.48:.87;b.size=[s,s,s];b.rotation.y=atan2(-x,-z);if(b.stun>t)continue;let rush=b.next-t<.29,speed=d>.69?(rush?7:g?4:2):0;u.x+=x/d*speed*dt;u.z+=z/d*speed*dt;let floor=raycast([space,u.x,u.y+1.5,u.z],[0,-1,0],5,p);if(floor)b.baseY+=min(.11,max(-.11,1.5-floor.distance+u.y-b.baseY));u.y=max(wet?a.y-.24:-999,b.baseY)+abs(sin(t*9))*(rush?.28:.06);if(t>b.next){b.next=t+(g?1.7:3.3);if(d<1.5&&abs(u.y-a.y)<1.6&&!(j.roll>t||j.flash>t)){hurt(p,g?6:3,'MOGWAI MISCHIEF',1,1,1);cue(1,g?.75:1.25)}}}
function hit(b,n,um=false){if(!b?.at)return;let u=b.at,box=boxes.find(x=>x.t===b);if(b===fish){damageShark(v,um?v.boss<=5?0:max(1,v.boss-15):max(0,v.boss-n/8),um);b.white.pain=1}else if(box){if(damageCrate(v,box,n,um)<=0){remove(b);box.t=null;box.resp=12}}else if(mob.includes(b)){b.hits-=n;b.stun=t+.38;if(!um)v.charge=min(100,v.charge+8);if(b.hits<=0||um){fx(u,5,true);if(!um)v.charge=min(100,v.charge+(b.plush===10?27:12));mob.splice(mob.indexOf(b),1);destroy(b)}else if(j.combo===2){u.x-=sin(r);u.z-=cos(r)}}else realmHit(p,u.x,u.y+.6,u.z,2,n,true,um,false,b);landed(p);cue(3,1.45)}
let list=[...mob,...(space===1?boxes.map(x=>x.t):foes()),fish].filter(b=>b?.at&&b.at.space===space),dist=b=>hypot(b.at.x-a.x,b.at.z-a.z,b.at.y-a.y)
if(input.ultimate&&v.charge>=100){v.charge=0;j.flash=t+1.3;cue(4);ring(a,18);fx(a,9);spawn({at:[space,a.x,a.y+2,a.z],color:[1,.1,95],'light/lamp':{intensity:2900,range:19,castShadow:false},ends:t+.33,passable:true});for(let b of list)if(dist(b)<18){b.silkStop=t+3;hit(b,145,true)}return}
if(j.drop&&!m.airborne){j.drop=false;m.vy=5;ring(a,4);cue(3);for(let b of list)if(dist(b)<4)hit(b,44)}
if(input.fight&&m.airborne&&!m.swims){j.drop=true;m.vy=-23}else if(input.fight&&!(j.end>t)){j.combo=t-j.end<.7?(j.combo+1)%3:0;j.end=t+.34;cue(3,1.65);let b=list.sort((x,y)=>dist(x)-dist(y))[0];if(b&&dist(b)<2.75){p.rotation.y=atan2(a.x-b.at.x,a.z-b.at.z);hit(b,[16,23,36][j.combo])}}
if((input.fire||v.umR.held&&!v.umL.held)&&!(j.arrow>t)){j.arrow=t+.35;j.nock=t;j.loose=t+.164;j.hold=t+.52}
if(j.hold>t&&!v.seat)p.rotation.y=r
if(j.loose&&t>=j.loose){let late=t-j.loose;j.loose=0;if(late>.16)return;j.snap=t;cue(2);let dir=[-sin(r)*cos(k),sin(k),-cos(r)*cos(k)],c=mainCamera.at,origin=[space,c.x,c.y,c.z],wall=raycast(origin,dir,72,p),best=wall?.distance??72,target;for(let b of list){let x=b.at.x-c.x,y=b.at.y+(mob.includes(b)?.3:0)-c.y,z=b.at.z-c.z,d=x*dir[0]+y*dir[1]+z*dir[2];if(d>0&&d<best+1&&hypot(x-dir[0]*d,y-dir[1]*d,z-dir[2]*d)<(b===fish?3:.83)){target=b;best=d}}if(target)hit(target,28);else if(wall?.thing)wall.thing.mogSwitch=t;let launch=[space,a.x-.066*cos(r)-.24*sin(r),a.y+.013+.24*sin(k)+(v.seat?.41:0),a.z+.066*sin(r)-.24*cos(r)],dx=c.x+best*dir[0]-launch[1],dy=c.y+best*dir[1]-launch[2],dz=c.z+best*dir[2]-launch[3],length=max(.2,hypot(dx,dy,dz));dir=[dx/length,dy/length,dz/length];let o=spawn({at:launch,rotation:[Math.asin(dir[1]),atan2(-dx,-dz),0],plush:p.littleRig?.cut===3?16:p.littleRig?.cut===5?17:6,passable:true,ends:t+length/52});(j.shots??=[]).push({o,dir,end:t+length/52,born:t})}
if(j.shots)j.shots=j.shots.filter(({o,dir,end,born})=>{if(t===born)return true;if(end<=t||!o.at)return false;if(o.plush===16&&!o.jet){o.jet=true;o["fx/emit"]={fire:.24,glow:.2,lasts:.13}}o.at.x+=52*dt*dir[0];o.at.y+=52*dt*dir[1];o.at.z+=52*dt*dir[2];return true})
if(!j.hud)j.hud=spawn({style:'position:absolute;left:3%;top:max(106px,16%);@media(max-height:500px){top:8px;left:8%};'+smokedPanel+'border-left:2px solid #90e4ff;padding:7px 12px;color:#dff5ff;font:600 clamp(10px,1.14vmin,14px) Arial;line-height:1.55;pointer-events:none;white-space:pre;pointer-events:none',text:''});j.hud.text=`☀  ${bright?Math.round(j.heat*100)+'%':'SHADE'}    ◒  ${wet?'WET':'DRY'}    ◷  ${night?'AFTER MIDNIGHT':space===9?'NIGHT':hour<18?'DAY':'EVENING'}  ${Math.floor(hour)}:${String(Math.floor(hour%1*60)).padStart(2,'0')}`
}
