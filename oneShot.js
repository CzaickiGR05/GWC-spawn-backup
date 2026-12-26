import {steering} from './reelOrbit'
import {LevelManager as M,cast} from './catalog'
import {equip} from './outfits'
import {dress} from './actors'
import {P,sat,mix,blend,face,E,fit,mount,place,rig,frame,down} from './wreckage'
import {read,makeHUD,clearHUD,hud,summary} from './lastGlass'
import {score} from './lastSound'
import {lastCrew} from './lastCrew'
import {spray} from './geyser'
const S=Math.sin,C=Math.cos,PI=Math.PI
const say=(s,x,d=1.6)=>{s.msg=x;s.flash=s.t+d}
function checkpoint(s,b){Object.assign(s,{stage:'live',age:0,beat:b,aim:false,toggle:false,carry:false,air:null,water:b?1:0,x:b?.7:.08,z:b?-3.65:-1.58,h:b===2?12:0,rams:b===2?2:0,impact:0,ax:.43,ay:.46,heading:b?PI:0,flash:0,danger:'',title:'',goal:'',help:'',view:null});s.say(['tank','climb','rifle'][b])}
export function castOff(p,b=-1){let v=p.voyage,s=p.inquiry={before:v.activeSkinIds,stage:'intro',t:0,age:0,beat:0,props:[],h:0,x:0,z:0,water:0,idx:0,hp:100,breath:1,impact:0,rounds:8,pass:0,final:false,reload:0,tag:-1,fired:10,heading:PI,grab:-10,pace:0,elapsed:0,turn:0,pressure:0,hitCount:0,slide:0,miss:0,passAge:0,swim:i=>P(1.85+i*1.48,.155+.104*S(s.t*2+i),3+i*.25-.66*Math.max(0,s.age-10))}
 v.mode=3;v.hp=100;equip(p,cast[0],cast[0].skins.find(k=>k.id==='brody_default')||cast[0].skins[0]);dress(p,0);p.at=P(0,1,0);p.rotation=[0,PI,0];const add=o=>{let q=spawn(o);s.props.push(q);return q};score(s);fit(s,add);s.actors=lastCrew(p,add);spray(s,add);makeHUD(s,add);if(b<0)s.say('intro');else checkpoint(s,b)}
function leave(p,s,i){let v=p.voyage;s.stop();s.actors.clear();for(let o of s.props)destroy(o);v.activeSkinIds=s.before;p.inquiry=p.caseCam=null;p.rotation=[0,0,0];p.at=[1,211,1.6,266];p.motion.move.vy=0;v.mode=3;dress(p,0);if(i<2)castOff(p,i===0?s.beat:-1);else{M.end(p,s.stage==='win');p.returnDesk=i===2}}
function die(s,reason){s.reason=reason;s.stage='fall';s.idx=0;s.age=0;s.fx('fail');s.fx('splash');s.fall=s.foot;s.impact=1}
function cabin(s,p,dt,I){let {K}=I,m=steering(p,dt),x=s.x,z=s.z,dx=m.right,dz=-m.forward,step=dt*(s.carry?.44:.66),q=s.age%28
 s.water=sat(s.age/112);if(s.water>=1)return die(s,'The cabin went under')
 let clear=(x,z)=>z<=.27&&z>=-4.83&&(z< -3.08?Math.abs(x)<1.25-(Math.max(0,-3.66-z)*.53):z< -1.92?x>.39&&x<.94:Math.abs(x)<.67)
 // Slide along the sill into the open starboard door, never through the console.
 if(s.carry&&dz<-.35&&z< -1.77&&z> -2.14&&Math.abs(dx)<.14)dx=sat((.68-x)*5,-1,1)
 if(clear(x+step*dx,z))x+=step*dx;if(clear(x,z+step*dz))z+=step*dz
 s.walk=Math.hypot(x-s.x,z-s.z)>.0001;if(s.walk){s.heading=face(dx,dz);s.pace+=dt;if(s.pace>.84){s.pace=0;s.fx('water')}}s.x=x;s.z=z
 let near=Math.hypot(x+.19,z-.02)<.91,ready=z< -3.09
 if(!s.carry&&!s.air&&I.use){if(near){s.carry=true;s.grab=s.t;s.fx('pickup');s.say('throw')}else say(s,'Wade to the silver cylinder')}
 s.aim=ready&&s.carry&&I.aim;s.title='01   /   THE SINKING CABIN';s.goal=s.air?'Tank away':!s.carry?near?K[0]+'    Lift tank':'Wade aft to the tank':!ready?'Starboard door   /   Carry to bow':q<18?'Breach in '+Math.ceil(18-q)+' s   •   Face the stern':'Throw into the open jaws'
 s.help=s.carry?ready?`${K[3]}   Aim     ${K[7]}   Line up     ${K[4]}   Throw`:'Follow the diamond through the forward door':K[0]+'   Take tank    /    Dodge clear of the stern'
 s.danger='';if(q>3&&q<8.5){s.danger='STERN BITE   /   GET FORWARD';if(q>7&&!s.snap){s.snap=true;s.fx('lunge');s.impact=.84}if(q>7.6&&z>-.63)return die(s,'Dragged through the stern')}
 else if(q>10&&q<15){s.danger='PORT BITE   /   KEEP RIGHT';if(q>13.6&&!s.port){s.port=true;s.fx('lunge');s.impact=.83}if(q>14&&x<-.08&&z> -2.8)return die(s,'Caught at the port window')}
 if(q<1)s.port=s.snap=false
 if(q>18&&ready)s.danger='JAWS OPEN    '+Math.ceil(28-q)+'s'
 if(s.air&&s.t-s.air.time>=.8){if(s.air.ok){s.fx('wedge');page.moment('Steel between the teeth',10,8);checkpoint(s,1)}else{s.air=null;s.carry=false;s.toggle=false;s.fx('splash');say(s,'Missed   /   Another tank in the cabin',3)}}}
