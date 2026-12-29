import {ground as globeFloor} from "./mogo"
import {bench} from './cruiser'
import {pilotSeat} from './batCar'
import {models as batSpecs,plan} from './batSpec'
import {looseDC} from './asphaltDC'
import {sitPod} from "./pod"
import {swimCar,wetSeat} from './dive'
import {unfold,cycleSeat,gap} from './modular'
import {pilot,sport,phase} from './coupe'
import {smokedPanel} from './colliderUI'
import {viewSwitch} from './driveView'
import {winterLoose} from './winterGrip'
import {cueGlass,keyGlass} from './interactGlass'
import {ride} from './coaster'
import {revBoat} from './marine'
import {touchFX,focusFX,enter,wheelFX} from './kinetic'
import {routeZ} from './pacific'
import {runway,deck} from './flightZone'
import {rev} from './twinPipe'
import {burble} from './variator'
import {coastZ} from './crownRoad'
import {fly,turbine} from './airline'
import {loose as oxLoose} from './sierra'
function mergeEdge(b){let r=clamp((-b.x-4308)/203,0,1),w=5.34+8.66*r*r*(3-2*r);return clamp((Math.min(abs(b.x+4280)-5.34,abs(b.z+200)-w))*.6,0,1)}
function roadEdge(b){
 if(b.x<=-4280&&b.x>=-4521&&abs(b.z+200)<21)return mergeEdge(b)
 if(b.y>deck-2)return 0
 if(b.x<=-4280&&b.x> -7250&&b.z<2600&&(abs(b.z-routeZ(b.x))<16||b.x< -5700&&b.z>220&&b.z<802))return 0
 if(b.x< -7000){
  let x=b.x+9000,z=b.z
  // Paved pass, stone town and harbour apron. Past the hard shoulder gravel cuts lateral grip.
  if(abs(x)<151&&z>-270&&z<240||x>1220&&abs(z-120)<84)return 0
  return x<0?1:clamp((abs(z-coastZ(x))-4.5)*.5,0,1)
 }
 if(b.x>=-1500)return clamp((roadsD(b.x,b.z)-3.42)/1.55,0,1)
 let u=b.x+3000,z=b.z,gap=highway(u,z)[0]
 if(u< -810&&z<790){if(abs(u+1480)<34&&abs(z+85)<42)return 0
  let ring=Math.hypot(abs(u+1280)-130,abs(z+590)-90)-9
  return clamp((Math.min(gap,ring)-5.25)*.6,0,1)
 }
 if(gap<10||b.y>1.2&&abs(u)<48&&z>47&&z<195)return 0
 return clamp((roadsD(b.x,z)-3.63)/1.15,0,1)
}
import {strikes} from "./treads"
import {take} from "./traffic"
import {highway} from './linksNY'
import {cast as drivers} from "./catalog"
import {mountCart,buzz,pedal} from './trike'
import {fitComet} from './cometRoad'
import {cockpit,change86,gas86,brake86} from './rotor'
function canDrive(p,t){if(p.voyage.hero===36)return false;if(t?.motorArt===87||t?.motorArt===86||t?.motorArt===85||t?.motorArt===84)return true;if(t?.motorArt===83||t?.motorArt===82)return true;if(t?.motorArt===81)return true;if(t?.motorArt===53||t?.motorArt===52||t?.motorArt===51||t?.motorArt===50||t?.motorArt===80)return true;if(p.voyage.hero>=21)return true;if(t?.motorArt===40||t?.motorArt===44)return true;if([11,12,16].includes(p.voyage.hero))return false;if(t?.motorArt===30||t?.motorArt===24||t?.motorArt===26)return true;let hero=drivers[p.voyage.hero];return (hero?.canDrive??hero?.humanoid)===true}
import {electrics} from './runningLight'
import {floatHull} from './seakeeping'
import {pedImpact} from './reactions'
import {rut} from './sandbank'
import {plow} from './fracture'
import {skid} from './tread'
import {grind,quiet} from './blowout'
import {begin,advance} from './transfer'
let sending=false
export const schema={bailMPH:'range'}
const exitTune=spawn({garage:{bailMPH:{value:18,min:10,max:26}}})
import {instrument,parkDial} from './instruments'
import {wound} from './damage'
import {show,close,catalog,remember} from './showroom'
import {drive} from './handling'
import {surf} from './immersion'
import {issue,scrap} from './summon'
import {tiny,purge,browse,pick,label,many,allowed,byId} from './fleet'
import {raycast} from 'lib/ray'
import {column,roadsD} from './land/ground'
import {unlocked} from './catalog'
import {sound} from './heroMix'
import {settle,pavement} from './chassis'
const sin=Math.sin,cos=Math.cos,abs=Math.abs,clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
let rumble,screech,ghost,kind=0,owned=[],engine,speed=0,slide=0,steer=0,vy=0,reason='',bump=0
const menu=spawn({style:'display:none',press:{}}),swap=spawn({style:'display:none',press:{}}),accept=spawn({style:'display:none',press:{}}),cancel=spawn({style:'display:none',press:{}}),line=spawn({style:'display:none',press:{}})
const driverKeys=['BRAKE','MAP','Ⅱ'].map(text=>spawn({style:'display:none',text,press:{}}))
function roadKeys(p){let v=p.voyage,active=pointer.touch&&v.mode===3&&v.seat&&!v.seat.coaster&&!p.exiting
 for(let [i,b] of driverKeys.entries())b.style=active&&(i||!byId.get(v.seat.motorArt)?.sea&&v.seat.motorArt!==86&&v.seat.motorArt!==42&&v.seat.motorArt!==82)?cueGlass+(i?'left:'+(i===1?40:100)+'px;top:calc(env(safe-area-inset-top) + 10px);':'left:auto;transform:none;right:calc(env(safe-area-inset-right) + 12px);top:auto;bottom:159px;z-index:21;@media(max-height:460px){bottom:16px;right:calc(env(safe-area-inset-right) + 155px)}')+'padding:0 9px;min-width:46px;height:48px;':'display:none'
 if(active&&(driverKeys[1].press.pressed||driverKeys[2].press.pressed))v.mode=driverKeys[1].press.pressed?5:4
}
function chip(b,text,x,y,col){b.style=touchFX+enter()+`;${cueGlass}left:${x};top:${y};`+(col?'border-left-color:'+(col==='#a32732'?'#ff7583':'#81fbd3')+';':'');if(b===cancel||b===accept){if(!b.keyBox){b.keyBox=spawn({text:'',style:keyGlass});b.desc=spawn({text:'',style:'color:#eafaff;'});b.children=[b.keyBox,b.desc]}let split=text.indexOf(' '),key=split>0&&split<8;b.keyBox.style=key&&!pointer.touch?keyGlass:'display:none';b.keyBox.text=key?text.slice(0,split):'';b.desc.text=key?text.slice(split+1):text;b.text=''}else b.text=text}
function hide(){for(let b of [menu,swap,accept,cancel,line])b.style='display:none'}
let placingFor
function clear(){if(placingFor){placingFor.vuPlacement=false;placingFor.autoVU=false}placingFor=null;sending=false;if(ghost)destroy(ghost);ghost=null}
import {ground as blockHeight} from './overworld'
function check(x,z,a,k,car,placing){let def=byId.get(k),w=def.w,l=def.l,s=sin(a),c=cos(a),lo=10000,hi=-10000,h=0,front=0,back=0,left=0,right=0;
if(mainCamera.at.space===21&&mainCamera.at.y>2240){reason="";return [globeFloor(x,z),0,0]}
if(k===83){let q=batSpecs[car?.batCar?.style??plan(placingFor)];w=q.w;l=q.l}if(k===80&&car)l+=gap(car);let coupeHull=k===50,extension=coupeHull?Math.min(1,phase(car||{})/.81):0
extension*=extension*(3-2*extension)
let offset=0
if(coupeHull){let nose=2.21+.64*extension;w=1.13+.132*extension;l=(nose+2.41)/2;offset=2.41-l;x+=s*offset;z+=c*offset}
reason='';k=def.sea;let voxel=mainCamera.at.space===10&&!def.sea;let skip=t=>(def.id===87||def.id===86||def.id===85||def.id===84||def.id===83||def.id===81||def.id===53||def.id===52||def.id===51||coupeHull)&&(t===car||t.at?.parent===car&&!!car||t.player&&t.voyage?.seat===car&&!!car)||def.id===44&&(t?.player||t?.rolling!==undefined)||voxel&&(t?.quarry<256||t?.quarry>=512)||!placing&&!!(t?.pedestrian||t?.locals||t?.walker||t?.at?.space===21&&((t.dcForm>=150&&t.dcForm<=154)||(t.dcForm>=161&&t.dcForm<=165)||(t.dcForm>=240&&t.dcForm<=247)||(t.dcForm>=260&&t.dcForm<=267)))||t?.coach!==undefined||t?.water?.body||placing&&t?.motorArt===def.id||car?.coast&&(t?.player||t?.portraitBody)||t===car||t===ghost||t.at?.parent===car&&car!=null
for(let u of [-w,0,w])for(let v of [-l,0,l]){let X=x+c*u+s*v,Z=z-s*u+c*v,y=!k&&car&&car.at.y>deck-2&&runway(x,z)?deck:k?column(X,Z,mainCamera.at.space):pavement(X,Z,car?.at.y??mainCamera.at.y-2);if(def.id===44){let ground=raycast([mainCamera.at.space,X,car?car.at.y+.54:mainCamera.at.y+.4,Z],[0,-1,0],4,skip);if(ground)y=ground.y}if(k){if(placing&&(y> -2.16||mainCamera.at.y>770&&runway(x,z)))reason='Find deeper water';hi=Math.max(hi,y)}else{if(def.id===82)y=Math.max(-1.32,y);if(placing&&y<-.47&&!(mainCamera.at.space===21&&X>-820&&X< -612&&abs(Z+700)<33)&&def.id!==82)reason='Find dry ground';lo=Math.min(lo,y);hi=Math.max(hi,y);h+=y/9;if(v<0)front+=y/3;if(v>0)back+=y/3;if(u<0)left+=y/3;if(u>0)right+=y/3}}
// Terrain and props are separate: sweep the chassis against props, test individual ledges against the previous footprint.
if(voxel&&!placing&&car){
 let b=car.at,C=cos(car.rotation.y),S=sin(car.rotation.y)
 for(let i=-2;i<=2&&!reason;i++)for(let j=-4;j<=4;j++){
 let u=w*i/2,v=l*j/4,px=x+c*u+s*v,pz=z-s*u+c*v,ox=b.x+C*u+S*(v+offset),oz=b.z-S*u+C*(v+offset)
 let prev=blockHeight(ox,oz),next=blockHeight(px,pz)
 if(next>prev+1&&next>b.y+1.15&&Math.min(blockHeight(px,oz),blockHeight(ox,pz))<next-1&&Math.max(blockHeight(px,oz),blockHeight(ox,pz))!==prev+1){reason='Cliff';break}
 }
}
if(!k&&(!voxel||placing)&&(placing||lo>-.47)&&hi-lo>1.65&&(mainCamera.at.space===22?oxLoose(x,z)>.8:mainCamera.at.space===21?looseDC(x,z,h)>.8:mainCamera.at.space===11?winterLoose(x,z)>.8:roadsD(x,z)>5.6))reason='Too steep';if(k)h=Math.max(-1.35,hi+.1)
if(def.id===82){reason="";h=hi+.21;k=false;front=back=left=right=0}let pitch=k?0:Math.atan2(front-back,l*2),roll=k?0:Math.atan2(right-left,w*2)
if(mainCamera.at.space!==15&&!placing&&!k&&car?.at.y>18&&Math.abs(x+3130)<680&&Math.abs(z-752)<680&&!runway(x,z))return [h,0,0];if(mainCamera.at.space!==15&&!k&&x< -1500){
 for(let o of near([x< -1500?7:1,x,h,z],7,'taxi')){
 if(o===car||Math.abs(h-o.at.y)>1.85)continue
 let dx=o.at.x-x,dz=o.at.z-z,b=o.rotation.y,C=cos(b),S=sin(b),u=abs(cos(a-b)),v=abs(sin(a-b))
 if(abs(dx*c-dz*s)>w+u+2.33*v||abs(dx*s+dz*c)>l+v+2.33*u||abs(dx*C-dz*S)>1+w*u+l*v||abs(dx*S+dz*C)>2.33+w*v+l*u)continue
 reason='Space blocked'
 if(!placing&&car&&abs(car.roadV||0)>2&&time.now>(o.lastCrash||0)){
 o.lastCrash=time.now+.65;o.silkBrake=time.now+1.4
 wound(o,car.roadV*car.roadV*.33,-dx*S-dz*C,-dx*C+dz*S)
 }
 break
 }
}
if(coupeHull){
 // Lower hull, shoulder line, sloping glass and crown, in the same moving reference frame as the nose.
 let drop=.094*extension,roof=1.78-.288*extension
 for(let [start,end,width,level] of [[-l,l,w,.42-drop],[-l+.08,l-.14,w-.04,.76-drop],[-l+.57,l-.32,w-.12,.976-drop],[-.59-offset,1.45-offset,.89,1.116-drop],[-.36+.47*extension-offset,1.09-offset,.801,roof-.04]]){
 for(let i=-3;i<=3&&!reason;i++){let u=width*i/3;if(raycast([mainCamera.at.space,x+c*u+s*start,h+level+u*roll-start*pitch,z-s*u+c*start],[s,-pitch,c],end-start,skip)?.thing?.at)reason='Not enough clearance'}
 }
}else for(let i=-2;i<=2&&!reason;i++){let u=i*w/2;for(let j of (def.id===44?[.16,.32]:k?[.32,1.6,3,5,8]:[.55,1.18,1.91])){let hit=raycast([mainCamera.at.space,x+c*u-s*l,h+j+u*roll+l*pitch,z-s*u-c*l],[s,-pitch,c],l*2+.06,skip);if(hit&&(k?!!hit.thing?.at:hit.thing?.at||lo>-.47&&(mainCamera.at.space===22?oxLoose(x,z)>.8:mainCamera.at.space===21?looseDC(x,z,h)>.8:mainCamera.at.space===11?winterLoose(x,z)>.8:roadsD(x,z)>5.6))){reason='Not enough clearance';break}}}
if(placing&&!reason&&!coupeHull)for(let v=-l;v<=l;v+=.6){if(raycast([mainCamera.at.space,x+s*v-c*w,h+1-v*pitch-w*roll,z+c*v+s*w],[c,roll,-s],2*w,skip)){reason='Space blocked';break}}
for(let o of near([mainCamera.at.space,x,h,z],k?10:7,'cape'))if(o.cape>=21&&o.cape<=23){let dx=o.at.x-x,dz=o.at.z-z;if(abs(dx*c-dz*s)<w+.16&&abs(dx*s+dz*c)<l+.16)reason='Tree in the way'}
return [h,pitch,roll]}
import {vtol} from './kryptonJet'
function sit(p,t){if(!canDrive(p,t))return;if(!t.traffic)remember(p,t.motorArt);if(t.motorArt===50&&!t.coupe)t.coupe={};if(t.motorArt===80&&!t.modular)t.modular={};if(t.motorArt===87)sound('cdn/sfx-heavy-old-car-door-latch-clunk.mp3',t);p.climb=0;p.exiting=false;p.voyage.seat=t;speed=slide=steer=vy=0;t.crankRPM=t.motorArt===26?1640:840;t.clutch=0;t.gear=t.yawRate=0;kind=byId.get(t.motorArt).sea?1:0;p.shoulder=false;p.motion.move.x=p.motion.move.z=0;mainCamera.eye.look.turn=t.rotation.y;mainCamera.eye.look.tilt=0;engine=sound(t.motorArt===84?'cdn/sfx-rattly-two-stroke-moped-puttering-engine-loop.mp3':t.motorArt===83?(t.batCar?.style===2||t.batCar?.style===3?'cdn/sfx-deep-throaty-1969-big-block-american-v8-engine-idle-rumbling-loop.mp3':'cdn/sfx-turbine-powered-car-engine-deep-growl-and-jet-whine-idling-loop.mp3'):t.motorArt===82?'cdn/sfx-clean-futuristic-turbine-hover-hum-loop.mp3':t.motorArt===81?'cdn/sfx-resonant-60hz-electromagnetic-hover-car-motor-hum-loop.mp3':t.motorArt===53?'cdn/sfx-raspy-high-revving-1976-lotus-four-cylinder-engine-exhaust-loop.mp3':t.motorArt===87||t.motorArt===86||t.motorArt===85||t.motorArt===52?'cdn/sfx-deep-throaty-1969-big-block-american-v8-engine-idle-rumbling-loop.mp3':t.motorArt===51?'cdn/sfx-vintage-british-sports-car-four-litre-inline-six-throaty-exhaust-purr-burble-loop.mp3':t.motorArt===80?'cdn/sfx-electric-motorcycle-smooth-electric-motor-inverter-whine-loop.mp3':t.motorArt===44?'cdn/sfx-small-electric-rc-toy-motor-whine-loop.mp3':t.motorArt===40?'cdn/sfx-car-tires-rolling-gravel-dirt-crunch-loop.mp3':t.motorArt===26?'scooterSingle':t.motorArt===24?'wlaIdle':t.motorArt===16?'cdn/sfx-1932-ford-flathead-v8-hot-rod-deep-lumpy-burbling-exhaust-idle-loop.mp3':kind?'orcaDiesel':'cdn/sfx-vintage-v8-truck-engine-idle-low-growl-loop.mp3',kind?null:t,{loop:true,gain:kind?.34:.52});sound(t.motorArt===84?'cdn/sfx-rattling-metal-wire-crate.mp3':t.motorArt===80?'cdn/sfx-heavy-mechanical-gear-shift-thunk.mp3':t.motorArt===26?'cdn/sfx-vintage-dashboard-toggle-switch-click.mp3':t.motorArt===24?'wlaShift':'cdn/sfx-heavy-old-car-door-latch-clunk.mp3',t);clear()}
function leave(p,t){if(t.rotor){t.rotor.burn=0;t.rotor.open=0;t.rotor.small=false}if(t.motorArt===87||t.motorArt===85){t.goldOpen=0;t.boostGold=false;sound('cdn/sfx-heavy-old-car-door-latch-clunk.mp3',t,{rate:.75})}if(t.modular){t.modular.split=false;t.modular.gap=0;t.modular.bar=0;t.regen?.stop(.12);t.regen=null}t.paths=[];t.boarding=false;t.roadV=0;quiet();parkDial();p.climb=undefined;p.exiting=false;let a=t.rotation.y;for(let side of [-1,1]){let door=t.motorArt===42?-5.82:0,d=side*(t.batCar?batSpecs[t.batCar.style].w+.78:t.motorArt===82?3.86:door?2.45:kind?2.6:t.motorArt===80?.73:t.motorArt===26?.92:1.58),x=t.at.x+d*cos(a)+door*sin(a),z=t.at.z-d*sin(a)+door*cos(a),hit=raycast([mainCamera.at.space,x,t.at.y+2.6,z],[0,-1,0],6,t);if(hit&&hit.y>t.at.y+1.55)continue;p.at=[mainCamera.at.space,x,Math.max(-1.32,t.at.y>2240&&mainCamera.at.space===21?globeFloor(x,z):hit?.y??column(x,z,mainCamera.at.space))+.96,z];break}p.voyage.seat=null;p.motion.move.vy=0;engine?.stop(.4);rumble?.stop(.15);screech?.stop(.15);rumble=screech=null;t.passable=false;t.turnInput=0;t.yawRate=0;hide()}
export function garage(p,dt,n){
if(p.voyage.hero===36){
 let g=p.voyage
 hide();parkDial();ride(p,dt)
 if(p.showroom)close(p)
 if(ghost||placingFor)clear()
 if(p.deck)unboard(p);else if(g.seat)leave(p,g.seat)
 if(g.mode===3&&g.open.pressed)spawn({text:'The Rolling Giant cannot use vehicles',style:'position:absolute;bottom:18%;left:50%;transform:translateX(-50%);'+smokedPanel+'padding:14px;color:#dff5ff;font:bold 16px Arial;',ends:time.now+2})
 return false
}
if(p.voyage.mode===3&&ride(p,dt)){hide();parkDial();return true}if(p.voyage.seat?.coaster)return false;if(p.voyage.inGame&&[4,5].includes(p.voyage.mode)){hide();parkDial();return false}if(!p.clearedOldBerth){p.clearedOldBerth=true;for(let boat of having("motorArt","at"))if(boat.motorArt===1&&boat.at.x===5&&boat.at.z===-18&&!boat.visit&&p.voyage.seat!==boat){if(owned[1]===boat)owned[1]=null;destroy(boat)}}hide();let v=p.voyage,g=p.voyage,t=g.seat;if(p.deck&&(!p.deck.boat?.at||p.deck.boat.ruined||p.fallState||v.hp<=0||v.mode!==3)){unboard(p)}if(!t||t.ruined||p.exiting||v.use.pressed||cancel.press.pressed||g.open.pressed||n.pause||v.mode!==3||v.hp<=0)parkDial();if(v.mode!==3||v.hp<=0){if(p.showroom)close(p);clear();if(t)leave(p,t);if(!v.inGame&&owned.length){for(let o of owned)if(o?.at)scrap(o);owned=[]}return false}let open=g.open.pressed&&!((v.hero===3||v.hero===14||v.hero===16)&&!t&&!p.deck&&(v.spPerch.pressed&&!v.umR.held)&&(p.spHasPerch||p.spPerchUsed===time.now))||(v.hero===3||v.hero===14||v.hero===16)&&v.spGarage.pressed||menu.press.pressed,ok=n.ok||accept.press.pressed,use=v.use.pressed||cancel.press.pressed
if([11,12,16].includes(v.hero)&&t&&t.motorArt!==87&&t.motorArt!==86&&t.motorArt!==85&&t.motorArt!==84&&t.motorArt!==83&&t.motorArt!==82&&t.motorArt!==81&&t.motorArt!==53&&t.motorArt!==52&&t.motorArt!==51&&t.motorArt!==80&&t.motorArt!==50&&t.motorArt!==44&&t.motorArt!==40){if(t)leave(p,t);if(p.showroom)close(p);if(ghost)clear();if(open)spawn({text:'Too large to pilot standard vehicles',style:'position:absolute;bottom:18%;left:50%;transform:translateX(-50%);'+smokedPanel+'padding:14px;color:#dff5ff;font:bold 16px Arial;',ends:time.now+2});return false}
if(p.deck)return explore(p,dt,use,open||n.pause);if(t){if(!canDrive(p,t)||t.lostAxle||t.ruined||p.fallState){leave(p,t);return true}if(t.motorArt===86){if(!t.rotor){t.rotor={};return true}let mode=change86(p,t,dt,engine);if(mode===1){speed=t.roadV||0;slide=steer=0;parkDial();return true}if(mode===2)use=true}if(t.motorArt===82){if(vtol(p,t,dt,engine,use))leave(p,t);return true}if(t.motorArt===42){if(use&&!t.flight?.air&&Math.abs(t.roadV||0)<.8){leave(p,t);return true}let info=fly(p,t,dt,engine);chip(line,info,'50%','85%');return true}if(use||open||n.pause){if(t.motorArt===1){
 let a=t.rotation.y
 t.coast=Math.hypot(speed,slide)>.16?{v:speed,u:slide,w:t.yawRate||0}:null
 if(t.modular){t.modular.split=false;t.modular.gap=0;t.modular.bar=0;t.regen?.stop(.12);t.regen=null}t.paths=[];t.boarding=false;t.visit=true;t.passable=true;quiet();parkDial();hide()
 p.climb=undefined;p.exiting=false;v.seat=null;engine?.stop(.42);engine=null
 p.deck={boat:t,x:.06,z:4.14,steps:0,floor:1.63}
 mainCamera.eye.look.turn=a;mainCamera.eye.look.tilt=-.1
 sound(strikes.wood,null,{gain:.46,rate:.91})
 return explore(p,0,false,false)
 }if(t.motorArt===44){let driftSpeed=speed,a=t.rotation.y;leave(p,t);p.motion.move.x=-sin(a)*driftSpeed*.47;p.motion.move.z=-cos(a)*driftSpeed*.47;return true}if(Math.hypot(speed,slide)>.16){dismount(p,t);return true}p.exiting=true}
 if(p.exiting||p.climb<1){p.climb=clamp((p.climb??1)+(p.exiting?-1:1)*dt/(t.motorArt===1?1.55:1.02),0,1);speed=slide=0
 t.boarding=p.climb<.76&&p.climb>.04; if(p.exiting&&p.climb<=0){leave(p,t);return true}
 if(p.climb>=1&&t.motorArt===87)p.at=fitComet(p,t);if(p.climb<1){p.at=t.motorArt===87?fitComet(p,t):t.motorArt===86?cockpit(p,t):t.motorArt===85?bench(p,t):t.motorArt===84?mountCart(p,t):t.motorArt===83?pilotSeat(p,t):t.motorArt===81?sitPod(p,t):t.motorArt===53?wetSeat(p,t):t.motorArt===52?xrSeat(p,t):t.motorArt===51?dbSeat(p,t):t.motorArt===80?cycleSeat(p,t):t.motorArt===50?bucket(p,t):t.motorArt===44?(tiny(p)?[t,0,.41,.11]:[t,-.114,.21+p.size.y*.5,.066]):t.motorArt===40?[t,0,1.04,.17]:t.motorArt===26?[t,0,.805,.18]:t.motorArt===24?[t,0,.85,.18]:[t,t.motorArt===1?0:-.45,t.motorArt===1?4.4:1.055,t.motorArt===1?1.79:.095];return true}}
 let a=t.rotation.y,b=t.at,k=byId.get(t.motorArt).sea,gas=clamp((t.rotor?gas86():0)+pedal(t)+p.walk.move.forward+(t.motorArt!==51&&v.rt.held?1:0)-(v.lt.held?1:0),-1,1),hand=t.rotor&&brake86()||g.brake.held||pointer.touch&&driverKeys[0].press.held,turn=p.walk.move.right,old=speed
if(k)gas*=1-(t.grounded||0);gas*=1-(t.harm||0)*.006;
if(t.wet&&!Number.isFinite(speed)){speed=slide=steer=vy=0;t.yawRate=t.gear=0}if(t.blindTo>time.now)speed*=Math.exp(-dt*2);if(t.wet){t.flood=0;t.spin=t.spin||0;let value=swimCar(p,t,dt,speed,turn,gas,pavement(b.x,b.z,b.y),engine);if(value!==null){speed=value;slide=0;parkDial();return true}if(engine)engine.gain=.45}let water=k||t.wet?0:surf(t,dt,speed)
if(!k){speed*=Math.exp(-dt*water*(.77+.076*abs(speed)));slide*=Math.exp(-dt*water*3);gas*=Math.max(0,1-water*.66-(t.flood||0));if(t.flood>=.56){leave(p,t);t.wreck=true;t.passable=true;p.at=[mainCamera.at.space,b.x-1.7*cos(a),-1.05,b.z+1.7*sin(a)];return true}}
let dirt=t.at.space===22?(t.loose=k?0:oxLoose(b.x,b.z)):t.at.space===21?(t.loose=k?0:looseDC(b.x,b.z,b.y)):t.at.space===13||t.at.space===14||t.at.space===15?0:t.at.space===11&&!k?(t.loose=winterLoose(b.x,b.z)):b.x< -1500&&b.z>3000&&!k?(t.loose=clamp((roadsD(b.x,b.z)-3.42)/1.55,0,1)):t.motorArt===26?(t.loose=roadEdge(b)):k||b.y>deck-2?0:t.motorArt===24&&b.x<=-4280&&abs(b.z-routeZ(b.x))<21?(b.x>=-4521?mergeEdge(b):clamp((abs(b.z-routeZ(b.x))-14)*.6,0,1)):t.motorArt===24&&b.x< -3810?clamp((highway(b.x+3000,b.z)[0]-5)*.65,0,1):clamp((roadsD(b.x,b.z)-3.42)/1.55,0,1)
if(t.motorArt===52)t.snowXR=t.at.space===11&&dirt>.1||t.at.space===15&&b.y>96;if((t.motorArt===52||t.motorArt===51)&&t.at.space===15&&b.y>96)dirt=Math.min(1,(b.y-96)/62);gas*=1-.78*Math.min(1,(t.damage?.engine||0));if(t.flatCount){speed*=Math.exp(-dt*t.flatCount*.27);turn*=1-.13*t.flatCount}if(t.oilUntil>time.now){slide+=dt*6;t.rotation.y+=dt*3;speed*=Math.exp(-dt)}let before=t.gear,yaw;[speed,slide,steer,yaw]=drive(t,dt,speed,slide,steer,gas,turn,hand,dirt,water,k);
if(!k){rut(t);plow(t,speed)}t.roadV=speed;a+=yaw*dt;let x=b.x+(-sin(a)*speed+cos(a)*slide)*dt,z=b.z+(-cos(a)*speed-sin(a)*slide)*dt,[h,tilt,bank]=check(x,z,a,t.motorArt,t,false)
if(reason){if(abs(old)>2&&time.now>bump){sound('cdn/sfx-heavy-dull-vehicle-body-collision.mp3',t);wound(t,old*old*.33,old>0?-2:2);bump=time.now+.6;t.shock=clamp(abs(old)/13,.28,1);t.nod=-Math.sign(old)*t.shock*(k?2.5:.88);t.sink=.98*t.shock}speed=-old*.24;slide*=.34;t.yawRate*=.36}else{let loss=pedImpact(t,x,z,a,speed,slide,t.batCar?batSpecs[t.batCar.style]:byId.get(t.motorArt));if(t.batCar)loss=1-(1-loss)*[.85,.83,1,.61,.38][t.batCar.style];speed*=loss;slide*=loss;b.x=x;b.z=z;t.rotation.y=a; }
if(k){let hull=byId.get(t.motorArt);speed=runAground(t,dt,speed,t.yawRate,hull);slide*=Math.exp(-dt*t.grounded*5);t.roadV=speed}
if(t.motorArt===24){if(before!==t.gear)sound('wlaShift',t);if(t.lastGas>0&&gas<=0&&speed>6)sound('wlaPop',t);t.lastGas=gas}
if(t.motorArt===40){let braking=hand||gas*old< -3;if(engine)engine.gain=Math.min(.33,abs(speed)*.03);if((braking&&abs(old)>2||abs(t.sink)>.56||t.shock>.12)&&!(t.rattle>time.now)){sound(braking?'cdn/sfx-heavy-brass-latch-click.mp3':'cdn/sfx-heavy-mechanical-gear-shift-thunk.mp3',t,{rate:braking?.69:1.17,gain:.83});t.rattle=time.now+.23}}
t.goldBrake=hand||gas*old<0;t.turnInput=steer
if(!k){dirt*=1-water;settle(t,dt,speed,old,yaw);t.shock=Math.max(0,(t.shock||0)-dt*3);t.pace=abs(speed);grind(t,speed,slide,water)
let strain=skid(t,speed,slide,yaw,hand,gas*old< -4,water)
if(!rumble){rumble=sound('cdn/sfx-car-tires-rolling-gravel-dirt-crunch-loop.mp3',t,{gain:0,loop:true})}if(strain>0&&!screech){screech=sound('cdn/sfx-rubber-tires-skidding-on-asphalt-loop.mp3',t,{gain:.3,loop:true})}
rumble.gain=dirt*clamp(abs(speed)*.067,0,.8);rumble.rate=.68+abs(speed)*.04;if(screech){screech.gain=strain*.68;screech.rate=.81+strain*.16+Math.min(.28,abs(speed)*.012);if(!strain){screech.stop(.055);screech=null}}
if((dirt>.15||strain>.42)&&abs(speed)>2&&time.now>(t.spray||0)){t.spray=time.now+.045;for(let side of (t.motorArt===26||t.motorArt===84?[0]:[-1,1])){let axle=t.motorArt===84?.88:t.motorArt===26?.66:1.53,X=b.x+cos(a)*side*.89+sin(a)*axle,Z=b.z-sin(a)*side*.89+cos(a)*axle,Y=pavement(X,Z,b.y);if(dirt>.15)for(let i=0;i<4;i++)spawn({passable:true,at:[mainCamera.at.space,X,Y+.1,Z],rotation:[i,side,a],color:[.63+i*.048,.058,78],size:[.029,.048,.035],strikeFX:{shape:0,life:.48,speed:[sin(a)*3+side*Math.random(),1+Math.random()*2,cos(a)*3+side*Math.random()]},ends:time.now+.48});spawn({passable:true,at:[mainCamera.at.space,X,Y+.14,Z],color:dirt>.15?[.75,.045,78]:[.67,.01,230],'fx/emit':{dust:.32,out:.76,push:[sin(a),.35,cos(a)],lasts:.62},ends:time.now+.09})}}
}
if((t.motorArt===52||t.motorArt===51||t.motorArt===30)&&before!==t.gear)sound('cdn/sfx-heavy-mechanical-gear-shift-thunk.mp3',t);if(engine&&t.motorArt===84)buzz(t,engine,speed,gas,hand);else if(engine&&t.motorArt===81){engine.rate=.85+.031*abs(speed)-.09*t.gear;if(hand&&abs(speed)>2&&!(t.whine>time.now)){sound('cdn/sfx-short-magnetic-brake-flux-whine.mp3',t);t.whine=time.now+.8}}else if(engine&&t.motorArt===80){if(!t.regen)t.regen=sound('cdn/sfx-electric-motorcycle-smooth-electric-motor-inverter-whine-loop.mp3',t,{loop:true,gain:0});t.regen.rate=.48+.022*abs(speed);t.regen.gain=gas*speed<0||hand?.28:0;engine.rate=.54+abs(speed)*.062;engine.gain=.09+.28*abs(gas)+.12*Math.min(1,abs(speed)/7);if(abs(t.sink)>.79&&!(t.springAt>time.now)){sound('cdn/sfx-heavy-mechanical-gear-shift-thunk.mp3',t,{gain:.34});t.springAt=time.now+.3}}else if(engine&&t.motorArt===44){engine.rate=.73+abs(speed)*.104;engine.gain=.09+Math.min(.48,abs(speed)*.08);if(!(t.rcNoise>time.now)&&(abs(slide)>1.4||t.shock>.1)){sound(abs(slide)>1.4?'cdn/sfx-miniature-tire-squeak.mp3':'cdn/sfx-plastic-toy-rattle.mp3',t);t.rcNoise=time.now+.55}}else if(engine&&t.motorArt===26)burble(t,engine,speed,gas,dt);else if(engine&&t.motorArt===24)engine.gain=rev(t,speed,gas,dt);else if(engine&&k)revBoat(t,engine,speed,gas,dt);else if(engine&&t.coupe){let f=sport(t);engine.gain=.31+.36*f;engine.rate=t.rpm*(1-.21*f)}else if(engine&&t.motorArt===52){engine.rate=t.rpm;engine.gain=.19+.37*Math.abs(gas)}else if(engine)engine.rate=t.rpm;let e=mainCamera.eye.look,delta=a-e.turn;e.turn+=Math.atan2(sin(delta),cos(delta))*dt*Math.min(4,abs(speed)*.54);p.rotation.y=0;p.at=t.motorArt===87?fitComet(p,t):t.motorArt===86?cockpit(p,t):t.motorArt===85?bench(p,t):t.motorArt===84?mountCart(p,t):t.motorArt===83?pilotSeat(p,t):t.motorArt===81?sitPod(p,t):t.motorArt===53?wetSeat(p,t):t.motorArt===52?xrSeat(p,t):t.motorArt===51?dbSeat(p,t):t.motorArt===80?cycleSeat(p,t):t.motorArt===50?bucket(p,t):t.motorArt===44?(tiny(p)?[t,0,.41,.11]:[t,-.114,.21+p.size.y*.5,.066]):t.motorArt===40?[t,0,1.04,.17]:t.motorArt===26?[t,0,.805,.18]:t.motorArt===24?[t,0,.85,.18]:[t,k?0:-.45,k?4.4:1.055,k?1.79:.095];if(t.motorArt===87)p.at=fitComet(p,t);if(t.motorArt===86||t.motorArt===85||t.motorArt===84||t.motorArt===81||t.motorArt===83)parkDial();else instrument(byId.get(t.motorArt).dial,speed,t,water,dt);if(pointer.touch||abs(speed)<1.3||t.fuse)chip(cancel,(pointer.touch?'Tap':v.use.label)+(Math.hypot(speed,slide)*2.237>=exitTune.garage.bailMPH.value?' Bail':' Exit'),pointer.touch?(canvas.height<460?'68%':'73%'):'50%',pointer.touch?(canvas.height<460?'38%':'34%'):'89%');return true}
if(sending&&ghost){if(advance(ghost,dt)){
let b=ghost.at,r=ghost.rotation;purge(kind,null);let ride=issue(p,{motorArt:kind,...(kind===86?{rotor:{}}:kind===83?{batHull:plan(p),batCar:{style:plan(p)}}:kind===82?{kryptonJet:{}}:kind===53?{wet:{}}:kind===52?{xrState:{}}:kind===80?{modular:{}}:kind===50?{coupe:{}}:{}),at:[mainCamera.at.space,b.x,b.y,b.z],rotation:[r.x,r.y,r.z],passable:false});owned[kind]=ride;remember(p,kind);clear()}return true}
if(p.showroom){let id=catalog(p,n);if(id!==null){placingFor=p;p.vuPlacement=true;p.autoVU=true;kind=id;ghost=spawn({...(kind===83?{batProjection:plan(p)}:{}),hologram:kind,at:[p.at.space,0,0,0],passable:true,rotation:[0,0,0],color:[.74,.24,145]})}return true}
if(open||ghost&&(n.back||swap.press.pressed||g.switcher.pressed)){clear();show(p,p.at.y<20&&column(p.at.x,p.at.z,mainCamera.at.space)<-1.4);return true}
if(ghost){if(p.autoVU&&mainCamera.at.space!==p.at.space)return true;placingFor=p;p.vuPlacement=true;if(n.pause||cancel.press.pressed){clear();return true}ghost.hologram=kind;let a=mainCamera.eye.look.turn,d=(byId.get(kind).sea?11:kind===42?15:kind===44?2.8:kind===26?3.45:5.7)-clamp(mainCamera.eye.look.tilt*3,-4,1.3),x=p.at.x-sin(a)*d,z=p.at.z-cos(a)*d,[y,r,b]=check(x,z,a,kind,null,true);if(p.at.space===13&&Math.abs(p.at.x+195)<5.5&&Math.abs(p.at.z-100)<5&&p.at.y<7.6){x=-195;z=122;a=1.571;[y,r,b]=check(x,z,a,kind,null,true)}if(!allowed(p,kind))reason='Unlock '+drivers[byId.get(kind).hero].name;ghost.at=[mainCamera.at.space,x,Math.max(-1.31,y,kind&&reason?column(x,z,mainCamera.at.space):y),z];ghost.rotation=[r,a,b];ghost.color=reason?[.68,.235,26]:[.8,.24,147];chip(line,reason||'Clear to deploy','50%','66%',reason?'#a32732':'#137347');chip(swap,(pointer.touch?'':g.switcher.label+' ')+byId.get(kind).name,'26%','76%');chip(accept,(pointer.touch?'Tap':v.ok.label)+' Deploy','59%','76%');chip(cancel,'×','80%','76%');let direct=p.autoVU;p.autoVU=false;if((ok||direct)&&!reason){sending=true;begin(ghost,byId.get(kind).sea);hide()}return true}
if(pointer.touch)chip(menu,(pointer.touch?'':g.open.label+'  ')+'VU','100%','100%');if(pointer.touch)menu.style+='left:auto;top:12px;right:calc(env(safe-area-inset-right) + 192px);padding:0 10px;height:43px;transform:none;border-left-color:#90ffff;';for(let o of nearbyRides(p))if(!o.coaster&&(o.motorArt===1||canDrive(p,o))&&!o.coast&&!o.ruined&&(o.traffic||allowed(p,o.motorArt))&&(!o.passable||o.harbor)){let wet=o.motorArt===1&&(p.motion.move.swims||p.at.y<o.at.y+.85),a=o.rotation.y,dx=p.at.x-o.at.x,dz=p.at.z-o.at.z,ux=dx*cos(a)-dz*sin(a),uz=dx*sin(a)+dz*cos(a)
 if(o.motorArt===80&&Math.hypot(ux,uz)>2.55)continue;if(o.motorArt===44&&Math.hypot(ux,uz)>2.3)continue;if(o.motorArt===40&&Math.hypot(ux,uz)>2.7)continue;if(o.motorArt===26&&Math.hypot(ux,Math.max(0,abs(uz)-.68))>2.15)continue
 if(o.motorArt===42&&(Math.abs(o.at.y-p.at.y)>4||Math.hypot(ux,uz)>8.9))continue;if(o.motorArt===82&&(Math.abs(o.at.y-p.at.y)>3||Math.hypot(ux,uz)>5)||o.motorArt!==82&&o.motorArt!==42&&o.motorArt!==1&&(Math.abs(p.at.y-o.at.y)>2.4||Math.hypot(Math.max(0,Math.abs(ux)-1.06),Math.max(0,Math.abs(uz)-2.47))>1.55))continue
 if(wet&&Math.hypot(ux-2.36,uz-4.1)>3.52){chip(line,'Ladder • rear right side','50%','73%');continue}
 chip(cancel,(pointer.touch?'Tap':v.use.label)+(o.driver?' Steal car':o.traffic?' Drive car':wet?' Climb ladder':' Board '+byId.get(o.motorArt).name),'50%','69%');if(use){let ride=o;if(o.traffic){take(o,p);o.passable=true}else if(o.harbor){purge(o.motorArt,o);ride=issue(p,{motorArt:o.motorArt,at:[mainCamera.at.space,o.at.x,o.at.y,o.at.z],rotation:[0,o.rotation.y,0],passable:true});owned[o.motorArt]=ride;destroy(o)}else {purge(o.motorArt,o);o.passable=true}if(ride.motorArt===1){ride.visit=true;if(ride.summon)ride.summon.visitor=p.player;p.deck={boat:ride,x:.16,z:4.53,steps:0};if(wet)p.deck.rungs=0;mainCamera.eye.look.turn=ride.rotation.y+(wet?1.57:0);mainCamera.eye.look.tilt=-.09;return explore(p,dt,false,false)}sit(p,ride);return true}break}return false}
