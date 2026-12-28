import {trail} from './bridle'
import {lane} from './ridgeDrive'
let gate,opening=0,platform,ride
import {night} from './nightWatchDC'
import {sites,lots,links,elevation,coasts} from './dcAtlas'
import {sound} from 'lib/sound'
let root=[],live=new Map(),active={},mix=[],street=[],signal,clock,wheel,umbrella,slide=0,stamp=0,traffic=[]
const hint=spawn({style:"display:none",text:"",press:{}}),tracks=["cdn/music-credits-epic-orchestral-5fzvs19l.mp3","cdn/sfx-coastal-city-wind-and-distant-sirens-loop.mp3","cdn/music-urgent-heroic-drums-brass-combat-loop.mp3","cdn/music-smoky-jazz-noir-club-loop.mp3","cdn/sfx-rain-on-asphalt-distant-foghorn-loop.mp3","cdn/sfx-cavernous-water-drips-echo-loop.mp3"]
function put(a,i,x,y,z,r=0){if(!r&&x===-780&&z===-660&&y===38){let group=[0,195,198,199].indexOf(i);if(group>=0){let unit;for(let c=0;c<4;c++)unit=put(a,300+group*4+c,x+(c&1?12:-12),y,z+(c&2?8:-8));return unit}}
let b=spawn({at:[21,x,y,z],rotation:[0,r,0],passable:i===110||i===177||i>=26&&i<=31,dcForm:i});a.push(b);return b}
function block(a,x,y,z,w,h,d,rotation=0,draw=false){let t=spawn({at:[21,x,y,z],size:[w,h,d],rotation:[0,rotation,0],passable:false,'physics/body':{shape:'box',fixed:true},color:[.38,.03,248],earthLife:true,...(draw?{'shape/box':true}:{})});a.push(t);return t}
export const schema='bool',local=true
function retire(){
// retire only the pre-streaming DC construction boxes, not the new local colliders
for(let o of having('shape/box','at','color'))if(o.at.space===21&&o.earthLife===undefined&&o.color.l===.38&&Math.abs(o.color.c-.03)<.002&&Math.abs(o.color.h-248)<1)destroy(o)
}
let leaves=[],swing=0,opened=false
function build(){put(root,189,-780,6,-660);for(let s of [-1,1]){block(root,-780+s*3.91,40.48,-664.13,.36,4.95,8.79);for(let z of [0,-4.1]){block(root,-780+s*3.46,40.5,-660+z,1.18,5,1.26);if(s===1)block(root,-780,42.65,-660+z,6,.85,.94)}}for(let [x,y,z,power,range] of [[16,3,2,6,7],[-16,3,-6,7,7],[16,3,-6,6,7],[-16,3,7,7,7],[-15,8,1,7,7],[15,8,10,6,7],[0,15,0,9,10],[14,12,5,6,7],[-14,18,5,6,7],[0,21,0,6,9],[0,6.62,7,16,10],[0,3.46,-3,6,7],[3.46,2.65,1.51,6,6],[-3.46,2.65,1.51,6,6],[0,8,-11,4,5],[3,2.6,12,2,5],[-3,2.6,12,2,5],[2.6,7.9,-4,3,5],[-15,2.48,1,5,7],[15,2.48,1,5,7]])root.push(spawn({earthLife:true,passable:true,at:[21,x-780,y+38,z-660],color:[.82,.143,61],'light/lamp':{intensity:power,range,castShadow:power>10}}));leaves=[];swing=0;opened=false;for(let i of [195,198,199])put(root,i,-780,38,-660);for(let side of [-1,1])leaves.push(put(root,side<0?196:197,-780+side*2,38,-645));for(let [i,o] of sites.entries()){let {x,z,k}=o;put(root,i,x,k==='manor'?38:6,z);if(k==='clock')for(let s of [-1,1])for(let dz of [24,36])block(root,x+14*s,6.68,z+dz,1,1.3,6);if(k==='wheel')wheel=put(root,113,x,38,z);if(k==='manor')clock=put(root,109,x,43.4,z-12);if(k==='club')umbrella=put(root,111,x,5,z);}
// Only continue the beams to an end if the road goes straight through it.
let used=new Set(),joints=new Set()
function cross(x,z,h){return links.some(([X,Z,U,V])=>h?X===U&&Math.abs(X-x)<1&&Z<=z&&V>=z:Z===V&&Math.abs(Z-z)<1&&X<=x&&U>=x)}
for(let [x,z,X,Z] of links){let r=x===X?0:Math.PI/2;for(let j=60;j<Math.hypot(X-x,Z-z);j+=120){let u=r?x+j:x,w=r?z:z+j;let key=u+':'+w+':'+r;if(used.has(key))continue;used.add(key);let span=elevation(u,w)<3;put(root,106,u,r?6.009:6,w,r);block(root,u,5.61,w,r?120:24,.8,r?24:120);street.push([u,w,r,span]);if(!span)continue
 let lo=-60,hi=60
 for(let end of [-1,1]){let A=u+(r?60*end:0),B=w+(r?0:60*end);if(!cross(A,B,!!r))continue
 if(end<0)lo+=15;else hi-=15
 let k=A+':'+B;if(!joints.has(k)){joints.add(k);put(root,183,A,6,B);block(root,A,5.58,B,25,.84,25)}}
 let mid=(lo+hi)/2,len=hi-lo,A=u+(r?mid:0),B=w+(r?0:mid),kind=r||u===600?182:u===240?181:180,frame=put(root,kind,A,6,B,r);frame.size=[1,1,len/120]
 for(let sign of [-1,1]){let px=A+(r?0:12.55*sign),pz=B+(r?12.55*sign:0);block(root,px,6.8,pz,r?len:.5,1.6,r?.5:len);for(let z1 of [-len*.4,len*.4])block(root,px+(r?z1:0),16,pz+(r?0:z1),2,58,2)}
}}
for(let [n,loop] of coasts.entries())for(let j=0;j<loop.length;j++){
let [x,z]=loop[j],[u,w]=loop[(j+1)%loop.length],dx=u-x,dz=w-z,len=Math.hypot(dx,dz),count=Math.ceil(len/30),r=Math.atan2(dz,-dx),hard=n===2||n===1&&z>180||n===4&&z>570||n===3&&z> -360
for(let a=0;a<count;a++){let t=(a+.5)/count,X=x+t*dx,Z=z+t*dz;if(links.some(([l,m,h,k])=>X>=l-28&&X<=h+28&&Z>=m-28&&Z<=k+28))continue;let o=put(root,hard?185:187,X,hard?5.74:0,Z,r);o.size=[(len/count+.45)/30,1,1];if(hard)block(root,X,.38,Z,len/count,11.3,4,r)}}
for(let [x,z,r] of [[-474,454,3.14159],[-434,454,3.14159],[-394,454,3.14159],[-124,867,0],[-84,867,0],[28,293,0],[88,293,0],[899,676,0],[699,-326,0]]){put(root,186,x,4,z,r);block(root,x,3.9,z+Math.cos(r)*17.5,8,.3,35,r);put(root,176,x+11,0,z+Math.cos(r)*23,r)}
for(let [x,z] of [[640,189],[-733,429],[971,-299],[997,668]])put(root,188,x,0,z)
for(let [x,z] of lots){if(sites.some(o=>o.x===x&&o.z===z))continue;block(root,x,3,z,96,6,96,0,true);for(let a of [-22,22])for(let b of [-22,22]){if(links.some(([l,m,h,k])=>x+a>l-34&&x+a<h+34&&z+b>m-34&&z+b<k+34))continue;let j=120+Math.abs(Math.round(x*.13+z*.23+a*.73+b*.37))%27;put(root,j,x+a,6,z+b);}}
for(let i=0;i<440*Math.min(1,detail*detail);i++){let x=Math.sin(i*74)*570-190,z=-710+Math.cos(i*53)*226,y=elevation(x,z);if(x>-688&&x<-608&&z>-818&&z<-676||lane.some(a=>Math.hypot(a.x-780-x,a.z-660-z)<8)||Math.hypot(x+780,z+660)<152||x< -736&&z< -710||y<4||sites.some(o=>Math.hypot(x-o.x,z-o.z)<48)||links.some(([a,b,c,d])=>x>a-16&&x<c+16&&z>b-16&&z<d+16))continue;put(root,107,x,y,z)}
let seed=7143;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
for(let i=-16;i<=19;i++)for(let j=-16;j<=15;j++){
 let X=7.3*(i+.82*rand()),Z=7.3*(j+.82*rand()),r=Math.hypot(X,Z)
 if(X>122&&Math.abs(Z+40)<10||r>119+12*Math.sin(X*.14+Z*.03)||Math.abs(X)<33&&Math.abs(Z)<34||Math.abs(X)<10&&Z>0&&Z<55||lane.some(a=>Math.hypot(a.x-X,a.z-Z)<7.6)||rand()<.16)continue
 let x=-780+X,z=-660+Z,h=elevation(x,z);if(h<5||x>-686&&z< -677&&trail.some(([a,b])=>Math.hypot(x+638-a,z+700-b)<6))continue
 let q=.67+rand()*.87,tree=put(root,190+Math.floor(5*rand()),x,h-.22,z,rand()*6.28);tree.size=[q,q*(1.09+rand()*.48),q]
}
put(root,117,-638,6,-700)
for(let u=-42;u<25;u+=5.2)for(let v=-108;v<16;v+=5.3){let X=u+rand()*4,Z=v+rand()*4,x=X-638,z=Z-700;if(X>24||trail.some(([a,b])=>Math.hypot(a-X,b-Z)<5.5)||lane.some(a=>Math.hypot(a.x-780-x,a.z-660-z)<8)||X<0&&Math.abs(Z)<9)continue
let h=elevation(x,z),q=.8+rand()*.79,tree=put(root,190+Math.floor(rand()*5),x,h-.35,z,rand()*6.28);tree.size=[q,q*1.25,q]}
// Vault directly under the estate. Deck 37 m below the study.
root.push(spawn({at:[21,-780,-31,-700],passable:true,colony:true}));put(root,112,-780,-31,-700);for(let [x,z] of [[-46,-19],[-31,29],[19,-35],[37,23]])root.push(spawn({earthLife:true,passable:true,at:[21,x-780,-23,z-700],color:[.7,.13,201],'light/lamp':{intensity:85,range:27,castShadow:false}}))
gate=put(root,116,-638,6,-700);opening=0
for(let [x,y,z] of [[0,8,0],[0,4,-6],[-19,5,0],[22,4,0],[0,5,19],[53,9,0],[85,21,0],[117,33,0]])root.push(spawn({earthLife:true,passable:true,at:[21,x-780,y-31,z-700],color:[.76,.13,228],'light/lamp':{intensity:36,range:16,castShadow:false}}))
platform=put(root,114,-780,-31,-672);platform.passable=true

}
function enter(o){let {x,z,k}=o,a=[];live.set(o,a);
if(k==='manor')return
if(k==='club'){
 block(a,x,7,z+5,87.98,1.98,65.98)
 for(let s of [-1,1]){block(a,x,13.75,z+s*13,50,.5,6.66);for(let u of [-1,1])for(let j=0;j<30;j++)block(a,x+u*(36.8-j*.4),8.1+j*.1,z+s*13,.4,.2+j*.2,3.3)}
 for(let prop of ['clubBodies','clubFog'])a.push(spawn({earthLife:true,passable:true,at:[21,x,8,z],[prop]:true}))
 for(let u of [-32,-20,-8,4,16,28])for(let v of [-5,5])a.push(spawn({earthLife:true,passable:true,at:[21,x+u,15,z+v],color:[.66,.25,21],'light/lamp':{intensity:115,range:16,castShadow:false}}))
 for(let [u,y,w,e] of [[-39,3,34,36],[-31,4,34,40],[-24,5,26,49],[-24,3,17,40],[-14,4,34,49],[-5,4,31,63],[6,4,28,59],[14,4,25,43],[30,5,26,60],[30,4,16,45],[29,16,24,29],[-18,2,40,10],[19,11,22,36],[39,11,22,36]])a.push(spawn({earthLife:true,passable:true,at:[21,x+u,y+6,z+w],color:y===11?[.87,.04,230]:[.76,.14,231],'light/lamp':{intensity:e,range:14,castShadow:false}}))
 return
}
if(k==='opera'){
 for(let [u,y,w,e,r] of [[-10,9,25,65,14],[10,9,25,65,14],[-26,6,33,67,14],[26,6,33,67,14],[0,18,24,88,14],[-8,26,15,145,20],[8,26,15,145,20],[0,37,16,155,21],[5,6,40,52,10],[-1,8,36,29,9]])a.push(spawn({earthLife:true,passable:true,at:[21,x+u,y+6,z+w],color:[.83,.15,77],'light/lamp':{intensity:e,range:r,castShadow:false}}))
 return
}
if(k==='wayne'){
 a.push(spawn({at:[21,x,6,z],applied:true,passable:false}))
 for(let [u,w,r] of [[-5,8,-2.44],[6,1,2.4],[-12,-7,-1.9],[15,-12,2.8]])a.push(spawn({at:[21,x+u,-17.98,z+w],rotation:[0,r,0],prototypeBay:true,passable:false}))
 block(a,x,-18.26,z,76,.51,76);block(a,x,5.88,z+12,47,.36,24)
 for(let u of [-18,-6,6,18])for(let w of [-22,-9,5,17,29])a.push(spawn({earthLife:true,passable:true,at:[21,x+u,-11.9,z+w],color:[.91,.037,w===5?77:235],'light/lamp':{intensity:53,range:15,castShadow:false}}))
 for(let u of [-7,0,7])a.push(spawn({earthLife:true,passable:true,at:[21,x+u,12,z+14],color:[.88,.1,73],'light/lamp':{intensity:49,range:14,castShadow:false}}))
 for(let u of [-10,-5,5,10])a.push(spawn({earthLife:true,passable:true,at:[21,x+u,15,z+25],color:[.88,.103,78],'light/lamp':{intensity:26,range:12,castShadow:false}}));return}
if(k==='clock'){
 for(let u of [-1,1])for(let v of [-1,1])for(let [d,y,power,r] of [[19,40,66,14],[15,70,36,9]])a.push(spawn({earthLife:true,passable:true,at:[21,x+d*u,y+35.4,z+d*v],color:y===70?[.67,.22,269]:[.87,.09,197],'light/lamp':{intensity:power,range:r,castShadow:false}}))
 return
}
if(k==='bank'){
 for(let u=-4;u<=4;u++)a.push(spawn({earthLife:true,passable:true,at:[21,x+5*u,10.12,z+20.5],color:[.83,.145,65],'light/lamp':{intensity:5.5,range:10,castShadow:false}}))
 return
}
let sign=k==='club'||k==='neon',bridge=k==='bridge',turn=bridge&&(z===600||z===-600)?1.570796:0
put(a,200+sites.indexOf(o),x+(bridge?(turn?0:10):sign?0:-14),sign?15:bridge?12.5:9.5,z+(bridge?(turn?10:0):sign?25.95:32),turn)}
export function step(dt){hint.style='display:none';let p=mainCamera?.eye?.own,v=p?.voyage,carried=v?.seat?.at||p?.deck?.boat?.at,here=carried||p?.at;if(!p||here.space!==21){if(p?.clubTrack)p.clubTrack.gain=0;if(root.length){ride=null;night(null);for(let a of [root,traffic,...live.values()])for(let t of a)destroy(t);root=[];street=[];live.clear();traffic=[];for(let t of mix)t.stop(.4);mix=[];signal=null;active={}}return}if((!p.solidSurvey||!p.gradedThicket||!p.clearedCrossings)&&root.length){for(let a of [root,...live.values()])for(let b of a)if(b.at)destroy(b);root=[];street=[];live.clear();night(null);signal=null}p.clearedCrossings=true;p.solidSurvey=true;p.gradedThicket=true;if(!p.oldDCGone){retire();p.oldDCGone=true}
if(root.length&&!p.wingCull){for(let j=root.length-1;j>=0;j--){let b=root[j];if(b.at?.x===-780&&b.at.z===-660&&b.at.y===38&&[0,195,198,199].includes(b.dcForm)){put(root,b.dcForm,-780,38,-660);root.splice(j,1);destroy(b)}}p.wingCull=true}
if(!p.shoreSwept){for(let b of having("dcForm","at"))if(b.at.space===21&&[186,176,188].includes(b.dcForm)&&b.at.x< -740&&b.at.z<0)destroy(b);p.shoreSwept=true}
if(!p.cleanTraffic){for(let o of having('dcForm','at'))if(o.at.space===21&&(o.dcForm===104||o.at.y>6.099&&o.at.y<6.101&&[103,105,108].includes(o.dcForm)))destroy(o);p.cleanTraffic=true}
if(p.at.space===21&&!v.seat&&Math.abs(p.at.x-60)<40&&p.at.z>159&&p.at.z<197&&p.at.y<8.65&&p.at.y>5)p.at.y=8.94
if(!p.clubStair){p.clubStair=true;for(let [o,a] of live)if(o.k==='club'){for(let t of a)destroy(t);live.delete(o)}for(let t of having('dcForm','at'))if(t.at.space===21&&t.dcForm===211)destroy(t)}
if(!p.operaLight){p.operaLight=true;for(let [o,a] of live)if(o.k==='opera'){for(let t of a)destroy(t);live.delete(o)}for(let t of having('dcForm','at'))if(t.at.space===21&&t.dcForm===206)destroy(t)}
if(!p.appliedLab){p.appliedLab=true;for(let [o,a] of live)if(o.k==="wayne"){for(let t of a)destroy(t);live.delete(o)}}
if(!p.highClockSpire){p.highClockSpire=true;for(let [o,a] of live)if(o.k==='clock'){for(let t of a)destroy(t);live.delete(o)}for(let t of having('dcForm','at'))if(t.at.space===21&&t.dcForm===204)destroy(t)}
if(!p.bankSteps2){p.bankSteps2=true;for(let [o,a] of live)if(o.k==='bank'){for(let t of a)destroy(t);live.delete(o)}for(let t of having('dcForm','at'))if(t.at.space===21&&t.dcForm===205)destroy(t)}
if(!p.manorUnmarked){for(let b of having('dcForm','at'))if(b.at.space===21&&b.dcForm===200)destroy(b);p.manorUnmarked=true}if(!root.length){build();if(p.at.x>1500&&p.at.x<2000&&p.at.z<0&&p.at.z> -800&&!v.seat&&!p.gothamArrival){p.at=[21,-180,7.3,-16]}p.gothamArrival=true}let {x,y,z}=here,t=time.now,inside=false,cave=Math.abs(x+780)<39&&Math.abs(z+700)<36&&y<4,club=false
for(let o of sites){let d=Math.hypot(o.x-x,o.z-z);if(d<180&&!live.has(o))enter(o);if(d>220&&live.has(o)){for(let b of live.get(o))destroy(b);live.delete(o)}if((o.k==='club'?Math.abs(x-o.x)<40&&z>158&&z<198:d<16)&&y<(o.k==='manor'?63:19)){inside=true;club=o.k==='club'}}
let driver=here,nearGate=Math.abs(driver.z+700)<7&&driver.x> -658&&driver.x< -625&&Math.abs(driver.y-6)<9
if(nearGate)gate.hold=time.now+2
let lifting=gate.hold>time.now;if(lifting&&!gate.was)sound('cdn/sfx-heavy-hydraulic-rock-door-rumbling-open.mp3',gate);gate.was=lifting;opening=Math.max(0,Math.min(1,opening+dt*(lifting?1.8:-.8)));gate.at.y=6+opening*9.6
if(Math.abs(x+780)<80&&Math.abs(z+700)<66&&y< -37.1&&!v.seat){p.at=[21,-780,-29.9,-677];p.motion.move.vy=0;sound('cdn/sfx-large-water-splash.mp3')}let welcome=Math.abs(x+780)<4&&Math.abs(z+645)<6&&Math.abs(y-39)<5
if(welcome!==opened){opened=welcome;sound('cdn/sfx-heavy-wooden-door-hinge-creak-and-latch.mp3',[21,-780,40,-645],{gain:.55})}
swing=Math.max(0,Math.min(1,swing+(opened?2:-1.5)*dt));for(let j=0;j<leaves.length;j++)leaves[j].rotation.y=(1-2*j)*1.56*swing*swing*(3-2*swing)
clock.at.x=-780+(slide+=((active.door?3:0)-slide)*Math.min(1,dt*4));umbrella.at.y=active.jazz?9:3;if(active.fun)wheel.rotation.z+=dt*.23;if(signal)signal.rotation.z=.34*Math.sin(t*.5)
if(ride){let f=Math.min(1,(t-ride.start)/(ride.down?2.65:4)),a=f*f*(3-2*f);p.at=[21,ride.x,-31+74.4*(ride.down?1-a:a)+p.size.y*.5+.13,-671.61];let go=p.motion.move;go.x=go.z=go.vy=0;p.rotation.y=0;if(f>=1){p.at=[21,ride.x,(ride.down?-31:43.4)+p.size.y*.5+.18,ride.down?-675:-668];go.vy=0;ride=null}}
if(Math.abs(x-300)<38&&Math.abs(z-180)<38&&y<16){inside=true;if(y< -19&&!carried){p.at=[21,300,-17,192];p.motion.move.vy=0}}
let actions=[[300,186,'basement','Lift · B1 Applied Sciences'],[300,196,'foyer','Lift · G Wayne Tower lobby'],[-782,-666,'door',active.door?'Office · poles behind clock':'Play grand piano'],[-780,-672,'down','Slide down · '+(x<-780?'left':'right')+' pole'],[-780,-700,'bat',signal?'GCPD · signal online / disable':'GCPD · signal offline / activate'],[-780,-672,'up','Climb pole to office'],[60,180,'jazz','Iceberg · umbrella cabinet'],[540,66,'fun','Funland · ride generator']]
for(let [u,w,id,msg] of actions){if(id==='door'&&active.door)continue;if(v.mode!==3||carried||id==='down'&&slide<2||ride||Math.hypot(x-u,z-w,y-(id==='foyer'?-17:id==='up'||id==='bat'?-30:id==='door'||id==='down'?44.4:7))>(id==='door'||id==='down'?3.6:5))continue;hint.text=(pointer.touch?'TAP':v.padCheck.label?'△':'E')+'   /   '+msg;hint.style='position:absolute;left:50%;z-index:45;bottom:'+(pointer.touch?'53%':'24%')+';transform:translateX(-50%);background:#071423ed;color:#ffe2a1;border:1px solid #62e1ff;padding:14px;font:bold 13px Arial;white-space:nowrap';if(!v.use.pressed&&!hint.press.pressed)break;if(id==='basement'||id==='foyer'){let down=id==='basement';p.at=[21,300,(down?-18:6.06)+p.size.y*.5+.13,down?192:189];p.motion.move.vy=0;mainCamera.eye.look.turn=down?0:Math.PI;mainCamera.eye.look.tilt=-.08;sound('cdn/sfx-elevator-ding-and-sliding-door.mp3');break}active[id]=!active[id];sound(id==='door'?'cdn/sfx-grand-piano-three-notes-stone-door-slide.mp3':id==='fun'?'cdn/sfx-creepy-clown-laughter-coaster-creak.mp3':'cdn/sfx-metallic-snap-zing.mp3');if(id==='down'||id==='up'){active.door=true;ride={start:t,down:id==='down',x:x<-780?-780.87:-779.13};p.motion.move.vy=0}if(id==='bat'){if(signal){destroy(signal);root.splice(root.indexOf(signal),1);signal=null}else signal=put(root,110,420,55,180)}break}
// Only the currently carried prop loses contact, never its neighbors.
for(let b of having('dcForm','isMetallic'))if(!b.crashDC&&b.passable!==!!b.lifted)b.passable=!!b.lifted
if(!p.gothamDrops?.at)p.gothamDrops=spawn({at:[21,x,y,z],dcShower:true,passable:true});p.gothamDrops.at=[21,x,y,z];for(let a of live.values())for(let lamp of a)if(lamp['light/lamp']&&lamp.at.y===15&&lamp.at.z>=175&&lamp.at.z<=185&&lamp.at.x>=28&&lamp.at.x<=88){let f=Math.max(0,Math.sin(t*.49+lamp.at.x*.022));lamp.color=[.61+.14*f,.24,16+43*f];lamp['light/lamp'].intensity=120+45*Math.sin(t*12.56-lamp.at.x*.15)}night(p,t,street,put,here)
if(mix.length&&mix[0].of?.sound?.loop?.name!==tracks[0]){for(let track of mix)track.stop(.35);mix=[]}
if(!p.clubTrack)p.clubTrack=sound('cdn/music-dark-industrial-techno-nightclub-heavy-kick-120bpm-loop.mp3',null,{gain:0,loop:true,group:'music'});p.clubTrack.gain+=((club&&!active.jazz?.44:0)-p.clubTrack.gain)*Math.min(1,dt*3);if(!mix.length)mix=tracks.map((q,i)=>sound(q,null,{gain:0,loop:true,group:i===0||i===2?'music':'sfx'}));let combat=p.gothamFight&&v.mode===3;let gains=[club?0:combat?0:v.hit>0?.14:.78,inside||cave?.009:.055,combat?.51:v.hit>0?.26:0,club&&active.jazz?.32:0,inside||cave?.012:.06,cave||inside?.055:0];mix.forEach((b,i)=>b.gain+=(gains[i]-b.gain)*Math.min(1,dt*2))}
