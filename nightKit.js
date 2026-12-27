import {raycast} from 'lib/ray'
import {sound} from 'lib/sound'
import {realmHit,foes} from './realm'
import {damageCrate,damageShark} from './umRate'
import {landed} from './principal'
const {sin,cos,hypot:H,min,max}=Math
export function nightKit(p,d,I,boxes,fish,remove){let v=p.voyage,j=p.dark??={},m=p.motion.move,t=time.now,a=p.at,s=a.space,c=mainCamera.at,r=mainCamera.rotation.y,k=mainCamera.rotation.x,x=-sin(r),z=-cos(r),D=[x*cos(k),sin(k),z*cos(k)],O=[s,c.x,c.y,c.z],here=[s,a.x,a.y,a.z];if(v.seat)return
let struck
const bay=v.story>=21?p.inquiry:null
function attack(q,R,n,um=false,pull=false){let hit=bay?.contact(q,R,n,um,pull)||false;struck=bay?.num&&n===23?bay.struck:null;if(bay){if(hit){landed(p);p.impactTime=t;if(n!==23)sound('cdn/sfx-heavy-leather-punch-impact.mp3',p)}return hit}for(let o of [...foes(),...boxes.map(b=>b.t),fish]){let u=o?.at;if(!u||u.space!==s||o.valeDead||H(u.x-q[1],u.y-q[2],u.z-q[3])>R)continue;hit=true;struck??=o;let b=boxes.find(b=>b.t===o);if(b){if(damageCrate(v,b,n,um)<=0){remove(o);b.t=null;b.resp=13}}else if(o===fish)damageShark(v,um?v.boss<=5?0:max(1,v.boss-15):max(0,v.boss-n/10),um);else{let boss=o.jewel===22;realmHit(p,u.x,u.y+.7,u.z,1,um&&boss&&o.valeHP>25?min(75,o.valeHP-1):n,true,um,false,o);if(o.at&&!boss){o.silkStop=t+.7;if(o.riot){let f=pull?-3:n>35?3:.42;o.at.x+=x*f;o.at.z+=z*f}}}}
if(hit){landed(p);p.impactTime=t;sound('cdn/sfx-heavy-leather-punch-impact.mp3',p)}return hit}
if(j.end){if(t>=j.end){j.end=0;attack(here,19,999,true);j.swing=t+.4;sound('cdn/sfx-thunderous-orchestral-brass-sting.mp3')}else{m.x=m.z=0;return}}
if(!bay?.hang&&(I.ultimate||v.ultimate.pressed||v.umL.held&&v.umR.held)&&v.charge>=100){j.melee=null;j.queue=0;v.charge=0;j.end=t+2.5;sound('cdn/sfx-low-synth-drop-rapid-keyboard-typing-sonar-pings.mp3');if(bay)bay.stun();else for(let o of foes())if(o.at&&H(o.at.x-a.x,o.at.z-a.z)<19)o.silkStop=j.end;return}
let press=I.fight||v.fight.pressed
if(m.airborne&&!(bay&&(m.swims||bay.hang))){j.queue=0;j.melee=null;if(press){j.down=true;j.hook=null;sound('cdn/sfx-heavy-wind-whoosh.mp3')}}else{
 if(press)j.queue=t+.24
 if(j.queue>t&&!(j.swing>t)&&!j.hook){
 j.queue=0;j.combo=j.swing>t-.68&&j.combo!=null?(j.combo+1)%3:0
 if(!j.combo){j.alt=!!j.nextAlt;j.nextAlt=!j.alt}
 let id=j.combo+(j.alt?3:0),duration=[.29,.38,.56,.33,.39,.49][id]
 j.swing=t+duration;j.melee={id,start:t,duration,yaw:r};p.rotation.y=r
 sound('cdn/sfx-fast-fist-swish.mp3',p,{rate:[1.24,1,.78,1.11,.95,.86][id]})
 }
 let b=j.melee
 if(b&&t<j.swing){let u=(t-b.start)/b.duration;p.rotation.y=b.yaw
 let X=-sin(b.yaw),Z=-cos(b.yaw)
 if(u<.39){let step=[1.65,2.25,2.55,1.9,1.6,2.3][b.id]*sin(u*8);m.x+=X*step*min(1,d*10);m.z+=Z*step*min(1,d*10)}
 if(!b.sent&&u>=.4){b.sent=true;let reach=b.id===2?1.28:1
 if(attack([s,a.x+X*reach,a.y,a.z+Z*reach],1.95,[19,26,42][j.combo]))b.freeze=t+.036}
 }else j.melee=null
}
if(j.down){if(m.airborne&&!(bay&&(m.swims||a.y<.38)))m.vy=-29;else{j.down=false;j.land=t+.39;spawn({at:[s,a.x,a.y-.84,a.z],rotation:[0,r,0],size:[3,1,3],passable:true,diveMark:true,ends:t+1.2});attack(here,3.6,56);sound('cdn/sfx-heavy-armor-ground-impact.mp3');spawn({at:[s,a.x,a.y-.85,a.z],passable:true,solarFx:2,size:[7,.12,7],ends:t+.23})}}
if(!bay?.hang&&(I.trick||v.trick.pressed)&&!(j.cool>t)){let anchor=bay?.aimAt(O,D,true),h=anchor?{distance:anchor[4]}:raycast(O,D,90,p);j.cool=t+.55;sound('cdn/sfx-pneumatic-grappling-hook-launch-motor-reel.mp3');if(h){let q=[s,c.x+D[0]*h.distance,c.y+D[1]*h.distance,c.z+D[2]*h.distance];if(anchor?.[5]||!attack(q,1.85,12,false,true)){j.hook=anchor?anchor.slice(0,4):q;if(bay)bay.grapple=anchor?.[5]||'';j.until=t+3.4;j.reel=t;j.cut=false;j.launch=null;j.flight=null}}}
const held=p.walk.jump.held||p.batJump,pressed=held&&!j.wasHeld;j.wasHeld=held
if(j.hook){let q=j.hook,X=q[1]-a.x,Y=q[2]-a.y,Z=q[3]-a.z,L=H(X,Y,Z),flat=H(X,Z)
 if(pressed)j.cut=true
 if(t>j.until||s!==q[0]||L<1.7||held&&m.airborne&&(L<5||j.cut&&t-j.reel>.11)){
  j.hook=null;j.cut=false
  if(j.launch&&s===q[0]&&t<=j.until){j.launch.until=t+.38;if(!held)m.vy=max(7,j.launch.vy)}else j.launch=null
 }else{m.x=X*30/L;m.z=Z*30/L;m.vy=Y*30/L+3;p.rotation.y=Math.atan2(-X,-Z)
 j.launch={yaw:flat>.1?p.rotation.y:r,speed:H(m.x,m.z,m.vy),pitch:Math.atan2(m.vy,H(m.x,m.z)),vy:m.vy}}
}
let kick=j.launch?.until>t,glide=m.airborne&&!m.swims&&!j.hook&&!j.down&&held&&(kick||j.glide||m.vy<.1)
if(glide){
 if(!j.glide)sound('cdn/sfx-heavy-cloth-cape-snap-in-wind.mp3')
 let f=j.flight??=(kick?j.launch:{yaw:r,speed:max(10,H(m.x,m.z,m.vy)),pitch:Math.atan2(m.vy,max(9,H(m.x,m.z)))})
 j.launch=null
 let yaw=r-p.walk.move.right*.92-f.yaw,turn=Math.atan2(sin(yaw),cos(yaw)),bank=Math.tanh(1.8*turn)
 j.bank=(j.bank||0)+(bank-(j.bank||0))*(1-Math.exp(-6*d))
 f.yaw+=j.bank*d*(p.walk.glideTurn?.value||2.6)*min(1.3,22/f.speed)
 // Gravity trades height for speed; banking adds induced drag. Low airspeed forces the nose down.
 let nose=k-.53*max(0,p.walk.move.forward)+.61*max(0,-p.walk.move.forward),lift=min(.43,(f.speed-17)*.07)
 let goal=max(-1.18,min(lift,nose)-.055*j.bank*j.bank)
 f.pitch+=(goal-f.pitch)*(1-Math.exp(-2.45*d))
 f.speed=min(39,max(8,f.speed-d*(12*sin(f.pitch)+.0078*f.speed*f.speed+.85*j.bank*j.bank)))
 let run=f.speed*cos(f.pitch);m.x=-sin(f.yaw)*run;m.z=-cos(f.yaw)*run;m.vy=f.speed*sin(f.pitch);p.rotation.y=f.yaw
}else{j.flight=null;j.bank=0;if(!j.hook&&!kick)j.launch=null}
j.glide=glide
if(!bay?.hang&&(I.fire||v.fire.held||v.rt.held)&&!(j.next>t)){j.next=t+.26;j.throw=t+.31;p.rotation.y=r;sound('cdn/sfx-metal-blade-throw-spinning-whir.mp3');let mark=bay?.aimAt(O,D,false),h=mark?null:raycast(O,D,85,p),L=h?.distance||85;let b=spawn({at:here,saga:21,rotation:[1.57,r,0],ends:t+1.6,passable:true});(j.shots??=[]).push({b,q:mark?mark.slice(0,4):[s,c.x+D[0]*L,c.y+D[1]*L,c.z+D[2]*L],face:h&&{nx:h.nx,ny:h.ny,nz:h.nz,thing:h.thing}})}
for(let f of j.shots||[]){let b=f.b,u=b.at;if(!u)continue;let X=f.q[1]-u.x,Y=f.q[2]-u.y,Z=f.q[3]-u.z,L=H(X,Y,Z),g=min(1,58*d/max(.001,L));u.x+=X*g;u.y+=Y*g;u.z+=Z*g;b.rotation.z+=34*d;if(s!==u.space){destroy(b);continue}
let hit=attack([s,u.x,u.y,u.z],1.52,23),surface=g===1&&f.face
if(!hit&&!surface){if(g===1)destroy(b);continue}
let target=surface?surface.thing:struck,base=target?.at
if(hit&&!surface&&!base){destroy(b);continue}
let nx=surface?surface.nx:-X/(L||1),ny=surface?surface.ny:-Y/(L||1),nz=surface?surface.nz:-Z/(L||1)
let px=u.x,py=u.y,pz=u.z
if(!surface){let yaw=Math.atan2(nx,nz);nx=sin(yaw);nz=cos(yaw);ny=0;px=base.x+.29*nx;py=base.y+(target===fish||target?.valeHP==null?0:.91);pz=base.z+.29*nz}
px+=nx*.076;py+=ny*.076;pz+=nz*.076
if(base?.space===s){let turn=target.rotation?.y||0,C=cos(turn),S=sin(turn),dx=px-base.x,dz=pz-base.z;b.at=[target,C*dx-S*dz,py-base.y,S*dx+C*dz];let xx=C*nx-S*nz;nz=S*nx+C*nz;nx=xx}else b.at=[s,px,py,pz]
b.rotation=[0,Math.atan2(-nz,nx),Math.asin(max(-1,min(1,ny)))]
b.ends=t+4;if(bay?.num)bay.props.push(b);f.stuck=true;sound('cdn/sfx-metallic-ricochet-clang.mp3',b,{rate:.84,gain:.65})
}j.shots=j.shots?.filter(f=>!f.stuck&&f.b.at)}
