import {balance} from './balanceRC'
import {hasRead} from './readActive'
import {cheer,handsUp} from './airtime'
import {delivery} from './delivery'
import {grip} from './scooterPose'
import {finalCuts,unlock} from './goblinFinal'
import {cuts} from './goblinCuts'
import {equipped} from './outfits'
import {sound} from './heroMix'
import {raycast} from 'lib/ray'
const biography="Desperate to save his company's military contracts, Oscorp CEO Norman Osborn tested an unstable performance enhancer on himself—gaining superhuman strength and intellect at the cost of his sanity. Clad in emerald armor and riding a weaponized glider, the Green Goblin became Spider-Man's most terrifying arch-nemesis, attacking the hero's heart and mind with ruthless precision across universes.",activeSkinId='green_goblin_2002',category='Standalone',shaderProfile='pbr_realistic'
export const norm={id:'green_goblin',name:'Green Goblin',title:'The Pumpkin Bomber',realName:'Norman Osborn',universe:'Marvel',subcategory:"Marvel > Spidey's Rogues",categoryRow:'Villains',firstAppearance:'Amazing Spider-Man #14, 1964',quote:"In spite of everything you've done for them, eventually they will hate you.",biography,bio:biography,gannoidsValue:12430,isUnlocked:true,humanoid:true,canDrive:true,canDriveVehicles:true,activeSkinId,gwcogUnlock:unlock,skinCategories:[category,'Harry','GWCOG'],skins:[{thumbnailAsset:'cdn/value.c543df2fb56cfba5afd2ac8683981d7ae6a24b09c98556c6aabfce7880b97a95.webp',id:activeSkinId,name:'2002',category,categoryId:category,slot:1,isDefault:true,isUnlocked:true,shaderProfile,visualOverride:{shaderProfile,modelRef:activeSkinId},firstAppearance:'2002',description:'Oscorp prototype • Emerald flight armor'}],owl:{name:'Oscorp Headquarters',status:'stubbed'},vu:null,primary:'Pumpkin Bombs & Razor Bats',melee:'Oscorp Brutality',gimmick:'Glider Swoop',ultimate:'Disintegrative Pumpkin Bombs',lbo:["GWCOG Alternate Timeline;The Pact;Terror in Tandem;Bloodlines;Black Gift;Osborn's End"]}
norm.skins.push(...cuts,...finalCuts)
const voices=['cdn/value.4ad662c4510d45d2937e323ae85d6f17605017a95d5b6562e807ff36218adac2.mp3','cdn/value.b8840995323aee04699908aaf13b08d41d7e3134a71a1c816a8b440b70c0c82c.mp3','cdn/value.e4dcefadf16f1404311c80803329fe6ecef6730fe3f49ac9ce1be7d477af5eae.mp3','cdn/value.1948b61f886d5e8253767bf3a9dcdd7db9ea9e979089ab5da96a52c7627cb4f5.mp3','cdn/value.2ca929d6cb1242f0001648cd7c281852671067a63849b79b6e38da4e650ed640.mp3']
export function mock(p,k){let j=p.gob||(p.gob={});j.k=k;j.em=time.now+2.8;if(hasRead(p))return;p.bark?.stop(.05);p.bark=sound(voices[k],p,{group:'voice',rate:delivery(15)})}
const {sin,cos,min,max,PI,hypot}=Math
export function mount(p,j){if(!j.fly){sound('cdn/sfx-sharp-mechanical-latch-click.mp3',p);sound('cdn/sfx-short-jet-ignition-whoosh.mp3',p);j.fly=true}}
export function surf(p,m,dt,x,z,jump,r){let j=p.gob||(p.gob={}),t=time.now,h=p.walk.jump.held||p.touchWing
if(!h)j.lock=false
if(!m.airborne&&!(j.raise>t)){j.fly=false;if(jump){m.vy=12;j.start=t}}else if(jump&&j.fly){j.fly=false;j.lock=true;m.vy=-3}else if(jump||h&&!j.lock&&!(j.start>t-.24))mount(p,j)
let f=j.fly,d=j.dash>t,u=1-Math.exp(-dt*(d?26:f?6:14)),speed=f?52:9,turn=r-(j.r??r);j.r=r;j.roll=(j.roll||0)+(max(-1,min(1,sin(turn)*.38/dt-x*.8))-(j.roll||0))*(1-Math.exp(-dt*7))
if(f)m.vy+=((j.raise>t?18:(p.voyage.downJet.held||p.touchDown)&&!p.voyage.umR.held?-29:h?26:sin(mainCamera.rotation.x+.17)*z*48)-m.vy)*u+dt*9.81;else if(m.airborne)m.vy-=dt*6
if(p.at.y>925)m.vy=-8
if(d){x=j.dx;z=j.dz;speed=f?68:22}else if(j.hit>t&&!f){z=1;speed=12}
m.x+=((x*cos(r)-z*sin(r))*speed-m.x)*u;m.z+=((-x*sin(r)-z*cos(r))*speed-m.z)*u;if(d||f||j.swing>t||j.aim>t){p.rotation.y=r;p.faceAimUntil=t+.12}}
export function goblin(at,yaw,skin){let o=spawn({at,rotation:[0,yaw,0],passable:true,fitting:true});o.cut=skin?.visualOverride?.gobCut||0;o.bits=[];pose(o,{});return o}
function pose(o,j){let n=0,t=time.now,f=j.glide||0,w=j.walk||0,a=j.air||0,b=j.roll||0,d=j.dash>t?(j.dash-t)/.39:0,h=j.swing>t?sin(PI*(j.swing-t)/j.duration):0,k=j.em>t?j.k:j.idle?1:-1,e=j.idle?1:k<0?0:min(1,(j.em-t)*4,(t-j.em+2.8)*4),toss=k===1?e:0,lash=j.combo===0?h:0,knee=j.combo===1?h:0,slam=j.combo===2?h:0,throwing=j.release>t?sin((j.release-t)*PI/.39):0
function bit(parent,key,x,y,z,r=0,u=0,v=0,size=1){let l=o.bits[n++];if(!l){l=spawn({oscorp:key,at:[parent,x,y,z],rotation:[r,u,v],passable:true});o.bits.push(l)}l.oscorp=key+((key<9||key>=19)?32*(o.cut||0):0);l.at=[parent,x,y,z];l.rotation=[r,u,v];l.size=[size,size,size];return l}
o.rotation.z=f*(b*.57+d*PI*2*(j.dx||1));o.rotation.x=f*(j.pitch||0)
if(j.car){
 const car=j.car,id=car.motorArt,bike=id===24,scoot=id===26,boat=id===1,ford=id===16,bug=id===8,taxi=car.taxi!==undefined
 const [x,y,z,pitch]=id===52?[-.37,.604,.25,-.08]:id===51?[-.36,.596,.23,-.08]:id===44?[-.115,1.135,.1,balance(car).bend]:id===40?[0,.98,.17,-.1]:bike?[0,.919,.21,-.29]:scoot?[0,.91,.18,-.25]:boat?[0,4.27,1.79,-.1]:ford?[-.347,.82,.12,-.11]:bug?[-.42,.886,.068,-.13]:[-.45,taxi?.62:1.013,.125,-.095]
 const u=j.u*j.u*(3-2*j.u),q=1-u,turn=car.turnInput||0
 const body=bit(o,0,x-q*(boat?1.95:bike||scoot?.8:1.17),y+q*(boat?-2:.92-y)+sin(PI*u)*.31,z+q*(boat?1.6:0),pitch,-q*.5)
 bit(body,1,0,.733,-.032,-pitch-.055,.23*turn)
 for(let side of [-1,1]){
  let [gx,gz]=scoot?grip(car.barYaw||0,side):bike?[.38*side,-.32]:[x+side*(boat?.29:.177),boat?1.2:bug?-.484:-.37]
  let gy=bike?1.11:scoot?1.035:boat?4.57:ford?1.16:bug?1.245:taxi?.91:1.432
  let dx=gx-x-side*.254,dy=gy-y,dz=gz-z,down=.49-dy*cos(pitch)-dz*sin(pitch),reach=dy*sin(pitch)-dz*cos(pitch)
  let a=.312,c=.36,flex=Math.acos(max(-1,min(1,(down*down+dx*dx+reach*reach-a*a-c*c)/(2*a*c))))
  let arm=bit(body,o.cut===19&&side<0?27:2,side*.254,.49,0,u*(Math.atan2(hypot(dx,reach),down)-Math.atan2(c*sin(flex),a+c*cos(flex))),Math.atan2(-dx,reach)*u,side*q*.2)
  if(id===44)arm.rotation=[.12,0,balance(car).arm(side)];cheer(j.car,side,arm,bit(arm,side>0&&o.cut>=11?4:3,0,-a,0,flex*u+.42*q))
  const bend=(boat?.2:bike||scoot?1.17:1.54)*u+.16*q,shin=(boat?.38:bike?1.29:scoot?1.16:1.19)*u+.32*q
  let thigh=bit(body,6,side*(bike?.155:.115),0,0,id===44?balance(car).leg(side)-pitch:bend-pitch,bike?-.27*side:0)
  let leg=bit(thigh,7,0,-.414,0,id===44?balance(car).knee(side):-shin);bit(leg,8,0,-.405,0,shin-bend,-side*.1)
 }
 if(o.cut===4)bit(body,19,0,.069,.082)
 if([7,9,17].includes(o.cut)){let root=body;for(let i=0;i<5;i++)root=bit(root,20+i,0,i?-.241:.53,i?.013:.138,i?.09:-.63)}
 while(o.bits.length>n)destroy(o.bits.pop());return
}
let rest=j.stalk||0,breath=sin(2.72*t),shift=rest*sin(t*1.33+.4*sin(t*.84)),scan=rest*Math.tanh(2*sin(t*1.05)),curl=rest*(.5+.5*sin(t*2.7-.54))
let lean=-.17*rest+.046*rest*breath-.055-.19*Math.abs(w)-.33*f-.5*(k===0?e:0)-.52*sin(d*PI)-.22*slam+.025*sin(t*3),twist=.24*rest+.108*shift+.24*w+1.15*lash-.3*f,body=bit(o,0,.051*shift,.927-.048*rest+.013*rest*breath-.208*f-.048*w*w+.009*sin(t*3),0,lean,twist,.1*w+.15*f*b-.105*shift)
bit(body,1,0,.733,-.032,-lean*.8+.15*rest+.07*curl+(k===3?.24*e*sin(t*14):0),-twist*.8+.51*scan+(j.idle?.6*sin(t*2):0),k===2?.18*e:.115*shift)
for(let s of [-1,1]){let right=s===1,q=right?max(throwing,k===2?e:0,lash):0,arm=bit(body,o.cut===19&&!right?27:2,.254*s,.49,0,-.22*rest*s+.09*shift-.73*w*s+q*1.45+slam*2.44+.27+.25*f*s,0,s*(.19+.21*rest+.12*curl+.81*f+1.25*(k===0?e:0)+.56*lash)),fore=bit(arm,(k===2||o.cut===18&&(!o.at.space?.voyage||lash||throwing))&&right?5:right&&o.cut>=11?4:3,0,-.312,0,.62+.36*rest+.29*curl*s+.48*w*s-.55*q+(right?toss:0)+.25*f)
if(right&&toss){let lift=.51*Math.abs(sin(t*4.2)),z=arm.rotation.x+fore.rotation.x;bit(fore,12,0,-.43+lift*cos(z),-lift*sin(z),t*6,0,0,toss)}
let lift=right?knee:0,thigh=bit(o,6,s*.113+.043*shift,.91-.048*rest-.208*f-.048*w*w,0,.23+rest*(.23+s*.21)-.04*s*shift+.93*s*w+.54*f+.48*a*(1-f)+1.46*lift,0,s*(.11+.55*f+.11*rest-.111*s*shift)),leg=bit(thigh,7,0,-.414,0,-.4-.42*rest+.08*s*shift-.5*Math.abs(w)-1.04*f-.75*a*(1-f)-.77*lift);bit(leg,8,0,-.405,0,-leg.rotation.x-thigh.rotation.x*.64,-s*.21,-s*(.11+.55*f))}
if(o.cut===4)bit(body,19,0,.069,.082,.22*sin(t*3),.26*sin(t*2),0)
if(o.cut===7||o.cut===9||o.cut===17){let root=body;o.cloth??=[];for(let i=0;i<5;i++){let angle=o.cloth[i]??.13,want=i===0?-.44+lean-.48*f-.25*Math.abs(w):.085+.105*sin(t*4-i*1.24);o.cloth[i]=angle+=(want-angle)*.19;root=bit(root,20+i,0,i?-.241:.53,i?.013:.138,angle,.045*sin(t*3-i),.03*b)}}
if(f>.003){bit(o,9,0,.034,0,0,0,0,f);for(let s of [-1,1]){bit(o,10,s*.143,-.03,.5,0,0,0,f*(1+.12*sin(t*87+s)+d));bit(o,11,s*.432,.055,-.084,0,0,0,f)}}while(o.bits.length>n)destroy(o.bits.pop())}
import {perform as restingCast} from './habits'
export function step(dt){baseCastStep(dt);restingCast([15])}
function baseCastStep(dt){for(let p of having('player','voyage')){let o=p.gobRig,v=p.voyage;if(v.hero===15&&v.mode===3&&v.inGame)v.gobHours+=dt/3600;if(v.hero!==15||!v.inGame||p.deck||p.crossing){if(o){for(let l of o.bits)destroy(l);destroy(o);p.gobRig=null}p.gob?.loop?.stop(.1);p.gob=null;continue}if(!o)o=p.gobRig=goblin([p,0,-.9,0],0);o.cut=equipped(p,norm).visualOverride.gobCut||0;let j=p.gob||(p.gob={fly:v.gobFly}),m=p.motion.move,s=min(1,hypot(m.x,m.z)/8),t=time.now;if(p.player!==me)j.fly=v.gobFly;else v.gobFly=!!j.fly
if(v.seat){
 j.loop?.stop(.1);j.loop=null;j.fly=false;j.glide=0;j.rest=t;j.quiet=null
 if(p.player===me)v.gobFly=false
 o.at=[v.seat,0,0,0];o.riding=true;pose(o,{car:v.seat,u:p.climb??1});continue
}
if(o.riding){o.at=[p,0,-.9,0];o.riding=false}
j.air=m.airborne?1:0;j.phase=(j.phase||0)+dt*(6+s*7);j.walk=sin(j.phase)*s*(1-j.air);j.glide=min(1,max(0,(j.glide||0)+dt*(j.fly?7:-5)));j.pitch=max(-.59,min(.5,m.vy*.019));if(s||j.fly||j.em>t||j.swing>t||j.aim>t||!j.rest)j.rest=t;j.idle=t-j.rest>12;j.stalk=((j.stalk||0)+((s<.01&&!j.air&&!(j.em>t||j.swing>t||j.aim>t)?1:0)-(j.stalk||0))*(1-Math.exp(-dt*6)));if(s<.01&&!j.air&&!(j.em>t||j.swing>t||j.aim>t)){j.stalk+=(1-j.stalk)*(1-Math.exp(-dt*8));j.quiet??=t;j.idle=t-j.quiet>12}else j.quiet=null;pose(o,j)
if(j.fly){if(!j.loop)j.loop=sound('cdn/sfx-jet-engine-turbine-steady-loop.mp3',p,{loop:true,gain:.19});j.loop.rate=.87+s*.38;if(!(j.fx>t)){j.fx=t+.054;let a=p.at,h=raycast(a,[0,-1,0],4,p);if(h)spawn({at:[a.space,a.x,h.y+.08,a.z],color:a.z>3000?[.83,.12,78]:[.65,.023,63],passable:true,ends:t+.17,'fx/emit':{dust:4,out:3,lasts:.34}});for(let i of [-1,1])spawn({at:[a.space,a.x+.9*sin(p.rotation.y)+i*.15,a.y-.92,a.z+.9*cos(p.rotation.y)],passable:true,ends:t+.12,color:[.81,.18,47],'fx/emit':{glow:2,out:.14,lasts:.15}})}}else if(j.loop){j.loop.stop(.21);j.loop=null}}}
export {pose as festivalPose}
