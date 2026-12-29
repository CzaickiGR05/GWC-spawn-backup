import {cruiser} from './cruiser'
import {models as batSpecs,axle as batAxle} from './batSpec'
import {looseDC} from './asphaltDC'
import {links as dcLinks} from "./dcAtlas"
import {berth,Y as orbitY} from "./orbitSite"
import {layoutXR} from './cougar'
import {layoutDB} from './birch'
import {axles,panels,sport,phase} from './coupe'
import {winterLoose} from './winterGrip'
import {pierDeck} from './falls'
import {suspension} from './loadVU'
import {runway,deck} from './flightZone'
import {spanAt} from './linksNY'
import {byId} from './fleet'
import {column,roadsD} from './land/ground'
import {raycast} from 'lib/ray'
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)), wheels=[[-.89,-1.53],[.89,-1.53],[-.89,1.53],[.89,1.53]]
import {gap,assemble} from './modular'
import {deckHeight} from './atlas007'
export function pavement(x,z,level=0){if(mainCamera?.at?.space===22)return column(x,z,22);if(mainCamera?.at?.space===21){if(x>=-820&&x< -611&&Math.abs(z+700)<(x< -742?33:5.85)){let H=Math.min(6,Math.max(-31,-31+(x+740)*.37));if(level<H+5)return H+.04}for(let [u,v,U,V] of dcLinks)if(x>=u-12&&x<=U+12&&z>=v-12&&z<=V+12)return 6.02;return column(x,z,21)}if(berth(x,z,level))return orbitY;if(mainCamera?.at?.space===15)return deckHeight(x,z);if(mainCamera?.at?.space===14)return column(x,z,14);if(mainCamera?.at?.space===13)return column(x,z,13);if(mainCamera?.at?.space===11)return pierDeck(x,z)?4.08:Math.abs(x)<190&&Math.abs(z)<10?4:column(x,z,11);if(mainCamera?.at?.space===10)return column(x,z,10);if(mainCamera?.at?.space===9)return column(x,z,9);if(level>deck-3&&runway(x,z))return deck;if(x< -1500){let bridge=spanAt(x+3000,z);if(bridge>0)return bridge;let h=column(x,z,7);if(z>=115.45&&z<=194&&Math.abs(x+3000)<8.2){let k=clamp((z-138)/56,0,1),y=7.21-7.03*k*k*(3-2*k);if(level>y-1.3)return Math.max(y,h)}if(z>=48.5&&z<=121&&Math.abs(x+3000)<46){let k=clamp((102.5-z)/54,0,1),deck=7.21-7.08*k*k*(3-2*k),d=Math.abs(Math.hypot(Math.max(0,Math.abs(x+3000)-27),Math.max(0,z-102.5))-13);if(d<5.3+5.2*clamp((76-z)/26,0,1)&&level>deck-1.25)return Math.max(deck,h)}return h}let h=column(x,z,(x< -1500?7:x>950?4:1));if((Math.abs(x-380)<4.48&&z>=41&&z<=81)||(Math.abs(z-156)<1.98&&x>=443&&x<=475))return Math.max(.025,h);return h}
// Interpolate across the half-block on each side of an edge; never interpolate a sheer drop.
function tireBed(x,z,h){let i=Math.floor(x-.5),j=Math.floor(z-.5),u=x-.5-i,v=z-.5-j
 let sample=(a,b)=>{let y=column(a,b,10);return Math.abs(y-h)<=1?y:h}
 return (1-v)*((1-u)*sample(i,j)+u*sample(i+1,j))+v*((1-u)*sample(i,j+1)+u*sample(i+1,j+1))}
