import {fx66} from './bayFoley'
import {sound} from 'lib/sound'
const {sin:S,cos:C,abs,min,max,hypot:H,atan2:A}=Math,sat=t=>min(1,max(0,t))
export function contact(p,s,[,x,y,z],r,n,um,pull){let hit=false,t=s.t,v=p.voyage;s.struck=null
 for(let q of s.nodes){if(q.hp<=0||H(x-q.x,y-q.y,z-q.z)>r+(q.actor? .54:.88))continue
 if(q.kind==='VALVE'&&n!==23)continue
 hit=true;let was=q.hp,dmg=um?q.boss?Math.floor(.05*q.max):q.max:n
 if(q.n===5){if(was<=.05*q.max){if(um||pull||n===23){s.flash('FINISH WITH A STRIKE OR DIVE');continue}dmg=was}else dmg=min(dmg,was-Math.floor(.049*q.max))}
 if(q.n===2&&n===23&&q.wind==null&&!(s.breachShield>t)){dmg=7;s.flash('SHIELDED   /   INTERRUPT THE WINDUP')}
 q.hp=max(0,q.hp-dmg);q.stun=t+(q.boss?.29:.57);if(q.wind!=null&&(um||n===23||n>=42)){q.wind=null;q.next=t+2.9;s.flash(q.kind+'   /   INTERRUPTED',1);if(q.n===2)s.breachShield=t+4}
 if(q.actor){if(n===23&&q.hp>0&&!s.struck)s.struck=q.actor.body;if(pull){q.x+=(p.at.x-q.x)*.23;q.z+=(p.at.z-q.z)*.23}if(!um&&n!==23){q.x-=S(p.rotation.y)*.35;q.z-=C(p.rotation.y)*.35}q.impact=t;if(!um)v.charge=min(100,v.charge+(n===23?3:8))}
 if(q.hp)continue;q.dead=t;if(q.floor)q.floor.at.y=-90;if(q.o)q.o.at.y=-90
 if(q.actor){for(let part of [q.area,q.beam,q.smoke])if(part)part.at.y=-90;fx66('gong',.22);q.exitX=q.x>=0?9:-9;s.flash(q.kind+'   /   '+(s.num===24?'DOWN':'OVERBOARD'),1.1)}
 else if(q.kind==='VALVE'){s.fuse+=20;s.wet=t;s.shower.at=s.P(q.x,8,q.z);s.flash('DRENCHED    +20 s');sound('cdn/sfx-water-splash.mp3');fx66('blink',.31)}else{s.flash(q.kind+'   /   CLEARED',1);sound('cdn/sfx-wood-crate-smashing.mp3',p,{gain:.38});for(let i=0;i<7;i++){let o=s.art(12,q.x,q.y,q.z);o.size=[.21,.064,.25];s.splinters.push({o,i,t,x:q.x,y:q.y,z:q.z})}}
 }return hit}
