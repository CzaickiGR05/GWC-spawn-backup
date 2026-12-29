import {sound} from 'lib/sound'
import {ground} from './mogo'
import {pavement} from './chassis'
import {raycast} from 'lib/ray'
export const schema={air:'bool',spin:'f32',large:'bool',small:'bool',open:'f32',lamp:'bool',burn:'f32',boost:'bool'}
const {sin,cos,min,max,abs}=Math,hide='display:none',hud=spawn({style:hide,text:''}),keys=['VTOL','LIGHT','GAS','REV','BOOST','EXIT','BRAKE'].map(text=>spawn({text,style:hide,press:{}})),held=i=>keys[i].press.held,press=i=>keys[i].press.pressed
export function cockpit(p,t){let i=p.voyage.hero,h=t.rotor,u=p.climb??1,q=1-u*u*(3-2*u);h.large=[11,12,16,24,34,37,38].includes(i);h.small=[19,21,22].includes(i);h.open=h.large||i===2?1:min(1,7*q);p.rotation=[0,-q*.87,0];return [t,-1.78*q,(h.small?1.45:h.large?1.08:1.13)+.43*sin(Math.PI*q),.64+.32*q]}
export function gas86(){return Number(held(2))-Number(held(3))}
export function brake86(){return held(6)}
export function change86(p,t,d,engine){let h=t.rotor,v=p.voyage,k=p.skyKeys,a=t.at,go=p.climb>=1&&!p.exiting
if(p.podKeys.lamp.pressed||press(1)){h.lamp=!h.lamp;sound('cdn/sfx-vintage-dashboard-toggle-switch-click.mp3',t)}
if(go&&(k.rotorKey.pressed||press(0))){if(h.air)t.land86=!t.land86;else{h.air=true;t.land86=false;t.up86=0;t.cross86=0}sound('cdn/sfx-soft-crystal-resonance-hum-loop.mp3',t);spawn({at:[t,0,2.8,.83],color:[.83,.23,151],passable:true,'fx/emit':{glow:6,dust:.75,out:5,lasts:.35},ends:time.now+.24})}
if(!h.air&&(p.podKeys.horn.pressed||press(4)))sound('cdn/sfx-supercharged-v8-engine-rev-bark.mp3',t)
h.burn=go?max(0,p.walk.move.forward,Number(v.rt.held),gas86()):0
if(!h.air)return press(5)?2:0
if(press(5)||v.use.pressed){t.land86=true;t.out86=true}
let boost=h.boost=!t.land86&&(k.jet.held||held(4)),lift=Number(k.rise.held||v.rt.held||held(2))-Number(k.drop86.held||v.lt.held||held(3)||v.flightC.time>.18&&v.flightC.held),turn=p.walk.move.right,gas=p.walk.move.forward
if(t.land86){lift=-1;gas=turn=0}
if(h.spin<.58)lift=0
let s=t.roadV||0;s+=(gas*(gas<0?18:boost?118:56)-s)*min(1,d*(gas?1.65:3));t.up86+=(lift*(boost?83:19)-t.up86)*min(1,d*5);let yaw=t.rotation.y-turn*d*1.43,X=-sin(yaw)*s,Z=-cos(yaw)*s,skip=o=>o===t||o===p||o.at?.parent===t||o.water?.body
if(abs(s)>.1&&!raycast([a.space,a.x,a.y+1,a.z],[X/abs(s),0,Z/abs(s)],abs(s)*d+2.65,skip)){a.x+=X*d;a.z+=Z*d}else s=0
let floor=a.space===21&&a.y>2240?ground(a.x,a.z):max(-1.25,pavement(a.x,a.z,a.y),raycast([a.space,a.x,a.y+.4,a.z],[0,-1,0],4,skip)?.y??-500)
if(t.up86>0&&raycast([a.space,a.x,a.y+2.96,a.z],[0,1,0],d*t.up86+.15,skip))t.up86=0
a.y=max(floor,a.y+d*t.up86);t.alt86=a.y-floor;t.roadV=s;t.rotation=[-.16*gas,yaw,-turn*.37];if(engine)engine.rate=boost?2:1.28
if(t.land86&&t.alt86<.05&&abs(s)<1){h.air=h.boost=false;t.sink=0;t.rotation=[0,yaw,0];if(t.out86)p.exiting=true;t.out86=false}p.at=cockpit(p,t);return 1}
export function parts86(t,r,H,d){let h=t.rotor;if(!h)return;h.spin+=max(-d,min(d*1.1,Number(h.air)-h.spin));let b=t.at;t.whirl=(t.whirl||0)+d*(h.spin*32+.36);t.roll86=(t.roll86||0)-d*(t.roadV||0)*2
for(let i=0;i<4;i++){let x=i%2?1.02:-1.02,z=i<2?-1.88:1.55,f=t.flats&(1<<i);r[i].at=[t,x,(f?.38:.5)+(h.air?0:max(-.12,min(.13,H[i]-b.y+z*sin(t.rotation.x)-x*sin(t.rotation.z)))),z];r[i].rotation=[t.roll86,i<2?-.46*(t.turnInput||0):0,0];r[i].size=[1,f?.76:1,f?.76:1]}
r[4].at=[t,0,2.94,.83];r[4].rotation.y=t.whirl;r[5].at=[t,.19,1.85,3.39];r[5].rotation.x=t.whirl*2;r[6].at=[t,0,h.small?1.22:.96,.72];r[7].at=[t,0,h.small?1.52:1.36,h.small?.35:.11];r[7].rotation.z=-(t.turnInput||0)*.48;let sc=h.small?.67:1;r[7].size=[sc,sc,sc];if(!t.bubble)t.bubble=spawn({bubble86:true,passable:true,at:[t,0,0,0]});let f=max(.001,1-h.open);t.bubble.size=[f,f,f];t.bubble.at=[t,0,h.open,1.6*h.open]
if(h.lamp&&!t.beams86)t.beams86=[-1,1].map(s=>spawn({passable:true,at:[t,s*.59,1,-2.405],color:[.91,.13,155],'light/lamp':{range:8,intensity:22}}));if(!h.lamp&&t.beams86){for(let b of t.beams86)destroy(b);t.beams86=null}
if(h.lamp&&!t.light86)t.light86=spawn({at:[t,0,.31,0],color:[.8,.23,150],passable:true,'light/lamp':{range:5,intensity:14}});if(!h.lamp&&t.light86){destroy(t.light86);t.light86=null}
if(h.burn>.1&&detail>.25&&time.now>(t.spark86||0)){t.spark86=time.now+.11;for(let s of [-1,1]){for(let j=0;j<4;j++)spawn({at:[t,s*1.14,1.09,-.91+.245*j],passable:true,color:[.85,.21,j%2?150:54],'fx/emit':{fire:.36,glow:1.4,push:[s,2,2],lasts:.11+min(.16,(t.crankRPM||800)/30000)},ends:time.now+.08});if(!h.air&&abs(t.roadV||0)<7)spawn({at:[t,s,.11,1.6],passable:true,'fx/emit':{smoke:.45,out:1.4,lasts:.6},ends:time.now+.1})}}}
let hum
export function step(){let p=[...having('player','voyage')].find(q=>q.player===me),v=p?.voyage,t=v?.seat,h=v?.mode===3&&t?.rotor;if(!h){hud.style=hide;for(let b of keys)b.style=hide;if(hum){hum.stop(.2);hum=null}return}
if(h.air&&!hum)hum=sound('cdn/sfx-helicopter-twin-blade-thudding-rotor-loop.mp3',t,{loop:true,gain:.33});if(hum){hum.gain=.36*h.spin;hum.rate=.5+.55*h.spin}
let air=h.air,touch=pointer.touch,m=Math.round(Math.hypot(t.roadV||0,air?t.up86||0:0)*2.237),rpm=air?h.boost?6900:4320:Math.round(t.crankRPM||840)
hud.text=(air?t.land86?'LANDING':'VTOL':'GROUND')+'   '+m+' MPH   '+rpm+' RPM'+(air?'   '+Math.round(t.alt86||0)+' M':'')+'\nROTOR '+'▰'.repeat(Math.round(h.spin*8))+(h.boost?' BOOST':'')+(touch?'':v.padCheck.label?'   ○ VTOL   ↑ LIGHT   L3 REV/BOOST':'   G VTOL   L LIGHT   H REV   SHIFT BOOST');hud.style=`position:absolute;bottom:6px;left:50%;transform:translateX(-50%);padding:7px 14px;background:#031a19ee;border-top:2px solid #54ffae;white-space:pre;color:#9affd5;text-align:center;font:800 ${touch?10:13}px/1.45 monospace;`
keys[2].text=air?'UP':'GAS';keys[3].text=air?'DOWN':'REV';keys[4].text=air?'BOOST':'HORN';keys.forEach((b,i)=>b.style=touch&&(!air||i!==6)?`position:absolute;right:calc(env(safe-area-inset-right) + ${6+i%2*61}px);bottom:${58+Math.floor(i/2)*45}px;width:57px;padding:13px 0;color:#bdffeb;background:#042727ea;border:1px solid #4ac497;text-align:center;font:bold 10px Arial;`:hide)}