function climb(s,p,dt,I){let {K}=I,hold=I.brace,m=p.walk.move,up=I.climb&&m.forward>.2&&!hold
 s.walk=up;s.aim=false;s.heading=PI;s.title='02   /   CLIMB THE MAST';s.help=`${K[6]} + ${K[5]}   Ascend       ${K[2]}   Grip`;s.goal=hold?'Grip locked   /   Release to climb':s.h<2.65?'Vault onto the wheelhouse':s.h<6?'Cross the stays':'Climb hand over hand';s.danger=''
 if(up){s.h+=dt*(s.h<2.65?.24:s.h<6?.29:.168)*m.forward;let n=Math.floor(s.h/.29);if(n!==s.step){s.step=n;s.fx('step')}}
 if(!s.warning&&s.h>=[3.06,8.25,50][s.rams]){s.warning=5.5;s.fx('crack');s.say('brace')}
 if(s.warning){s.warning-=dt;s.danger='RAM   /   '+s.warning.toFixed(1)+'s';s.goal=hold?'Braced   /   Hold through impact':'Hold '+K[2]+'   •   Brace now';if(s.warning<=0){s.warning=0;s.impact=1;s.fx('ram');if(!hold)return die(s,'Swept off the mast   /   Hold '+K[2]+' at impact');s.fx('brace');s.rams++;say(s,'GRIP HELD    '+s.rams+' / 2');if(s.rams===2)page.moment('Still hanging on',10,8)}}
 if(s.h>=12)checkpoint(s,2)}
// No connection to free-roam damage or ultimate handlers. Only a sighted round
// can lower a pass floor, never below 5. The cylinder is a distinct final hit.
const floors=[70,38,5],needs=[10,11,12]
function rifle(s,dt,I){let {t,pass:w,final}=s,{K}=I;s.aim=I.aim;s.walk=false;s.title=final?'03   /   FINAL BREACH':`03   /   ONE SHOT    •    ${w+1} / 3`;s.danger='';s.goal=final?'Hit the silver tank':s.turn>0?'Bruce dives   /   Reload and breathe':'Shoot Bruce before impact';s.help=`${K[3]}   Aim     ${K[4]}   Fire     ${K[2]}   Steady     ${K[1]}   Reload`
 s.focus=s.aim&&I.brace&&!s.tired;s.breath=sat(s.breath+dt*(s.focus?-.25:.128));if(!s.breath)s.tired=true;if(s.breath>.66)s.tired=false
 if(s.reload>0){s.reload-=dt;if(s.reload<=0){s.rounds=8;s.fx('reload')}}else if(I.alt&&s.rounds<8){s.reload=2.15;s.fx('ping')}
 if(final){s.elapsed+=dt;s.danger='MAST BREAKS   /   '+(Math.max(0,15-s.elapsed)).toFixed(1)+'s';if(!s.spoke){s.spoke=true;s.say('smile')}if(s.elapsed>15){s.fx('ram');s.impact=1;die(s,'The mast shattered')}}
 else if(s.turn>0){s.turn-=dt;if(s.turn<=0){s.passAge=0;s.pressure=0;s.hitCount=0;if(w===2){s.final=true;s.elapsed=0;s.breath=1;s.tired=false}else{s.pass++;s.fx('lunge')}}}
 else{let d=[68,64,60][w];s.passAge+=dt;s.pressure+=dt/d;s.slide=Math.max(0,s.slide-dt);s.goal=s.slide>0?(s.rounds<4?K[1]+'   Reload':'Watch the wake')+'   /   '+Math.ceil(s.slide)+'s':`Hit Bruce    ${s.hitCount} / ${needs[w]}    •    ${Math.ceil((1-s.pressure)*d)}s`;if(s.pressure>.78)s.danger='RAM IN   '+Math.ceil((1-s.pressure)*d)+'s';if(s.pressure>=1){s.fx('ram');die(s,'Bruce broke the mast')}}}
