import {raycast} from 'lib/ray'
import {pose} from './caseRig'
import {tracer,impact} from './incidentArt'
import {inflict,lineClear} from './crimeTargets'
import {hurt} from './trauma'
import {sound} from './heroMix'
const {hypot:H,abs,sin,cos,min,max,atan2,PI}=Math, sat=x=>max(0,min(1,x)), dist=(a,b)=>H(a.x-b.x,a.z-b.z),lookAt=(a,b)=>atan2(a.x-b.x,a.z-b.z)
function face(j,b,dt){let r=j.o.rotation,d=lookAt(j.o.at,b)-r.y;r.y+=atan2(sin(d),cos(d))*min(1,dt*13)}
function move(e,j,x,z,s,dt){let o=j.o,a=o.at,d=H(x-a.x,z-a.z);if(d<.12)return 0
 let D=min(d,dt*s),dx=(x-a.x)/d,dz=(z-a.z)/d,across=0
 for(let f of e.actors){if(f===j||f.o.valeDead||f.o.inCab)continue;let b=f.o.at,u=b.x-a.x,w=b.z-a.z;if(u*u+w*w<1.32&&dx*u+dz*w>0)across+=((u*dz-w*dx)>0?-1:1)*1.28}
 for(let b of e.cover){let u=b.at.x-a.x,w=b.at.z-a.z;if(abs(u)<1.41&&abs(w)<1.04&&dx*u+dz*w>0)across+=u*dz-w*dx>0?-1.7:1.7}
 for(let {root} of e.motors){let b=root.at,u=b.x-a.x,w=b.z-a.z;if(H(u,w)<2.43&&dx*u+dz*w>0)across+=u*dz-w*dx>0?-1.91:1.91}
 let A=atan2(dx,dz)+Math.atan(across),u=sin(A),w=cos(A)
 if(raycast([21,a.x,a.y+.78,a.z],[u,0,w],D+.35)){A+=j.dir*1.31;u=sin(A);w=cos(A);if(raycast([21,a.x,a.y+.78,a.z],[u,0,w],D+.34)){j.dir*=-1;return 0}}
 let X=a.x+u*D,Z=a.z+w*D,ground=raycast([21,X,a.y+.47,Z],[0,-1,0],1.1)
 if(!ground||ground.y<5.8||ground.y>6.41)return 0
 face(j,{x:a.x+u,z:a.z+w},dt);a.x=X;a.z=Z;o.floorY=a.y=ground.y+.008;return D/max(.001,dt)}
function clean(j){if(j.beam?.at)destroy(j.beam);j.beam=null}
function muzzle(j){let a=j.o.at,r=j.o.rotation.y;return {x:a.x-.66*sin(r)+.18*cos(r),y:a.y+1.35,z:a.z-.66*cos(r)-.18*sin(r)}}
function fire(j,b,cop=false){let a=muzzle(j);tracer(a,b,cop?8:7);impact([21,a.x,a.y,a.z],true,false);sound(j.kind==='rifle'?'cdn/sfx-single-submachine-gun-shot-metallic-clack.mp3':'cdn/sfx-revolver-shot.mp3',j.o,{gain:cop?.22:.44})}
function patrol(e,j,dt){let o=j.o,a=o.at
 if(!e.engaged||e.cleared)return pose(j.h,e.cleared?'idle':'cover',e.age,0,dt)
 let f=e.crew.find(k=>!k.o.valeDead&&!k.o.inCab&&dist(a,k.o.at)<40);if(!f)return pose(j.h,'cover',e.age,0,dt)
 let b=f.o.at;face(j,b,dt);let gap=o.next-e.age
 if(gap<0){o.next=e.age+3.4;let end={x:b.x,y:b.y+1,z:b.z};if(lineClear(muzzle(j),end,o)){fire(j,end,true);inflict(e.player,f.o,4,false,false,true)}j.fired=e.age}
 let t=e.age-(j.fired??-2);pose(j.h,t<.24?'fire':gap<.8?'aim':'cover',t<.24?t/.24:e.age,0,dt)}
function attack(p,e,j,b,dt){let o=j.o,a=o.at,q=o.attack,now=e.age,k=(now-q.start)/q.wind
 if(k<1){if(k<.57){q.aim={x:b.x,y:b.y+(q.atCop?1:p.voyage.seat?.at?.y?.84:.12),z:b.z}}face(j,q.aim,dt);if(j.gun)j.beam=tracer(muzzle(j),q.aim,6,j.beam);pose(j.h,j.gun?'aim':'wind',sat(k),0,dt);return}
 clean(j)
 if(!q.sent){q.sent=true;let end=q.aim,d=dist(a,b),reach=j.big?3.54:2.46
 if(j.gun){fire(j,end);if(--j.clip===0)j.reload=now+.36}else sound('cdn/sfx-heavy-wind-whoosh.mp3',o,{gain:.6,rate:j.big?.77:1.12})
 if(!q.atCop&&p.voyage.hp>0&&e.distance<80&&abs(b.y-end.y)<2.3&&lineClear({x:a.x,y:a.y+1,z:a.z},end,p)&& (j.gun?dist(end,b)<1.52:d<reach&&abs(b.y-a.y)<2.28&&dist(end,b)<2.02)&&!(e.invuln>now)){
 let n=j.gun?6:j.big?14:o.crimeKind==='pipe'?8:6;e.invuln=now+.77;hurt(p,n,j.gun?'GOTHAM • GUNSHOT':j.big?'GOTHAM • HEAVY SWING':'GOTHAM • MUGGER',(b.x-a.x)/max(1,d)*4,(b.z-a.z)/max(1,d)*4,1.3);if(!j.gun)sound('cdn/sfx-heavy-punch-smack.mp3',p,{gain:.63})}}
 let u=(now-q.start-q.wind)/(j.gun?.26:.5);pose(j.h,j.gun?'fire':'strike',sat(u),0,dt);if(u>=1){o.attack=null;o.next=now+(j.big?1.9:1.26)+.38*j.i%1}}
