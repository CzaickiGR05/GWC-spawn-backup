import {hasRead} from './readActive'
import {cheer,handsUp} from './airtime'
import {delivery} from './delivery'
import {banner} from './banner'
import {equipped} from './outfits'
import {sound,effort,speaking} from './heroMix'
import {raycast} from 'lib/ray'
const {sin,cos,PI,max,min,hypot}=Math
export function green(at,yaw,skin){let o=spawn({at,rotation:[0,yaw,0],passable:true,fitting:true});o.cut=skin?.visualOverride?.gammaCut||0;o.bits=[];pose(o,{});return o}
function pose(o,j){let n=0,t=time.now,u=j.ult>t,w=j.walk||0,run=j.drive||0,lag=run*cos(j.phase||0),twist=.22*w-.07*lag,a=j.air||0,em=j.em>t?j.sign:-1,cl=j.cling>t,grip=cl?sin(j.pull||0):0,h=j.swing>t?sin((j.swing-t)*PI/j.duration):0,b=j.aim>t?min(1,(j.aim-t)*4):0,c=j.clap>t?sin((j.clap-t)*PI/.7):0,sm=j.diving?.04+.89*min(1,max(0,(t-j.dropStart-.09)*6)):j.smashPose>t?max(.02,min(1,(j.smashPose-t)*4)):u?sin((j.ult-t)*PI/.7)**2:j.combo?h:0,d=max(sm,j.load||0,j.land>t?sin((j.land-t)*PI/.33):0),lean=cl?-.08:-.11-.63*d-.26*a-.24*run+.052*lag*w
let act=j.smart?em:-1,age=t-j.spoke,mix=act<0?0:min(1,age*3,(j.em-t)*3),laugh=act===3?mix*sin(age*14)*Math.exp(-age*.52):0
if(act>=0){em=-1;lean+=.12*laugh;twist+=mix*(act===2?.21:act===4?.24*sin(age*2):0)}
function part(p,k,x,y,z,r=0,f=0,g=0){let l=o.bits[n++];if(!l){l=spawn({gammaBody:k,at:[p,x,y,z],rotation:[r,f,g],passable:true});o.bits.push(l)}l.at=[p,x,y,z];l.rotation=[r,f,g];l.gammaBody=k+(u?32:0)+64*(o.cut||0);return l}
let body=part(o,0,.048*lag,1.16-.37*d-.104*lag*lag+.028*w*w+.01*sin(t*3),0,lean,twist+(j.combo===0?-h:0),-.081*lag+.06*laugh);let head=part(body,1,0,1.116,-.284,-lean+(em===1||u?.55:em===3?.19*sin(t*16):0),em===2?.31:-twist*.8)
if(act>=0){head.rotation.x+=mix*(act===2?-.24:act===1?.12*cos(age*5):.07)+.19*laugh;head.rotation.z=mix*(act===2?-.23:act===4?.19*sin(age*2):.07)}
for(let i of [0,1]){let s=i*2-1,flex=em===1||em===4,fold=em===2||em===0&&i,arm=part(body,2+i,.542*s,.79+.05*sin(t*3),0,cl?2.14+.52*s*grip:flex?.6:fold?1.13+(em===0?.56*max(0,1-Math.abs(j.em-t-3.07)*4):0):c?1.56*c:sm?2.97-2.55*sm:i&&b?2.56*b:i&&h?1.85*h:-.32-.92*w*s+.19*lag*s+.17*run-.49*a,fold?s*.44:c?s*.56*c:i?h*.8:0,s*(flex?1.79:c?1.46*(1-c):.39+.29*a));let hand=part(arm,4+i,0,-.46,0,cl?.39-.19*s*grip:flex?1.64:fold?.6:.49+.42*run-.36*w*s-.14*lag*s,0,fold?-s*1.5:0);if(act>=0){let target=act===0&&!i?[1.94,-.84,1.13,.8+.39*sin(age*9),14]:act===1?[.75+.08*cos(age*5),s*.33,1.29,-s*.48,16+i]:act===2&&!i?[-.15,-2.98,-.19+.18*sin(age*9),-2.09+.09*cos(age*9)]:act===4?[.34*sin(age*2+s),s*(.73+.32*cos(age*2+s)),.47,0]:[.11+.11*laugh,s*.37,.52,-s*.19];let [ax,az,hx,hz,k]=target;arm.rotation=[-.32+(ax+.32)*mix,0,.39*s+(az-.39*s)*mix];hand.rotation=[.49+(hx-.49)*mix,0,hz*mix];arm.at.y=.79+mix*(act===4?.09*sin(age*3+s):.04*laugh);if(k&&mix>.4)hand.gammaBody=k+64*o.cut}
if(i){let rock=part(hand,12,0,-.6,0),size=j.pending?1:.001;rock.size=[size,size,size]}
let leg=part(body,6+i,.202*s,0,0,cl?1.1-.52*s*grip:.22-lean+.79*w*s+.24*run+.34*d+a*(.44+.58*s),-twist*1.46,.19*s+.075*lag),shin=part(leg,8+i,0,-.55,0,cl?-1.27+.41*s*grip:-.41-.97*d-.99*max(0,lag*s-.23*w*s)-.14*run-.8*a);part(shin,10+i,0,-.506,0,.19+.59*d-.45*max(0,-s*w))} }
import {perform as restingCast} from './habits'
export function step(dt){baseCastStep(dt);restingCast([12])}
function baseCastStep(dt){for(let p of having('player','voyage')){let o=p.greenRig,v=p.voyage,own=p.player===me;if(v.hero!==12||!v.inGame||p.deck||p.crossing){if(o){for(let l of o.bits)destroy(l);destroy(o);p.greenRig=p.gamma=null;if(own&&v.hero!==11)p.size=[.6,1.8,.6]}continue}if(own&&v.mode===3)v.hulkHours+=dt/3600;if(own&&p.size.y<2.59||own&&p.size.y>2.61)p.size=[1.04,2.6,1.04];if(!o)o=p.greenRig=green([p,0,-1.3,0],0);let m=p.motion.move,j=p.gamma||(p.gamma={}),t=time.now,s=min(1,hypot(m.x,m.z)/6);j.air=m.airborne?1:0;if(j.cling>t)s=0;j.drive=j.stride=((j.stride||0)+(s-(j.stride||0))*(1-Math.exp(-dt*12)))*(1-j.air);j.phase=(j.phase||0)+dt*(5+4*s+min(4,hypot(m.x,m.z)*.22));j.walk=sin(j.phase)*j.drive;j.drive*=mainCamera?.eye?.hulkStride?.value||1;if(own&&j.walk*(j.last||0)<0&&s>.12){sound('cdn/sfx-heavy-body-thud-on-dirt.mp3',p,{rate:.69});if(s>.8)p.impactTime=t-.37}j.last=j.walk;syncVoice(p,j);o.rotation.y=j.em>t&&own&&j.sign!==4?mainCamera.rotation.y+PI-p.rotation.y:0;o.cut=equipped(p,banner).visualOverride.gammaCut||0;pose(o,j);if(v.seat?.motorArt===44){o.at=[p,0,-p.size.y*.5,0];let z=balance(v.seat);for(let l of o.bits){let k=l.gammaBody%32,s=Math.sign(l.at.x)||1;if(k===6||k===7)l.rotation=[z.leg(s),0,0];if(k===8||k===9)l.rotation.x=z.knee(k===8?-1:1);if(k===2||k===3)l.rotation=[.1,0,z.arm(s)]}}else if(v.seat?.motorArt===84){o.at=[p,0,-1.19,.05];for(let l of o.bits){let k=l.gammaBody%32,s=Math.sign(l.at.x)||1;if(k===2||k===3)l.rotation=[.76-s*(v.seat.barYaw||0)*.5,0,-s*.1];if(k===6||k===7)l.rotation=[1.39,0,s*.45]}}else if(v.seat?.modular){let j=v.seat.modular;o.at=[p,0,-1.04,.05];for(let l of o.bits){let k=l.gammaBody%32,s=Math.sign(l.at.x)||1;if(k===6||k===7)l.rotation=[1.22+s*sin(3.14159*j.mount)-(s<0?.84*j.foot:0),-s*.22,.16*s];if(k===8||k===9)l.rotation.x=-1.58+(s<0?j.foot:0);if(k===2||k===3)l.rotation=[.77,0,-s*.15]}}else if(v.seat){o.at=[p,0,(v.seat.motorArt===86||v.seat.motorArt===85)||v.seat.batCar?-1.3:-1.03,0];for(let l of o.bits){let k=l.gammaBody%32;if(k===6||k===7)l.rotation=[1.44,0,0];if(k===8||k===9)l.rotation.x=-1.26;if(k===2||k===3){l.rotation=[1.05,0,0];cheer(v.seat,Math.sign(l.at.x),l)}}}else o.at=[p,0,-1.3,0];if(j.fx)j.fx=j.fx.filter(f=>f(t))}}
export function roar(p,i){let j=p.gamma||(p.gamma={});syncVoice(p,j);j.sign=i;j.spoke=time.now;if(j.smart){j.em=time.now+lengths[i];speak(p,j,i);return}j.em=time.now+3.7;if(hasRead(p))return;j.taunt?.stop(.06);j.taunt=sound(['cdn/value.32d5ca65ce8e2827db33ca0f07943e7416823b335f99d41ae01bda81c3b67d77.mp3','cdn/value.b26fe548f0424f926f8a9f860d27fbfa24175cb03eb5f007bcaac204eacf1d13.mp3','cdn/value.6b35fe36b3f402efaed5ccbf45c29c123b6583bfcc701af4362daa61255563d8.mp3','cdn/value.280a05de5b5a2b6418fd61358cc0685b475e52022bbf73388b876d31c4b6a70c.mp3'][i],p,{group:'voice',rate:delivery(12)})}
export function quake(p,range,clap=false){let t=time.now,a=p.at,r=p.rotation.y,j=p.gamma,at=[a.space,a.x,a.y-1.27,a.z],o=spawn({gammaBody:13,at,passable:true,rotation:[clap?PI/2:0,r,0],ends:t+.49});(j.fx||=[]).push(now=>{let q=(now-t)*2;if(q>=.98||!o.at)return false;let d=.25+range*q;o.size=[d,d*(1-q),d];if(clap)o.at=[at[0],at[1]-sin(r)*d,at[2]+1.5,at[3]-cos(r)*d];return true});p.impactTime=t-.11;sound('cdn/sfx-thunder-rolling-through-a-stone-temple.mp3',p,{rate:1.48});if(!clap){let scar=spawn({at,castSteel:13,passable:true,ends:t+3});j.fx.push(now=>{let f=min(1,(t+3-now)*1.6);if(f<=0||!scar.at)return false;scar.size=[f,1,f];return true});spawn({at,passable:true,ends:t+.16,'fx/emit':{dust:14,out:6,lasts:.55},color:a.space===7&&a.z>3000?[.81,.14,73]:[.71,.02,70]})}}
export function bound(p,m,dt,x,z,jump,r){let j=p.gamma||(p.gamma={}),t=time.now,f=x*cos(r)-z*sin(r),g=-x*sin(r)-z*cos(r),s=hypot(x,z),air=m.airborne
if(j.diving){
  j.hard=false;j.cling=0;m.x=m.z=0
  if(m.swims){j.diving=false;return}
  if(air){let age=t-j.dropStart;m.vy=age<.14?1.6:-min(68,30+(age-.14)*85);return}
  j.diving=false;j.smashLand=true;j.smashPose=t+.4;j.land=t+.33;quake(p,12);j.speed=0;j.run=0
  spawn({at:[p.at.space,p.at.x,p.at.y-1.22,p.at.z],passable:true,'fx/emit':{dust:58,out:13,lasts:.6},ends:t+.15})
 }
 if(s||air||jump)j.em=0;if(s||air||jump||j.swing>t||j.aim>t||j.em>t)j.idle=0;else if((j.idle=(j.idle||0)+dt)>12){j.idle=0;roar(p,merged(p)?4:1)}
if(!air){j.cling=0;if(j.hard){j.hard=false;j.land=t+.33;quake(p,8);j.landed=true}j.run=s?min(1,(j.run||0)+dt*.62):0;j.speed=6+j.run*13;if(jump)j.wind=t;if(j.wind!=null){j.load=min(1,(t-j.wind)/1.15);j.speed=0;if(!(p.walk.jump.held||p.touchWing)){exert(p,j.load>.57?1:0);m.vy=14+34*j.load;j.speed=15+38*j.load;if(!s){f=-sin(r);g=-cos(r)}m.x=f*j.speed;m.z=g*j.speed;j.wind=null;j.load=0;sound('cdn/sfx-heavy-body-thud-on-dirt.mp3',p)}}}else{m.vy-=dt*9;if(m.vy< -9)j.hard=true;if((s||hypot(m.x,m.z)>4)&&!(j.cool>t)&&!(j.cling>t)){let h=raycast(p.at,s?[f/s,0,g/s]:[m.x/hypot(m.x,m.z),0,m.z/hypot(m.x,m.z)],.92,p);if(h&&Math.abs(h.ny)<.26){j.pull=0;j.cling=t+.85;j.nx=h.nx;j.nz=h.nz;j.cool=t+1.15;p.rotation.y=Math.atan2(h.nx,h.nz)}}if(j.cling>t){let nx=j.nx,nz=j.nz,wall=raycast(p.at,[-nx,0,-nz],1.45,p);p.faceAimUntil=t+.1;p.rotation.y=Math.atan2(nx,nz);j.hard=false
if(jump){exert(p,0);j.cling=0;j.cool=t+.54;m.vy=33;m.x=nx*24;m.z=nz*24;j.speed=29;return}
if(!wall||Math.abs(wall.ny)>.45){j.cling=0;j.cool=t+.7;if(z>0){m.vy=11;m.x=-nx*7;m.z=-nz*7;j.speed=8}return}
if(s>.09)j.cling=t+1.15;let last=j.pull||0;j.pull=last+dt*6.6*s;let drive=2.3+6.4*sin(j.pull)**2,adj=(.73-wall.distance)*16;m.x=nx*adj+x*nz*drive*.62;m.z=nz*adj-x*nx*drive*.62;m.vy=z*drive+dt*9.81
if(!last||Math.floor(last/PI)!==Math.floor(j.pull/PI)){sound('cdn/sfx-heavy-body-thud-on-dirt.mp3',p,{gain:.9,rate:.72});p.impactTime=t-.32;let a=p.at,side=cos(j.pull)>0?.53:-.53;spawn({at:[a.space,a.x-nx*wall.distance+nz*side,a.y+1,a.z-nz*wall.distance-nx*side],passable:true,ends:t+.09,'fx/emit':{dust:4,out:2,lasts:.26},color:[.67,.02,68]})}return}}
let gain=min(1,dt*(air?s?1.65:.04:9)),speed=j.ult>t?0:j.speed||0;m.x+=(f*speed-m.x)*gain;m.z+=(g*speed-m.z)*gain;if(j.swing>t||j.aim>t||j.clap>t||p.shoulder){p.rotation.y=r;p.faceAimUntil=t+.1}}
export function exert(p,n){let j=p.gamma;if(!j)return;syncVoice(p,j);if(j.smart){if(j.em>time.now)j.em=0;if(j.loud>time.now)return;let k=n===2?6:n===1?7:5;if(n===2){j.joke=!j.joke;if(!j.joke)k=8} speak(p,j,k);return}if(speaking()||n<2&&j.loud>time.now)return;j.loud=time.now+[.55,1.14,2.45][n];j.vocal?.stop(.07);j.vocal=effort(['cdn/value.da0a57021a1db5e987a640345a937d06c9d251663561766fba9a7f3d36953ff3.mp3','cdn/value.92b460b7a811a05d2cf07e280d838e6e05c1f1aa470d2e751a9b93d95653adc1.mp3','cdn/value.271307c35b146bd45c638e2907b0fbbc1fded97c56fa81a6a635d3a4bed37cbd.mp3'][n],p,{group:'voice',gain:1.2,rate:.71+.045*sin(time.now*9)})}

