import {sound} from 'lib/sound'
import {raycast} from 'lib/ray'
import {realmHit,foes} from './realm'
import {damageCrate,damageShark} from './umRate'
const {sin,cos,hypot:H,min,max}=Math
export function contempt(p,dt,I,boxes,fish,remove){let v=p.voyage,j=p.crown??={},t=time.now,m=p.motion.move,a=p.at,s=a.space,c=mainCamera,r=c.rotation.y,k=c.rotation.x,x=-sin(r),z=-cos(r),all=[...foes(),...boxes.map(b=>b.t),fish].filter(o=>o?.at?.space===s&&!o.valeDead),fx=(file,gain=.48)=>sound(file,p,{gain}),at=(X=0,Y=0,Z=0)=>[s,a.x+X,a.y+Y,a.z+Z],gold=[.85,.17,76],shine=(where,n=.28)=>spawn({at:where,color:gold,'fx/emit':{glow:5,dust:14,out:3,lasts:.29},ends:t+n}),prop=(id,where,n)=>spawn({goldDoor:id,at:where,size:[1,1,1],passable:true,rotation:[0,r,0],ends:t+n})
if(v.seat)return
function wave(R){j.wave=prop(2,at(0,-.8),.4);j.radius=R;shine(at());p.impactTime=t;fx('cdn/sfx-thunderous-bass-wrestling-slam.mp3')}
if(j.wave?.at&&j.wave.ends>t){let R=j.radius*(1-(j.wave.ends-t)/.4);j.wave.size=[R,1,R]}
function attack(X,Y,Z,R,N,um=false,one=false){for(let o of all){let u=o.at;if(!u||H(u.x-X,u.y-Y,u.z-Z)>R||um&&j.hit.has(o))continue;if(um)j.hit.add(o);let b=boxes.find(b=>b.t===o);if(b){if(damageCrate(v,b,N,um)<=0){remove(o);b.t=null;b.resp=13}}else if(o===fish)damageShark(v,um?v.boss<=5?0:max(1,v.boss-15):max(0,v.boss-N/10),um);else{let boss=o.jewel===22;realmHit(p,u.x,u.y+.7,u.z,1,um&&boss&&o.valeHP>25?min(75,o.valeHP-1):N,true,um,false,o);if(o.at&&!boss){o.silkStop=t+.85;let h=H(u.x-a.x,u.z-a.z)||1;if(N>=23&&o.riot){o.at.x+=(N>40?3:.6)*(u.x-a.x)/h;o.at.z+=(N>40?3:.6)*(u.z-a.z)/h}}}j.stop=t+.046;p.impactTime=t;fx('cdn/sfx-meaty-comic-hand-slap.mp3');if(one)return}}
if(j.counter){j.counter=false;j.kick=t+.45;attack(a.x,a.y,a.z,4,68);shine(at())}
if(j.shot){let b=j.shot,u=b.o.at,l=min(1,(t-b.start)/b.life);if(!u||u.space!==s)j.shot=null;else{for(let i=1;i<=3;i++)u[['','x','y','z'][i]]=b.from[i]*(1-l)+b.to[i]*l;b.o.rotation.x=l*13;if(l>=1||all.some(o=>o.at&&H(o.at.x-u.x,o.at.y-u.y,o.at.z-u.z)<1)){shine([s,u.x,u.y,u.z]);attack(u.x,u.y,u.z,1.42,35,false,true);fx('cdn/sfx-crystal-goblet-shatter.mp3');destroy(b.o);j.shot=null}}}
if(j.lock){let l=j.lock-t;p.rotation.y=j.r;for(let o of j.jets)if(o.at)o.size.y=.68+.25*sin(t*31+o.at.x);if(l<1.5){attack(a.x,a.y,a.z,2.55,999,true);if(!j.burst){j.burst=true;fx('cdn/sfx-roaring-pyrotechnic-fireworks-whoosh.mp3')}if(t>(j.next||0)){shine(at(0,-.6),.14);j.next=t+.07}}if(l<=0){attack(a.x,a.y,a.z,6,999,true);wave(6);j.lock=0;j.land=t+.35}return}
if(I.ultimate&&v.charge>=100){v.charge=0;j.lock=t+2.9;j.r=r;j.down=false;j.hit=new Set();j.burst=false;j.jets=[];let pos=at(-x*.46,-.94,-z*.46);let arch=prop(1,pos,3);arch.size=[.71,.71,.71];for(let h of [-1,1]){let q=at(h*1.65*z-x*1.4,-.9,-h*1.65*x-z*1.4);j.jets.push(prop(5,q,2.85));spawn({at:q,color:gold,'fx/emit':{fire:1,smoke:1,mist:3,glow:9,push:[0,3,0],lasts:.75},ends:t+2.8})}fx('cdn/sfx-stadium-crowd-roar-triumphant-brass-horn-fanfare.mp3');return}
if(I.trick)j.press=t
if(j.press&&(t-j.press>.37||!I.holding)){let hold=t-j.press>.37;j.press=0;if(!hold||!(j.cd>t)){fx('cdn/sfx-deep-resonant-brass-gong.mp3');if(hold){j.cd=t+10;j.armor=t+4;j.pulse=t+.75;attack(a.x,a.y,a.z,5,6);wave(5)}else{j.guard=t+1.2;shine([p,0,.3,0],1.2)}}}
if(j.air&&!m.airborne){j.land=t+.35;if(j.down){j.down=false;attack(a.x,a.y,a.z,3.8,65);wave(3.8)}}j.air=m.airborne
if(I.fight){if(m.airborne||p.walk.jump?.pressed||m.vy>2){j.down=true;j.air=true}else j.queue=t+.42}
if(j.queue>t&&!(j.end>t)){j.queue=0;j.combo=j.end>t-.74?(j.combo+1)%3:0;j.dur=[.41,.49,.84][j.combo];j.start=t;j.end=t+j.dur;j.done=false;p.rotation.y=r;fx('cdn/sfx-fast-fist-swish.mp3');if(j.combo===2){fx('cdn/sfx-low-male-effort-grunt.mp3');j.lift=all.find(o=>o.riot&&o.jewel!==22&&H(o.at.x-a.x,o.at.z-a.z)<2.5)}}
if(j.end>t&&!j.done){let h=(t-j.start)/j.dur;if(j.lift?.at){j.lift.silkStop=t+.32;j.lift.at.y=a.y-.86+2.24*sin(min(1,h/.72)*3.14)}if(h>(j.combo===2?.72:.44)){j.done=true;j.lift=null;attack(a.x+x,a.y,a.z+z,2.25,[23,34,62][j.combo]);if(j.combo===2)wave(3)}}
if(I.fire&&!j.shot&&!(j.pitch>t)){p.rotation.y=r;j.pitch=t+.45;j.cup=!j.cup;let D=[x*cos(k),sin(k),z*cos(k)],O=[s,c.at.x,c.at.y,c.at.z],h=raycast(O,D,43,p)?.distance||43,from=at(0,.45),to=O.map((b,i)=>i?b+D[i-1]*h:s);j.shot={from,to,start:t,life:max(.13,h/46),o:prop(j.cup?4:3,from,1.5)};fx('cdn/sfx-fast-fist-swish.mp3')}
}