export function actCrew(p,e,j,dt){let o=j.o,a=o.at,t=e.age,b=p.voyage.seat?.at||p.at,h=j.h
 if(o.inCab)return
 const play=(action,phase=t,v=0)=>pose(h,action,phase,v,dt),go=(action,x,z,s)=>play(action,t,move(e,j,x,z,s,dt))
 if(j.kind==='cop')return patrol(e,j,dt)
 if(j.kind==='civilian'){face(j,e.engaged?b:e.crew[0].o.at,dt);return play(e.cleared?'thanks':'panic',e.cleared?sat(e.clearAge):t)}
 if(o.valeDead){clean(j);if(o.kx&&!o.yields&&t-o.downAt<.37)knock(e,j,dt);return play(o.yields?'yield':'down',sat((t-o.downAt)/.86))}
 if(!e.engaged){if(e.tier===1){let u=t%6.5;face(j,j.kind==='hood'?e.victim.o.at:{x:e.x+e.dz*4*sin(t),z:e.z-e.dx*4*cos(t)},dt);return play(j.kind==='hood'&&u>3&&u<4.3?'snatch':'menace',u>3&&u<4.3?(u-3)/1.3:t)}
 if(e.tier===3){if(j.i===2){let u=t%14;if(u>6.1&&u<7.35)return play('load',(u-6.1)/1.25);return go(u<6.1?'loot':'run',-298.98,u<6.1?110.55:88.5,4.2)}
 face(j,e.motors[1+j.i%2].root.at,dt);return play(j.gun?'cover':'menace')}
 return play('idle')}
 if(o.kx)knock(e,j,dt)
 if(o.silkAir){let q=o.silkAir,u=sat((time.now-q.start)/q.span);a.y=o.floorY+sin(PI*u)*q.height;if(u>=1)o.silkAir=null}else if(!o.baggedUntil||o.baggedUntil<time.now)a.y=o.floorY
 if(o.stagger>time.now||o.silkStop>time.now||o.baggedUntil>time.now){clean(j);o.attack=null;return play('hit',min(.63,(time.now-(o.hitAt??time.now-.1))*3))}
 let lure=p.germ?.decoy?.until>t?p.germ.decoy:p.scav?.decoy;if(lure?.until>t&&dist(a,lure)<10&&!o.attack){face(j,lure,dt);return dist(a,lure)>1.2?go('run',lure.x,lure.z,3.6):play('menace')}
 if(j.beam&&!o.attack)clean(j)
 if(o.attack)return attack(p,e,j,o.attack.atCop?e.motors[1].root.at:b,dt)
 if(e.tier===1&&j.kind==='hood'&&t-e.since<4.8&&t-e.since>.72&&!o.hitAt){let x=e.originalX+e.dx*24,z=e.originalZ+e.dz*24;return go('flee',x,z,4.45)}
 if(e.runner===j&&!e.engine.valeDead&&!e.escaping){let van=e.car.root.at;if(dist(a,van)>3.52)return go('loot',van.x-2.95,van.z,4.8);j.loaded??=t;if(t-j.loaded<1.28)return play('load',(t-j.loaded)/1.28);e.escaping=true;o.inCab=true;return}
 if(j.reload&&t>=j.reload){if(t-j.reload<1.63){if(!j.racked){j.racked=true;sound('cdn/sfx-pistol-magazine-reload-metallic-slide-rack.mp3',o)}return play('reload',(t-j.reload)/1.63)}j.reload=null;j.racked=false;j.clip=3}
 let d=dist(a,b),range=j.gun?33:j.big?2.53:1.78,atCop=e.tier===3&&j.gun&&j.i===1&&e.remaining>2&&(j.clip===3||d>32),aim=atCop?e.motors[1].root.at:b
 if(atCop)d=dist(a,aim)
 if(e.distance>72&&!atCop)return play(j.gun?'cover':'idle')
 if(o.next<=t&&e.nextAttack<t&&d<range&&(j.gun||abs(b.y-a.y)<2.4)&&lineClear({x:a.x,y:a.y+1.41,z:a.z},{x:aim.x,y:aim.y+(atCop?1:0),z:aim.z},p)){
 let wind=j.gun?.97:j.big?1.18:.72;o.attack={start:t,wind,atCop};o.valeWind=time.now+wind;e.nextAttack=t+(atCop?.35:e.tier===1?1.36:.84);return attack(p,e,j,aim,dt)}
 if(j.gun&&t<o.next&&e.cover[j.i]){let c=e.cover[j.i].at;if(dist(a,c)>1.45)return go('run',c.x,c.z-1,3.33);face(j,b,dt);return play('cover')}
 if(d>range*.81&&d<82&&!atCop)return go('run',b.x,b.z,j.big?3.66:j.gun?4.3:5.28)
 face(j,aim,dt);return play(j.gun?'cover':'idle')}
function knock(e,j,dt){let o=j.o,b=o.at,x=o.kx,z=o.kz,k=min(1,dt*9);o.kx*=1-k;o.kz*=1-k;if(H(x,z)<.01){o.kx=o.kz=0;return}move(e,j,b.x+x,b.z+z,H(x,z)*9,dt)}
