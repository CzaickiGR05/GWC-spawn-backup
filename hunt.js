import {steering} from './reelOrbit'
import {LevelManager as M,cast} from './catalog'
import {dress} from './actors'
import {equip} from './outfits'
import {sounds} from './huntCalls'
import {sound} from './heroMix'
import {crew} from './huntCrew'
import {hud,createGlass,blank,result,controls} from './huntGlass'
import {play,speak,patrol,survival,begin,sat,S,C,zones} from './batter'
import {squall,setup,P,face} from './squall'
const ease=a=>sat(a)**2*(3-2*sat(a)),mix=(a,b,f)=>a+(b-a)*f
export function launchHunt(p,retry=-1){let v=p.voyage,s=p.inquiry={stage:'intro',beat:0,wave:0,t:0,age:0,props:[],before:v.activeSkinIds,x:.48,z:2.87,heading:0,qx:0,qz:-1.75,mx:1.4,mz:3.6,impact:0,integrity:100,flares:2,rounds:12,gun:0,shot:-20,spearAt:-20,smash:-20,slam:-20,chop:-20,idx:0,gas:-1,fires:[0,0,0],stagger:0,charge:0,action:'idle',beds:[0,1,2,7,12].map(i=>sound(sounds[i],null,{loop:true,gain:0,group:i===2?'music':'sfx'}))};v.mode=3;v.hp=100;equip(p,cast[0],cast[0].skins.find(k=>k.id==='brody_default')||cast[0].skins[0]);dress(p,0);p.at=P(s.x,2.04,s.z);p.rotation=[0,0,0];let add=o=>{let a=spawn(o);s.props.push(a);return a};setup(s,add);s.actors=crew(p,add);createGlass(s,add);if(retry>=0)begin(s,retry);else speak(s,0)}
function leave(p,s,i){let v=p.voyage;for(let a of [...s.beds,s.voice])a?.stop(.1);for(let o of s.props)destroy(o);p.performer?.leaveHunt?.();v.activeSkinIds=s.before;p.inquiry=p.caseCam=null;p.rotation=[0,0,0];p.at=[1,211,1.6,266];p.motion.move.vy=0;v.mode=3;dress(p,0);if(i<2)launchHunt(p,i===0?s.beat:-1);else{M.end(p,s.stage==='win');p.returnDesk=i===2}}
function move(p,s,dt,I){let m=steering(p,dt),a=m.right,b=-m.forward,f=dt*(I.aim?1.98:5),x=s.x,z=s.z
 function clear(x,z){if(z>5.17||z< -5.69||Math.abs(x)>1.68-Math.max(0,-2.82-z)*.49)return false
 if(z>=-.02&&z<.79&&Math.abs(x)>.53&&Math.abs(x)<1.37)return false
 if(z<=.11&&z> -2.99&&Math.abs(x)<1.38&&(z< -1.52?(x<.45||x>.88):Math.abs(x)>.53))return false
 if(Math.hypot(x+(s.chair?.84:0),z-3.97)<.57)return false;return true}
 if(clear(x+a*f,z))x+=a*f;if(clear(x,z+b*f))z+=b*f;s.walk=Math.hypot(x-s.x,z-s.z)>.0001;if(s.walk)s.heading=face(a,b);s.x=x;s.z=z}
