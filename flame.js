import {sweepVU,contactVU} from './rideContact'
import {damageCrate,damageShark} from './umRate'
import {realmHit} from "./realm"
import { kindle } from "./kindling"
import {sound} from './heroMix'
import {smash,scatter} from './fracture'
import {trip} from './reactions'
import {raycast} from 'lib/ray'
export function flame(p,dt,input,targets,fish,remove){let v=p.voyage,a=p.at,t=time.now,f=p.fireState||(p.fireState={heat:0,next:0,shots:[]}),c=mainCamera,r=p.strikeYaw??c.rotation.y,x=-Math.sin(r),z=-Math.cos(r),D=[x*Math.cos(c.rotation.x),Math.sin(c.rotation.x),z*Math.cos(c.rotation.x)]
function spark(pos,n,size,life){return spawn({drake:n,at:pos,size:[size,size,size],rotation:[0,r,0],passable:true,ends:t+life})}
if(input.ultimate&&!p.power&&!(p.gates>0)&&v.charge>=100){v.charge=0;p.gateYaw=r;p.gates=1.5;p.umLeft=75;f.cap=15;f.start=t;sound('cdn/sfx-magic-portal-rising-whoosh.mp3',p)}
if(p.gates>0){let i=Math.floor((1.5-p.gates)*2);if(f.i!==i){f.i=i;spark([a.space,a.x+x*4,a.y+.48,a.z+z*4],9,1,.85)}if((p.gates-=dt)<=0){p.power=10;f.i=-1}}
p.power=Math.max(0,(p.power||0)-dt);let power=p.power>0
function blast(X,Y,Z,R,N,superShot=false){sweepVU(p,{x:X,y:Y,z:Z},R,N*.55);let pos=[a.space,X,Y,Z],hit=realmHit(p,X,Y,Z,R,N,N>=70,power||superShot,N===60||N<20||superShot)
for(let b of targets)if(b.t&&Math.hypot(X-b.x,Y-.5,Z-b.z)<R+.64){hit=true;if(damageCrate(v,b,N,power||superShot)<=0){spawn({boon:true,drake:11,at:[a.space,b.x,.88,b.z],passable:true,ends:t+14});scatter(b.x,.6,b.z,x,z,7);remove(b.t);b.t=null;b.resp=14;sound('cdn/sfx-wood-crate-smash.mp3',pos)}}
if(a.space!==7){for(let key of ['cape','strand'])for(let o of near(pos,R,key))if(smash(o,N,x,z))hit=true
for(let o of near(pos,R,'locals'))if(!o.down){trip(o,X,Z);o.kick=[x*6,4,z*6];o.wounds=(o.wounds||0)+1;hit=true}
}if(fish?.at&&v.boss&&Math.hypot(fish.at.x-X,fish.at.y-Y,fish.at.z-Z)<R+3){hit=true;fish.white.pain=1;if(superShot&&v.boss<=5)v.boss=0;else if(power||superShot){let n=Math.min(f.cap||0,N/10,v.boss-1);if(n>0){f.cap-=n;damageShark(v,v.boss-(n),power||superShot)}}else damageShark(v,Math.max(0,v.boss-N/10),power||superShot)}
;
if(superShot){let ring=spark(pos,12,1,.36);ring.rotation=[0,0,0];sound('cdn/sfx-fiery-shockwave-blast.mp3',pos,{gain:.58})}
if(superShot)spawn({at:pos,ends:t+.4,passable:true,'fx/emit':{fire:superShot?4:1,smoke:.6,out:R*.34,lasts:.46}})
}
if(f.fire&&f.begin&&t-f.begin>.16&&!power&&f.heat<1){if(!p.roar)p.roar=sound('cdn/sfx-blasting-dragon-fire-breath-loop.mp3',p,{gain:.46});if(!(f.sweep>t)){for(let i=1;i<=4;i++)blast(a.x+x*i*2,a.y+D[1]*2*i,a.z+z*i*2,.81+i*.42,9);f.sweep=t+.14}}else if(p.roar){p.roar.stop(.1);p.roar=null}
if(input.fight&&!power&&t>=(f.melee||0)){f.combo=t-(f.end||-9)<.58?(f.combo+1)%3:0;f.end=t+.5;f.melee=t+.37;blast(a.x+x,a.y,a.z+z,f.combo===1?3:1.9,35+18*f.combo);sound('cdn/sfx-heavy-swing-whoosh-thud.mp3',p)}
if(f.combo===2&&t>=f.end-.14&&t<f.end&&!f.slam){f.slam=true;spark([a.space,a.x,a.y-.77,a.z],12,.83,.18);blast(a.x,a.y,a.z,2.6,38)}
if(f.combo!==2)f.slam=false
if(f.end>t&&f.combo===0){p.motion.move.x+=x*dt*19;p.motion.move.z+=z*dt*19}
if(power&&t>(f.trail||0)){f.trail=t+.045;spark([a.space,a.x,a.y-.45,a.z],10,.57,.23)}
if(p.rush&&t>=(f.bump||0)){blast(a.x+x,a.y,a.z+z,1.4,200);f.bump=t+.12;spark([a.space,a.x,a.y-.7,a.z],10,.38,.16)}
f.fire=input.fire||power&&input.fight;if(!f.fire){f.heat=Math.max(0,f.heat-dt*.57);f.begin=null}else if(power||f.heat<1){f.begin??=t;let cone=!power&&t-f.begin>.16;if(!power)f.heat=Math.min(1,f.heat+dt/2.5);if(t>=f.next){f.next=t+(power?.29:cone?.075:.18);let end=raycast([a.space,c.at.x,c.at.y,c.at.z],D,32,p)?.distance||32,dx=c.at.x+D[0]*end-a.x,dy=c.at.y+D[1]*end-a.y,dz=c.at.z+D[2]*end-a.z,L=Math.hypot(dx,dy,dz)||1
if(!cone){sound('cdn/sfx-fiery-dragon-fireball-whoosh.mp3',p);p.shotAt=t}
let o=spark([a.space,a.x,a.y,a.z],10,power?3:cone?1.35:1,1.3)
if(cone){
 const dir=[dx/L,dy/L,dz/L],reach=Math.min(9,L),wall=raycast([a.space,a.x,a.y,a.z],dir,reach,p)
 if(!f.jet?.at||f.jet.at.space!==a.space){f.jet=spawn({at:[a.space,a.x,a.y,a.z],passable:true,ends:t+.2,'fx/emit':{fire:1.9,smoke:.035,out:.39,lasts:.29,push:dir.map(d=>d*25)}})}
 f.jet.ends=t+.16;f.jet.at=[a.space,a.x+dir[0]*.74,a.y+dir[1]*.74,a.z+dir[2]*.74];f.jet.fx.emit.push=dir.map(d=>d*Math.min(27,(wall?.distance??reach)*3.3))
 f.shots.push({o,x:dir[0],y:dir[1],z:dir[2],left:wall?.distance??reach,wall,cone,power})
}else{o['fx/emit']={fire:power?3:1,smoke:.08,out:.16,lasts:.2};f.shots.push({o,x:dx/L,y:dy/L,z:dz/L,left:Math.min(L,31),cone,power})}}}
for(let s of f.shots){let b=s.o.at;if(!b){s.left=0;continue}let d=Math.min(dt*32,s.left),h=s.cone?(d>=s.left?s.wall:null):raycast([b.space,b.x,b.y,b.z],[s.x,s.y,s.z],d,p);if(h&&b.space!==7)kindle(h);b.x+=s.x*d;b.y+=s.y*d;b.z+=s.z*d;s.left-=d;if((a.space===4||a.space===21&&!p.voyage.story&&p.voyage.destination===10)&&[...near(b,2,"jewel")].some(o=>o.jewel>=16&&o.jewel<=22&&(a.space===4||!o.valeDead))||h||s.left<=0||fish&&Math.hypot(b.x-fish.at.x,b.y-fish.at.y,b.z-fish.at.z)<3||targets.some(q=>q.t&&Math.hypot(b.x-q.x,b.y-.5,b.z-q.z)<.95)){blast(b.x,b.y,b.z,s.power?5:s.cone?2.6:1.65,s.power?145:s.cone?14:60,s.power);destroy(s.o);s.left=0}}
f.shots=f.shots.filter(s=>s.left>0)
}
