import {raycast} from 'lib/ray'
import {sound} from 'lib/sound'
import {realmHit,foes} from './realm'
import {damageCrate,damageShark} from './umRate'
import {landed} from './principal'
const {sin,cos,hypot:H,min,max}=Math
export function nightKit(p,d,I,boxes,fish,remove){let v=p.voyage,j=p.dark??={},m=p.motion.move,t=time.now,a=p.at,s=a.space,c=mainCamera.at,r=mainCamera.rotation.y,k=mainCamera.rotation.x,x=-sin(r),z=-cos(r),D=[x*cos(k),sin(k),z*cos(k)],O=[s,c.x,c.y,c.z],here=[s,a.x,a.y,a.z];if(v.seat)return
let struck
function attack(q,R,n,um=false,pull=false){let hit=false;struck=null;for(let o of [...foes(),...boxes.map(b=>b.t),fish]){let u=o?.at;if(!u||u.space!==s||o.valeDead||H(u.x-q[1],u.y-q[2],u.z-q[3])>R)continue;hit=true;struck??=o;let b=boxes.find(b=>b.t===o);if(b){if(damageCrate(v,b,n,um)<=0){remove(o);b.t=null;b.resp=13}}else if(o===fish)damageShark(v,um?v.boss<=5?0:max(1,v.boss-15):max(0,v.boss-n/10),um);else{let boss=o.jewel===22;realmHit(p,u.x,u.y+.7,u.z,1,um&&boss&&o.valeHP>25?min(75,o.valeHP-1):n,true,um,false,o);if(o.at&&!boss){o.silkStop=t+.7;if(o.riot){let f=pull?-3:n>35?3:.42;o.at.x+=x*f;o.at.z+=z*f}}}}
if(hit){landed(p);p.impactTime=t;sound('cdn/sfx-heavy-leather-punch-impact.mp3',p)}return hit}
if(j.end){if(t>=j.end){j.end=0;attack(here,19,999,true);j.swing=t+.4;sound('cdn/sfx-thunderous-orchestral-brass-sting.mp3')}else{m.x=m.z=0;return}}
if((I.ultimate||v.ultimate.pressed||v.umL.held&&v.umR.held)&&v.charge>=100){v.charge=0;j.end=t+2.5;sound('cdn/sfx-low-synth-drop-rapid-keyboard-typing-sonar-pings.mp3');for(let o of foes())if(o.at&&H(o.at.x-a.x,o.at.z-a.z)<19)o.silkStop=j.end;return}
if(I.fight||v.fight.pressed){if(m.airborne){j.down=true;j.hook=null;sound('cdn/sfx-heavy-wind-whoosh.mp3')}else if(!(j.swing>t)){j.combo=j.swing>t-.7?(j.combo+1)%3:0;j.swing=t+.4;p.rotation.y=r;sound('cdn/sfx-fast-fist-swish.mp3');attack([s,a.x+x,a.y,a.z+z],1.95,[19,26,42][j.combo])}}
if(j.down){if(m.airborne)m.vy=-29;else{j.down=false;j.land=t+.39;attack(here,3.6,56);sound('cdn/sfx-heavy-armor-ground-impact.mp3');spawn({at:[s,a.x,a.y-.85,a.z],passable:true,solarFx:2,size:[7,.12,7],ends:t+.23})}}
if((I.trick||v.trick.pressed)&&!(j.cool>t)){let h=raycast(O,D,90,p);j.cool=t+.55;sound('cdn/sfx-pneumatic-grappling-hook-launch-motor-reel.mp3');if(h){let q=[s,c.x+D[0]*h.distance,c.y+D[1]*h.distance,c.z+D[2]*h.distance];if(!attack(q,1.85,12,false,true)){j.hook=q;j.until=t+3.4}}}
if(j.hook){let q=j.hook,X=q[1]-a.x,Y=q[2]-a.y,Z=q[3]-a.z,L=H(X,Y,Z);if(t>j.until||L<1.7||s!==q[0]){j.hook=null;m.vy=7}else{p.rotation.y=r;m.x=X*30/L;m.vy=Y*30/L+3;m.z=Z*30/L;spawn({at:[s,a.x+X/2,a.y+Y/2,a.z+Z/2],size:[.024,.024,L],rotation:[Math.asin(Y/L),Math.atan2(-X,-Z),0],color:[.52,.03,238],passable:true,'shape/box':true,ends:t+.04})}}
let glide=m.airborne&&!j.hook&&!j.down&&m.vy<.1&&(p.walk.jump.held||p.batJump);if(glide){if(!j.glide)sound('cdn/sfx-heavy-cloth-cape-snap-in-wind.mp3');m.vy=max(a.space===21||a.space===4?-3.65:-3,m.vy);m.x=x*15;m.z=z*15;p.rotation.y=r}j.glide=glide
if((I.fire||v.fire.held||v.rt.held)&&!(j.next>t)){j.next=t+.26;j.throw=t+.31;p.rotation.y=r;sound('cdn/sfx-metal-blade-throw-spinning-whir.mp3');let h=raycast(O,D,85,p),L=h?.distance||85;let b=spawn({at:here,saga:21,rotation:[1.57,r,0],ends:t+1.6,passable:true});(j.shots??=[]).push({b,q:[s,c.x+D[0]*L,c.y+D[1]*L,c.z+D[2]*L],face:h&&{nx:h.nx,ny:h.ny,nz:h.nz,thing:h.thing}})}
for(let f of j.shots||[]){let b=f.b,u=b.at;if(!u)continue;let X=f.q[1]-u.x,Y=f.q[2]-u.y,Z=f.q[3]-u.z,L=H(X,Y,Z),g=min(1,58*d/max(.001,L));u.x+=X*g;u.y+=Y*g;u.z+=Z*g;b.rotation.z+=34*d;if(s!==u.space){destroy(b);continue}
let hit=attack([s,u.x,u.y,u.z],1.52,23),surface=g===1&&f.face
if(!hit&&!surface){if(g===1)destroy(b);continue}
let target=surface?surface.thing:struck,base=target?.at
if(hit&&!surface&&!base){destroy(b);continue}
let nx=surface?surface.nx:-X/(L||1),ny=surface?surface.ny:-Y/(L||1),nz=surface?surface.nz:-Z/(L||1)
let px=u.x,py=u.y,pz=u.z
if(!surface){let yaw=Math.atan2(nx,nz);nx=sin(yaw);nz=cos(yaw);ny=0;px=base.x+.29*nx;py=base.y+(target===fish||target?.valeHP==null?0:.91);pz=base.z+.29*nz}
px+=nx*.118;py+=ny*.118;pz+=nz*.118
if(base?.space===s){let turn=target.rotation?.y||0,C=cos(turn),S=sin(turn),dx=px-base.x,dz=pz-base.z;b.at=[target,C*dx-S*dz,py-base.y,S*dx+C*dz];let xx=C*nx-S*nz;nz=S*nx+C*nz;nx=xx}else b.at=[s,px,py,pz]
b.rotation=[.58,Math.atan2(-nz,nx),0];b.rotation.x=0;b.rotation.z=Math.asin(max(-1,min(1,ny)))
b.ends=t+4;f.stuck=true;sound('cdn/sfx-metallic-ricochet-clang.mp3',b,{rate:.84,gain:.65})
}j.shots=j.shots?.filter(f=>!f.stuck&&f.b.at)}