function stageCrew(p,s,at,dt){let {actors:A,t,age:u,beat:b,x,z}=s,out=s.stage==='out',intro=s.stage==='intro',rush=b===1&&s.radio&&!s.assault,bat=rush&&(t-s.radio>2.3),pin=s.pin,qpin=pin?.name==='Quint',mpin=pin&&!qpin
 function steer(k,X,Z,velocity){let x=s[k+'x'],z=s[k+'z'];if(k==='q'&&x<-.51&&z>1.1&&Z<.9){X=0;Z=1.1}if(k==='q'&&z<.8&&Z>1){X=0;Z=1.14}let d=Math.hypot(X-x,Z-z),f=sat(velocity*dt/Math.max(.001,d));s[k+'x']=mix(x,X,f);s[k+'z']=mix(z,Z,f);return d>.1}
 let wheel=intro||!b&&s.elapsed<11||!b&&s.done,aiming=!bat&&!wheel&&!out&&!qpin,active=aiming&&s.elapsed>14&&s.elapsed<18
 let Q=steer('q',qpin?pin.x:bat?-.12:wheel?0:out?-.25:-1.16,qpin?pin.z:bat?-.67:wheel?-1.75:out?4.86:3.23,qpin?6:bat?3:1.58),T=steer('m',mpin?pin.x:out?-.62:1.4,mpin?pin.z:out?2.68:intro?3.8:3.31+1.25*S(.48*t),mpin?6:out?2.2:1.48)
 if(out&&s.mx>.05&&s.mz>3.2)s.mz=3.1
 let heading=face(s.sx-s.qx,s.sz-s.qz);A.quint.at=at(s.qx,s.qz,1);A.quint.rotation=[0,bat?face(.96-s.qx,-1.17-s.qz):wheel?0:Q?Math.PI:heading,0];A.matt.at=at(s.mx,s.mz,1);A.matt.rotation=[0,mpin?1.53:out?1.82:intro?-.24:face(s.sx-s.mx,s.sz-s.mz),0]
 if(active&&!s.harpooned&&s.elapsed>16){s.harpooned=true;play(8);s.spearAt=t;s.spearFrom=at(s.qx,s.qz,1.44);s.spearTo=P(s.sx,s.sy,s.sz)}
 let action=out||intro?'brace':s.action,tilt=0
 if(s.aiming&&!out){s.heading=face(s.sx-x,s.sz-z);tilt=Math.atan2(s.sy-s.y-1.19,Math.hypot(s.sx-x,s.sz-z))}else if(s.gas!==-1)s.heading=face(zones[s.gas][0]-x,zones[s.gas][1]-z);else if(action==='radio')s.heading=face(.91-x,-1.19-z);else if((action==='rescue'||action==='hack')&&pin)s.heading=face(pin.x-x,pin.z-z)
 p.rotation.y=s.heading;p.at=at(x,z,.948);p.motion.move.vy=0
 A.animate({action,phase:s.phase,tilt,walk:s.walk&&!out},{action:qpin?'pinned':bat?'bat':wheel?'wheel':active?'harpoon':s.impact>.4?'brace':'idle',phase:bat?sat((t-s.radio-5.6)):sat((s.elapsed-16)*3),tilt:-.12,walk:Q},{action:mpin?'pinned':out?'cage':s.impact>.4?'brace':'line',walk:T},t,dt)}
