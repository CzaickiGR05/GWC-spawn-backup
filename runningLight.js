import {sound} from './heroMix'
export const schema={power:'f32'},local=true,pointerEvents='none'
export function mesh(m){function v(i,j){let a=i*Math.PI/12,b=j*Math.PI/10;m.vertex(.5*Math.cos(a)*Math.sin(b),.5*Math.cos(b),.5*Math.sin(a)*Math.sin(b))}for(let i=0;i<24;i++)for(let j=0;j<10;j++){v(i,j);v(i+1,j);v(i,j+1);v(i,j+1);v(i+1,j);v(i+1,j+1)}}
export const shader=`fn keep(c:VertexOutput)->bool{return runningLight_power(c.thing)>0.;} fn fragment(c:VertexOutput)->vec4f{let k=c.thing;return vec4f(tint(k)*runningLight_power(k),1.);}`
let active,kit=[],wail,lamps=true,flash=false,siren=false,started=0
const white=[1,.06,83],red=[.65,.257,26],green=[.84,.22,149]
const switches=['LIGHTS','BEACON','SIREN'].map(text=>spawn({text,style:'display:none',press:{}}))
function mount(t,x,y,z,size,color,range,angle=0,pitch=0,yaw=0){let b=spawn({runningLight:{power:1},passable:true,at:[t,x,y,z],rotation:[pitch,yaw,0],size,color,'light/lamp':{intensity:0,range,angle,castShadow:false}});kit.push(b);return b}
let direction=0,phase=0,straight=0,litSide=0
function indicators(p,t,dt){
 const rack=t.turnInput||0,input=p.walk.move.right
 const side=Math.abs(input)>.36&&input*rack>.26?Math.sign(input):0
 if(side&&side!==direction){direction=side;phase=straight=0}
 if(direction){
  straight=Math.abs(rack)<.19?straight+dt:0
  if(straight>.19)direction=0
 }
 const next=direction&&phase<.345?direction:0
 if(next!==litSide)sound('cdn/sfx-vintage-dashboard-toggle-switch-click.mp3',undefined,{gain:next?.14:.095,rate:next?1.32:1.06})
 t.blink=litSide=next;phase=(phase+dt)%.69
 for(let i=0;i<2;i++){
  const on=next===i*2-1
  set(kit[8+i*2],on?11:.43,on?4:0)
  set(kit[9+i*2],on?9:.45,on?2:0)
  if(direction===i*2-1)set(kit[1+i*4],on?18:.36,on?5:0)
 }
}
function install(t){direction=phase=straight=litSide=0;if(t.motorArt===87){for(let s of [-1,1]){mount(t,s*.676,.64,-2.274,[.18,.18,.028],[.98,.094,78],46,.46,-.09);mount(t,s*.56,.65,2.26,[.5,.11,.02],red,2,.87,0,Math.PI)}return}if(t.motorArt===85){for(let s of [-1,1]){mount(t,s*.725,.72,-2.84,[.4,.157,.032],[.98,.094,78],46,.46,-.09);mount(t,s*.57,.704,2.81,[.82,.13,.026],red,2,.87,0,Math.PI)}return}if(t.motorArt===84){mount(t,0,1,-1.354,[.15,.15,.02],[.96,.1,75],30,.49,-.1);return}if(t.motorArt===80){mount(t,0,.887,-.915,[.11,.018,.006],white,42,.49,-.088);mount(t,0,1.076,1.019,[.125,.009,.006],red,2,.87,0,Math.PI);return}if(t.motorArt===44){
 // RC sticker faces end at -.5435 / +.544 in chassis coordinates.
 for(let side of [-1,1]){
  mount(t,side*.157,.155,-.544,[.063,.018,.004],white,9,.52,-.075)
  mount(t,side*.159,.19,.5445,[.092,.033,.005],red,1.45,1.35,-.12,Math.PI)
 }
 return
}if(t.motorArt===30){for(let s of [-1,1]){mount(t,s*.818,1,-2.56,[.28,.32,.02],white,39,.58,-.1);mount(t,s*.91,1.1,2.51,[.14,.36,.02],red,2,1,0,Math.PI)}let tail=mount(t,.72,.34,2.57,[.04,.04,.04],white,1);tail.runningLight.power=0;tail['fx/emit']={smoke:.07,push:[0,.17,1.6],out:.08};return}if(t.motorArt===26){
 mount(t,0,1.105,-.623,[.128,.128,.012],[.99,.05,84],28,.61,-.106)
 mount(t,0,.685,.936,[.116,.043,.012],red,2.6,1.55,0,Math.PI)
 let pipe=mount(t,.155,.24,.897,[.032,.032,.032],white,1);pipe.runningLight.power=0;pipe['fx/emit']={smoke:.025,push:[0,.18,1.24],out:.04}
 for(let s of [-1,1]){
  mount(t,.191*s,.634,-.591,[.031,.082,.012],[.81,.17,61],1.4,.9,0,-s*.25)
  mount(t,.168*s,.586,.865,[.029,.05,.012],[.81,.17,61],1.4,1,0,Math.PI)
 }
 return
}if(t.motorArt===24){
 mount(t,0,.874,-.669,[.132,.047,.009],[.98,.075,81],32,.53,-.09)
 mount(t,0,.493,1.127,[.08,.054,.009],red,2.2,1.45,0,Math.PI)
 let pipe=mount(t,.17,.18,.977,[.04,.04,.04],white,1);pipe.runningLight.power=0;pipe['fx/emit']={smoke:.04,push:[0,.21,1.3],out:.065};return
}if(t.motorArt===16){for(let s of [-1,1]){mount(t,s*.533,.702,-2.166,[.143,.143,.025],[.96,.092,81],38,.52,-.084);mount(t,s*.477,.766,2.203,[.09,.09,.023],red,3);let b=mount(t,s*.85,.42,.982,[.06,.06,.06],white,1);b.runningLight.power=0;b['fx/emit']={smoke:.075,push:[0,.29,1.7],out:.1}}return}if(t.motorArt===8){for(let s of [-1,1]){mount(t,s*.42,1.134,-1.73,[.254,.254,.042],[.94,.154,87],34,.59,-.126);mount(t,s*.591,.769,2.25,[.215,.092,.024],red,3);let b=mount(t,s*.42,.445,2.45,[.084,.084,.11],white,1);b.runningLight.power=0;b['fx/emit']={smoke:.095,push:[0,.26,1.8],out:.19}}return}if(t.motorArt){for(let s of [-1,1])mount(t,1.2*s,5.24,-1.4,[.18,.14,.18],s<0?red:green,3);for(let [y,z] of [[9.37,2.6],[1.78,5.47]])mount(t,0,y,z,[.18,.14,.18],white,3);mount(t,0,5.29,-1.598,[.265,.265,.04],white,49,.5,-.16);mount(t,-.9,.35,5.62,[.01,.01,.01],white,1)}else{for(let s of [-1,1]){mount(t,s*.81,1,-2.46,[.253,.253,.047],white,32,.61,-.095,-s*.055);mount(t,s*.91,.96,2.396,[.116,.2,.032],red,3);mount(t,s*.91,.802,2.407,[.101,.046,.019],white,5,1.5,-.28,Math.PI);mount(t,s*.68,2.2,.7,[.25,.191,.25],red,11,1.15,-.24)}for(let side of [-1,1]){
 const amber=[.78,.17,63]
 mount(t,side*.8,.762,-2.439,[.194,.073,.031],amber,3)
 mount(t,side*1.026,1.146,-2.163,[.02,.059,.15],amber,2)
 }mount(t,.61,.39,2.56,[.01,.01,.01],white,1)}let tail=kit.at(-1);tail.size=[.115,.115,.17];tail.runningLight.power=0;tail['fx/emit']={smoke:.15,push:[0,.36,2.1],out:.24}}