export function melee(p,s,d){let t=s.t,a=p.at,pier=s.num===24,deck=s.deckZ,pick=1e6;s.target=null;s.nearFoe=null
 for(let q of s.nodes){if(!q.actor)continue;let {actor:o,n,x,y,z}=q
 if(!q.hp){if(q.gone||n===5)continue;let h=sat((t-q.dead)/1.13);o.pose(pier?x:x+((q.exitX??9)-x)*h,y-.9+(pier?0:3.3*S(h*3.14)-h*3.7),z+2*h,0,t,0,0,h);o.body.at.space=s.space;if(h>=1){q.gone=true;o.body.at.y=-60;if(!pier)s.foam(q.exitX??9,0,z)}continue}
 let dx=a.x-x,dz=a.z-z,l=H(dx,dz)||.01,r=A(-dx,-dz),w=0,swing=0,hop=0,attack=n===6?2.15:n===5?4.3:n===3?9:28,can=t>s.freeze&&!(q.stun>t),range=H(l,y-a.y)
 if(pier&&abs(a.z-q.home)>47)continue
 if(!pier&&q.boss&&range<pick){pick=range;s.target=q}
 if(n===6&&!pier&&(!s.nearFoe||range<s.nearFoe.dist))s.nearFoe={q,dist:range}
 if(q.area)q.area.at.y=-80;if(q.beam)q.beam.at.y=-90;if(q.smoke)q.smoke.at.y=-90
 if(can&&s.play){if(q.wind==null&&t>=q.next&&range<attack&&abs(y-a.y)<2.2){q.wind=t;q.yaw=r;q.aim=[a.x,a.y,a.z];q.next=t+(q.boss?n===5?2.24:5.1:3.3);if(q.boss)fx66('ping',.19)}
 if(q.wind!=null){let f=t-q.wind,delay=n===2?1.49:n===5?.62:.89,h=f-delay,[X,Y,Z]=q.aim;r=q.yaw;let radius=n===4?3.4:n===3?2.94:n===5?2.24:1.54;q.area.at=s.P(X,y-.83,Z);q.area.size=[radius,1,radius];swing=h<0?-.28:min(1,6*h);if(h<0&&q.boss)s.alert=['','','DEHYDRATOR   /   INTERRUPT OR TAKE COVER','UMBRELLA GAS   /   CLEAR THE RING','RIDDLE BOMB   /   MOVE','WHIP   /   EVADE'][n]
 if(n===2){let turn=r+.49*max(0,h)-.22,blocked=false,len=34;for(let j=0;j<=34;j+=.4)if(abs(x-j*S(turn))<3.1&&abs(z-j*C(turn)-deck+7)<4.1){len=j;break}q.beam.at=s.P(x,y+.43,z);q.beam.rotation.y=turn;q.beam.size=[h<0?.17:1,h<0?.17:1,len];let along=-dx*S(turn)-dz*C(turn);if(h>0&&along>0&&along<len&&abs(dx*C(turn)-dz*S(turn))<1.14&&abs(a.y-y)<1.42)s.hurt(14,'DEHYDRATED')}
 else if(h>=0){if(q.smoke){q.smoke.at=s.P(X,y-.81,Z);q.smoke.size.x=radius}if(H(a.x-X,a.z-Z)<radius&&abs(a.y-y)<1.7)s.hurt(q.boss?10:6,q.kind)}
 if(h>(n===2?1.02:q.smoke?.93:n===5?.52:.23)){q.wind=null;q.area.at.y=-90}}
 else if(!q.perch&&l>1.38&&l<(pier?18:56)&&abs(y-a.y)<5){let speed=d*(n===5?5.87:n===4?4.18:q.boss?2.25:2.87),side=q.boss?.42*S(t*2.98+n):.21*S(q.home);if(n===5)hop=1.54*max(0,S(t*3.3))**4
 let nx=x+speed*(dx+dz*side)/l,nz=z+speed*(dz-dx*side)/l
 if(!pier&&abs(nx)<3.53&&abs(nz-deck+7)<4.5){if(abs(z-deck+7)>=4.5){nx=x+Math.sign(x||1)*speed;nz=z}else {nx=x;nz=z+Math.sign(z-deck+7)*speed}}
 q.x=pier?nx:max(-5.8,min(5.8,nx));q.z=pier?nz:max(deck-24,min(deck+24,nz));w=.63}}
 if(n===5&&s.catStart&&t-s.catStart<1.65){let h=sat((t-s.catStart)/1.65);hop=(1-h)*5.8+S(h*3.14)*2.7;q.z=deck-6+9*h}
 o.pose(q.x,y-.9+hop,q.z,r,t,w,swing);o.body.at.space=s.space;if(q.impact>t-.27)o.body.rotation.x=.45*(1-(t-q.impact)/.27);if(q.weapon){q.weapon.rotation.x=.31*swing;q.weapon.rotation.y=.55*swing;if(n===5)q.weapon.size.z=swing>.1?1:.31}
 }
}
