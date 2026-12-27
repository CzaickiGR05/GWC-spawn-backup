import {damageCrate,damageShark} from './umRate'
import {bolt} from './thunder'
import {thor} from './odinson'
import {equipped} from './outfits'
import {sound} from './heroMix'
import {foes,realmHit} from './realm'
import {scatter} from './fracture'
import {rebound} from './rebound'
import {raycast} from 'lib/ray'
const {sin,cos,hypot,min,max}=Math
export function strike(p,dt,input,boxes,fish,remove){let v=p.voyage,a=p.at,t=time.now,j=p.storm||(p.storm={}),r=p.strikeYaw??mainCamera.rotation.y,k=mainCamera.rotation.x,small=equipped(p,thor).weaponLoadout==='mjolnir',gold=j.ult>t
if(p.fallState||v.seat){j.fly=false;j.windup=0;j.shot=null;return}
const crash=()=>sound('cdn/sfx-thunder-rolling-through-a-stone-temple.mp3',p,{rate:1.24}),whip=()=>sound('cdn/sfx-metal-disc-fast-whoosh.mp3',p,{rate:small?1.2:.77}),hand=()=>{let reach=j.fly?.67+.49*(j.glide||0):.5;return {space:a.space,x:a.x+.39*cos(r)-reach*sin(r),y:a.y+.36,z:a.z-.39*sin(r)-reach*cos(r)}}
function wave(o,d,n,chain,done=new Set()){let list=(a.space===4||a.space===7||a.space===21&&!p.voyage.story&&p.voyage.destination===10)?[...foes()]:a.space===1?boxes.map(b=>b.t).filter(Boolean):[];if(fish)list.push(fish);for(let u of near([a.space,o.x,o.y,o.z],d+14,'motorArt'))list.push(u)
function zap(origin,range,again){for(let u of list){let q=u.at;if(!q||done.has(u)||hypot(q.x-origin.x,q.y-origin.y,q.z-origin.z)>range)continue;done.add(u);let x=q.x-a.x,z=q.z-a.z,l=hypot(x,z)||1,b=boxes.find(b=>b.t===u),damage=n*(gold?1.65:1);bolt(origin,q,gold,.51);if(b){if(damageCrate(v,b,damage,gold)<=0){scatter(q.x,q.y,q.z,x/l,z/l,8);remove(u);b.t=null;b.resp=12}}else if(u===fish){let loss=v.boss<=5?v.boss:min(15,damage/7,v.boss-1,gold?j.limit:15);damageShark(v,v.boss-(loss),gold);if(gold)j.limit=max(0,j.limit-loss);u.white.pain=1}else if(u.jewel!==undefined){if(u.jewel===22&&u.valeHP>25)damage=min(75,damage,u.valeHP-1);realmHit(p,q.x,q.y,q.z,2,damage,true,gold,false,u);if(u.at&&!u.valeDead&&u.jewel!==22&&!u.crimeAuto){u.at.x+=4*x/l;u.at.z+=4*z/l;u.valeNext=t+1}}else rebound(p,{thing:u,x:q.x,y:q.y+.7,z:q.z,nx:-x/l,ny:.1,nz:-z/l},[x/l,0,z/l],gold);;;p.impactTime=t-.24;if(again&&u.at)zap(u.at,gold?14:8,false)}}zap(o,d,chain||gold)}
function ring(d){crash();for(let i=0;i<19;i++){let end=f=>({space:a.space,x:a.x+d*sin(f*.331),y:a.y-.56,z:a.z+d*cos(f*.331)});bolt(end(i),end(i+1),gold,.53);if(i%3===0)bolt(a,end(i),gold,.58)}}
if((input.ultimate||v.ultimate.pressed)&&v.charge>=100&&!gold){j.ult=t+15;j.limit=15;p.umLeft=75;j.raise=t+.86;v.charge=0;gold=true;ring(9);j.windup=0;j.shot=null;j.swing=j.contact=0}
if((input.trick||v.spDodge.pressed)&&!(j.cd>t)&&!j.windup&&!j.shot){j.cd=t+3;j.power=t+6;j.raise=t+.46;ring(7);wave(a,7,54,true);;}
if(j.raise>t){if(gold)for(let i=0;i<6;i++){let o={space:a.space,x:a.x+.65*sin(i),y:a.y-.8,z:a.z+.65*cos(i)};bolt(o,{...o,y:o.y+65},true,.46)}return}
if(input.fight)j.queue=true
if(!j.shot&&!(j.swing>t)&&!(j.catch>t)){if(j.queue&&!j.windup){j.queue=false;j.combo=j.swing>t-.89?(j.combo+1)%3:0;j.duration=[.52,.64,.8][j.combo]*(small?.82:1)*(gold?.7:1);j.swing=t+j.duration;j.contact=t+j.duration*.5;whip()}else if(input.fire||j.windup){if(!j.windup){j.draw=gold?.11:.18;j.windup=t+j.draw;j.aim=t+1.75}if(t<j.windup)return;j.windup=0;j.release=t;let pos=hand(),f=[-sin(r)*cos(k),sin(k),-cos(r)*cos(k)],origin=mainCamera.at,end={x:origin.x+f[0]*51,y:origin.y+f[1]*51,z:origin.z+f[2]*51};j.shot={pos,r,end,done:new Set(),chain:j.power>t};j.power=0;j.aim=t+1.4;whip();;}}
if(j.contact&&t>=j.contact){j.contact=0;let d=[3.6,5,9][j.combo];wave(a,d,55+23*j.combo,j.power>t);j.power=0;ring(d);;}
let b=j.shot;if(b){let o=b.pos,end=b.back?hand():b.end,x=end.x-o.x,y=end.y-o.y,z=end.z-o.z,l=hypot(x,y,z)||.001,f=[x/l,y/l,z/l],speed=j.fly?hypot(p.motion.move.x,p.motion.move.z,p.motion.move.vy):0,step=min(l,dt*((gold?106:75)+speed*(b.back?1.28:.89))),hit=!b.back&&raycast(o,f,step,p);if(hit&&!hit.thing?.jewel&&!hit.thing?.motorArt){b.back=true;rebound(p,hit,f,gold)}let q={space:a.space,x:o.x+step*f[0],y:o.y+step*f[1],z:o.z+step*f[2]};bolt(o,q,gold,.39);wave(q,2.25,73,b.chain,b.done);b.pos=q;if(l<=step+.18){if(!b.back)b.back=true;else{j.shot=null;j.caught=t;j.catch=t+(gold?.09:.23);sound('cdn/sfx-sharp-metallic-impact-ping-and-ring.mp3',p,{rate:.58});bolt(q,{x:q.x+.35,y:q.y+.33,z:q.z-.16},gold,.26);p.impactTime=t-.26}}}}
