import {sound} from './heroMix'
import {raycast} from 'lib/ray'
import {foes,realmHit} from './realm'
import {damageCrate,damageShark} from './umRate'
import {rebound} from './rebound'
import {pit} from './sandbank'
const {min,max,hypot,sin,cos,PI}=Math,swish='cdn/sfx-metal-disc-fast-whoosh.mp3',hit='cdn/sfx-heavy-swing-whoosh-thud.mp3',ping='cdn/sfx-sharp-metallic-impact-ping-and-ring.mp3'
function cue(p,name,rate=1,gain=.5){sound(name,p,{rate,gain})}
export function blockEmote(p,k){let j=p.craft??={};j.em=k;j.toss=k===2?time.now+.57:0;j.emEnd=time.now+1.65;cue(p,k===1?ping:hit,[2,1.7,1.25,2.4][k],.32)}
export function mine(p,dt,input,boxes,fish,remove){let v=p.voyage,a=p.at,m=p.motion.move,t=time.now,j=p.craft??={},r=mainCamera.rotation.y,k=mainCamera.rotation.x,x=-sin(r),z=-cos(r),dir=[x*cos(k),sin(k),z*cos(k)],list=[...foes()].filter(u=>u.at?.space===a.space&&!u.valeDead&&u.jewel!==18&&u.jewel!==19&&u.jewel<=22);if(a.space===1){for(let b of boxes)if(b.t?.at)list.push(b.t);if(fish)list.push(fish)}
let blocks=j.blocks=(j.blocks||[]).filter(u=>u.at&&u.ends>t),shots=j.shots??=[],sparks=j.sparks??=[]
function piece(n,X,Y,Z,life){return spawn({cubeCut:n,at:[a.space,X,Y,Z],rotation:[0,r,0],passable:true,ends:t+life})}
function burst(b,N){for(let i=0;i<N;i++){let h=i*2.4,d=N>12?5:2;sparks.push({u:piece(17+i%5,b.x,b.y,b.z,.48),x:sin(h)*d,y:d*cos(i*1.7)+1,z:cos(h)*d})}}
if(j.chips){j.chips=false
 for(let i=0;i<24;i++){let ang=i*2.4,d=3+i%6,u=piece(i%3?23:22,a.x,a.y-.74,a.z,.39);sparks.push({u,x:sin(ang)*d,y:1.9+i%5*.65,z:cos(ang)*d})}}
j.sparks=sparks.filter(w=>{let b=w.u.at;if(!b||w.u.ends<=t)return false;b.x+=dt*w.x;b.y+=dt*(w.y-=dt*(w.u.cubeCut>=22?22:9));b.z+=dt*w.z;w.u.rotation.z+=dt*6;return true})
if(j.toss&&t>=j.toss){j.toss=0;shots.push({u:piece(9,a.x+x*.5,a.y+.4,a.z+z*.5,3),dx:x*3,dy:2,dz:z*3,dirt:true})}
function dist(u,b){return hypot(u.at.x-b.x,u.at.y+(u.jewel!==undefined?.86:0)-b.y,u.at.z-b.z)}
function strike(b,d,n,um=false){for(let u of [...list,...near([a.space,b.x,b.y,b.z],d,'motorArt')]){if(!u.at||dist(u,b)>d)continue;let box=boxes.find(q=>q.t===u);if(box){if(damageCrate(v,box,n,um)<=0){remove(u);box.t=null;box.resp=12}}else if(u===fish){if(um&&j.shark)continue;if(um)j.shark=true;damageShark(v,max(0,v.boss-(um?v.boss<=5?v.boss:min(15,v.boss-1):n/10)),um);u.white.pain=1}else if(u.jewel!==undefined){if(um&&u.jewel===22){if(j.boss)continue;j.boss=true}realmHit(p,u.at.x,u.at.y,u.at.z,3,n,true,um,false,u)}else rebound(p,{thing:u,x:b.x,y:b.y,z:b.z,nx:-x,ny:0,nz:-z},[x,0,z],um);p.impactTime=t-.17;cue(p,hit);burst(b,6)}}
if(input.trick&&!m.swims){if(!m.airborne){let ahead=v.lt.held||v.spHold.held||p.shoulder,X=a.x+(ahead?x*1.35:0),Z=a.z+(ahead?z*1.35:0),Y=a.y-.395;if(!raycast([a.space,X,a.y+.05,Z],[0,1,0],ahead?.5:1.9,p)&&!blocks.some(u=>hypot(u.at.x-X,u.at.y-Y,u.at.z-Z)<.94)){if(!blocks.length)j.placed=0;let slot=j.placed??blocks.length;j.placed=(slot+1)%3;if(blocks.length===3)destroy(blocks.shift());if(!ahead){a.y+=1.024;m.vy=0}blocks.push(spawn({cubeCut:slot===2?15:12,passable:false,at:[a.space,X,Y,Z],size:[1,1,1],"physics/body":{kinematic:true,shape:"box"},ends:t+15}));cue(p,hit,1.55)}}else j.fly=!j.fly}
if(!m.airborne||m.swims)j.fly=false
if(input.ultimate&&v.charge>=100){v.charge=0;p.umLeft=75;j.boss=j.shark=false;j.burst=12;j.next=t;j.draw=0;j.emEnd=0}
if(input.fight&&!j.burst)j.buffer=t+.36
if(j.buffer>t&&!(j.end>t)){j.combo=j.end>t-.77?(j.combo+1)%3:0;j.len=j.combo===2?.58:.31;j.end=t+j.len;j.hit=t+j.len*.53;j.buffer=j.draw=j.emEnd=0;p.rotation.y=r;if(j.combo===2&&!m.airborne)m.vy=4.8;cue(p,swish,j.combo===2?.74:1.4)}
if(j.hit&&t>=j.hit){j.hit=0;let b={x:a.x+x*1.42,y:a.y,z:a.z+z*1.42};strike(b,1.91,[23,26,54][j.combo]);if(j.combo===2){burst(b,12);cue(p,ping,1.6)}}
function shoot(rocket,f){let h=raycast(mainCamera.at,dir,75,p),d=h?.distance||75,c=mainCamera.at,u=piece(rocket?14:13,a.x+x*.55,a.y+.55,a.z+z*.55,3),b=u.at,X=c.x+d*dir[0]-b.x,Y=c.y+d*dir[1]-b.y,Z=c.z+d*dir[2]-b.z,speed=(rocket?36:16+54*f)/max(.01,hypot(X,Y,Z)),spread=rocket?.105*((j.burst*5)%7-3):0;shots.push({u,dx:X*speed-z*spread*36,dy:Y*speed+(rocket?sin(j.burst)*3:0),dz:Z*speed+x*spread*36,rocket,f,style:j.burst,fuse:t+.29+.09*(j.burst%4)});cue(p,rocket?'cdn/sfx-rocket-flare-hiss.mp3':swish,1.65,.31)}
j.pitch=k;if(p.shoulder||j.burst||j.draw)p.rotation.y=r
if(j.burst){if(t>=j.next){shoot(true,1);j.burst--;j.next=t+.09}}else if(!(j.end>t)){if(input.fire&&!v.umL.held){if(!j.draw){j.draw=t;j.emEnd=0;cue(p,ping,.68,.15)}}else if(j.draw){if(!v.umL.held)shoot(false,min(1,(t-j.draw)/.7));j.draw=0;j.release=t+.23}}
function stars(b,w,trail){let wet=b.y<0,at=[b.space,b.x,b.y,b.z];spawn({at,passable:true,fireworkStar:{style:w.style,trail,wet},color:[.77,.21,[185,345,55,275,130,25][w.style%6]],ends:t+(trail?.26:.87)})
 if(!trail){cue(at,wet?'cdn/sfx-heavy-body-thud-on-dirt.mp3':'cdn/sfx-heavy-explosion.mp3',1.4+.13*(w.style%4),.61);if(!wet)cue(at,ping,2.35,.17)}}
j.shots=shots.filter(w=>{let {u,rocket,dirt}=w,b=u.at;if(!b||b.space!==a.space||u.ends<=t)return false;w.dy-=dt*(rocket?0:16);let speed=hypot(w.dx,w.dy,w.dz),D=[w.dx/speed,w.dy/speed,w.dz/speed],h=raycast([a.space,b.x,b.y,b.z],D,speed*dt,p),len=h?.distance??speed*dt;b.x+=len*D[0];b.y+=len*D[1];b.z+=len*D[2];u.rotation.y=Math.atan2(-w.dx,-w.dz);u.rotation.x=Math.asin(D[1]);if(rocket&&!(w.tail>t)){stars(b,w,true);w.tail=t+.037}if(h||rocket&&t>w.fuse||!dirt&&list.some(o=>o.at&&dist(o,b)<1.28)){if(dirt){b.y+=.13;u.rotation.x=0;cue(p,hit,1.7,.26);return false}if(h)pit(h,rocket?.45:.12,a.space);strike(b,rocket?4.9:1.7,rocket?85:18+w.f*40,!!rocket);if(rocket){stars(b,w,false)}else burst(b,3);u.ends=t+.04;return false}return true})}