import {hurt} from './trauma'
function drift(t,dt){let f=t.coast;if(!f)return
 let sea=t.motorArt===1,b=t.at,old=f.v,water=sea?0:surf(t,dt,old),drag=sea?.24:.046+water*1.7+(b.space===22?oxLoose(b.x,b.z)*.32:b.space===21?looseDC(b.x,b.z,b.y)*.32:b.space===13||t.at.space===14||t.at.space===15?0:b.space===11?winterLoose(b.x,b.z)*.32:roadsD(b.x,b.z)>4?.32:0)
 f.v=Math.sign(old)*Math.max(0,abs(old)*(1-drag*dt)-dt*(sea?.42:1.23));f.u*=Math.exp(-dt*(sea?1.4:3));f.w*=Math.exp(-dt*2.4)
 let a=t.rotation.y+f.w*dt,x=b.x+(cos(a)*f.u-sin(a)*f.v)*dt,z=b.z-(cos(a)*f.v+sin(a)*f.u)*dt
 if(!sea){rut(t);plow(t,f.v)}let [h]=check(x,z,a,t.motorArt,t,false)
 if(reason){if(abs(old)>2){sound('cdn/sfx-heavy-dull-vehicle-body-collision.mp3',t);wound(t,old*old*.33,old>0?-2:2)}f.v=-old*.18;f.u=f.w=0}else{let loss=pedImpact(t,x,z,a,f.v,f.u,byId.get(t.motorArt));f.v*=loss;f.u*=loss;b.x=x;b.z=z;t.rotation.y=a}
 t.roadV=f.v;t.pace=abs(f.v);t.turnInput*=Math.exp(-dt*5)
 if(!sea)settle(t,dt,f.v,old,f.w);else{let hull=byId.get(t.motorArt);f.v=runAground(t,dt,f.v,f.w,hull);f.u*=Math.exp(-dt*t.grounded*5)}
 if(t.flood>.55)t.wreck=true
 if(t.wreck||Math.hypot(f.v,f.u)<.16){t.coast=null;t.roadV=t.pace=0}
}
export function step(dt){for(let p of having('voyage','player'))if(p.player===me){if(p.fittingRoom?.i>=28){menu.style="display:none;";continue}roadKeys(p);if(!p.voyage.seat&&engine){engine.stop(.12);rumble?.stop(.1);screech?.stop(.1);engine=rumble=screech=null}turbine(p.voyage.seat?.motorArt===42?p.voyage.seat:null);pilot(p,p.voyage.seat);unfold(p,p.voyage.seat,dt);viewSwitch(p);signal(p);electrics(p,speed,dt)}for(let t of having('motorArt'))if(t.coast){if(t.ruined)t.coast=null;else drift(t,dt)}}
function dismount(p,t){let a=t.rotation.y,s=sin(a),c=cos(a),v=Math.hypot(speed,slide),sea=kind===1
 t.coast={v:speed,u:slide,w:t.yawRate||0};leave(p,t)
 let side=(p.at.x-t.at.x)*c-(p.at.z-t.at.z)*s>0?1:-1
 if(p.at.parent)p.at=[mainCamera.at.space,t.at.x+side*c*2,t.at.y+1.6,t.at.z-side*s*2]
 let threshold=exitTune.garage.bailMPH.value/2.237,force=clamp((v-threshold)/7,0,1),u=slide+side*(.67+1.73*force),x=u*c-speed*s,z=-speed*c-u*s
 if(!sea){t.bailDoor=time.now+.45;if(t.panels?.[0])t.panels[0].passable=true}
 sound(t.motorArt===84?'cdn/sfx-rattling-metal-wire-crate.mp3':t.motorArt===80?'cdn/sfx-heavy-mechanical-gear-shift-thunk.mp3':t.motorArt===26?'cdn/sfx-vintage-dashboard-toggle-switch-click.mp3':t.motorArt===24?'wlaShift':'cdn/sfx-heavy-old-car-door-latch-clunk.mp3',t)
 if(v>=threshold){if(!sea){
 // Exit aft of the swept hinge arc, carrying lateral drift away from the rocker.
 const gap=2.27+.26*force,back=.85
 p.at=[mainCamera.at.space,t.at.x+side*gap*c+back*s,t.at.y+1.02,t.at.z-side*gap*s+back*c]
 t.bailDoor=time.now+.67
 }
 let lift=.08+.87*force
 p.at.y=sea?t.at.y+3.35:p.at.y+.03+.33*force
 p.reason='BAILOUT';p.impactTime=-10
 p.fallState={start:time.now,vx:x,vz:z,vy:lift,bail:true,damage:sea?3+14*force:Math.min(100,2+force*15+.22*(v-threshold)**2),until:time.now+.58+force*Math.min(2.07,.43+v*.072)}
 if(v>11&&p.voyage.hp>0)page.moment('Bailed at speed',3,3)
 }else{let f=Math.min(1,5.9/Math.max(.1,Math.hypot(x,z)));p.motion.move.x=x*f;p.motion.move.z=z*f;p.runOff=time.now+.11+.31*v/threshold;p.rotation.y=Math.atan2(-x,-z)}
 speed=slide=steer=vy=0
}