export function merged(p){return equipped(p,banner).voiceProfile==='smart_hulk'}
function syncVoice(p,j){let smart=merged(p);if(j.smart!==smart){j.smart=smart;j.em=j.loud=j.idle=0;j.vocal?.stop(.06);j.taunt?.stop(.06)}}
const lengths=[4.85,3.1,4.35,4.2,3.55,1.75,3.4,2,2.9]
const speech=[
'cdn/value.b0ba766271dd603db7245801613140db7e53c7c8162950e93755011f97d2fa45.mp3',
'cdn/value.88b04a86419e15d1572d3f6e02ca7ef9355116cf706b7b612b41516e5dbada7a.mp3',
'cdn/value.6c60f4020ca76dc3b40de081e90ed05188ecb85382fbf12653113a92b247971a.mp3',
'cdn/value.5bb543dac923edd2d925335dd711589fe0ac9e6a86bc31e2d3982cd4bb4173db.mp3',
'cdn/value.b39e178ffe84bbacd2481e9511ca37fea179c113895eab4be3fae1b8e5bfb2ed.mp3',
'cdn/value.f05a9842ef895e7d52468cee55bbdf1f1ec45dcda95bdc0db166d5af4efa2bb5.mp3',
'cdn/value.56a552d1475801913404bcf207d5c106fad5085f884fd3054e0304957772c00f.mp3',
'cdn/value.14e39351af7ae5167036399780dc617d4d52f88d90cf885f59285eeff4a76c51.mp3',
'cdn/value.e9ea8ef78eefead62fb23a6fcb627f9dd652ec35f9e8f0c7d597c01b7848b48a.mp3']
function speak(p,j,i){if(hasRead(p))return;j.vocal?.stop(.06);j.vocal=sound(speech[i],p,{group:'voice',rate:delivery(12,true)});j.loud=time.now+lengths[i]+(i>=5?2:0)}

import {balance} from './balanceRC'
