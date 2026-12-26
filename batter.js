import {calls,sounds} from './huntCalls'
import {sound} from './heroMix'
export const sat=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),S=Math.sin,C=Math.cos
export const play=(i,g=.65)=>sound(sounds[i],null,{gain:g})
export function speak(s,i,force=false){if(s.voice?.playing&&!force)return;s.voice?.stop(.08);s.voice=sound(calls[i][1],null,{group:'voice'});s.words=calls[i][0];s.until=s.t+Math.max(3.3,s.words.length*.082);if(i===0)s.until=s.t+5.9}
const note=(s,x,d=1.65)=>{s.note=x;s.flash=s.t+d}
export const zones=[[0,1.72,'Engine hatch'],[-1.46,3.09,'Port timber'],[1.42,4.63,'Starboard transom']]
function burn(s,i){s.fires[i]=1}
function pin(s,q){s.pin={name:q?'Quint':'Hooper',x:q?-.94:1.38,z:q?3.88:2.83,left:q?39:47,haul:0,cut:0}}
function ram(s,power=1){s.impact=1;s.integrity-=power;s.slam=s.t;play(9,.84);play(3,.67)}
// Bruce never enters the free-roam damage pipeline. In this hunt ultimate damage
// is completely disabled (0 <= 5%); only witnessed flares/rounds may advance a pass.
function resetPass(s){Object.assign(s,{elapsed:0,charge:0,stagger:0,scared:false,volley:0,attacking:false,stunned:0,marks:0,harpooned:false,threat:false,peel:0,announced:false})}
export function begin(s,b){Object.assign(s,{beat:b,stage:'deck',age:0,wave:0,held:0,radio:0,broken:b===2,done:false,visited:false,flared:false,burst:0,tracking:false})
 resetPass(s);speak(s,[2,4,9][b],true);if(b===2){burn(s,0);ram(s,0);s.crack=true}}
function fail(s,reason){s.stage='fail';s.reason=reason;s.idx=0;s.voice?.stop(.15);for(let a of s.beds)a.gain=0}
function driveOff(s){s.peel=s.t;s.attacking=false;s.charge=0;s.stagger=100;s.done=true;s.tracking=false;s.turned=[s.sx,s.sy,s.sz,s.yaw];note(s,'BRUCE REPELLED',2);play(3);if(!s.beat&&s.wave===0)speak(s,18);if(!s.flares)s.reloadAt=s.t+2.3;if(s.beat===2&&s.wave===2)page.moment('Right down his throat',10,9)}
function easeExit(u){return sat(u/1.65)}
export function patrol(s,dt){let {beat:b,wave:w,t}=s,closing=s.stage==='out',final=b===2&&w===2,side=b===2?[-1,1,0][w]:0;
 s.side=side<0?'PORT':side>0?'STARBOARD':'ASTERN';s.final=final
 // Each approach crosses behind the transom. The last seconds bring the head up.
 let duration=s.repeat?12:[39,42,40][b]+w*2,driving=s.stage==='deck'&&(!b||b===1&&s.assault||b===2)&&!s.done
 if(driving)s.elapsed+=dt
 let timeLeft=duration-s.elapsed;s.warning=Math.max(0,Math.ceil(timeLeft));let arc=side*1.52+Math.min(1,timeLeft/Math.max(duration,1))*Math.PI*1.74*(w===1?-1:1)
 if(!driving)arc=t*.25
 let a=driving?arc:Math.sin(t*.36)*1.13,r=18+4*S(.25*t),x=r*S(a),z=3+r*C(a),h=-.54+.26*S(t*1.9),yaw=a+Math.PI*.5*(w===1?-1:1),mouth=false
 if(s.stage==='intro'){x=-2.4+S(t)*1.2;z=15+.44*t;h=-1.42-.26*S(t);yaw=.18}
 if(driving){if(b===0&&w===0&&s.elapsed>6&&!s.spark){burn(s,0);s.spark=true;speak(s,3)}
 if(b===2&&!s.threat&&s.elapsed>6){s.threat=true;if(!w){s.chair=true;ram(s,4);pin(s,true);speak(s,11,true)}else burn(s,w)}
 if(timeLeft<9&&!s.announced){s.announced=true;play(3,.43);if(b===2)speak(s,[10,12,13][w]);else if(!w&&!b)speak(s,17)}
 if(timeLeft<6)yaw=a+sat(timeLeft/6)*Math.PI*.5*(w===1?-1:1)
 if(timeLeft<=0){if(!s.attacking){s.attacking=true;s.window=(final?15:b===2?12:11)+s.marks*.8;s.charge=s.window;play(3)}
 if(s.stunned>t)s.charge=Math.max(s.charge,4.4);else s.charge-=dt
 let f=sat(1-s.charge/s.window);x=side?(5.15+14*(1-f))*side:1.9*S(f*6)*(1-f);z=side?3.44+1.2*S(f*4):8.12+13*(1-f);h=-.32+1.55*f**4+(final?.61:0)*Math.min(1,f*4)+.17*S(t*3);yaw=side*Math.PI/2;mouth=final||f>.65
 }}
 if(closing){let f=easeExit(s.age);x=6.9*S(s.age*.38);z=10.8+3.1*C(s.age*.38);yaw=-1.57-s.age*.38;h=-.69-.9*(1-f)+.16*S(t);mouth=false}
 else if(s.done){let d=t-s.peel,f=sat(d/5),[X,Y,Z,A]=s.turned;x=X+S(f*2.45)*6;z=Z+f*8;h=Y-3.4*S(Math.PI*f)-f*.6;yaw=A+f*3.2;if(d>5){x=X+S(2.45)*6+S((d-5)*.28)*9;z=Z+8+(d-5)*.54;h=-1.1+.35*S(t);yaw=-1.94}}
 Object.assign(s,{sx:x,sy:h,sz:z,yaw,mouth})}
