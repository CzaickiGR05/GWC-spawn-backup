import {smokedPanel} from './colliderUI'
import {hasRead} from './readActive'
import {delivery} from './delivery'

import {grip} from './scooterPose'
import {cast} from './catalog'
import {equipped} from './outfits'
import {ports} from './ports'
import {sound} from './heroMix'
const {sin,cos,min,max,hypot}=Math
export function rig(p){let b=p.performer;if(b?.drake===0)return b
 b=spawn({drake:0,at:[1,0,0,0],size:[1,1,1],rotation:[0,0,0],passable:true});p.performer=b;b.driver=p;b.bits=[];return b}
export function animate(p){let b=rig(p),t=time.now,v=p.voyage,m=p.motion.move,a=p.at,f=p.fireState||{},r=p.rotation.y,s=min(1,hypot(m.x,m.z)/5),u=t*14,e=max(0,1-(t-(p.emTime??-10))/2),k=p.emKind,j=k===1?sin(e*3.14159):0,hit=max(0,(f.end||0)-t)*2,fl=p.glide||p.power>0||m.swims,wing=fl?1:.61,rest=t-(p.restStart??t)>8?max(0,sin(t*1.6)):0
 if(!p.restStart||s>.05||fl||e||f.fire)p.restStart=t
 const style=(p.previewSkin||equipped(p,cast[2])).visualOverride||{},palette=style.materialOverrides,parts=style.accessoryToggles
 b.at=v.seat?.motorArt===44?[v.seat,0,.66,.1]:v.seat?.motorArt===24?[v.seat,0,1.15,.15]:[p.previewSkin?5:a.space,a.x,a.y-p.size.y*.5+.407+.018*sin(t*3)+s*.034*sin(u*2)+j*.86+(hit&&f.combo===2?.46*sin(hit*3):0),a.z];b.rotation=[p.rush?-.48:v.hit*.3,r+(hit&&f.combo===1?hit*6.283:0),k===1?e*6.283:.05*s*sin(u)-.17*p.walk.move.right]
 function finish(o,n){let alt=style.edition&&n!==14&&n!==7&&n!==8?style.edition*20+n:0;if(alt){if(o.dragonCut!==alt)o.dragonCut=alt}else if(o.dragonCut)delete o.dragonCut;let ink=palette?.scales;if(ink){if(!o.dyeScales)o.dyeScales={tone:ink};else o.dyeScales.tone=ink}else if(o.dyeScales)delete o.dyeScales}
 finish(b,0);let i=0;function part(n,parent,x,y,z,A=0,H=0,Z=0,w=1){let o=b.bits[i];if(!o||o.drake!==n){if(o)destroy(o);o=b.bits[i]=spawn({drake:n,passable:true,at:[parent,x,y,z],rotation:[0,0,0],size:[1,1,1]})}i++;o.at=[parent,x,y,z];o.rotation=[A,H,Z];o.size=parts?.[n]===false?[.001,.001,.001]:[w,1,1];finish(o,n);return o}
 if(v.seat&&![26,40,44,84].includes(v.seat.motorArt)){let yaw=v.seat.turnInput||0;b.at=[p,0,.131,.04];b.rotation=[-.1,0,0];let head=part(1,b,0,.411,-.245,.11,yaw*.3,0);part(2,head,0,-.17,-.137);let curl=part(4,b,0,0,.29,-.15,v.seat.batCar?1.36:.21);if(v.seat.batCar)curl.size=[.92,.92,.67];for(let d of [-1,1]){let paw=part(3,b,d*.16,.05,-.185,1.46-yaw*d*.32);paw.size=[1,.92,1];part(14,b,d*.148,-.055,.105,1.02,0,0);part(3,b,d*.145,-.09,.01,.57);part(5+(d<0?10:0),b,.13*d,.146,-.12,0,-d*1.28,.27*d,.56)}return}
 if(v.seat?.motorArt===84||v.seat?.motorArt===26||v.seat?.motorArt===40){
  let seat=v.seat,yaw=seat.barYaw||0
  b.at=[seat,0,1.025,seat.motorArt===84?.59:.18];b.rotation=[-.13,0,.18*yaw]
  let head=part(1,b,0,.465,-.37,.12+.024*sin(4*t),yaw*.63,-yaw*.11)
  part(2,head,0,-.17,-.137);part(4,b,0,0,.29,-.09+.035*sin(4*t),-.32*yaw+.09*sin(3*t))
  for(let d of [-1,1]){
   let [x,z]=grip(yaw,d),dx=x-d*.16,dz=z+.045,dy=.045,L=hypot(dx,dy,dz)
   let paw=part(3,b,.16*d,.045,-.225,Math.atan2(hypot(dx,dz),dy)-.12,Math.atan2(-dx,-dz));paw.size=[1,L/.344,1]
   part(14,b,.148*d,-.055,.105,1.02,0,0)
   let foot=part(3,seat,.132*d,.775,seat.motorArt===84?.27:-.14,.015);foot.size=[1,1.27,1]
   part(5+(d<0?10:0),b,.13*d,.146,-.12,0,-d*1.17,d*(.39+.05*sin(6*t)),.63)
  }
  let fly=part(7,b,-.61,.54+.09*sin(5*t),.32,0,.47*sin(t*4));fly.color=[.88,.17,86];part(8,fly,0,.036,.046,0,0,.69*sin(76*t));return
 }
 if(k===0&&e>.81&&p.ringTime!==p.emTime){p.ringTime=p.emTime;spawn({drake:13,at:[a.space,a.x-.96*sin(r),a.y+.04,a.z-.96*cos(r)],rotation:[0,r,0],passable:true,ends:t+.65})}
 let head=part(1,b,0,.475-.19*(p.rush?1:0),-.385,-.06-.48*(hit&&f.combo===0?hit:0)+.12*(k===3?e:0)*sin(26*t),.13*sin(2*t)+rest*.68,e&&k===2?.23:0)
 part(2,head,0,-.17,-.137,f.fire?-.66:-.17*e-.35*rest);part(4,b,0,0,.29,.08*sin(t*3),.29*sin(t*4))
 for(let d of [-1,1]){for(let h of [-1,1])part(3,b,d*.163,0,h*.255,fl?-.73:s*.68*d*h*sin(u)+.22*(m.airborne?1:0)*h);part((p.power>0?6:5)+(d<0?10:0),b,.13*d,.146,-.12,0,-d*(1-wing)*1.35,d*(fl?.51*sin(t*(m.swims?30:11)):.46+.087*sin(4*t)+.15*(p.wetUntil>t?sin(t*27):0)),wing)}
 if(e>0&&k!==1&&t>(p.puffAt||0)){p.puffAt=t+.16;spawn({at:[a.space,a.x-.73*sin(r),a.y+.08,a.z-.73*cos(r)],passable:true,ends:t+.27,'fx/emit':{fire:k===0||k===4?0:.37,smoke:k===0?.52:.05,out:.08,lasts:.38}})}
 if(p.previewSkin)return
 let dart=0,dx=0,dz=0
 for(let pt of ports){let X=pt.x-a.x,Z=pt.z-a.z,L=hypot(X,Z);if(L<6&&L>.1){if(!(p.chimed>t)){sound('cdn/sfx-tiny-crystalline-fairy-chime.mp3',p);p.chimed=t+12}dart=max(0,sin(min(3.14,(t+12-p.chimed)*2.7)));dx=(X*cos(r)-Z*sin(r))/L;dz=(Z*cos(r)+X*sin(r))/L;break}}
 let closest=5,prize
 for(let type of ['boon','gannoid'])for(let item of near(p,5,type)){let l=hypot(item.at.x-a.x,item.at.y-a.y,item.at.z-a.z);if(l<closest){closest=l;prize=item}}
 if(prize){if(p.flyTo!==prize){p.flyTo=prize;p.zip=t;sound('cdn/sfx-tiny-crystalline-fairy-chime.mp3',p)}let f=min(1,(t-p.zip)*3),X=prize.at.x-a.x,Z=prize.at.z-a.z;dart=f;dx=X*cos(r)-Z*sin(r)+.65;dz=Z*cos(r)+X*sin(r)+.19;if(f>=1&&prize.boon){v.hp=min(100,v.hp+6);;;destroy(prize);p.flyTo=null}}
 let fly=part(7,b,(v.hp<15?-.34:-.65)+.42*rest+dart*dx+.36*j*cos(t*6),.56+.12*sin(5*t)+j*.59,-.19-.47*rest+dart*dz+j*.4*sin(t*6),0,.47*sin(t*4));fly.color=v.hp>=75?[.88,.17,86]:v.hp>=40?[.65,.21,250]:[v.hp<15?.38:.78,.18,147];part(8,fly,0,.036,.046,0,0,.69*sin(76*t));if(p.voyage.seat&&v.seat.motorArt!==44)b.at=[2,0,0,0]
}
export function travel(p,m,dt,jump){let v=p.voyage,t=time.now,r=mainCamera.rotation.y,fly=p.power>0
 if(!m.airborne){p.glide=p.flapped=false;p.canFlap=false}
 else if(jump.pressed&&p.canFlap&&!p.flapped){p.flapped=true;m.vy=5.8;sound('cdn/sfx-big-bird-wing-flap.mp3',p)}
 p.glide=m.airborne&&(jump.held||p.touchWing)&&m.vy<=2&&!p.flapped;if(p.glide){p.canFlap=true;m.vy=Math.max(-.72,m.vy)}
 p.rush=v.dash.held||v.trick.held||p.touchDash||p.gates>0
 if(fly)m.vy=jump.held?6:Math.sin(mainCamera.rotation.x)*8
 if(p.glide||fly||p.rush){let speed=p.rush?17:fly?12:7,r2=p.gates>0?p.gateYaw:r-p.walk.move.right*.86,g=min(1,dt*10);m.x+=(-sin(r2)*speed-m.x)*g;m.z+=(-cos(r2)*speed-m.z)*g}
 if(!m.swims&&m.stands)p.shore=[p.at.x,p.at.z];if(m.swims){let x=(p.shore?.[0]??0)-p.at.x,z=(p.shore?.[1]??0)-p.at.z,l=hypot(x,z)||1;m.x=8*x/l;m.z=8*z/l;m.vy=5;if(!(p.wetUntil>t))emote(p,4);p.wetUntil=t+3}
}
const lines=['Hey! Got any dragons to free or treasure to scorch?',"Now THAT'S how a dragon gets it done!",'Seriously? Even a Gnorc could do better than that.',"Hah! Don't worry, I'll try not to singe the eyebrows.",'Ugh, wet wings—hate this!'],clips=['cdn/value.91342662fda6c084ed6cce9a3369f1ea3e62721b93c4eb12a5521098e3dd2385.mp3','cdn/value.52c1bdb0d8cacdd7e9684bcacf8f6c22cb1cdde3acea92204e77a4152d5bd442.mp3','cdn/value.92ef0ad202f854e9a5dd3e5e223b322ff766efc5c16799f5efb66c71d24087c7.mp3','cdn/value.50b238b1f083a8ecf64b6e65dfe113112085d20c59d9af5f8c7b29d88433c192.mp3','cdn/value.7e1e16c7ac84e3db8786edf96442484c88a6c8e1e8fdcbf455824ce7c140484e.mp3']
export function emote(p,k){p.emTime=time.now;p.emKind=k;if(hasRead(p))return;p.bark?.stop(.1);p.bark=sound(clips[k],p,{rate:delivery(2),group:'voice'});spawn({text:lines[k],style:'position:absolute;bottom:19%;left:50%;transform:translateX(-50%);'+smokedPanel+'padding:9px;font:bold 16px Arial;',ends:time.now+3.4})}