function unboard(p){for(let light of p.deck.lights||[])destroy(light);let t=p.deck.boat;p.deck=null;if(t?.at){t.visit=false;if(t.summon)t.summon.visitor=null;kind=1;leave(p,t)}else p.at=[1,0,1,4]}
function explore(p,dt,use,out){let d=p.deck,t=d.boat,a=t.rotation.y,turn=mainCamera.eye.look.turn-a,h=p.walk.move
 if(d.rungs!==undefined){let f=d.rungs,k=Math.min(1,f+dt/1.94),u=clamp((k-.68)/.32,0,1),ease=u*u*(3-2*u);d.rungs=k
 if(Math.floor(f*6)!==Math.floor(k*6))sound(strikes.wood,null,{gain:.34,rate:1.32})
 d.x=2.55-1.59*ease;d.z=4.1+.047*sin(12*Math.PI*k);d.floor=-1.35+2.98*Math.min(1,k/.81)+.052*sin(k*Math.PI*12)+.12*sin(u*Math.PI)
 mainCamera.eye.look.turn=a+1.57*(1-ease);p.at=[t,d.x,d.floor+.9,d.z];p.motion.move.x=p.motion.move.z=p.motion.move.vy=0;p.shoulder=false
 if(k>=1)d.rungs=undefined;return true}
 if(!d.lights){d.lights=[[-.65,3.16,.98,3.6],[.44,3.3,-.25,2.5],[.21,3.49,3.05,3.7]].map(([x,y,z,intensity])=>spawn({harbor:true,passable:true,at:[t,x,y,z],color:[.97,.061,74],'light/lamp':{range:3.85,intensity}}))}
 if(out){unboard(p);return true}
 let f=h.forward,r=h.right,dx=(r*cos(turn)-f*sin(turn))*dt*1.72,dz=(-r*sin(turn)-f*cos(turn))*dt*1.72
 function fits(x,z){if(z>5.07||z< -1.23||abs(x)>1.14)return false
 if(z>2.04&&z<2.78&&abs(x)>.317)return false
 if(z>=2.78)return !(z<3.62&&x<-.26)&&!(z<3.36&&x>.62)
 if(z<-.34&&x<.24||z<-.1&&x>.48||z>.17&&z<1.99&&x<-.183||z>1.05&&x>.74)return false
 return true}
 let X=d.x,Z=d.z;if(fits(X+dx,Z))d.x+=dx;if(fits(d.x,Z+dz))d.z+=dz
 d.steps+=Math.hypot(d.x-X,d.z-Z);if(d.steps>.66){d.steps=0;sound(strikes.wood,null,{gain:.29,rate:.95+Math.random()*.12})}
 d.floor=1.63+.23*clamp((2.87-d.z)/.71,0,1);p.at=[t,d.x,d.floor+.9,d.z];p.motion.move.x=p.motion.move.z=p.motion.move.vy=0;p.shoulder=false
 let helm=canDrive(p)&&d.z<.59,exit=d.z>3.27
 if(exit&&p.walk.jump.pressed){
 let side=abs(d.x)>.3?Math.sign(d.x):dx<0?-1:1,c=cos(a),s=sin(a),b=t.at,run=t.coast?.v||0
 unboard(p);p.at=[b.space,b.x+side*2.64*c+d.z*s,b.y+3.03,b.z-side*2.64*s+d.z*c]
 let g=p.motion.move;g.x=side*3.8*c-run*s;g.z=-side*3.8*s-run*c;g.vy=5.1;p.railLeap={start:time.now,x:g.x,z:g.z};p.runOff=time.now+.56
 sound(strikes.wood,null,{gain:.58,rate:1.16});return true
 }
 if(helm||exit)chip(cancel,(pointer.touch?'Tap':p.voyage.use.label)+(helm?' Take helm':pointer.touch?' Disembark':' Disembark  ·  '+p.walk.jump.label+' Jump off'),'50%','69%');else if(d.z>2.31)chip(line,'Wheelhouse ahead','50%','85%')
 if(use&&(helm||exit)){if(exit)unboard(p);else{for(let light of d.lights||[])destroy(light);p.deck=null;t.visit=false;if(t.summon)t.summon.visitor=null;let drift=t.coast;t.coast=null;sit(p,t);if(drift){p.climb=1;speed=drift.v;slide=drift.u;t.yawRate=drift.w}}}return true}
