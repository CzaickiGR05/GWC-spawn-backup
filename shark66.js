import {cast,LevelManager as M} from './catalog'
import {equip} from './outfits'
import {sound} from 'lib/sound'
import {lines} from './radio66'
import {fx66} from './bayFoley'
import {makeWard,dropWard} from './ward66'
import {makeBell,makeCan,dropBell} from './bell66'
import {makeJaws,dropJaws,poseJaws} from './jaws66'
import {makeTeak,dropTeak,poseTeak} from './teak66'
import {point,P,sat,setBay,seaStep,hunt66} from './peril66'
import {panel66,hud66} from './scope66'
import {actors66,lock66,frame66,partner66,pilot66,ladder66} from './flight66'
import {nightKit} from './nightKit'
import {draw} from './pad'
const {sin:S,cos:C,atan2:A,min,max,hypot:H,abs}=Math
export function resetKit(p){for(let f of p.dark?.shots||[])if(f.b.at)destroy(f.b);p.dark={};p.batJump=false;p.shoulder=false;p.dip=null;p.waterDrive=false;p.caseCam=null;let m=p.motion.move;m.y=m.x=m.z=m.vy=0;m.airborne=m.swims=false}
export function beginShark(p){let v=p.voyage,e=mainCamera.eye.look;resetKit(p);let s=p.inquiry={stage:'pilot',t:0,play:false,task:'Fly to the yacht',guide:'Fly with Move and steer with Look. Jump raises the Batcopter, Lower descends. Strike to leap into a glide, Use to lower the ladder. In water, hold Dive to submerge, Jump to surface. Grapnel to the ladder or a buoy. Strike to fend off the shark, Use to catch the spray, aim for its nose and hold Fire.',pilot:true,hang:false,before:v.activeSkinIds,look:[e.turn,e.tilt],hit:0,traps:0,mines:0,total:0,props:[],said:[],queue:[],until:0,tries:0,bird:{x:0,y:35,z:815,vx:0,vz:0,vy:0,r:0,pitch:0,roll:0,ladder:0},ship:makeTeak(),bell:makeBell(),robin:makeWard(),can:makeCan(),rotor:fx66('blade',.21,true),sea:fx66('surf',.19,true),song:fx66('score',.17,true)}
 v.mode=3;v.story=21;v.singlePerspective=true;v.charge=0;v.hp=100;v.cool=v.hit=0;e.turn=0;e.tilt=0;equip(p,cast[32],cast[32].skins.find(o=>o.id==='adam_west'));s.can.at=P(0,-90,0);lock66(p,P(0,36,815),0);setBay(p,s);panel66(s);s.lamp=s.add({at:P(0,0,0),rotation:[0,0,0],color:[.97,.08,91],'light/lamp':{intensity:0,angle:.62,range:34,castShadow:false}})
 s.flash=text=>{s.msg=text;s.msgEnd=s.t+2.2};s.say=i=>{if(!s.said[i]){if(i===1||i===3){s.queue.length=0;s.until=s.t} s.said[i]=true;s.queue.push(i)}};s.say(5);s.say(0)
 s.hurt=n=>{if(s.t<s.hit||s.out||s.clamp)return;v.hp=max(0,v.hp-n);v.hit=.3;s.hit=s.t+1.34;p.impactTime=time.now;if(!v.hp){s.tries++;v.hp=100;resetKit(p);s.hang=false;s.flash('BACK IN ACTION   /   '+(s.fish?'Shark perimeter':s.deckTime?'Yacht deck':'Approach'));if(s.fish){s.stage='club';lock66(p,P(9,1.52,11),.5);s.fish.freeze=s.t+3;s.fish.mode='stun';s.fish.start=s.t}else if(s.deckTime){s.stage='club';lock66(p,P(0,3.4,10),0)}else {s.pilot=true;s.stage='pilot';Object.assign(s.bird,{x:0,y:24,z:715,vx:0,vy:0,vz:0,r:0,ladder:0});e.turn=0}}};actors66(p,s)}
