import {sweepVU,contactVU} from './rideContact'
import {damageCrate,damageShark} from './umRate'
import {stick,catchSilk} from './sticky'
import {foes,realmHit} from './realm'
import {sound} from './heroMix'
import {raycast} from 'lib/ray'
import {scatter} from './fracture'
import {drop} from './gannoid'
const {max,min,abs,hypot,sin,cos,atan2}=Math
let slow=0
on('frame',(now,dt)=>{if(slow>0&&(slow-=dt)<=0&&time.scale>.24&&time.scale<.26)time.scale=1})
export function endSilk(p){if(!p.silkKit)return;p.silkKit=null;p.spSafe=p.spSenseUntil=p.spActionUntil=p.spBusyUntil=0}
function fx(kind,a,size,span,r=0,k=0){return spawn({at:[mainCamera.at.space,a.x,a.y,a.z],size,rotation:[k,r,0],passable:true,silkFX:{kind},ends:time.now+span})}
function thread(a,b,w=.15,span=.14){let x=b.x-a.x,y=b.y-a.y,z=b.z-a.z;fx(0,{x:a.x+x*.5,y:a.y+y*.5,z:a.z+z*.5},[w,w,hypot(x,y,z)],span,atan2(x,z),-atan2(y,hypot(x,z)))}
function point(o,head=false){let a=o.at;return {x:a.x,y:a.y+(o.jewel>=20?(head?2:1.34)*o.size.x:o.motorArt!==undefined?1.28:o.white?.32:0),z:a.z}}
function dist(a,b){return hypot(a.x-b.x,a.y-b.y,a.z-b.z)}
function wrist(p,left){let a=p.at,w=left?p.spLeft:p.spRight,r=p.rotation.y,d=left?-.32:.32;return w&&dist(w,a)<2?w:{x:a.x+cos(r)*d-.51*sin(r),y:a.y+.32,z:a.z-sin(r)*d-.51*cos(r)}}
function bind(o,n){let b=o.at,w=2.8;if(o.cocoon?.at)destroy(o.cocoon);o.cocoon=fx(2,{x:b.x,y:b.y+1.22,z:b.z},[w,2.48,1.93],n,o.rotation.y)}
function danger(p,list){let a=p.at,t=time.now
 for(let o of list)if(o.valeWind>t&&dist(a,point(o))<4.6||o.white&&o.ageFX%7>4.66&&o.ageFX%7<5.48&&!o.biteFX&&a.z< -28&&abs(a.x)<6&&a.y<4)return o
 if(a.space===1||a.space===7){for(let o of having('white','at'))if(o.strike>0&&o.stalk&&dist(a,o.at)<12)return o
 for(let o of having('motorArt','at')){let b=o.at;if(b.space!==a.space||dist(b,a)>18)continue
 if(!o.ruined&&o.fuse>t&&o.fuse<t+.85&&dist(a,b)<12)return o
 let v=o.roadV||0;if(v<2||abs(a.y-b.y-1)>1.4)continue
 let x=a.x-b.x,z=a.z-b.z,r=o.rotation.y,d=-x*sin(r)-z*cos(r);if(d>0&&d<2.6+v*.75&&abs(x*cos(r)-z*sin(r))<1.6)return o}}
 for(let f of near(a,3.2,'fx/emit'))if(f.fx.emit.fire>.54&&!f.burning)return f
}
export function silkFight(p,dt,input,boxes,fish,remove){
 const t=time.now,a=p.at,v=p.voyage,m=p.motion.move,c=mainCamera,r=p.strikeYaw??c.rotation.y,k=c.rotation.x,X=-sin(r),Z=-cos(r),s=p.silkKit||(p.silkKit={ammo:10,next:0,regen:0,pose:0,end:0,dodge:0,chain:0,last:-2}),list=(a.space===4||a.space===7||a.space===21&&!p.voyage.story&&p.voyage.destination===10)?foes():boxes.filter(b=>b.t?.at).map(b=>b.t)
 if(fish)list.push(fish)
 const gw=v.hero===14
 function stage(k,d){return spawn({at:[a.space,a.x,a.y-.89,a.z],size:[3.125,3.125,3.125],rotation:[0,p.rotation.y,0],passable:true,encore:k,ends:t+d})}
 let threat=danger(p,list)
 if(threat){if(!(p.spSenseUntil>t)&&!(s.dodge>t))sound('cdn/sfx-brief-crystalline-reversed-cymbal-silver-warning-ping.mp3',null,{gain:.48});p.spSenseUntil=t+.065;s.threat=threat}
 if(gw&&p.spSenseUntil>t){stage(3,.06)}else if(p.spSenseUntil>t){let h={x:a.x,y:a.y+.69,z:a.z};if(!s.lines?.at)s.lines=fx(1,h,[1.24,1.24,1.24],.12);else{s.lines.at=[a.space,h.x,h.y,h.z];s.lines.ends=t+.085}}
 function impact(o,kind,hit=0){if(!o?.at||o.valeDead)return
 let um=kind===3,counter=kind===2,web=kind!==0,b=point(o),box=boxes.find(q=>q.t===o),n=um?32:web?2:[10,11,14][hit]
 if(o.jewel>=16){let standard=o.jewel===20||o.jewel===21
 if(standard){let stacks=o.silkAge>t?o.silkHits:0;if(web){stacks+=counter?2:1;o.silkAge=t+1.25;o.silkHits=stacks}
 let wrapped=stacks>=4||um
 o.silkStop=max(o.silkStop||0,t+(wrapped?3.6:counter?1.28:web?.16:.36));o.valeWind=0
 if(wrapped){o.silkHits=0;if(o.silkAir){o.at.y=o.silkAir.floor;b=point(o)}o.silkAir=null;bind(o,3.6)}
 else if(!o.crimeAuto&&!web&&!(o.cocoon?.at)&&(hit===2||o.silkAir))o.silkAir={start:t,span:1.25,height:2.25,floor:o.silkAir?.floor??o.at.y}
 else if(web&&!o.cocoon?.at)fx(2,b,[2.65,.25+.21*stacks,1.82],.53,o.rotation.y)
 }else if(counter){o.valeWind=0;o.silkStop=t+.88}
 if(o.jewel<20)n=um?80:web?6:18
 if(standard&&um)n=min(n,o.valeHP-1)
 if(o.jewel===22)n=um?75:web?5:20+hit*9
 realmHit(p,b.x,b.y,b.z,1,n,true,um,false,o)
 if(o.valeDead&&o.cocoon?.at)destroy(o.cocoon)
 }else if(box){if(damageCrate(v,box,um?100:web?10:25,um)<=0){drop([1,b.x,b.y,b.z],3);scatter(b.x,b.y,b.z,X,Z,7);remove(o);box.t=null;box.resp=14;sound('cdn/sfx-wood-crate-smash.mp3',p)}}
 else if(o.white){o.white.pain=1;if(o===fish){if(counter){o.silkStop=t+.75;o.biteFX=true}damageShark(v,um?v.boss<=5?0:max(1,v.boss-15):max(0,v.boss-(web?1.4:5)),um)}else if(counter){o.strike=0;o.stalk=-1.2}}
 else if(counter&&o.roadV)o.roadV=0
 ;
 }
 function action(id,d){s.pose=id;s.start=t;s.end=t+d;s.done=false;s.pitch=0;if(id!==17&&id!==18)p.spActionUntil=s.end}
 function pick(melee){let winner,score=1e5
 for(let o of list){let b=point(o),origin=melee?a:c.at,x=b.x-origin.x,y=b.y-origin.y,z=b.z-origin.z,d=hypot(x,y,z),dot=(x*X+z*Z)*(melee?1:cos(k))+(melee?0:y*sin(k)),miss=hypot(d-dot,Math.sqrt(max(0,d*d-dot*dot)))
 if(melee?d>5.4||dot<-.4*d:d>55||dot<0||miss>(o.white?3:o.jewel>=20?1.6:.91)+d*.067)continue
 let rank=melee?d-dot*.32:miss/(d+9)+d*.0005;if(rank>=score)continue
 let h=raycast(origin,[x/d,y/d,z/d],max(.01,d-.55),p);if(h&&h.thing!==o)continue
 winner=o;score=rank}return winner}
 if(s.ammo<10&&t>=s.regen){s.ammo++;s.regen=t+.11}
 if(t>=s.end||gw&&s.pose===19&&t>s.start+.19&&(input.fire||input.fight||s.buffer>t))s.pose=0
 if(input.fight)s.buffer=t+.24
 if(input.ultimate&&v.charge>=100&&s.pose!==20){action(20,gw?3.72:1.22);s.bosses=new Set();v.charge=0;p.umLeft=75;s.volley=0;s.buffer=0;p.spSafe=t+(gw?3.72:1.17);s.base=a.y;s.turn=p.rotation.y;sound('cdn/sfx-rushing-air-spin-rapid-elastic-web-whips-crescendo-impact.mp3',p)}
 else if(input.trick&&t>=s.dodge&&s.pose!==20){action(19,gw?.39:.52);if(gw)stage(3,.22);s.dodge=t+.73;p.spSafe=t+.43;s.buffer=0;let f=p.walk.move.forward,h=p.walk.move.right;if(!f&&!h)h=1;let d=hypot(f,h);s.dx=(X*f-Z*h)/d;s.dz=(Z*f+X*h)/d
 sound('cdn/sfx-heavy-swing-whoosh-thud.mp3',p,{gain:.4,rate:1.32})
 if(p.spSenseUntil>t&&s.threat?.at){let o=s.threat;thread(wrist(p,false),point(o,true),.23,.26);impact(o,2);p.spSafe=t+.68;if(time.scale===1){time.scale=.25;slow=.35}sound('cdn/sfx-elastic-whip-snap-sticky-thwip.mp3',p)}}
 else if(s.buffer>t&&(!s.pose||s.pose===17||s.pose===18)){
 s.buffer=0;let air=m.airborne&&!m.swims;s.chain=t-s.last<.88&&air===s.air?(s.chain+1)%3:0;s.air=air;s.last=t;action((air?14:11)+s.chain,[.25,.31,.39][s.chain]);s.victim=p.closeLink?.end>t?p.closeLink.target:pick(true);s.turn=r;if(s.victim){let b=s.victim.at;s.turn=atan2(a.x-b.x,a.z-b.z)}sound('cdn/sfx-baton-air-swoosh-whack.mp3',p,{gain:.55,rate:1.38-.12*s.chain})}
 else if(input.fire&&s.ammo&&t>=s.next&&(!s.pose||s.pose===17||s.pose===18)){
 action(s.left?18:17,.18);s.next=t+.132;s.ammo--;s.regen=t+.64;s.pitch=k;p.shotAt=t;p.faceAimUntil=t+.2
 let o=pick(false),z=c.at,dir=[X*cos(k),sin(k),Z*cos(k)],h=o?null:catchSilk(p,z,dir,46),b=o?point(o):h||{x:z.x+dir[0]*46,y:z.y+dir[1]*46,z:z.z+dir[2]*46};thread(wrist(p,s.left),b);s.left=!s.left;if(h)stick(a.space,h,dir);else if(o?.tackle===2||o?.jewel===16||o?.jewel===17){let mark=catchSilk(p,z,dir,dist(z,b)+.2);if(mark?.thing===o)stick(a.space,mark,dir)}impact(o,1);sound('cdn/sfx-elastic-whip-snap-sticky-thwip.mp3',p,{gain:.47,rate:s.left?1.12:1.04})}
 p.roundsLeft=s.ammo;p.loadingGun=false
 if(!s.pose){if(v.spPose>=11&&v.spPose<=20)v.spPose=0;return}
 let u=(t-s.start)/(s.end-s.start);v.spPose=s.pose;v.spPhase=u;v.spPitch=s.pitch;v.spLean=0;p.spBusyUntil=t+.1
 if(gw&&s.pose===20){m.x=m.z=m.vy=0;p.rotation.y=s.turn
 let age=t-s.start-.55
 if(age>=0){if(!s.volley)s.kit=stage(0,3.12)
 
 while(s.volley<=24&&age>=s.volley*.125){let i=s.volley++,final=i===24,w=stage(1,final?.67:.36);w.birth=t;w.crash=final
 sound(final?'cdn/sfx-loud-punk-crash-cymbal-and-kick-drum.mp3':i%4===0?'cdn/sfx-punchy-rock-kick-drum-single-hit.mp3':i%2===0||i>18?'cdn/sfx-tight-punk-snare-drum-hit.mp3':'cdn/sfx-short-closed-hi-hat.mp3',p,{gain:final?1:.65,rate:i>18?1.32-i*.015:1})
 for(let o of list){if(!o.at||o.valeDead||dist(a,point(o))>(final?19:14))continue
 if(o.white||o.jewel===22){if(!s.bosses.has(o)){s.bosses.add(o);impact(o,3)}continue}
 if(o.jewel===20||o.jewel===21){o.silkStop=t+.56;o.valeWind=0;let b=o.at;if(!o.crimeAuto){if(i%4===0)o.silkAir={start:t,span:.49,height:final?3:1.3,floor:o.silkAir?.floor??b.y};let d=hypot(b.x-a.x,b.z-a.z)||1;b.x+=(b.x-a.x)/d*(final?4:.05);b.z+=(b.z-a.z)/d*(final?4:.05)}realmHit(p,b.x,b.y+1,b.z,1,final?48:1,true,true,false,o)}else if(final)impact(o,3)
 }}}}
 else if(s.pose===20){m.x=m.z=0;m.vy=8.1*cos(u*3.14159);p.rotation.y=s.turn+6.283*u*u*(3-2*u)
 while(u>.21+s.volley*.009&&s.volley<66){let i=s.volley++,az=i*2.4,y=((i*31)%66)/33-1,d=Math.sqrt(1-y*y)*10;let dir=[sin(az)*d*.1,y,cos(az)*d*.1],h=catchSilk(p,a,dir,10,true);if(h)stick(a.space,h,dir,true);thread(wrist(p,i%2),h||{x:a.x+sin(az)*d,y:a.y+y*10,z:a.z+cos(az)*d},.19,.245)}
 if(u>.42&&!s.done){s.done=true;sweepVU(p,a,14,58);for(let o of list)if(dist(a,point(o))<=(o.white?18:14)){thread(wrist(p,true),point(o),.24,.4);impact(o,3)}}}
 else if(s.pose===19){if(gw)stage(2,.081);let speed=11*sin(3.14159*u);m.x=s.dx*speed;m.z=s.dz*speed;m.vy=4*cos(u*3.14159);p.rotation.y=atan2(-s.dx,-s.dz)}
 else if(s.pose>=17)p.rotation.y=r
 else{let o=s.victim,b=o?.at&&point(o);p.rotation.y=s.turn;let speed=b?min(16,max(0,hypot(b.x-a.x,b.z-a.z)-1.23)*16):2;m.x=-sin(s.turn)*speed;m.z=-cos(s.turn)*speed;if(s.air&&b)m.vy=max(-7,min(6,(b.y-a.y)*7))
 if(u>.49&&!s.done){s.done=true;if(!b)sweepVU(p,{x:a.x-sin(s.turn)*1.18,y:a.y,z:a.z-cos(s.turn)*1.18},.86,24+s.chain*12);if(b&&dist(a,b)<3.62){if(gw&&s.chain===1)thread(wrist(p,true),b,.19,.21);impact(o,0,s.chain);if(gw&&s.chain===2&&o.silkAir){o.at.x-=3*sin(s.turn);o.at.z-=3*cos(s.turn)}if(s.chain===2&&!s.air&&o.silkAir)m.vy=7.5}}}
 v.spYaw=p.rotation.y
}