function stalk(s){let {stage,age:u,t,beat:b,pass:w}=s,q=u%28,x=0,y=-.67,z=15,a=0,l=.08,wide=false
 if(stage==='intro'){x=-3.4+S(u);z=23-u*1.21;y=-.86+.18*S(t*2)}
 else if(!b){if(q<10){x=.37*S(t);z=3.16+Math.min(15,Math.abs(7.85-q)*2.3);wide=q>6;l=wide?.22:.02}
 else if(q<18){x=-3.95-Math.abs(q-14.42)*2.49;z=-.48+.6*S(t);a=-PI/2;wide=q>13;l=.3}
 else{let f=E((q-18)/7);x=8.9-.9*f+.21*S(t);z=6.72-7.5*f;l=.38+.11*S(t*1.69);y=.24+.37*S(t*1.69);a=.81;wide=true}}
 else if(b===1){let f=s.warning?E(1-s.warning/5.5):s.impact*.91,r=13-8.6*f;x=S(u*.19)*r;z=1.4+C(u*.19)*r;a=u*.19+PI/2*(1-f);y=-.75+.52*f}
 else if(s.final){let f=s.elapsed/15;x=1.44*(1-f)*S(f*5);z=26-14*E(f*1.24);l=.29+.34*f;y=.01+.67*f+.15*S(6*f);wide=true}
 else{let k=s.pressure,r=32-20*k,angle=(w===1?-1:1)*(.21+.022*w)*S(s.passAge*(.19+.046*w)+w+.8);x=r*S(angle);z=3+r*C(angle);a=angle;y=-.12+.21*S(t*1.69);l=.22+.08*S(t*.83);if(s.slide>0)y-=3.9*S(PI*s.slide/7.8);if(s.turn>0){let f=1-s.turn/6;y-=4.8*S(f*PI);x*=1-f;z=mix(z,34,f);a+=2*PI*f}}
 s.shark=P(x,y,z);s.lift=l;s.wide=wide;s.yaw=a}
function sight(p,s,I,dt){let {t,beat:b,final,aim}=s,ratio=canvas.width/canvas.height,pt=s.project(s.mouth),fish=s.project(s.shark),f=final?1:.66,xx=mix(fish.x,pt.x,f),yy=mix(fish.y,pt.y,f)
 if(!b){xx=pt.x;yy=pt.y}
 if(aim){let gain=I.brace?.29:.54;s.ax=sat(s.ax+(I.dx*gain+I.ax*dt*.28)/ratio,.035,.965);s.ay=sat(s.ay+I.dy*gain+I.ay*dt*.28,.1,.93)}
 let sway=b?(s.focus?.0035:final?.016:.026):.005;s.ux=s.ax+sway*S(t*1.68)/ratio;s.uy=s.ay+sway*C(t*2.18);let dx=(s.ux-xx)*ratio,dy=s.uy-yy
 let rx=Math.max(final?.024:.041,pt.scale*(final?.59:b?1.38:.97)),ry=Math.max(final?.016:.042,pt.scale*(final?.235:b?1.12:1.05))
 s.target={x:xx,y:yy,rx,ry};s.onTarget=(dx/rx)**2+(dy/ry)**2<=1&&(b?s.turn<=0&&s.slide<=0:s.age%28>=18)
 let angle=s.cam.r[1]-Math.atan(2*(s.ux-.5)*ratio*Math.tan(s.cam.f/2));if(aim||b){s.heading=angle;s.tilt=s.cam.r[0]-Math.atan(2*(s.uy-.5)*Math.tan(s.cam.f/2))}
 if(!aim)return
 if(!b){if((I.shot||I.alt)&&s.carry&&!s.air){s.air={time:t,ok:s.onTarget,from:s.A(s.x,1.29,s.z),to:P(5-dx*10,0,3-dy*9)};s.fx('throw');s.toggle=false}return}
 if(!I.shot||s.reload>0||s.fired<.41||!s.rounds)return
 s.fired=0;s.rounds--;s.fx('shot');s.origin=P(s.foot[1],s.foot[2]+1.43,s.foot[3]+.42);s.hit=s.onTarget?s.mouth:P(s.mouth[1]-dx/pt.scale,0,s.mouth[3]-dy/pt.scale)
 if(!s.rounds){s.reload=2.15;s.fx('ping')}
 if(!s.onTarget){s.fx('splash');return}
 s.tag=t;s.fx('hit');if(final){s.blast=s.mouth;s.hp=0;s.stage='out';s.age=0;s.depth=s.y;s.dip=s.pitch;s.focus=s.aim=false;s.fx('boom');page.moment('One shot • Amity is safe',10,18);return}
 let w=s.pass;s.hitCount++;let top=w?floors[w-1]:100;s.hp=mix(top,floors[w],s.hitCount/needs[w]);s.pressure=Math.max(0,s.pressure-.028)
 if(s.hitCount>=needs[w]){s.turn=6;if(w===2)s.say('blow');s.fx('splash');say(s,'PASS REPELLED    '+(w+1)+' / 3',2.6)}else if(s.hitCount%2===0){s.slide=7.8;s.fx('splash')}}