function radio(s,v){if(s.t>=s.until&&s.queue.length){let id=s.queue.shift(),[who,line,url,len]=lines[id];s.voice?.stop(.1);s.voice=sound(url,undefined,{group:'voice',gain:mainCamera.eye.dialogueLevel.value});s.until=s.t+len+.12;s.caption=who.toUpperCase()+'    '+line}}
function leave(p,s,menu,restart){let v=p.voyage;draw(p,null,true);resetKit(p);dropBell(s.bell);dropWard(s.robin);if(s.ship)dropTeak(s.ship);if(s.fish)dropJaws(s.fish.model);destroy(s.can);for(let o of s.props)if(o.at||o.style!==undefined)destroy(o);for(let k of ['song','rotor','sea','voice'])s[k]?.stop(.18);let e=mainCamera.eye.look;e.turn=s.look[0];e.tilt=s.look[1];p.inquiry=null;v.activeSkinIds=s.before;v.mode=3;v.hit=v.boss=v.cool=0;v.story=0;v.singlePerspective=false;p.returnDesk=menu;if(restart)beginShark(p)}
function investigate(p,s,d,ctl,use){let a=p.at,m=p.motion.move,t=s.t,l=H(a.x,a.z),on=abs(a.x)<3.65&&abs(a.z)<14.4&&a.y>=3.16&&a.y<15.7&&!m.airborne
 if(on&&!s.deckTime){s.deckTime=t;s.flash('CHECKPOINT  /  YACHT DECK');fx66('ping');s.say(9)}
 let ready=s.deckTime&&on
 if(s.vanish){let u=t-s.vanish;s.task='The yacht is a projection!';poseTeak(s.ship,t,sat(u/2.3));if(u>=2.3){dropTeak(s.ship);s.ship=null;for(let o of s.deck)o.at.y=-92;for(let o of s.targs)if(o.k===3){o.gone=true;o.o.at.y=-92}let r=mainCamera.eye.look.turn;s.hang=false;s.toDeck=false;s.stage='club';resetKit(p);m.airborne=true;let x=a.x-S(r)*9,z=a.z-C(r)*9;s.fish={model:makeJaws(),x,y:-3,z,r:r+Math.PI,open:1,roll:0,pitch:0,mode:'breach',round:0,hp:5400,max:5400,start:t};s.flash('CHECKPOINT   /   EXPLODING SHARK');s.burst(0,x,0,z,1.6);fx66('fin');s.say(6);s.say(2);page.moment('The yacht vanished under my boots',10,8)}return}
 poseTeak(s.ship,t,0);if(s.hang)return
 let near=H(a.x-1,a.z-9)<3.7,bridge=H(a.x,a.z-3.9)<4.1&&a.y<8.8
 if(!s.deckTime){if(m.swims&&l>=16&&s.prompt&&use)return;s.task='Board the yacht';s.hint=ctl('G   Grapnel to the mast or deck','○   Grapnel to the mast or deck','HOOK   /   Aim at the deck');if(m.swims&&l<16){s.prompt=ctl('E','△','TAP')+'   Board yacht';if(use){lock66(p,P(-.7,3.34,10),0);mainCamera.eye.look.turn=0}}return}
 let trap=s.targs.find(o=>o.k===3&&!o.gone);s.focus=!s.visited?P(1,4.6,9):trap?P(trap.x,trap.y+.65,trap.z):P(0,6.7,3.9);s.focusLabel=!s.visited?'COMMODORE':trap?'TRAP':'BRIDGE';s.task=!s.visited?'Check on the Commodore':trap?'Disarm deck traps   '+s.traps+' / 3':'Investigate the bridge'
 if(!s.visited&&near&&ready){s.prompt=ctl('E','△','TAP')+'   Hail Schmidlapp';if(use){s.visited=true;fx66('blink');s.flash('No reply. Something’s ticking…')}}else if(s.visited&&trap)s.hint=ctl('F  Strike   /   LMB  Batarang   /   G  Grapnel','□  Strike   /   R2  Throw   /   ○  Grapnel','STRIKE  /  THROW  /  HOOK')
 else if(s.visited&&!trap&&ready&&bridge){s.prompt=ctl('E','△','TAP')+'   Inspect bridge';if(use){s.vanish=t;s.say(1);fx66('blink');s.burst(5,0,0,0,2.75)}}
 if(m.swims&&l<=16){s.prompt=ctl('E','△','TAP')+'   Climb aboard';if(use)lock66(p,P(-.5,3.4,10),0)}
}
function finisher(p,s,d,ctl,I,use){let u=s.t-s.clamp,q=s.fish,b=s.bird,a=p.at,v=p.voyage,e=mainCamera.eye.look,g=s.grip,beat=I.fight||v.fight.pressed,x=a.x+.18*C(b.r),z=a.z-.18*S(b.r)
 if(beat&&s.t>(s.lastKick||0)){s.balance=1;s.swats++;s.lastKick=s.t+.39;fx66('bite',.22)}
 s.balance=max(.05,s.balance-d*.105);let shimmy=.09*S(u*5);q.r=b.r;q.pitch=1.49+shimmy;q.roll=.22*S(u*6);q.open=beat?.92:.24+.055*S(u*8);q.x=x+.25*S(b.r);q.z=z+.25*C(b.r);q.y=a.y-3.79+.12*S(u*2)
 let r=e.turn+.66,tilt=max(-1.31,min(1,e.tilt-.19)),len=canvas.width<canvas.height?5.75:4.6,at=P(a.x+S(r)*len,a.y+1.46,a.z+C(r)*len);p.caseCam={at,r:[tilt,r,0],f:canvas.width<canvas.height?1.42:1.21};let dx=x-at[1],dy=a.y-.67-at[2],dz=z-at[3],aim=(-S(r)*C(tilt)*dx+S(tilt)*dy-C(r)*C(tilt)*dz)/H(dx,dy,dz);s.aimOK=aim>.988
 s.task=s.caught?'Aim at the snout  /  Hold spray':!s.swats?'Strike to fend off the shark':'Catch Robin’s repellent';s.hint=ctl('F  Strike   •   E  Catch   •   Aim + hold LMB','□  Strike   •   △  Catch   •   Aim + hold R2','');s.danger=s.balance<.3?'LOSING GRIP  /  Strike!':''
 if(u>1.1){s.drop=true;let f=sat((u-1.1)/2.5);s.can.at=point(b,1.31-f*.81,1.25-f*5.61,-.28+f*.99);s.can.rotation=[.18,b.r,.31*S(u*5)];if(!s.caught&&f===1&&s.swats){s.prompt=ctl('E','△','TAP')+'   Catch Bat-Spray';if(use){s.caught=true;s.say(4);fx66('catch')}}}
 if(s.caught){if(g){s.can.at=[g,.01,-.054,-.06];s.can.rotation=[-.62,0,0]}let fire=I.fire||v.fire.held||v.rt.held;if(fire){if(!(s.sprayNext>s.t)){s.sprayNext=s.t+.71;fx66('fizz')};s.spray.at=point(b,.57,-4.47,.72);s.spray.rotation=[tilt,b.r+.43,0];if(s.aimOK&&s.balance>.2)s.dose=min(1,s.dose+d*1.05);if(s.dose>=1){s.out=s.t;s.stage='out';s.spray.at=P(0,-90,0);s.danger='';s.can.at=P(0,-90,0);s.caught=false;resetKit(p);page.moment('One healthy dose of Bat-Shark Repellent!',10,9)}}else s.spray.at.y=-90}}