import {ground as mogoBed} from './mogo'
function sample(t){if(t.rotor&&t.at.space===21&&t.at.y>2240)return Array(4).fill(mogoBed(t.at.x,t.at.z));if(t.at.y>deck-3&&runway(t.at.x,t.at.z))return [deck,deck,deck,deck];if(t.at.y>15&&t.at.y<=deck+1&&Math.abs(t.at.x+3130)<680&&Math.abs(t.at.z-752)<680)return [-1.45,-1.45,-1.45,-1.45];let a=t.rotation.y,c=Math.cos(a),s=Math.sin(a)
return (t.motorArt===87?[[-.745,-1.36],[.745,-1.36],[-.745,1.36],[.745,1.36]]:t.motorArt===86?[[-1.02,-1.88],[1.02,-1.88],[-1.02,1.55],[1.02,1.55]]:t.motorArt===85?[[ -.9,-1.61],[.9,-1.61],[-.9,1.61],[.9,1.61]]:t.motorArt===84?[[-.61,-.705],[.61,-.705],[0,.88],[0,.88]]:t.batCar?[0,1,2,3].map(i=>{let [x,y,z]=batAxle(t.batCar.style,i);return [x,z]}):t.motorArt===80?[-1,-1,1,1].map((s,i)=>[i%2?.03:-.03,s*(.77+gap(t))]):t.motorArt===53?[[-.83,-1.22],[.83,-1.22],[-.83,1.22],[.83,1.22]]:t.motorArt===52?[[-.79,-1.41],[.79,-1.41],[-.79,1.41],[.79,1.41]]:t.motorArt===51?[[ -.72,-1.245],[.72,-1.245],[-.72,1.245],[.72,1.245]]:t.motorArt===50?axles(t):t.motorArt===44?[[-.22,-.332],[.22,-.332],[-.22,.341],[.22,.341]]:t.motorArt===40?[[-.64,-.72],[.64,-.72],[-.64,.72],[.64,.72]]:t.motorArt===26?[[-.035,-.66],[.035,-.66],[-.035,.66],[.035,.66]]:t.motorArt===24?[[-.04,-.74],[.04,-.74],[-.04,.74],[.04,.74]]:wheels).map(([u,v])=>{let x=t.at.x+u*c+v*s,z=t.at.z-u*s+v*c,h=pavement(x,z,t.at.y),hit=raycast([t.at.space,x,h+.78,z],[0,-1,0],2,o=>o===t||o.pedestrian||o.rolling!==undefined||o.portraitBody||o.player);if(t.motorArt===44){let floor=raycast([t.at.space,x,t.at.y+.54,z],[0,-1,0],2,o=>o===t||o.player||o.rolling!==undefined||o.pedestrian);if(floor)return floor.y}if(t.at.space===10)return tireBed(x,z,h)+(hit&&Math.abs(hit.y-h)<.46?Math.max(0,hit.y-h):0);let dirt=t.at.space===21?looseDC(x,z,t.at.y):t.at.space===11?winterLoose(x,z):t.motorArt===26?(t.loose||0)*.4:x< -1500?0:clamp((roadsD(x,z)-3.6)*.85,0,1);return (hit&&Math.abs(hit.y-h)<.46?hit.y:h)+(.006+.046*dirt)*(Math.sin(x*2+z*3)+.55*Math.sin(x*5-z*4))})}
import {parts as cartParts} from './trike'
import {road73} from './cometRoad'
import {parts86} from './rotor'
function contacts(t){if(t.motorArt===8&&t.rims?.length===5)for(let i=0;i<4;i++)t.rims.push(spawn({rolling:14,at:[t,0,0,0],rotation:[0,0,0],passable:true}));if(!t.rims){t.rims=(t.motorArt===87?[247,247,247,247,248,249]:t.motorArt===86?[241,241,241,241,242,243,244,245]:t.motorArt===85?[236,236,236,236,237,238,239]:t.motorArt===84?[231,231,231,232,233,234]:t.motorArt===83?[]:t.motorArt===80?[81,82,83,84,85,86]:t.motorArt===53||t.motorArt===52||t.motorArt===51?[]:t.motorArt===50?[69,69,69,69]:t.motorArt===44?[45,45,45,45,46]:t.motorArt===40?[41,41,41,41]:t.motorArt===30?[31,32,31,32,5]:t.motorArt===26?[27,27,28]:t.motorArt===24?[25,25]:t.motorArt===16?[17,18,19,20,21,22,22,22,22]:t.motorArt===8?[9,10,11,12,13,14,14,14,14]:[3,4,3,4,5]).map(rolling=>spawn({rolling,at:[t,0,0,0],rotation:[0,0,0],passable:true}));t.spin=0;t.sink=0}return t.rims}
const tuning=spawn({chassis:{value:1,min:.3,max:2}})
export const schema='range'
export function settle(t,dt,speed,old,yaw){let h=sample(t),y=h.reduce((s,v)=>s+v,0)/4-.012;contacts(t)
let van=t.motorArt===30,scooter=t.motorArt===26,ford=t.motorArt===16,buggy=t.motorArt===8;if(t.depth>.5){let lift=Math.min(1,(t.depth-.5)*2.6)*(1-(t.flood||0));y+=Math.max(0,t.depth-.56+.065*Math.sin(time.now*3))*lift}
if(t.flats){y-=.15*t.flatCount/4;y+=.009*Math.sin(t.spin*5)}
let coupe=t.motorArt===50,S=coupe?sport(t):0,accel=clamp((speed-old)/Math.max(dt,.001),-12,9)
// Axle plane follows the road; only sprung load transfer responds to throttle.
let id=t.motorArt,bike=scooter||id===24||id===80,wb=id===87?2.72:id===86||id===85?3.22:id===84?1.585:t.batCar?batSpecs[t.batCar.style].f+batSpecs[t.batCar.style].r:id===53?2.44:id===52?2.82:id===51?2.49:coupe?1.47-axles(t)[0][1]:id===44?.673:id===40?1.44:scooter?1.32:id===24?1.48:id===80?1.54+2*gap(t):3.06
let track=id===84?.61:t.batCar?batSpecs[t.batCar.style].x*2:id===53?1.66:id===52?1.58:id===51?1.44:coupe?2*axles(t)[1][0]:id===44?.44:id===40?1.28:1.78
let scale=tuning.chassis.value,compliance=id===86||id===85?.0064:id===84?.007:t.batCar?[.0031,.003,.0045,.005,.0026][t.batCar.style]:van?.0044:id===52?.00385:coupe?.0034-.0016*S:ford?.0038:bike?.005:id===44?.0028:.0032
let response=1-Math.exp(-dt*14)
t.loadAx=(t.loadAx||0)+(accel-(t.loadAx||0))*response
t.loadSide=(t.loadSide||0)+((t.corner??-speed*yaw)-(t.loadSide||0))*response
let pitch=Math.atan((h[0]+h[1]-h[2]-h[3])/(2*wb))+clamp(t.loadAx*compliance*scale,-.063,.05)
let roll=Math.atan((h[1]+h[3]-h[0]-h[2])/(2*track))+clamp(t.loadSide*(id===86||id===85?.013:id===84?.012:t.batCar?[.006,.006,.011,.0085,.0054][t.batCar.style]:van?.011:coupe?.008-.004*S:id===52?.0085:.007)*scale,-.105,.105)
if(bike)roll=clamp(Math.atan(speed*yaw*(id===80?.115:.1)),id===80?-.72:-.57,id===80?.72:.57)
if(t.flats){let f=t.flats;pitch+=.024*(((f>>2)&1)+((f>>3)&1)-(f&1)-((f>>1)&1));roll-=.036*t.flat}
let r=t.rotation,b=t.at
for(let left=dt;left>0;left-=.008){let d=Math.min(left,.008);t.sink+=d*(Math.max(0,15+(y-b.y)*(id===86||id===85?82:coupe?99+90*S:van?91:scooter?112:ford?139:buggy?104:165)-t.sink*(id===86||id===85?12:coupe?16+6*S:van?15:scooter?15:ford?19:buggy?16:21))-15);b.y+=t.sink*d;if(b.y<y-.1){b.y=y-.1;t.sink=Math.max(0,-.14*t.sink)}t.nod=(t.nod||0)+((pitch-r.x)*125-(t.nod||0)*20)*d;t.lean=(t.lean||0)+((roll-r.z)*105-(t.lean||0)*17)*d;r.x+=t.nod*d;r.z+=t.lean*d}
// Support the moving lip on terrain only. Steep steps remain with the hull test.
if(coupe){let q=clamp(phase(t)/.81,0,1),e=q*q*(3-2*q),z=-2.14-.63*e,c=Math.cos(r.y),a=Math.sin(r.y),low=(.355*(1-.236*clamp((phase(t)-.45)/.9,0,1))-.094*e)
 for(let u of [-.96-.14*e,0,.96+.14*e]){let floor=pavement(b.x+c*u+a*z,b.z-a*u+c*z,b.y),lip=b.y+low+u*Math.sin(r.z)-z*Math.sin(r.x)
 if(floor<=y+.42&&floor+.025>lip)b.y=Math.max(b.y,Math.min(y+.14,b.y+floor+.025-lip))}}
if(ford)t.burn=(t.burn||0)-dt*Math.max(0,accel-4)*Math.max(0,1-Math.abs(speed)/7)*3;t.spin-=speed*dt/.416;t.contacts=h;t.recent=time.now}
export function step(dt){for(let r of having('rolling')){let f=r.looseWheel;if(!f){if(!r.at.parent?.at&&!(r.rolling>=161&&r.rolling<=164))destroy(r);continue}if(f.rest||!dt)continue
 let a=r.at;f.age+=dt;a.x+=f.x*dt;a.z+=f.z*dt;f.y-=dt*12;a.y+=dt*f.y;let h=pavement(a.x,a.z,a.y)+f.r
 r.rotation.x+=dt*Math.hypot(f.x,f.z)/f.r
 if(a.y<h){a.y=h;f.y=Math.max(0,-f.y*.37);f.x*=Math.exp(-dt*2);f.z*=Math.exp(-dt*2);if(f.age>4)f.rest=true}}

for(let t of having('motorArt','at')){if(t.coaster?.wheel)continue;if(t.coaster){let wheels=contacts(t);for(let i=0;i<4;i++){wheels[i].at=[t,i%2?.64:-.64,.25,i<2?-.72:.72];wheels[i].rotation=[-t.coaster.s*4,0,0]}continue}if(t.motorArt===42||t.motorArt===82)continue;if(byId.get(t.motorArt)?.sea){suspension(t,dt);continue}let rims=t.motorArt===81?[]:contacts(t),h=t.contacts;if(t.motorArt===53){if(!t.wet)t.wet={};if(!t.wet?.sub)suspension(t,dt);continue}
if(t.wreck){t.flood=Math.min(1,t.flood+dt*.36);settle(t,dt,0,0,0);h=t.contacts;if(t.flood>=1&&Math.abs(t.sink)<.04)t.wreck=false}
if(!h||time.now-(t.recent||0)>.1){if(!t.parked){h=sample(t);t.contacts=h;t.parked=true;if(Math.abs(t.at.y-h[0])<.65)t.at.y=h.reduce((a,b)=>a+b)/4-.012}}else t.parked=false;suspension(t,dt)
if(t.motorArt===87){road73(t,rims,h,dt);continue}if(t.motorArt===86){parts86(t,rims,h,dt);continue}if(t.motorArt===85){cruiser(t,rims,h,dt);continue}if(t.motorArt===84){cartParts(t,rims,h);continue}if(t.motorArt===81||t.motorArt===83)continue
if(t.motorArt===52){if(t.xrBeams?.length===2){for(let b of t.xrBeams)destroy(b);t.xrBeams=null}if(!t.xrBeams)t.xrBeams=[-.708,-.522,.522,.708].map(x=>spawn({at:[t,x,.672,-2.523],rotation:[-.06,0,0],passable:true,runningLight:{power:0},"light/lamp":{intensity:0,range:46,angle:.48,castShadow:false}}));for(let b of t.xrBeams){b.runningLight.power=0;b.light.lamp.intensity=Math.max(0,((t.xrState?.open||0)-.7)/.3)*39}if(!t.xrState)t.xrState={};if(!t.pane52)t.pane52=spawn({xrPane:0,at:[t,0,0,0],passable:true});t.pane52.xrPane=t.damage?.glass||0;let i=0;layoutXR(t,(rolling,x,y,z,a=0,b=0,c=0,w=1,j=1,d=1)=>{let o=rims[i++]??=spawn({rolling,at:[t,x,y,z],rotation:[0,0,0],size:[1,1,1],passable:true});o.at=[t,x,y,z];o.rotation=[a,b,c];o.size=[Math.max(.001,w),Math.max(.001,j),Math.max(.001,d)]},h);continue}
if(t.motorArt===51){if(!t.dbFive)t.dbFive={};if(!t.dbPane)t.dbPane=spawn({dbGlass:true,at:[t,0,0,0],passable:true});let n=0;layoutDB(t,(rolling,x,y,z,a=0,b=0,c=0)=>{let o=rims[n++]??=spawn({rolling,at:[t,x,y,z],passable:true,rotation:[a,b,c]});o.at=[t,x,y,z];o.rotation=[a,b,c];if(rolling===151)o.size=[1,t.flats&(1<<((n-1)/2))?.77:1,1]},h);continue}
if(t.motorArt===80){assemble(t,h);continue}
if(!t.traffic&&t.damage){let bike=t.motorArt===24||t.motorArt===26
 for(let i=0;i<(bike?2:4);i++){
 let r=rims[i],back=bike?i:i>=2,side=i%2?1:-1
 if(!r?.at||!r.at.z||r.lostWheel)continue
 let zone=back?t.damage.tail:t.damage.nose,fl=t.flats&(1<<(bike?i*2:i))
 if(!(t.ruined||fl&&zone>.8||zone>=1&&t.damage.wear>.51&&(bike||side===(t.originX||1))))continue
 let a=t.rotation.y,x=r.at.x,z=r.at.z,c=Math.cos(a),s=Math.sin(a),v=t.roadV||0
 let o=spawn({rolling:r.rolling,passable:true,at:[t.at.space,t.at.x+x*c+z*s,t.at.y+r.at.y,t.at.z-x*s+z*c],rotation:[r.rotation.x,a,0],ends:time.now+14})
 o.looseWheel={x:side*c*3-v*s,y:t.ruined?5:1.4,z:-side*s*3-v*c,r:bike?.29:.42,age:0};r.lostWheel=true;r.size=[.0001,.0001,.0001];t.lostAxle=true
 }}
if(t.motorArt===50){panels(t,h);continue}if(t.motorArt===44){if(!t.glassRC)t.glassRC=spawn({toyPane:true,at:[t,0,0,0],passable:true});for(let i=0;i<4;i++){let x=i%2?.222:-.222,z=i<2?-.332:.341;rims[i].at=[t,x,.095+clamp(h[i]-t.at.y+z*Math.sin(t.rotation.x)-x*Math.sin(t.rotation.z),-.034,.04),z];rims[i].rotation=[(t.spin||0)*4,i<2?-(t.turnInput||0)*.48:0,0]}rims[4].at=[t,0,.299,-.073];rims[4].rotation=[0,0,-(t.turnInput||0)*.6];continue}if(t.motorArt===40){for(let i=0;i<4;i++){let x=i%2?.64:-.64,z=i<2?-.72:.72;rims[i].at=[t,x,.246+clamp(h[i]-t.at.y+z*Math.sin(t.rotation.x)-x*Math.sin(t.rotation.z),-.07,.08),z];rims[i].rotation=[t.spin*1.9,i<2?-(t.turnInput||0)*.35:0,0]}continue}
if(t.motorArt===26){
 const travel=t.roadV||0,turn=t.barYaw=-(t.turnInput||0)*.54/(1+.011*travel*travel)
 let handle=rims[2];handle.at=[t,0,0,-.5];handle.rotation=[0,turn,0]
 for(let i=0;i<2;i++){
 let z=i?.66:-.66,r=rims[i],sag=(h[2*i]+h[2*i+1])*.5-t.at.y+z*Math.sin(t.rotation.x)
 if(!r.lostWheel&&t.flats&(1<<(2*i)))r.size=[1,.68,.68];r.at=[t,0,(t.flats&(1<<(2*i))?.164:.235)+clamp(sag,-.067,.055),z];r.rotation=[t.spin*(.416/.235),i?0:turn,0]
 }
 continue
}
if(t.motorArt===24){for(let i=0;i<2;i++){let z=i?.74:-.74,r=rims[i];if(!r.lostWheel&&t.flats&(1<<(2*i)))r.size=[1,.72,.72];r.at=[t,0,(t.flats&(1<<(2*i))?.252:.35)+clamp((h[i*2]+h[i*2+1])*.5-t.at.y+z*Math.sin(t.rotation.x),-.09,.09),z];r.rotation=[t.spin*1.19,i?0:-(t.turnInput||0)*.42/(1+.015*(t.roadV||0)**2)-t.rotation.z*.11,0]}continue}
let ford=t.motorArt===16,buggy=t.motorArt===8,input=t.turnInput||0
for(let i=0;i<4;i++){let [x,z]=wheels[i],r=rims[i],offset=clamp(h[i]-t.at.y+z*Math.sin(t.rotation.x)-x*Math.sin(t.rotation.z),buggy?-.22:-.16,buggy?.24:.17);let down=!!(t.flats&(1<<i));if(buggy){let strut=rims[i+5],height=.49-offset;strut.at=[t,x*.8,.46+offset+height*.5,z];strut.size=[1,height,1]}if(ford){let strut=rims[i+5],y=(down?.268:i<2?.38:.458)+offset;strut.at=[t,x*.68,(y+.34)/2,z*.65];strut.size=[1,Math.hypot(y-.34,z*.7),1];strut.rotation.x=Math.atan2(z*.7,y-.34);r.at=[t,x*1.058,y,z];r.rotation=[t.spin*.416/(i<2?.38:.458)+(i>=2?(t.burn||0):0),i<2?-input*.47:0,0];if(down)r.rolling=i%2?7:6;continue}if(down)r.rolling=i%2?7:6;r.at=[t,buggy?x*1.053:x,(down?.268:buggy?i<2?.437:.481:.405)+offset,z];r.rotation=[down?t.spin*1.52:buggy?t.spin*.416/(i<2?.437:.481):t.spin,i<2?-input*.47:0,0]}
rims[4].at=ford?[t,-.347,1.116,-.371]:buggy?[t,-.42,1.2,-.484]:[t,-.45,t.taxi!==undefined?.87:1.39,-.37];rims[4].rotation=[0,0,-input*.56]}}
