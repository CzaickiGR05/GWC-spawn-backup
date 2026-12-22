import {raycast} from 'lib/ray'
import {foes,realmHit} from './realm'
import {sound} from 'lib/sound'
import {insideWestview} from './hexField'
import {scatter} from './fracture'
import {rebound} from './rebound'
const {sin,cos,min,max,hypot}=Math
const lines=["Hey there! Yeah, you holding the controller. Don't drop me off a roof.","Maximum effort! Somebody clip that!","Really? That's the button you pressed?","Oh, that was brutal—and we're still keeping a T-rating!","Whoa, did we just drop the budget to 1950s cable?"]
export function jab(p,k){let j=p.merc||(p.merc={});j.em=time.now+2.55;j.face=k;j.idle=0;if(j.caption)destroy(j.caption);j.caption=spawn({style:'position:absolute;bottom:16%;left:50%;transform:translateX(-50%);width: min(560px,84%);background:#120e18ed;border-left:5px solid #c41d37;padding:12px;text-align:center;font:700 16px Arial;color:#fff0ce;',text:lines[k],ends:time.now+3.9})}
function cast(p,y,d,l,offset=0){let a=p.at;return raycast([a.space,a.x+d[0]*offset,a.y+y,a.z+d[2]*offset],d,l,o=>o===p||o.passable===true)}
export function acrobat(p,m,dt,x,z,jump,r){let j=p.merc||(p.merc={}),t=time.now,s=sin(r),c=cos(r),X=x*c-z*s,Z=-x*s-z*c,L=hypot(X,Z),d=L?[X/L,0,Z/L]:[-s,0,-c],speed=p.shoulder?3.5:p.voyage.dash.held?10.8:7.6
let g=1-Math.exp(-dt*16);m.x+=(X*speed-m.x)*g;m.z+=(Z*speed-m.z)*g
if(jump){let lip=cast(p,-.24,d,1.25);if(lip&&!cast(p,1.31,d,1.55)){m.vy=8.4;m.step=.56;j.vault=t+.38}else if(!m.airborne||m.swims)m.vy=7.65}if(j.vault>t){m.x=d[0]*5;m.z=d[2]*5;m.step=.68}if(m.airborne)m.vy-=9.5*dt;if(m.vy< -10)j.drop=t+.24;if(!m.airborne&&j.drop>t){j.roll=t+.54;j.drop=0;sound('cdn/sfx-heavy-metal-ground-slam.mp3',p,{gain:.26,rate:1.52})}
if(j.lunge>t){m.x=-s*14;m.z=-c*14}
if(j.em>t||j.idle>12)p.rotation.y=r+Math.PI;else if(j.aim>t||j.slash>t||p.shoulder)p.rotation.y=r
}
function circle(p,k,size,seconds){let a=p.at,o=spawn({at:[a.space,a.x,a.y-.67,a.z],mercPart:k,passable:true,size:[size,.9,size],ends:time.now+seconds});return o}
export function maximum(p,dt,input,boxes,fish,remove){let j=p.merc||(p.merc={}),v=p.voyage,t=time.now,a=p.at,r=mainCamera.rotation.y,k=mainCamera.rotation.x,d=[-sin(r)*cos(k),sin(k),-cos(r)*cos(k)],f=[-sin(r),0,-cos(r)],m=p.motion.move
if(j.ammo==null)j.ammo=14;if(j.hp>v.hp)j.regen=t+2.4;if(v.hp<100&&t>=(j.regen||0))v.hp=min(100,v.hp+12*dt);j.hp=v.hp
let inside=insideWestview(a);if(inside&&!j.inside)jab(p,4);j.inside=inside
if(hypot(m.x,m.z)>1||input.fire||input.fight||input.trick||input.ultimate||m.airborne){j.idle=0;j.em=0}else j.idle=(j.idle||0)+dt;if(j.idle>15)j.idle=0
if(j.load&&j.load<=t){j.load=0;j.ammo=14}
let list=a.space===4?[...foes()]:a.space===1?boxes.map(b=>b.t).filter(Boolean):[];if(fish)list.push(fish);for(let u of near(p,100,'motorArt'))list.push(u)
function hit(u,n,um=false){let b=boxes.find(o=>o.t===u),q=u.at,x=q.x-a.x,z=q.z-a.z,l=hypot(x,z)||1;if(b){if((b.hp-=n)<=0){scatter(q.x,q.y,q.z,x/l,z/l,8);remove(u);b.t=null;b.resp=12}}else if(u===fish){v.boss=um?v.boss<=5?0:max(1,v.boss-15):max(0,v.boss-n/6);u.white.pain=1}else if(u.jewel!==undefined){realmHit(p,q.x,q.y,q.z,2,n,true,um,false,u);if(u.at&&u.jewel!==22){u.at.x+=x/l*(um?7:.6);u.at.z+=z/l*(um?7:.6);u.valeNext=t+1.4}}else rebound(p,{thing:u,x:q.x,y:q.y+.7,z:q.z,nx:-x/l,ny:.13,nz:-z/l},[x/l,0,z/l],um);if(!um)v.charge=min(100,v.charge+12);sound('cdn/sfx-heavy-wet-fleshy-thump-water-splatter.mp3',p,{gain:.35})}
if(j.wave&&t<j.waveEnd){let s=1+35*(1-(j.waveEnd-t)/.76);j.wave.size=[s,1,s]}
if(j.super>t){if(!j.slam&&j.super-t<.79){j.slam=true;j.wave=circle(p,11,1,.78);j.waveEnd=t+.76;circle(p,14,14,.3);spawn({passable:true,at:[a.space,a.x,a.y+1,a.z],color:[.64,.26,324],"light/lamp":{intensity:750,range:22,castShadow:false},ends:t+.29});sound('cdn/sfx-heavy-metal-ground-slam.mp3',p,{rate:.67});for(let u of list)if(hypot(u.at.x-a.x,u.at.y-a.y,u.at.z-a.z)<36)hit(u,190,true)}return}
if(input.ultimate&&v.charge>=100){p.umLeft=75;j.super=t+1.65;j.slam=false;j.aim=j.slash=0;v.charge=0;p.spSafe=t+1.65;sound('cdn/sfx-jet-ignition-booming-whoosh.mp3',p,{rate:.61});return}
if((input.trick||v.spDodge.pressed)&&!(j.blink>t)){let l=8;for(let y of [-.47,.12,.68]){let q=cast(p,y,f,8.6);if(q)l=min(l,max(0,hypot(q.x-a.x,q.z-a.z)-.57))}circle(p,12,1,.24);a.x+=l*f[0];a.z+=l*f[2];p.spSafe=t+.37;j.blink=t+1.25;circle(p,12,1.6,.21);spawn({style:'position:absolute;inset:0;background:#b7f9ff60;pointer-events:none',ends:t+.09});sound('cdn/sfx-short-pneumatic-thruster.mp3',p,{rate:1.49})}
if(input.fight&&j.slash>t&&j.slash-t<.24)j.queue=true
if((input.fight||j.queue)&&!(j.slash>t)){j.queue=false;j.aim=0;j.combo=j.slash>t-.58?(j.combo+1)%3:0;j.slash=t+.43;j.contact=t+.185;if(j.combo===2)j.lunge=t+.16;v.charge=min(100,v.charge+4);sound('cdn/sfx-short-pneumatic-thruster.mp3',p,{rate:1.6+j.combo*.18,gain:.38})}
if(j.contact&&t>=j.contact){j.contact=0;for(let u of list){let q=u.at,x=q.x-a.x,z=q.z-a.z;if(hypot(x,q.y-a.y,z)<3.7&&(j.combo===1||x*f[0]+z*f[2]>-.35))hit(u,[37,46,82][j.combo])}}
if(j.slash>t||j.load>t)return
if((input.reload&&j.ammo<14)||!j.ammo){j.load=t+.8;j.aim=t+1.18;sound('cdn/sfx-metallic-cylinder-click-open-brass-cases-rattling-and-clack-shut.mp3',p,{rate:1.55});return}
if(input.fire&&!(j.next>t)){j.aim=t+.9;j.pitch=k;j.next=t+.165;j.side=j.side===1?-1:1;p.shotAt=j.shot=t;j.ammo--;v.charge=min(100,v.charge+2);sound('cdn/sfx-revolver-shot.mp3',p,{gain:.71,rate:j.side===1?1.04:.98});let o=mainCamera.at,q=raycast([a.space,o.x,o.y,o.z],d,135,u=>u===p||u.passable===true),dist=q?hypot(q.x-o.x,q.y-o.y,q.z-o.z):135,target=null;for(let u of list){let x=u.at.x-o.x,y=u.at.y-o.y,z=u.at.z-o.z,l=x*d[0]+y*d[1]+z*d[2];if(l>0&&l<dist+1.4&&hypot(x-l*d[0],y-l*d[1],z-l*d[2])<1.04){target=u;dist=l}}if(target)hit(target,49);let x=a.x+f[0]*.8+cos(r)*j.side*.21,y=a.y+.48,z=a.z+f[2]*.8-sin(r)*j.side*.21,X=o.x+d[0]*dist-x,Y=o.y+d[1]*dist-y,Z=o.z+d[2]*dist-z;spawn({mercPart:13,passable:true,at:[a.space,x+X/2,y+Y/2,z+Z/2],rotation:[Math.atan2(Y,hypot(X,Z)),Math.atan2(-X,-Z),0],size:[1,1,hypot(X,Y,Z)],ends:t+.055})}}