// Fit a support plane to the curved keel, including the raised stem.
function runAground(t,dt,v,yaw,hull){
 let b=t.at,r=t.rotation,s=sin(r.y),c=cos(r.y),rows=[],maxY=-10,lead=0,side=0
 for(let j=-2;j<=2;j++){
 let z=j*hull.l*.39,base=1.18-.93*(.5-.25*j)**2,span=hull.w*.56*(1-(.5-.25*j)**4),l=column(b.x+s*z-c*span,b.z+c*z+s*span,b.space),h=column(b.x+s*z+c*span,b.z+c*z-s*span,b.space),y=Math.max(h,l)+base
 rows.push([y,z,span]);if(y>maxY){maxY=y;lead=z;side=clamp((h-l)/Math.max(.8,2*span),-.26,.26)}
 }
 let g=clamp((maxY+1.44)/1.24,0,1),old=t.grounded||0,m=abs(v);t.grounded=g
 floatHull(t,dt,v*(1-g),yaw,hull.l,hull.w)
 if(!g)return v
 let trim=clamp((Math.max(-1.35,rows[0][0])-Math.max(-1.35,rows[4][0]))/(hull.l*1.56),-.36,.36)
 r.x+=(trim-r.x)*(1-Math.exp(-dt*9*g));r.z+=(side-r.z)*(1-Math.exp(-dt*7*g))
 let floor=-2
 for(let [y,z,x] of rows)floor=Math.max(floor,y+z*sin(r.x)+abs(x*sin(r.z)))
 if(b.y<floor){b.y=floor;t.hydro.up=Math.max(0,t.hydro.up)}
 if(old<.18&&g>=.18&&m>2.2){sound('cdn/sfx-heavy-dull-vehicle-body-collision.mp3',t,{gain:clamp(m*.1,.35,1),rate:.76});if(m>4)wound(t,(m-4)**2*.49,lead)}
 if(m>.85&&g>.22&&time.now>(t.scuff||0)){
 t.scuff=time.now+.11
 for(let i of [-1,1]){let x=b.x+lead*s+i*c,z=b.z+lead*c-i*s,y=column(x,z,mainCamera.at.space);if(y>-.1)spawn({at:[mainCamera.at.space,x,y+.13,z],passable:true,color:[.78,.065,84],'fx/emit':{dust:.52,out:.9,push:[s*v*.3,1,c*v*.3],lasts:.57},ends:time.now+.13})}
 }
 let drag=g*(3.95+.028*m*m)+Math.max(0,Math.sign(v)*trim)*6*g
 t.yawRate*=Math.exp(-5*g*dt)
 return Math.sign(v)*Math.max(0,m-drag*dt)
}
const honkButton=spawn({style:'display:none',press:{},text:'HORN'})
let honk,honking
function signal(p){let v=p.voyage,t=v.mode===3&&v.hp>0&&!v.seat?.wet&&v.seat?.motorArt!==86&&v.seat?.motorArt!==82&&v.seat?.motorArt!==83?v.seat:null
 honkButton.style=t&&pointer.touch?'position:absolute;bottom:159px;z-index:21;right:calc(env(safe-area-inset-right) + 100px);@media(max-height:460px){bottom:16px;right:calc(env(safe-area-inset-right) + 244px)};border-radius:50%;width:62px;height:62px;'+smokedPanel+'border:1px solid #93dfff88;color:white;font:bold 13px Arial;display:flex;align-items:center;justify-content:center;&:active{background:#154466}':'display:none'
 if(t?.motorArt===84&&!t.ruined){if(v.horn.pressed||honkButton.press.pressed)sound('cdn/sfx-bicycle-bell-double-ring-then-tiny-squeaky-horn.mp3',t);return}
 if(t?.motorArt===40&&!t.ruined){
  if(honk){honk.stop(.08);honk=honking=null}
  if(v.horn.pressed||honkButton.press.pressed)sound("cdn/harp-gentle-fantasy-instrument-65k8cj8y.mp3",t,{gain:1.2})
  return
 }
 if(t?.motorArt===26&&!t.ruined){
  if(honk){honk.stop(.08);honk=honking=null}
  if((v.horn.pressed||honkButton.press.pressed)&&time.now>=(t.meepAt||0)){sound('scooterHorn',t,{gain:1.18});t.meepAt=time.now+.38}
  return
 }
 if(!t||t.motorArt===42||t.ruined||!(v.horn.held||honkButton.press.held)){if(honk){honk.stop(.13);honk=null;honking=null}return}
 if(honking!==t){honk?.stop(.08);honking=t;honk=sound(t.motorArt===87||t.motorArt===86||t.motorArt===85||t.motorArt===52?'cdn/sfx-1969-american-muscle-car-deep-dual-tone-horn-sustained-loop.mp3':t.motorArt===51?'cdn/sfx-dual-tone-british-sports-car-horn-loop.mp3':t.motorArt===44?'cdn/sfx-small-toy-beep-beep-horn-loop.mp3':t.motorArt===30?'cdn/sfx-deep-low-utility-van-horn-sustained-loop.mp3':t.motorArt===16?'cdn/sfx-classic-1930s-car-ahooga-horn-loop.mp3':t.motorArt===1?'cdn/sfx-deep-sustained-fishing-boat-air-horn-foghorn-steady-blast-loop.mp3':'cdn/sfx-vintage-american-truck-dual-tone-electric-car-horn-sustained-steady-honk-loop.mp3',t,{loop:true,gain:1.35})}}