export function survival(p,s,dt,I){let {beat:b,wave:w,t,age:u}=s,K=I.labels,dist=(x,z)=>Math.hypot(x-s.x,z-s.z),left=dist(-1,-.72),right=dist(1,-1.28),inside=s.z<.54&&s.z> -2.6&&Math.abs(s.x)<1.02,locker=inside&&left<1.27,radio=inside&&right<1.26&&b===1&&!s.radio,close=s.pin&&dist(s.pin.x,s.pin.z)<1.52
 const location=i=>zones[i],hot=[0,1,2].filter(i=>s.fires[i]>0).sort((a,b)=>dist(...location(a))-dist(...location(b))),fire=hot[0],ext=fire!==undefined&&dist(...location(fire))<1.65&&s.z>.56
 if(s.z<=1.08)s.tracking=false;let aim=I.aim&&s.z>1.08,goal='',hint='',point=null,context='',busy=false,action='idle',phase=0
 s.impact=Math.max(0,s.impact-dt*1.6);s.nearFire=ext;s.gas=-1;s.integrity-=dt*hot.length*(b===1?.59:.46)
 if(t>s.reloadAt){s.reloadAt=0;if(!s.flares)speak(s,16);delete s.reloadAt}
 if(I.swap){s.gun=1-s.gun;play(10,.37)}
 if(I.use&&radio&&(!locker||right<=left)){s.radio=t;speak(s,5,true);s.tracking=false}
 else if(I.use&&locker){s.flares=2;s.rounds=12;s.visited=true;play(10);note(s,'+   FULL AMMO')}
 if(b===1&&s.radio){let d=t-s.radio;if(d<2.9){action='radio';phase=d/3}if(d>=3.7&&!s.angry){s.angry=true;speak(s,6,true)}if(d>=6.25&&!s.broken){s.broken=true;play(4,1);s.impact=.47;s.smash=t;page.moment('Quint cut the line to shore',10,8)}if(d>10&&!s.assault){s.assault=true;ram(s,6);s.crack=true;pin(s,false);burn(s,1);burn(s,2);speak(s,7,true)}if(d>15&&!s.trapped){s.trapped=true;if(s.pin)speak(s,8)}}
 if(s.pin){let q=s.pin;q.left-=dt;if(q.left<=0)return fail(s,q.name+' lost at sea')
 if(close&&I.cut){s.chop=t;play(11);q.cut++}if(close&&I.hold){q.haul+=dt;phase=q.haul/4;action='rescue';busy=true}
 if(s.chop>t-.46){action='hack';phase=(t-s.chop)/.46;busy=true}
 if(q.haul>=4||q.cut>=4){s.pin=null;note(s,q.name.toUpperCase()+'   /   SAFE');speak(s,19);page.moment('Cut '+q.name+' loose',10,8)}}
 if(I.brace&&!busy){busy=true;action='brace';if(ext){action='co2';s.gas=fire;s.fires[fire]=Math.max(0,s.fires[fire]-dt/(fire?5.6:7));if(!s.fires[fire])note(s,'FIRE OUT')}}
 s.aiming=aim&&!busy;s.inRange=s.attacking&&!s.done
 if(s.aiming){action=s.gun?'rifle':'flare';phase=sat((t-s.shot)/.42)}
 if(I.shot&&!aim)note(s,s.z<1.08?'Move aft to shoot':'Hold '+K[3]+' to aim')
 if(s.aiming&&(I.shot||s.gun&&I.fire)&&t-s.shot>(s.gun?.49:.82)){
 if(!(s.gun?s.rounds:s.flares)){if(I.shot){note(s,'Empty   /   Cabin locker');speak(s,16)}}
 else{phase=0;s.shot=t;s.projectile=s.gun;s.tracer=[s.sx-S(s.yaw)*2.8,s.sy+.2,s.sz-C(s.yaw)*2.8];play(s.gun?6:5);if(s.gun)s.rounds--;else s.flares--
 if(s.inRange){s.tagged=t+.19
 if(!s.gun){s.scared=true;s.stunned=t+6;s.stagger=Math.max(s.stagger,60);if(!s.final)driveOff(s);else{note(s,'BLINDED   /   RIFLE × 4');s.gun=1}}
 else if(s.final&&s.scared){s.volley++;s.stagger=60+s.volley*10;if(s.volley>=4)driveOff(s)}
 else if(b===2&&!s.final){s.stagger=Math.min(100,s.stagger+14);if(s.stagger>=100)driveOff(s)}
 else{s.stagger=Math.min(55,s.stagger+11);note(s,'STAGGER   /   FLARE TO REPEL',.72)}}
 else if(!s.done&&s.gun&&s.marks<4&&(!b||b===2||s.assault)){s.marks++;s.stagger=s.marks*10;s.tagged=t+.15;note(s,'STAGGER   +   0.8s',.75)}else if(!s.done&&!s.gun)note(s,'Wait for the charge')
 }}
 if(s.attacking&&s.charge<=0&&!s.done){if(!I.brace&&(s.final&&s.z>3.4||s.z>4.65||w<2&&b===2&&s.x*(w?-1:1)<-1.48))return fail(s,'Swept overboard');ram(s,I.brace?12:22);burn(s,w%2+1);s.repeat=true;resetPass(s);note(s,'HULL HIT   /   '+(I.brace?'BRACED':'GET CLEAR'))}
 if(s.integrity<=0)return fail(s,'Orca foundered')
 if(s.done&&t-s.peel>4&&!hot.length&&!s.pin){if(!b&&w===1&&!s.visited){}else if(!b&&w===1){begin(s,1);s.assault=false;s.repeat=false}
 else if(b===1){begin(s,2);s.repeat=false}
 else if(s.final){s.stage='out';s.age=0;speak(s,14,true);s.tracking=false;return}
 else{s.wave++;resetPass(s);s.done=false;s.repeat=false}}
 const target=s.attacking,empty=s.flares===0&&(!b||b===1||s.final&&!s.scared)||!s.rounds&&s.final&&s.scared||!s.rounds&&!s.flares,need=empty&&!s.done||!b&&s.done&&w===1&&!s.visited
 if(need&&!s.pin&&!hot.length){goal='Cabin locker   /   Restock '+K[0];point=[-1,-.72,1]}
 else if(s.pin&&!target){goal='Free '+s.pin.name+'   /   Hold '+K[0]+' or '+K[1]+' × '+(4-s.pin.cut);point=[s.pin.x,s.pin.z,1];if(s.pin.haul)goal+='   '+Math.floor(s.pin.haul*25)+'%'}
 else if(hot.length&&(!target||s.gas!==-1)){goal=zones[fire][2]+'   /   Hold '+K[2]+'   '+Math.ceil(s.fires[fire]*100)+'%';point=zones[fire]}
 else if(b===1&&!s.assault){goal=!s.radio?'Cabin VHF   /   Call for help   '+K[0]:s.broken?'Radio destroyed   /   Get aft':'Mayday   /   Coast Guard';if(!s.radio)point=[1,-1.28,1]}
 else if(s.done)goal='Pass repelled   /   Check the deck'
 else if(target){let rifle=s.final&&s.scared;goal=(s.z<1.08?'Move aft':rifle?'Rifle into jaws   '+s.volley+'/4':s.gun&&b===2&&!s.final?'Rifle barrage':'Flare the fin')+'   /   '+(s.gun&&!rifle&&(b<2||s.final)?K[5]+'   Swap':K[3]+' + '+K[4])}
 else {goal=(b===1?'Guard the transom':b===2?'Wave '+(s.wave+1)+'/3   •   '+s.side:'Flare passes   '+s.wave+'/2')+'   /   '+s.warning+'s';hint=s.marks<4?`${K[5]}   Rifle     •     ${K[3]} + ${K[4]}   Stagger to slow the charge`:`${K[5]}   Swap    •    Save flares for the charge`}
 if(locker||radio){context=radio&&(!locker||right<=left)?'Radio':'Refill';hint=K[0]+'   '+context+'   /   '+(context==='Radio'?'Coast Guard':'2 flares   •   12 rounds')}
 if(close&&s.pin)context='Haul';if(s.gas!==-1)point=zones[fire];if(I.aim&&s.z<=1.08)hint='Return aft to aim'
 Object.assign(s,{context,action,phase,goal,hint,point})}
