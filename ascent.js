import {raycast} from 'lib/ray'
import {sound} from './heroMix'
import {foes,realmHit} from './realm'
import {damageCrate,damageShark} from './umRate'
import {rebound} from './rebound'
import {pit} from './sandbank'
const {sin,cos,max,min,hypot}=Math,ping='cdn/sfx-sharp-metallic-impact-ping-and-ring.mp3',swish='cdn/sfx-metal-disc-fast-whoosh.mp3',slam='cdn/sfx-heavy-swing-whoosh-thud.mp3',hiss='cdn/sfx-rocket-flare-hiss.mp3'
function cue(p,name,rate=1,gain=.5){sound(name,p,{rate,gain})}
export function scramble(p,m,dt,right,forward,jump){let j=p.peak,a=p.at;if(!j)return
if(j.cook>time.now){m.x=m.z=0;return}
if(j.vault>time.now){m.x=j.dx*4;m.z=j.dz*4;m.vy=4;return}
if(!j.wall)return
if(m.swims||jump||p.plunge||j.grip<=0){j.wall=false;m.vy=jump?7:0;return}
let x=j.dx,z=j.dz;p.rotation.y=Math.atan2(-x,-z);j.grip=max(0,j.grip-dt)
let h=raycast([a.space,a.x,a.y-.49,a.z],[x,0,z],1.08,p)
if(!h){j.wall=false;j.vault=time.now+.26;return}
m.x=x*.72-z*right*2;m.z=z*.72+x*right*2;m.vy=forward<-.25?-2.7:4.3}
export function trail(p,dt,input,boxes,fish,remove){let v=p.voyage,j=p.peak??={},m=p.motion.move,a=p.at,t=time.now,r=p.strikeYaw??mainCamera.rotation.y,k=mainCamera.rotation.x,x=-sin(r),z=-cos(r),list=[...foes()].filter(o=>o.at?.space===a.space&&!o.valeDead&&o.jewel!==18&&o.jewel!==19&&o.jewel<=22),particles=j.parts??=[],shots=j.shots??=[]
if(a.space===1){for(let b of boxes)if(b.t?.at)list.push(b.t);if(fish)list.push(fish)}
function dist(o,b){return hypot(o.at.x-b.x,o.at.y+(o.jewel!==undefined?.86:0)-b.y,o.at.z-b.z)}
function burst(b,n,um=false){for(let i=0;i<n;i++){let h=i*2.4,d=um?13+i%10:2+i%4;particles.push({u:spawn({summitPart:um?14+i%2:16,passable:true,at:[a.space,b.x,b.y-.42,b.z],ends:t+(um?.74:.39)}),x:sin(h)*d,y:2+i%7,z:cos(h)*d})}}
function strike(b,d,n,um=false,heavy=false){for(let o of [...list,...near([a.space,b.x,b.y,b.z],d,'motorArt')]){if(!o.at||dist(o,b)>d)continue;let box=boxes.find(q=>q.t===o),u=o.at,dx=u.x-a.x,dz=u.z-a.z,l=hypot(dx,dz)||1
if(box){if(damageCrate(v,box,n,um)<=0){remove(o);box.t=null;box.resp=12}}else if(o===fish){damageShark(v,max(0,v.boss-(um?v.boss<=5?v.boss:min(15,v.boss-1):n/10)),um);o.white.pain=1}else if(o.jewel!==undefined){if(heavy||um){let D=um?4:.85;if(!raycast([a.space,u.x,u.y+.65,u.z],[dx/l,0,dz/l],D,p)){u.x+=D*dx/l;u.z+=D*dz/l}}realmHit(p,u.x,u.y,u.z,3,n,true,um,false,o)}else rebound(p,{thing:o,x:b.x,y:b.y,z:b.z,nx:-x,ny:0,nz:-z},[x,0,z],um);p.impactTime=t-.17;cue(p,slam);if(!um)burst(b,5)}}
j.parts=particles.filter(w=>{let b=w.u.at;if(!b||w.u.ends<=t)return false;b.x+=dt*w.x;b.y+=dt*(w.y-=dt*14);b.z+=dt*w.z;return true});particles=j.parts
if(j.chips){burst(a,19);j.chips=false}
if(!j.wall&&!m.airborne)j.grip=min(4,(j.grip??4)+dt*2);j.pitch=k
if(input.ultimate&&v.charge>=100&&!j.cook){j.cook=t+1.86;j.wall=false;j.hit=j.end=j.emEnd=0;v.charge=0;p.umLeft=75;cue(p,hiss,.56)}
if(j.cook){if(t>=j.cook){j.cook=0;burst(a,95,true);strike(a,13,165,true);cue(p,'cdn/sfx-heavy-explosion.mp3',.86);for(let i=0;i<12;i++){let h=i*2.4;spawn({at:[a.space,a.x+sin(h)*3,a.y,a.z+cos(h)*3],passable:true,color:[.78,.25,i%2?144:306],'fx/emit':{mist:18,glow:3,out:5,push:[sin(h)*11,4,cos(h)*11],lasts:.84},ends:t+.36})}page.moment('Cooking a Cursed Skull',4,2)}else if(!(j.tick>t)){cue(p,ping,1.3+sin(t*22)*.6,.22);j.tick=t+.15;spawn({at:[a.space,a.x+x*.71,a.y-.5,a.z+z*.71],passable:true,color:[.79,.24,147],'fx/emit':{mist:3,glow:1,out:.43,lasts:.55},ends:t+.15})}}
else if(!p.plunge){if(input.trick&&!m.swims){let h=raycast([a.space,a.x,a.y+.14,a.z],[x,0,z],.97,p);if(j.wall)j.wall=false;else if(h&&Math.abs(h.ny)<.49&&(j.grip??4)>.2){j.wall=true;j.dx=x;j.dz=z;j.grip??=4;cue(p,ping)}else if(!m.airborne){m.vy=13;cue(p,ping,1.7);burst(a,8);spawn({summitPart:8,at:[a.space,a.x,a.y-.63,a.z],passable:true,ends:t+.42})}}
if(input.fight)j.buffer=t+.32
if(j.buffer>t&&!(j.end>t)){j.combo=j.end>t-.68?(j.combo+1)%3:0;j.len=[.29,.38,.59][j.combo];j.end=t+j.len;j.hit=t+j.len*.52;j.buffer=j.emEnd=0;p.rotation.y=j.yaw=r;cue(p,swish,1.53-.35*j.combo)}
if(j.hit&&t>=j.hit){j.hit=0;strike({x:a.x-sin(j.yaw)*1.28,y:a.y,z:a.z-cos(j.yaw)*1.28},j.combo===1?2.42:1.81,[23,32,59][j.combo],false,j.combo===2)}
if((input.fire||v.umR.held)&&!v.umL.held&&!(j.cast>t-.48)&&!(j.end>t)){p.rotation.y=r;j.cast=t+.26;j.aim=t+.72;let D=[x*cos(k),sin(k),z*cos(k)],c=mainCamera.at,h=raycast(c,D,62,p),d=h?.distance||62,u=spawn({summitPart:10,at:[a.space,a.x-z*.32+x*.46,a.y+.18,a.z+x*.32+z*.46],rotation:[k,r,0],passable:true,color:[.79,.21,34],'fx/emit':{fire:3,smoke:1,glow:2,out:.16,lasts:.4},ends:t+3}),b=u.at,X=c.x+D[0]*d-b.x,Y=c.y+D[1]*d-b.y,Z=c.z+D[2]*d-b.z,s=33/max(.1,hypot(X,Y,Z));shots.push({u,x:X*s,y:Y*s+5/s,z:Z*s});cue(p,hiss,1.5)}}
j.shots=shots.filter(w=>{let b=w.u.at;if(!b||b.space!==a.space||w.u.ends<=t)return false;w.y-=dt*10;let l=hypot(w.x,w.y,w.z),D=[w.x/l,w.y/l,w.z/l],h=raycast([a.space,b.x,b.y,b.z],D,l*dt,p),d=h?.distance??l*dt;b.x+=D[0]*d;b.y+=D[1]*d;b.z+=D[2]*d;if(h||list.some(o=>o.at&&dist(o,b)<1)){if(h)pit(h,.18,a.space);strike(b,1.65,44);cue(p,ping,.81);w.u.ends=t+.14;return false}return true})}