function bucket(p,t){let u=p.climb??1,s=u*u*(3-2*u),a=Math.min(1,phase(t)/.81),turn=t.turnInput||0
 a=a*a*(3-2*a);if(t.coupe){t.coupe.door=Math.sin(u*Math.PI)*1.16;t.coupe.wheel=turn}
 p.rotation.y=.11*turn-.65*(1-s)
 return [t,-1.61+1.22*s,.94-(p.voyage.hero===24?.466:tiny(p)?.07:[11,12,16].includes(p.voyage.hero)?.52:.33)*s-.287*a-.16*Math.sin(u*Math.PI),.21+.106*a]}

function dbSeat(p,t){let a=p.climb??1,u=a*a*(3-2*a),h=p.voyage.hero,big=[11,12,24].includes(h),small=tiny(p);if(t.dbFive){t.dbFive.boost=small;t.dbFive.door=Math.sin(a*Math.PI)*1.27}p.rotation.y=-.6*(1-u);return [t,-.36-1.04*(1-u),h>=27?.574:small?.805:h===2?.58:big?.345:h===18?.52:.604,.23+(big?.19:0)]}

function xrSeat(p,t){let a=p.climb??1,u=a*a*(3-2*a),h=p.voyage.hero,q=t.xrState,big=[11,12,16,24].includes(h),small=h!==2&&tiny(p);if(q){q.large=big;q.small=small;q.door=Math.sin(Math.PI*a)*1.39}p.rotation.y=-.5*(1-u);return [t,(big?-.269:-.37)-1.15*(1-u),h>=27?.595:small?.822:h===2?.61:big?.358:h===18?.529:.618,big?.425:.25]}

// Stay with the Batmobile when moving traffic passes between the player and the door.
function nearbyRides(p){
 const t=owned[83],rides=near(p,9,'motorArt')
 if(!t?.at||t.at.space!==p.at.space||Math.hypot(t.at.x-p.at.x,t.at.z-p.at.z)>4.15)return rides
 return [t,...Array.from(rides).filter(o=>o!==t)]
}