function set(b,p,i){b.runningLight.power=p;b.light.lamp.intensity=i}
export function electrics(p,speed,dt){let v=p.voyage,t=v.mode===3&&v.hp>0&&v.seat?.at&&[0,1,8,16,24,26,30,44,80,84,85,87].includes(v.seat.motorArt)&&!v.seat.ruined?v.seat:null
 if(active?.at&&active!==t)active.policeCall=false;if(active!==t||t?.motorArt===44&&kit.length!==4||t?.motorArt===24&&kit.length!==3||t&&!t.motorArt&&kit.length!==13){for(let b of kit)destroy(b);kit=[];active=t;flash=siren=false;lamps=true;started=time.now;if(t)install(t)}
 let car=t&&!t.motorArt
 for(let i=0;i<3;i++)switches[i].style=pointer.touch&&t&&(car&&!t.traffic||!i)?`position:absolute;right:calc(env(safe-area-inset-right) + ${14+i*70}px);top:65px;width:66px;text-align:center;padding:12px 0;background:${[lamps,flash,siren][i]?'#ac391d':'#0e2736dd'};color:#e4faff;border:1px solid #98e5ff99;border-radius:5px;font:bold 11px Arial`:'display:none'
 let l=v.lamps.pressed||switches[0].press.pressed,j=v.siren.pressed||switches[2].press.pressed,k=v.beacons.pressed||switches[1].press.pressed
 if(t&&l)lamps=!lamps
 if(t?.traffic){j=false;k=false}if(car&&j){siren=!siren;flash=siren}
 if(car&&k){flash=!flash;if(!flash)siren=false}
 if(t&&(l||car&&(j||k)))sound('cdn/sfx-vintage-dashboard-toggle-switch-click.mp3',t,{gain:.45})
 if(t)t.policeCall=siren;if(siren&&!wail)wail=sound('cdn/value.d6836da20c6c441d9457aa86afc872c3c2e6217fc7d11d1ef55cca0f7e318671.mp3',t,{loop:true,gain:.68});if(!siren&&wail){wail.stop(.2);wail=null}
 if(!t)return;if(t.motorArt===87||t.motorArt===85){for(let i of [0,2]){set(kit[i],lamps?4:1,lamps?94:22);set(kit[i+1],t.goldBrake?9:lamps?3:0,t.goldBrake?2:lamps?.26:0)}return}if(t.motorArt===84){set(kit[0],lamps?3:0,lamps?51+4*Math.sin(time.now*47):0);return}if(t.motorArt===80){let u=t.modular?.gap||0,g=.37*u*u*(3-2*u);kit[0].at.z=-.915-g;kit[1].at.z=1.019+g;set(kit[0],lamps?3:0,lamps?80:0);set(kit[1],v.brake.held?8:2,v.brake.held?1:.12);return}if(t.motorArt===30){if(kit[4]?.fx?.emit)kit[4].fx.emit.smoke=.057+.096*Math.min(1,Math.abs(speed)/16);for(let i of [0,2]){set(kit[i],lamps?4:0,lamps?58:0);set(kit[i+1],v.brake.held?9:1,1)}return}
 let gas=Math.max(-1,Math.min(1,p.walk.move.forward+Number(v.rt.held)-Number(v.lt.held))),brake=v.brake.held||gas*speed<-.1,reverse=speed<-.14||speed<=0&&gas<0
 if(t.motorArt===44){
  for(let i of [0,2]){
   set(kit[i],lamps?5:0,lamps?7:0)
   set(kit[i+1],brake?10:lamps?2:0,brake?.37:lamps?.055:0)
  }
  return
 }
 if(t.motorArt===26){
  let yaw=t.barYaw||0,lamp=kit[0]
  lamp.at.x=-.123*Math.sin(yaw);lamp.at.z=-.5-.123*Math.cos(yaw);lamp.rotation.y=yaw
  let side=Math.abs(t.turnInput||0)>.31?Math.sign(t.turnInput):0
  if(direction!==side){direction=side;phase=0}
  let pulse=phase<.316?direction:0;phase=(phase+dt)%.65
  if(pulse!==litSide)sound('cdn/sfx-vintage-dashboard-toggle-switch-click.mp3',t,{gain:.13,rate:pulse?1.43:1.15})
  t.blink=litSide=pulse
  for(let i=3;i<7;i++)set(kit[i],pulse===(i<5?-1:1)?8:0,pulse===(i<5?-1:1)?1.5:0)
  set(lamp,lamps?3.25:0,lamps?78:0)
  set(kit[1],brake?11:lamps?1.85:0,brake?2.1:lamps?.12:0)
  kit[2].fx.emit.smoke=.017+.011*Math.sin(time.now*39)+.04*Math.abs(gas);return
 }
 if(t.motorArt===24){
  set(kit[0],lamps?5:0,lamps?85:0)
  set(kit[1],brake?10:lamps?1.65:0,brake?2:lamps?.15:0)
  kit[2].fx.emit.smoke=.035+.014*Math.sin(time.now*44)+.06*Math.abs(gas);return
 }
 if(t.motorArt===16||t.motorArt===8)for(let i of [2,5])kit[i].fx.emit.smoke=.06+.035*Math.sin(time.now*26+i)+.12*Math.abs(gas);if(t.motorArt===8||t.motorArt===16){for(let i of [0,3]){set(kit[i],lamps?3:.3,lamps?106:0);set(kit[i+1],brake?12:1,brake?4:.14)}return}
 if(car)for(let i of [0,4]){set(kit[i],lamps?7:.5,lamps?125:0);set(kit[i+1],brake?12:lamps?1.65:.45,brake?3:lamps?.2:0);set(kit[i+2],reverse?6:.5,reverse?12:0);let dome=kit[i+3],angle=(time.now*9+i*.39)%(2*Math.PI);dome.rotation.y=angle;if(t.traffic)dome.at.y=-3;let d=mainCamera.at,a=t.at,view=Math.atan2(a.x-d.x,a.z-d.z)-t.rotation.y;let beam=Math.max(0,Math.cos(angle-view))**8;set(dome,flash?2+beam*32:.42,flash?62:0)}
 else if(t.motorArt===1){for(let i=0;i<4;i++)set(kit[i],5,1.25);set(kit[4],lamps?9:.6,lamps?430:0)}
 if(car)indicators(p,t,dt)
 let exhaust=kit.at(-1),f=exhaust.fx.emit,hot=Math.exp(-4*(time.now-started)),load=brake?0:Math.abs(gas);f.smoke=(car?.19:.43)*(1+.24*Math.sin(time.now*27)+load*1.9+hot*6);f.mist=car?.08:.55+load*.5;f.push.z=1.6+load*2+hot;f.out=.3+load*.37
}
