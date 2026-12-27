import {raycast} from 'lib/ray'
import {sound} from 'lib/sound'
import {realmHit,foes} from './realm'
import {damageCrate,damageShark} from './umRate'
import {landed} from './principal'
import {clips} from './kalVoice'
const {sin,cos,min,max,hypot:H,atan2}=Math
const boom='cdn/sfx-supersonic-sonic-boom-thunder-crack.mp3',ice='cdn/sfx-ice-shattering-chiming.mp3'
export function superKit(p,d,I,boxes,fish,remove){let v=p.voyage,j=p.solar??={},t=time.now,m=p.motion.move,a=p.at,s=a.space,at=(x,y,z)=>[s,x,y,z],here=at(a.x,a.y,a.z),r=mainCamera.rotation.y,k=mainCamera.rotation.x,x=-sin(r),z=-cos(r),dir=[x*cos(k),sin(k),z*cos(k)],c=mainCamera.at
if(v.seat||j.space&&j.space!==s){p.solar=null;return}j.space=s;j.focus??=100
function fx(i,at,w,life=.14,rot=[k,r,0],len=w){return spawn({at,solarFx:i===1?({2:6,3:7,7:8,14:10,20:11,21:12,22:15,23:16,24:17,25:18}[p.kalRig?.cut007]||1):i===2?({3:9,14:13,21:14,22:19,23:20,24:21,25:22}[p.kalRig?.cut007]||2):i===4&&p.kalRig?.cut007===25?23:i,passable:true,size:[w,w,len],rotation:rot,ends:t+life})}
function ring(q,w,h=false){for(let i=1;i<=5;i++)fx(2,q,w*i/5,.055*i,h?[1.57,0,0]:[k,r,0])}
function cloud(q,w,hot=false){spawn({at:q,passable:true,ends:t+.22,'fx/emit':{dust:w,glow:hot?3:.5,out:w,lasts:.34},color:hot?[.77,.2,34]:[.9,.05,210]})}
function attack(n,R,type,q=here){let cone=type==='cold'||type==='um',um=type==='um',hit=false
function within(u){if(!u||u.space!==s)return false;let X=u.x-q[1],Y=u.y-q[2],Z=u.z-q[3],l=H(X,Y,Z);return l<R&&(!cone||l<3||X*dir[0]+Y*dir[1]+Z*dir[2]>l*(um?.63:.78))}
for(let o of [...foes(),...boxes.map(b=>b.t),fish]){if(!o?.at||o.valeDead||!within(o.at))continue;let u=o.at,b=boxes.find(b=>b.t===o),N=n;hit=true;if(type==='cold'){o.silkStop=o.frostEnd=t+4;o.shell=fx(3,[o,0,0,0],1,4)}else if(type==='melee'&&o.frostEnd>t){o.frostEnd=0;if(o.shell?.at)destroy(o.shell);sound(ice);N+=42;ring(at(u.x,u.y,u.z),2)}
if(o===fish)damageShark(v,um?v.boss<=5?0:v.boss-15:max(0,v.boss-N/10),um);else if(b){if(damageCrate(v,b,N,um)<=0){remove(o);b.t=null;b.resp=13}}else{realmHit(p,u.x,u.y+.8,u.z,1,um&&o.jewel===22&&o.valeHP>25?min(75,o.valeHP-1):N,true,um,false,o);if(o.at&&o.riot&&o.jewel!==22){let f=cone?4:j.combo===2?2:.5;o.at.x+=x*f;o.at.z+=z*f;if(j.combo===1)o.at.y+=1.25}}}
if(type==='cold')for(let o of near(p,R,'fx/emit'))if(within(o.at)&&o['fx/emit'].fire)o['fx/emit'].fire=0; if(cone||R===5)for(let o of near(p,R,'velocity','physics/body')){if(o===p||o.player||!within(o.at))continue;if(o.velocity&&o['physics/body']&&!o['physics/body'].kinematic){let f=um?48:R===5?22:10;o.velocity=[x*f,f*.48,z*f]}}
if(hit){landed(p);p.impactTime=t}}
let up=p.walk.jump.held||p.touchWing,down=v.flightC.held||v.magDown.held||v.trick.time>.25&&v.trick.held||p.touchDown,fast=v.dash.held||v.magFast.held||p.magFast
let was=!!j.fly
if(up&&!j.up){if(t-j.tap<.39&&m.airborne){j.fly=!j.fly;j.skip=!j.fly;j.tap=-5}else{j.skip=false;j.tap=t}}j.up=up
if(up&&!j.skip&&t-j.tap>.31&&!j.down)j.fly=true
if(p.magToggle){j.fly=!j.fly;p.magToggle=false;j.skip=!j.fly}
if(!j.fly||!was||!Number.isFinite(j.jet)){j.jet=j.burn=j.bank=j.pitch=0;j.yaw=r}
if(j.fly&&!was){j.takeoff=t;m.vy=m.airborne?0:8.6;ring(here,2,true);sound('cdn/sfx-rushing-wind-flying-fast.mp3',p,{gain:.13});j.windBed=t+3}
if(j.fly&&!(j.windBed>t)){sound('cdn/sfx-rushing-wind-flying-fast.mp3',p,{gain:.14+.26*j.jet});j.windBed=t+3}
let mach=j.fly&&j.jet>.62;if(mach&&!j.mach){sound(boom);ring(here,8);p.impactTime=t}j.mach=mach;j.pull=((j.pull||0)+(j.fly?1+3*j.jet:0)*d*4)/(1+d*4)
if(fast&&!j.fly&&!m.airborne){let b=p.walk.move,h=23,f=1-Math.exp(-11*d);m.x+=((x*b.forward-z*b.right)*h-m.x)*f;m.z+=((z*b.forward+x*b.right)*h-m.z)*f}
if((mach||fast&&!j.fly)&&!(j.wind>t)){fx(2,here,1.8);j.wind=t+.08}
if((I.fight||v.fight.pressed)&&!j.down){if(m.airborne){j.down=t;j.fly=false;j.skip=true}else if(!(j.swing>t)){j.combo=j.swing>t-.66?(j.combo+1)%3:0;j.swing=t+.44;sound('cdn/sfx-bass-heavy-fist-air-crack.mp3');ring(here,2+j.combo);attack(27+j.combo*13,2.8+j.combo,'melee')}}
if(j.down){m.vy=t-j.down<.17?0:-49;fx(2,here,1,.1,[1.57,0,0]);if(!m.airborne||t-j.down>7){j.down=0;j.land=t+.48;attack(86,5,'melee');let q=at(a.x,a.y-.945,a.z);ring(q,10,true);cloud(q,7);fx(5,q,9,5,[0,r,0]);sound(boom);p.impactTime=t}}
if((I.trick||v.trick.pressed)&&!v.cool){v.cool=3;j.frost=t+.87;sound('cdn/sfx-freezing-arctic-howling-wind-gust.mp3')}
if(j.frost>t&&j.frost-t<.69){p.rotation.y=r;if(!j.frozen){attack(9,16,'cold');sound(ice);j.frozen=true}fx(4,at(a.x,a.y+.7,a.z),10,.055,[k,r,t*6],16)}else j.frozen=false
if((I.fire||v.fire.held||v.rt.held)&&!j.empty){p.rotation.y=r;j.fire=t+.1;j.focus=max(0,j.focus-d*21);if(!j.focus)j.empty=true;let O=at(c.x,c.y,c.z),l=raycast(O,dir,110,p)?.distance||110;for(let o of [...foes(),fish])if(o?.at?.space===s){let X=o.at.x-c.x,Y=o.at.y+.6-c.y,Z=o.at.z-c.z,L=X*dir[0]+Y*dir[1]+Z*dir[2];if(L>0&&L<l&&H(X-L*dir[0],Y-L*dir[1],Z-L*dir[2])<1.2)l=L}let Q=O.map((n,i)=>i?n+dir[i-1]*l:n);for(let h of [-.034,.034]){let A=at(a.x-z*h+x*.11,a.y+.8,a.z+x*h+z*.11),X=Q[1]-A[1],Y=Q[2]-A[2],Z=Q[3]-A[3];fx(1,A,1,.045,[atan2(Y,H(X,Z)),atan2(-X,-Z),0],H(X,Y,Z))}if(!(j.scorch>t)){sound('cdn/sfx-short-laser-sizzle.mp3',p,{gain:.28});attack(13,1.65,'heat',Q);cloud(Q,1,true);j.scorch=t+.14}}
else {j.focus=min(100,j.focus+d*(raycast(here,[0,1,0],35,p)?10:15));if(j.focus>24)j.empty=false}
if((I.ultimate||v.ultimate.pressed||v.umL.held&&v.umR.held)&&v.charge>=100&&!j.end){v.charge=0;j.end=t+1.32;sound(clips['Aaaaah—CHOOO!'],null,{group:'voice'});sound('cdn/sfx-vacuum-suction-air-rising.mp3')}
if(j.end){p.rotation.y=r;m.vy=1.6;fx(2,here,6*(j.end-t)+.25,.09,[1.57,0,0]);if(t>=j.end){j.end=0;j.blast=t+.91;attack(900,64,'um');sound(boom);p.impactTime=t;page.moment('Super-Sneeze',10,8)}}if(j.blast>t){mainCamera.rotation.x+=.024*(j.blast-t)*sin(78*t);let L=(1-j.blast+t)*60;fx(4,at(a.x,a.y+.65,a.z),L*.81,.075,[k,r,t*4],L);let q=here.map((n,i)=>i?n+dir[i-1]*L:n);fx(2,q,L*.82,.18);if(!(j.cloud>t)){cloud(q,9);j.cloud=t+.07}}}