function camera(p,s){let {age:u,t,x,z,roll,y}=s,tall=canvas.width<canvas.height,shake=s.impact*.08+.027*sat(1-(t-s.shot)*8)
 function shot(a,h,b,X,H,Z,f){let pitch=Math.atan2(H-h,Math.hypot(X-a,Z-b)),yaw=face(X-a,Z-b);p.caseCam={at:P(a,h,b),r:[pitch+shake*S(41*t),yaw,roll*.34+shake*C(t*24)],f};s.target=null
 if(s.point){let dx=s.point[0]-a,dz=s.point[1]-b,dy=y+(s.point[2]===1?1:.67)-h,d=-dx*S(yaw)-dz*C(yaw),u=dx*C(yaw)-dz*S(yaw),v=dy*C(pitch)-d*S(pitch),D=Math.max(.01,d*C(pitch)+dy*S(pitch))*Math.tan(f/2);s.target=[sat(50+u/D*50*canvas.height/canvas.width,7,93),sat(50-v/D*50,22,84)]}}
 let camZ=z+4.88,camY=y+4.27,lookZ=z-.85,lookY=y+.74
 if(s.stage==='intro'){
 if(u<4.55)return shot(12-u,5.73-u*.41,15,0,1.75,3.24,tall?1.64:1.03)
 if(u<7.3)return shot(-.55,y+1.69,-2.28,.01,y+1.47,-1.71,tall?1.35:1.07)
 if(u<10.6)return shot(2.26,y+1.6,2.22,1.36,y+1.32,3.79,.91)
 let f=ease((u-10.6)/3.4);return shot(mix(-.22,x*.62,f),mix(y+1.7,camY,f),mix(4.36,camZ,f),x*.7,mix(y+1.32,lookY,f),lookZ,mix(.95,1.16,f))}
 if(s.stage==='out'){if(u<4.5)return shot(10+u,3.8,16,s.sx*.48,1.04,8.2,tall?1.61:1.19);if(u<9.3)return shot(-3.35,y+1.71,5.8,-.81,y+1.08,3.29,1.11);return shot(1.95,3.13,2.32,-3.05,1.21,7.04,tall?1.58:1.12)}
 if(s.aiming){let a=s.heading,d=Math.min(1.85,Math.max(.34,z-1)),x1=x+d*S(a)+.55*C(a),z1=z+d*C(a)-.55*S(a),l=s.mouth?2.84:1.48;return shot(x1,y+1.84,z1,s.sx-l*S(s.yaw),Math.max(.42,s.sy+.21),s.sz-l*C(s.yaw),s.mouth?1.02:.84)}
 let cabin=ease((1.9-z)/1.63),vhf=s.radio&&t-s.radio<9&&z<.71&&Math.abs(x)<1?1:0
 shot(x*.62-vhf*.87,camY+cabin*.32-vhf*1.84,camZ-cabin*2.13+vhf*.36,x*.7+vhf*.37,lookY+vhf*.38,lookZ+cabin*.67,tall?1.42:1.16)}
export function hunt(p,dt,key){let s=p.inquiry,v=p.voyage;blank(s)
 if(v.mode===4){if(key===0){v.mode=3;if(s.voice)s.voice.gain=s.voiceGain??.63}else if(key===1||key===2)leave(p,s,key);return}
 if(s.stage==='win'||s.stage==='fail'){let i=result(s,v);if(i>=0)leave(p,s,i);return}
 let I=controls(s,v);if(I.pause){v.mode=4;for(let a of s.beds)a.gain=0;if(s.voice){s.voiceGain=s.voice.gain;s.voice.gain=0}return}
 let t=s.t+=dt,u=s.age+=dt,intro=s.stage==='intro',out=s.stage==='out',dt2=s.beat===2?1.36:1
 if(intro||out){if(intro&&u>6&&!s.yell){s.yell=true;speak(s,1,true)}if(out&&u>6&&!s.last){s.last=true;speak(s,15,true)}
 if(out){s.heading=Math.PI;s.x=mix(s.x,1.32,dt*2.6);s.z=mix(s.z,3.47,dt*2.6);s.aiming=false;s.point=null}
 if(u>=14||I.use||v.ok.pressed){if(intro){begin(s,0);return}else{s.stage='win';M.complete(p);s.voice?.stop(.1);for(let a of s.beds)a.gain=0;return}}}else move(p,s,dt,I)
 patrol(s,dt);if(!intro&&!out)survival(p,s,dt,I);if(s.stage==='fail')return
 s.pitch=.041*dt2*S(1.86*t)+.019*C(t*3)+s.impact*.09+(out?.111*ease(u/3):s.crack?.026:0);s.roll=.052*dt2*C(1.52*t)+s.impact*.12*S(t*15);s.y=1.05+.13*S(t*2.06)-(out?.19:0);let at=(x,z,h=0)=>P(x,s.y+s.roll*x-s.pitch*z+h,z)
 stageCrew(p,s,at,dt);squall(s,at,dt);camera(p,s);hud(s,v,I)
 let duck=s.voice?.playing?.49:1;[s.beat===2?0:.22,s.fires.some(a=>a>0)?.28:0,out?.11:s.attacking?.45:.18+.05*s.beat,s.gas!==-1?.33:0,.27].forEach((g,i)=>s.beds[i].gain=g*duck)}
