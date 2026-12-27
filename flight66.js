import {point,P,sat} from './peril66'
import {fx66} from './bayFoley'
import {poseWard} from './ward66'
import {poseBell} from './bell66'
const {sin:S,cos:C,atan2:A,min,max,hypot:H,abs}=Math
export function frame66(p,at,q,f=1){let x=at[1]-q[1],y=at[2]-q[2],z=at[3]-q[3];p.caseCam={at,r:[A(-y,H(x,z)),A(x,z),0],f:f*(canvas.width<canvas.height?1.26:1)}}
export function lock66(p,at,r){let m=p.motion.move;p.at=at;p.rotation.y=r;m.vy=m.x=m.z=m.y=0;m.swims=m.airborne=false;p.dip=null}
export function actors66(p,s){let b=s.bird,t=s.t,l=s.clamp&&!s.out?sat((t-s.clamp)*1.5)*(1-sat((t-s.clamp-5)*2)):0
 poseBell(s.bell,b.x,b.y,b.z,b.r,b.pitch,b.roll,b.ladder,t,!!s.drop);let [,x,y,z]=point(b,.4,.98,-.38);poseWard(s.robin,x,y+.4*b.roll+.38*b.pitch,z,b.r,b.pitch,b.roll,t,l,t<4?.94:0)
 if(s.pilot)lock66(p,point(b,-.4,.98-.4*b.roll+.38*b.pitch,-.38),b.r)
 s.rotor.gain=.24*min(1,18/max(1,H(p.at.x-b.x,p.at.z-b.z)))
}
export function pilot66(p,s,d,I,use,jump,ctl){let b=s.bird,t=s.t,v=p.voyage,E=mainCamera.eye.look,hand=p.walk.move,skip=abs(hand.forward)+abs(hand.right)>.16||jump||use||v.ok.pressed
 if(!s.play){b.z=815-7*t;b.y=35-1.1*t;b.pitch=-.053;let target=point(b,0,1.18,0);if(t<5.6)frame66(p,point(b,8-1.12*t,3.4-.36*t,-6+ .55*t),target,.85);else if(t<10)frame66(p,P(17-t,6,24),P(.5,3.5,6),.82);else frame66(p,point(b,-7+1.21*(t-10),4.8,11),point(b,0,1,-3),.95);if(!skip&&t<15)return;s.play=true;E.turn=0;E.tilt=-.06}
 let vel=hand.forward*(v.dash.held?25:18),strafe=hand.right*13,k=1-Math.exp(-d*3.35),r=E.turn,dist=H(b.x,b.z),floor=dist<18?15.7:1.1,up=p.walk.jump.held||p.touchWing,down=p.skyKeys.sink.held||s.ui[5].press.held
 b.r+=A(S(r-b.r),C(r-b.r))*k;b.vx+=((strafe*C(r)-vel*S(r))-b.vx)*k;b.vz+=((-strafe*S(r)-vel*C(r))-b.vz)*k;b.vy+=((up?10:down?-9:0)-b.vy)*k;b.x+=d*b.vx;b.z+=d*b.vz;b.y=max(floor,min(132,b.y+d*b.vy));b.pitch+=(-vel*.005-b.pitch)*k;b.roll+=(-strafe*.015-b.roll)*k
 let tlt=max(-1.12,min(.47,E.tilt-.24)),boom=canvas.width<canvas.height?18:12,ta=P(b.x,b.y+1.9,b.z),at=P(b.x+boom*S(r)*C(tlt),max(.46,b.y+1.9-boom*S(tlt)),b.z+boom*C(r)*C(tlt));frame66(p,at,ta,1.02)
 s.task=dist>36?'Fly to Schmidlapp’s yacht':'Over the deck  /  Deploy the ladder';s.hint=ctl('WASD  Fly   •   Space / Ctrl  Altitude   •   F  Leap','L  Fly   •   ✕ / ○  Altitude   •   □  Leap','');if(dist<320)s.say(9)
 if(dist<40){s.prompt=ctl('E','△','TAP')+'   Bat-Ladder  /  Descend'}
 if(use&&dist<40){b.vx=b.vz=b.vy=0;b.ladder=1;s.hang=true;s.rung=1;s.toDeck=true;s.pilot=false;s.stage='ladder';s.play=true;fx66('catch');s.grab=t;return}
 if(v.fight.pressed||s.ui[6].press.pressed||I.fight){s.pilot=false;s.stage='club';p.caseCam=null;lock66(p,point(b,-1.6,.4,-.81),b.r);let m=p.motion.move;m.vy=4.8;m.airborne=true;m.x=b.vx;m.z=b.vz;E.tilt=-.5}
}
export function partner66(p,s,d){let a=p.at,b=s.bird,t=s.t,q=s.fish,lad=s.grapple==='ladder'&&p.dark?.hook
 if(s.toDeck){let f=1-Math.exp(-d*2.7);b.y+=(16-b.y)*f;b.z+=(9-b.z)*f;b.x+=(-.7-b.x)*f;b.r*=1-f;b.ladder=min(13,b.ladder+d*6)}
 else if(!s.hang&&!lad){let orbit=t*.22,L=s.finish?.7:s.ship?8:6,dx=a.x+(s.finish?0:S(orbit)*L),dz=a.z+(s.finish?-1:C(orbit)*L),g=H(dx-b.x,dz-b.z),f=min(1,d*min(s.finish?3:.91,27/max(.001,g))),alt=s.ship&&H(dx,dz)<22?17:max(11.2,a.y+6);b.x+=(dx-b.x)*f;b.z+=(dz-b.z)*f;b.y+=(alt+.21*S(t*2)-b.y)*min(1,2*d);b.r+=A(S((q?A(b.x-q.x,b.z-q.z):0)-b.r),C((q?A(b.x-q.x,b.z-q.z):0)-b.r))*d*1.3;b.ladder=min(max(2,b.y-.74),b.ladder+d*6);b.roll=.09*S(orbit);b.pitch=.023*S(t)}
 if(lad||s.hang){b.pitch*=.9;b.roll*=.9}
 if(q){let l=s.lamp;l.at=P(b.x,b.y+.38,b.z);l.rotation=[A(q.y-b.y,H(q.x-b.x,q.z-b.z)),A(b.x-q.x,b.z-q.z),0];l.light.lamp.intensity=s.out?0:105}
}
export function ladder66(p,s,d,I,use,jump,ctl){let a=p.at,b=s.bird,t=s.t,j=p.dark??={},v=p.voyage,base=point(b,0,-b.ladder+.71,.65),near=H(a.x-base[1],a.z-base[3])<3.1&&a.y>base[2]-3&&a.y<b.y+1,grapple=s.grapple==='ladder'
 if(!s.hang){if(near&&!j.hook)s.prompt=ctl('E','△','TAP')+'   Take ladder';if(s.finish&&!s.clamp){s.task='Catch Robin’s ladder';s.hint=ctl('G  Grapnel  /  E  Grab','○  Grapnel  /  △  Grab','');if(H(a.x-base[1],a.z-base[3])<5.5)s.prompt=ctl('E','△','TAP')+'   Take ladder'}
 if(!((near&&(use||grapple))||(s.finish&&use&&s.prompt)))return false
 s.toDeck=false;s.hang=true;s.stage='ladder';s.rung=min(b.ladder-.7,max(1,b.y-a.y));s.grab=t;j.hook=j.flight=j.launch=null;j.glide=j.down=false;s.grapple='';fx66('catch')}
 if(s.finish&&!s.clamp){s.clamp=t;s.rung=4.4;s.grab=t;s.say(7);s.danger='';s.dose=0;s.balance=1;s.swats=0;j.hook=null;j.down=j.glide=false;mainCamera.eye.look.turn=b.r;mainCamera.eye.look.tilt=-.33;page.moment('Holy mackerel! The shark caught my boot',{before:10,after:8})}
 if(s.toDeck){s.rung=min(b.ladder,s.rung+d*4.5);s.task='Descending to the stern';if(s.rung>=12.8){s.hang=s.toDeck=false;s.stage='club';lock66(p,P(-.7,3.38,9.66),0);p.caseCam=null;return true}}
 else if(!s.clamp){s.rung=min(b.ladder-.25,max(.61,s.rung-d*p.walk.move.forward*3.8));s.task='Climb or launch a cape glide';s.hint=ctl('W / S   Climb   •   Space   Leap','L   Climb   •   ✕   Leap','');if(s.rung<1&&!s.fish){s.prompt=ctl('E','△','TAP')+'   Pilot';if(use&&t-s.grab>.45){s.pilot=true;s.hang=false;s.stage='pilot';b.ladder=0;return true}}}
 let at=point(b,.14,-s.rung,1.04);lock66(p,at,b.r);if(!s.clamp&&t-s.grab>.31&&(jump||s.ui[5].press.pressed||v.fight.pressed||I.fight)){s.hang=s.toDeck=false;s.stage='club';p.motion.move.vy=jump?5.9:-1;p.motion.move.airborne=true;j.down=v.fight.pressed||I.fight;p.caseCam=null;return true}
 if(!s.clamp){let r=mainCamera.eye.look.turn;frame66(p,P(at[1]+S(r+.7)*5,at[2]+1.2,at[3]+C(r+.7)*5),at,1.05)}
 return true}