function actors(p,s,dt){let {t,age:u,stage:g,beat:b,foot:a}=s,phase=0,action='wade'
 if(g==='intro'){action=u<6?'scramble':u<8?'grab':'wade';phase=sat((u-6)/2);s.walk=u<6}
 else if(g==='out'){if(u>4.8){action='swim';s.heading=0;let q=s.swim(0),m=s.swim(1);a=P(q[1],q[2]-.846,q[3]+.75);place(s.actors.matt,P(m[1],m[2]-.032-2*(1-E((u-6.1)/1.86)),m[3]+.74),[0,0,0])}else action='perch'}
 else if(!b){if(s.air){action='throw';phase=(t-s.air.time)/.8}else if(t-s.grab<.71){action='grab';phase=(t-s.grab)/.71}else if(s.carry)action='carry'}
 else if(b===1){action=s.grip?'brace':'climb';phase=s.h}
 else{action=s.reload>0?'reload':s.aim?'rifle':'perch';phase=s.reload>0?1-s.reload/2.15:sat(s.fired)}
 if(action!=='swim')place(s.actors.matt,down);let ladder=action==='climb'||action==='brace',wet=action==='swim',e=ladder?.91:0
 p.at=P(a[1]-e*S(s.roll),a[2]+(ladder?.91*C(s.pitch):.93),a[3]+e*S(s.pitch));p.rotation=[0,s.heading,0];p.motion.move.vy=0
 s.actors.animate({action,phase,walk:s.walk,heading:s.heading,tilt:s.tilt||0,pitch:wet?.23:ladder?-s.pitch:0,roll:ladder?-s.roll:0,t,dt})}
export function finale(p,dt,key){let s=p.inquiry,v=p.voyage;clearHUD(s)
 if(v.mode===4){if(key===0){v.mode=3;s.mute(false);s.view=null}else if(key===1||key===2)leave(p,s,key);return}
 if(s.stage==='fall'){
 s.age+=dt;let a=s.fall,k=E(s.age/.97);p.at=P(a[1]+k*1.83,mix(a[2]+.92,-1.3,k),a[3]+k*2);s.actors.animate({action:'scramble',phase:k,walk:false,heading:PI,pitch:-1.5*k,roll:k,t:s.t+s.age,dt});s.stays.rotation.z+=dt*(s.beat===2?.67:.09);s.cam.r[2]=.1*S(s.age*18)*(1-k);s.cam.r[0]-=dt*.26;p.caseCam=s.cam;if(k>=1){s.stage='fail';s.mix(1)}return}
 if(s.stage==='fail'||s.stage==='win'){let i=summary(s,v);if(i>=0)leave(p,s,i);return}
 let I=read(s,p);if(I.pause){v.mode=4;s.mute(true);return}
 s.t+=dt;s.age+=dt;s.fired+=dt;s.impact=Math.max(0,s.impact-dt*.82);let u=s.age;s.grip=I.brace
 if(s.stage==='intro'){s.x=.08;s.z=mix(.26,-1.58,E((u-2)/4.6));if(u>=14||I.use||v.ok.pressed)checkpoint(s,0)}
 else if(s.stage==='out'){if(u>8&&!s.reunion){s.reunion=true;s.say('reunion')}if(u>12&&!s.home){s.home=true;s.say('shore')}if(u>18||I.use||v.ok.pressed){s.stage='win';M.complete(p);s.fx('win');s.mix(1);return}}
 else if(!s.beat)cabin(s,p,dt,I);else if(s.beat===1)climb(s,p,dt,I);else rifle(s,dt,I)
 if(s.stage==='fall')return
 stalk(s);mount(s);s.foot=s.beat?rig(s):s.A(s.x,.02,s.z);frame(s);p.caseCam=s.cam
 if(s.stage==='live'&&s.beat!==1)sight(p,s,I,dt)
 actors(p,s,dt);s.spray(dt);s.mix(dt);hud(s,v,I)}