function finale(p,s,dt){ let u=s.t-s.out,b=s.bird,q=s.fish,h=sat((u-3)/6);s.hang=u<9;q.open=.5+.48*S(12*u);q.pitch=1.53-sat(u/2)*1.96;q.y=b.y-8.19-5*u*u;q.x=b.x+u*1.5;q.z=b.z+.54+u*.52
 if(u<9)lock66(p,point(b,.14,-4.4+4.6*h,1.04),b.r);else {s.pilot=true;b.z-=6.48*dt*C(b.r);b.x-=6.48*dt*S(b.r);b.y+=1.5*dt}
 if(u<2.65)frame66(p,point(b,5, -4,6),point(b,0,-6,0),1.14);else if(u<9){if(!s.boom){s.boom=true;fx66('boom',.94);fx66('gong');s.burst(1,b.x+2,0,b.z,2.6);s.say(8);s.say(11);p.voyage.cleared|=1<<20}frame66(p,point(b,15,2,13),point(b,0,-3,0),1.07)}else frame66(p,point(b,-3,1.47,-3.2),point(b,0,1.42,-.38),.76)
 if(u>16&&!s.win){s.win=true;fx66('gong');page.moment('Shark Attack! • Case closed',17,8)}}
export function sharkStory(p,d,k,menu){let v=p.voyage,s=p.inquiry,a=p.at,m=p.motion.move,b=s.bird;s.hide();if(v.mode===4){if(k===0)v.mode=3;else if(k===1||k===2)leave(p,s,menu,k===1);return}
 if(s.win){if(s.ui[4].press.pressed||v.ok.pressed||v.pause.pressed){leave(p,s,true,false);return}hud66(p,s);return}
 let I=draw(p,null,!!s.out),use=v.use.pressed||I.use||s.ui[4].press.pressed,jump=p.walk.jump.pressed||I.jump,ctl=(kb,pad,touch)=>pointer.touch?touch:v.padCheck.label?pad:kb
 if(v.pause.pressed||I.pause){v.mode=4;draw(p,null);return}let t=s.t+=d;s.prompt=s.hint=s.danger='';s.sink=v.magDown.held||v.umR.held&&!v.umL.held||s.ui[5].press.held;v.hit=max(0,v.hit-d);radio(s,v);s.song.gain=s.until>t?.068:.165
 if(s.out)finale(p,s,d);else if(s.pilot){pilot66(p,s,d,I,use,jump,ctl);poseTeak(s.ship,t,0)}else {
 p.caseCam=null;partner66(p,s,d);let held=ladder66(p,s,d,I,use,jump,ctl);if(!held||s.clamp)nightKit(p,d,I,[],null,()=>{});
 if(!held&&p.dark?.hook&&m.swims&&a.y>-.23&&p.dark.hook[2]>.3){a.y=.32;m.airborne=true;m.swims=false;m.vy=8;p.dip=null}
 if(s.ship)investigate(p,s,d,ctl,use&&!held);else if(s.clamp)finisher(p,s,d,ctl,I,use);else{hunt66(p,s,d);if(!s.finish&&!held){s.task='Break its charge and attack the flank';if(m.swims)s.hint=ctl('Ctrl  Dive   •   Space  Rise   •   G  Grapnel','R1  Dive   •   ✕  Rise   •   ○  Grapnel','');if(s.fish.wind)s.say(10)}if(s.finish&&held&&!s.clamp)s.hang=true}
 }
 if(s.fish){let q=s.fish;poseJaws(q.model,q.x,q.y,q.z,q.r,q.pitch,q.roll,t,q.open,sat(((q.hit||0)-t)*7));s.curl.at=P(q.x,q.y> -1.61&&q.y<2?.11:-90,q.z)}
 seaStep(p,s,d);actors66(p,s);hud66(p,s)}
