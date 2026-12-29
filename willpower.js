import {smashDC as hitDirigible} from "./impactDC"
import {equipped} from './outfits'
import {hal} from './hal'
import {sound} from 'lib/sound'
const {sin,cos,hypot:H,min,max,atan2}=Math
export function arsenal(p,j,I,targets,hurt,area,aim,at,r,x,z,t,m,v,d){let a=p.at,k=mainCamera.rotation.x,zero=at(),forward=(f,y=0,w=0)=>at(x*f-z*w,y,z*f+x*w),up=p.walk.jump.held||p.touchWing
let suit=equipped(p,hal).slot;function fx(i,A,size=1,life=.06,R=[0,r,0]){let part=(i===14||i===16)?{hardLight:i}:{emerald:i};let S=typeof size==='number'?[size,size,size]:size
if(life<=.06){let slot=i===11?i+(j.arm=1-(j.arm||0))*.5:i,cache=j.cores??={},obj=cache[slot];if(obj?.at){obj.color=[.7,.1,suit];obj.at=A;obj.size=S;obj.rotation=R;obj.ends=t+.085;return obj}return cache[slot]=spawn({...part,color:[.7,.1,suit],at:A,rotation:R,size:S,passable:true,ends:t+.085})}
return spawn({...part,color:[.7,.1,suit],at:A,rotation:R,size:S,passable:true,ends:t+life})}
function beam(A,B,w=1,chain=false){let X=B[1]-A[1],Y=B[2]-A[2],Z=B[3]-A[3],L=H(X,Y,Z);fx(8,A,[w,w,L],.105,[atan2(Y,H(X,Z)),atan2(-X,-Z),0]);if(chain)for(let n=0;n<L;n+=.28/max(.33,detail))fx(13,[a.space,A[1]+X*n/L,A[2]+Y*n/L,A[3]+Z*n/L],1,.39,[n*11,r,0])}
function burst(A,R){for(let n=1;n<=4;n++)fx(9,A,R*n/4,n*.074);for(let n=0;n<17*detail*detail;n++)fx(12,[A[0],A[1]+sin(n*4)*n*.081,A[2]+.16*n,A[3]+cos(n*4)*n*.081],1,.26,[n,n*2,n*3])}
function play(file,gain=.54){sound(file,p,{gain})}let chime='cdn/sfx-crystal-energy-materialize-chime.mp3',boom='cdn/sfx-supersonic-sonic-boom-thunder-crack.mp3',shot='cdn/sfx-short-laser-sizzle.mp3'
j.power??=100;j.next??=0;j.jet??=0;j.bank??=0
if(up&&!j.up){j.tap=t;j.secondLift=!!m.airborne}j.up=up
if(up&&(j.secondLift||t-j.tap>=.16)&&!j.down&&!j.fly&&!(j.robo>t)&&!v.seat){j.fly=true;j.takeoff=t;j.liftY=a.y-.9;j.altitude=0;j.probe=0;m.vy=max(m.vy,8);burst(zero,1.5)}
if(j.fly){
 if(j.jet>.55&&!(j.wind>t)){play('cdn/sfx-rushing-wind-flying-fast.mp3',.095);j.wind=t+3}
 let speed=H(m.x,m.z,m.vy),flight=speed>1.3
 fx(15,zero,[.58,.99,.58],.05,[-j.jet*1.25,r,j.bank]);
 if(flight){let pair=[];for(let side of [-1,1]){let offset=.32+.23*j.jet+.055*sin(9*t),P=forward(-.23,-.12+side*j.bank*.48+side*.07*cos(t*9),side*offset),U=j.lastWing?.[pair.length];pair.push(P)
 if(U){let X=U[1]-P[1],Y=U[2]-P[2],Z=U[3]-P[3],L=H(X,Y,Z);if(L>.005&&L<5){let w=.63+j.jet*.26;fx(14,P,[w,w,L+.045],.48,[atan2(Y,H(X,Z)),atan2(-X,-Z),0])}}}
 j.lastWing=pair;if(!(j.spark>t)){for(let P of pair)fx(16,P,.58,.37,[t,r,t]);j.spark=t+.065}}
 else j.lastWing=null
}else {j.bank=j.jet=0;j.lastWing=null}
j.pull=((j.pull||0)+(j.fly?1+j.jet*2:0)*d*5)/(1+d*5);j.wide=((j.wide||0)+(j.robo>t?1:0)*d*6)/(1+d*6)
if(I.ultimate&&v.charge>=100&&!(j.robo>t)){v.charge=0;j.robo=t+3.6;j.caps=new Map();j.slam=false;j.fly=false;play('cdn/sfx-heroic-brass-synth-surge-and-heavy-robot-stomp.mp3');burst(zero,4)}
if(j.robo>t){let l=t+3.6-j.robo,g=min(1,l*2.4,(j.robo-t)*4),B=forward(0,-.88),angle=l<1?2.56:l<1.28?2.56*(1.28-l)/.28:.17;fx(10,B,g);for(let s of [-1,1])fx(11,forward(0,4.99*g-.88,2.34*g*s),g,.055,[angle,r,0]);function blast(A,R,N){for(let b of targets()){let u=b.o.at;if(u&&H(u.x-A[1],u.y+b.h-A[2],u.z-A[3])<R)hurt(b,N,1,3,j)}}if(!j.slam&&l>=1.27){j.slam=true;blast(zero,13,220);burst(B,13);play(boom);p.impactTime=t}if(l>1.65&&l<3.32&&!(j.salvo>t)){let Q=aim(58);for(let s of [-1,1])beam(forward(1.4,5.54,1.52*s),Q,9);blast(Q,6,55);burst(Q,3);play('cdn/sfx-thunderous-energy-cannon-blast.mp3');j.salvo=t+.22}return}
if(!j.fly&&!j.down){
 let channel=j.swing>t||j.cast>t||I.fire||v.focusGun.held||v.lt.held
 let hand=p.pilotRig?.bits?.find(q=>q?.lanternSuit===11||q?.spectrumSuit%20===11||q?.sectorSuit%20===11)
 if(hand?.at)fx(17,[hand,.018,-.013,0],(channel?.165:.082)*(1+.09*sin(10*t)))
 if(channel||j.shield>t)fx(15,zero,[.57,1.06,.57])
}
if(I.fight&&!j.down){if(m.airborne&&!m.stands){j.down=t;j.fly=false;play('cdn/sfx-descending-metallic-whistle.mp3')}else if(!(j.swing>t)){j.combo=j.swing>t-.72?(j.combo+1)%3:0;j.swing=t+.445;j.hit=false;play(chime,.23)}}
if(j.swing>t){let l=(t+.445-j.swing)/.445,h=sin(l*3.14),n=j.combo;fx(n+1,forward(.69+h*(n===1?.25:n===2?3:1.47),.4+n*.1,.41),min(1.13,.35+h*2),.05,[0,r+(n===1?3*l-1.5:0),0]);if(l>.41&&!j.hit){j.hit=true;let Q=forward(1.8);area(Q,2+n*.83,30+18*n,n===2?6:1);burst(Q,1+n*.5);play(shot,.24);if(p.enemyHitAt===t){p.impactTime=t;j.freeze=t+.046}}}
if(j.down){fx(4,at(0,-1.35));if(!m.airborne||t-j.down>6){j.down=0;j.land=t+.39;area(zero,5.5,84,5);burst(at(0,-.81),5.5);play(boom);m.vy=3;p.impactTime=t}return}
let A=forward(.69,.45,.26),B=aim(62),aimed=v.focusGun.held||v.lt.held||p.touchAim;j.fire=I.fire&&j.power>1
if(j.fire&&a.space===21&&!(j.nextBalloon>t)){
 let cam=mainCamera.at,dx=-sin(r)*cos(k),dy=sin(k),dz=-cos(r)*cos(k)
 for(let ship of near(p,100,'dcForm'))if(ship.dcForm===167&&!ship.crashDC){let b=ship.at,angle=ship.rotation.y
 for(let n=-24;n<=24;n+=8){let X=b.x+sin(angle)*n-cam.x,Y=b.y-cam.y,Z=b.z+cos(angle)*n-cam.z,dot=X*dx+Y*dy+Z*dz
 if(dot>0&&dot<66&&H(X-dot*dx,Y-dot*dy,Z-dot*dz)<11-.005*n*n){hitDirigible(ship,21,dx,dz);j.nextBalloon=t+.2;break}}
 }}
if(j.fire&&aimed&&!(j.spin>t)){play("cdn/sfx-whirring-rapid-energy-gatling-burst.mp3",.2);j.spin=t+.63}if(j.fire){if(aimed)fx(7,forward(.2,.69,.48),.8,.05,[k,r,t*16]);if(!(j.shot>t)){beam(aimed?forward(1,.69,.48):A,B,aimed?3.2:2.4);fx(17,A,.195,.13);area(B,1.25,aimed?13:23,.22);play(shot,.29);j.shot=t+(aimed?.084:.21);j.power=max(0,j.power-(aimed?2:3))}}else j.power=min(100,j.power+18*d)
if(I.trick&&!(j.cd>t)&&j.power>=14&&!(j.fly&&v.dash.held)){let n=j.next;j.next=(n+1)%4;j.power-=14;j.cast=t+.48;j.cd=t+.56;play(chime,.23);if(!n){j.shield=t+4}if(n===1){area(forward(3),4,55,7);play(boom)}if(n===2){j.dash=t+.39;j.dx=x;j.dz=z;j.once=new Set();play('cdn/sfx-rushing-wind-flying-fast.mp3')}if(n===3){beam(A,B,2,true);play('cdn/sfx-taut-metal-chain-snap.mp3');let pulled=false;for(let b of targets()){let u=b.o.at;if(!u||H(u.x-B[1],u.y+b.h-B[2],u.z-B[3])>1.6)continue;pulled=true;hurt(b,25,1);if(!b.fish&&!b.object&&!b.box&&u&&b.o.jewel!==22&&b.o.crimeKind!=='boss'){u.x=a.x+x*2;u.z=a.z+z*2;u.y=a.y-.85}}if(!pulled&&B[2]>a.y&&H(B[1]-a.x,B[2]-a.y,B[3]-a.z)<59)j.hook=B}}
if(j.shield>t)fx(5,zero,2,.018);if(j.reflect){let near=32,Q;for(let b of targets()){let u=b.o.at;if(!u)continue;let L=H(u.x-a.x,u.z-a.z);if(L<near){near=L;Q=b}}if(Q){let u=Q.o.at;beam(A,[a.space,u.x,u.y+Q.h,u.z],3);hurt(Q,35,.3)}j.reflect=false}
if(j.wasAir&&!m.airborne&&j.fall<-9){burst(at(0,-.8),1.6);j.land=t+.32}j.wasAir=m.airborne;j.fall=m.vy;if(j.cast>t&&j.next===2)fx(6,forward(1+8*(t+.48-j.cast)),1);if(j.dash>t){fx(3,zero,1.32);area(zero,3,68,5,false,j.once)}
}
