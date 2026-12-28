import {sound} from 'lib/sound'
import {raycast} from 'lib/ray'
import {realmHit,foes} from './realm'
import {damageCrate,damageShark} from './umRate'
import {submit,landed} from './principal'
import {lines} from './friarLines'
const {sin,cos,hypot:H,max,min}=Math
export function ring(p,d,I,boxes,fish,remove){let v=p.voyage,j=p.lucha??={},m=p.motion.move,t=time.now,a=p.at,s=a.space,c=mainCamera,r=c.rotation.y,k=c.rotation.x,x=-sin(r),z=-cos(r),here=[s,a.x,a.y,a.z],all=[...foes(),...boxes.map(b=>b.t),fish].filter(o=>o?.at?.space===s&&!o.valeDead),fx=(file,gain=.5)=>sound(file,p,{gain}),voice=n=>submit(p,33,'combat','',[lines.combatQuips[n]])
if(v.seat)return
if(!(j.food>t)&&(s===11&&H(a.x-3,a.z+5)<4||v.destination===6&&H(a.x-21,a.z+19)<11)){submit(p,33,"roam","",[lines.ambientFreeRoam[3]]);j.food=t+50}
function wave(R){let o=spawn({luchaMesh:25,passable:true,at:[s,a.x,a.y-.65,a.z],size:[1,1,1],ends:t+.39});j.wave={o,R,end:t+.39};for(let i=0;i<Math.floor(9*detail);i++)spawn({at:[s,a.x+sin(i),a.y-.69,a.z+cos(i)],'fx/emit':{dust:4,out:2,lasts:.31},ends:t+.18})}
if(j.wave?.end>t&&j.wave.o.at){let q=j.wave,b=q.R*(1-(q.end-t)/.39);q.o.size=[b,1,b]}
function attack(Q,R,n,um=false){let hit=false;for(let o of all){let u=o.at;if(!u||H(u.x-Q[1],u.y-Q[2],u.z-Q[3])>R)continue;let b=boxes.find(b=>b.t===o);hit=true;if(b){if(damageCrate(v,b,n,um)<=0){remove(o);b.t=null;b.resp=13}}else if(o===fish)damageShark(v,um?v.boss<=5?0:max(1,v.boss-15):max(0,v.boss-n/10),um);else{let boss=o.jewel===22;realmHit(p,u.x,u.y+.7,u.z,1,um&&boss&&o.valeHP>25?min(75,o.valeHP-1):n,true,um,false,o);if(o.at&&!boss){o.silkStop=t+(n>=32?1:.45);if(n>38&&o.riot){let h=H(u.x-a.x,u.z-a.z)||1;o.at.x+=3*(u.x-a.x)/h;o.at.z+=3*(u.z-a.z)/h}}}}
if(hit){landed(p);p.impactTime=t;j.stop=t+.04;fx('cdn/sfx-meaty-comic-hand-slap.mp3')}return hit}
if(j.shot){let b=j.shot,q=b.o.at,l=min(1,(t-b.start)/b.life);if(!q||s!==q.space)j.shot=null;else{for(let i=1;i<=3;i++)q[['','x','y','z'][i]]=b.from[i]*(1-l)+b.to[i]*l;b.o.rotation.x=l*11;if(l>=1||all.some(o=>H(o.at.x-q.x,o.at.y-q.y,o.at.z-q.z)<.9)){attack([s,q.x,q.y,q.z],b.chip?3:1.45,b.chip?36:22);fx(b.chip?'cdn/sfx-crunching-tortilla-chips.mp3':'cdn/sfx-wet-vegetable-splat.mp3');if(b.chip)spawn({at:[s,q.x,q.y,q.z],'fx/emit':{dust:45,out:4,lasts:.44},ends:t+.2});destroy(b.o);j.shot=null}}}
if(j.lock){let l=j.lock-t,o=j.target;if(l<2&&!j.wrap){j.wrap=true;fx('cdn/sfx-straining-leather-creak.mp3');spawn({at:[s,a.x,a.y+2,a.z],'fx/emit':{glow:6},color:[.88,.16,80],ends:t+1.85})}if(l<2&&o?.at?.space===s){o.silkStop=t+.4;o.at.x=a.x+j.dx*.41;o.at.z=a.z+j.dz*.41;o.at.y=a.y-.75+5*sin(Math.PI*min(1,max(0,l/.79)))}if(l<=0){j.lock=0;j.target=null;attack(here,7,999,true);wave(7);fx('cdn/sfx-boxing-bell-crowd-roar.mp3');j.land=t+.34}return}
if(I.ultimate&&v.charge>=100){v.charge=0;j.wrap=false;j.lock=t+2.48;j.down=false;j.target=all.filter(o=>o!==fish&&o.jewel!==22&&!boxes.some(b=>b.t===o)&&H(o.at.x-a.x,o.at.z-a.z)<8).sort((b,c)=>H(b.at.x-a.x,b.at.z-a.z)-H(c.at.x-a.x,c.at.z-a.z))[0];let u=j.target?.at,h=u?H(u.x-a.x,u.z-a.z):5;j.dx=u?(u.x-a.x)/(h||1):x;j.dz=u?(u.z-a.z)/(h||1):z;j.lunge=t+min(.45,h/10);p.rotation.y=Math.atan2(-j.dx,-j.dz);fx('cdn/sfx-mariachi-horn-guitar-sting.mp3');voice(4);return}
if(I.trick)j.g=t||.001
if(j.g&&(t-j.g>.38||!I.holding)){if(t-j.g>.38){if(!(j.cd>t)){j.surge=t+6;j.cd=t+10;j.invoke=t+.7;voice(1);fx('cdn/sfx-mystic-flute-eagle-shimmer.mp3')}}else if(!(j.roll>t)){j.roll=t+.56;j.dx=x;j.dz=z;j.flip=false;m.vy=4;fx('cdn/sfx-stretchy-elastic-snap-whoosh.mp3')}j.g=0}
if(j.roll>t&&!j.flip){let o=all.find(o=>o!==fish&&o.jewel!==22&&H(o.at.x-a.x,o.at.z-a.z)<1.45);if(o){j.flip=true;m.vy=6;attack(here,2.7,39);if(o.rotation)j.victim=o}}
if(j.victim){let o=j.victim;if(o.rotation)o.rotation.x=j.roll>t?6.28*(j.roll-t)/.56:0;if(j.roll<=t)j.victim=null}
if(j.air&&!m.airborne){j.land=t+.34;fx('cdn/sfx-wrestling-mat-body-slam.mp3',j.down?.8:.21);if(j.down){attack(here,3.6,55);wave(3.6);fx('cdn/sfx-distant-arena-crowd-pop.mp3');j.down=false}else spawn({at:[s,a.x,a.y-.78,a.z],"fx/emit":{dust:8,out:2,lasts:.3},ends:t+.16})}j.air=m.airborne
if(I.fight){if(m.airborne){j.down=true;j.dx=x;j.dz=z;fx('cdn/sfx-eagle-screech.mp3')}else j.queue=t+.35}
if(j.queue>t&&!(j.end>t)){j.queue=0;j.combo=j.end>t-.69?(j.combo+1)%3:0;j.dur=[.33,.51,.62][j.combo];j.start=t;j.end=t+j.dur;j.beat=0;p.rotation.y=r;fx('cdn/sfx-fast-fist-swish.mp3')}
if(j.end>t&&(t-j.start)/j.dur> (j.combo===1?[.19,.41,.68]:[.46])[j.beat]){j.beat++;attack([s,a.x+x,a.y,a.z+z],2,[21,11,49][j.combo]);if(j.combo===2){fx('cdn/sfx-wrestling-mat-body-slam.mp3');if(j.surge>t)m.vy=5}}
if(I.fire&&!j.shot&&!(j.pitch>t)){p.rotation.y=r;j.pitch=t+.39;j.count=(j.count||0)+1;let chip=j.count%3===0,D=[x*cos(k),sin(k),z*cos(k)],O=[s,c.at.x,c.at.y,c.at.z],h=raycast(O,D,29,p)?.distance||29,from=[s,a.x,a.y+.47,a.z],to=O.map((u,i)=>i?u+D[i-1]*h:s);j.shot={chip,from,to,start:t,life:max(.16,h/39),o:spawn({luchaMesh:chip?24:23,at:from,rotation:[0,r,0],passable:true,ends:t+2})};fx(chip?'cdn/sfx-foil-bag-crinkle.mp3':'cdn/sfx-fast-fist-swish.mp3');if(j.count%6===1)voice(0)}
}
