import {ground as mogoGround} from "./mogo"
import {sound} from 'lib/sound'
import {raycast} from 'lib/ray'
import {pavement} from './chassis'
import {smash,breakable} from './fracture'
import {foes,realmHit} from './realm'
import {wound} from './damage'
export const schema={roof:'f32',boost:'bool',field:'bool',lamp:'bool',fire:'time',side:'bool',fit:'u8'}
const {sin,cos,min,max,abs}=Math,cl=x=>max(-1,min(1,x)),off='display:none',hud=spawn({text:'',style:off}),keys=['THRUST','REVERSE','UP','DOWN','BOOST','FIST','LIGHT','SHIELD','HORN','EXIT'].map(text=>spawn({text,style:off,press:{}}))
let live,hum,roar
function spark(t,x,z){for(let i=0;i<16*detail;i++)spawn({at:[t,x+.34*sin(i),.7+.34*cos(i),z],color:[.88,.17,i%2?70:227],passable:true,'fx/emit':{glow:2,dust:.48,out:4,lasts:.18},ends:time.now+.075})}
function hit(p,t,s,c){let a=t.at,h=t.kryptonJet,x=h.side?1.666:-1.666,impact=false
function check(b){if(!b||b.space!==a.space)return false;let X=b.x-a.x,Z=b.z-a.z,d=-X*s-Z*c;return abs(b.y-a.y)<2.3&&abs(X*c-Z*s-x)<1.66&&d>1.8&&d<8}
for(let tag of ['motorArt','cape','strand'])for(let o of near(t,10,tag)){if(o===t||!check(o.at))continue;if(tag==='motorArt'){o.at.x-=3*s;o.at.z-=3*c;impact=true}else if(breakable(o)){smash(o,480,-s,-c);impact=true}}
for(let o of foes())if(check(o?.at)){let b=o.at;realmHit(p,b.x,b.y+.8,b.z,1,60,true,false,false,o);if(o.at){o.at.x-=s*3;o.at.z-=c*3}impact=true}
if(impact){spark(t,x,-6);sound('cdn/sfx-heavy-metallic-alloy-impact-clang.mp3',t)}}
export function vtol(p,t,d,engine,use){if(!t.kryptonJet){t.kryptonJet={};return}let h=t.kryptonJet,v=p.voyage,a=t.at,i=v.hero,r=h.fit=[19,21,22].includes(i)?1:[11,12,17].includes(i)?2:i===2?3:i===18?4:0,now=time.now,k=p.skyKeys,b=p.podKeys,touch=pointer.touch,press=i=>keys[i].press.pressed,held=i=>keys[i].press.held
live=t;let skip=o=>o===p||o===t||o.at?.parent===t||o.at?.parent===p||o.water?.body,ground=(x,z)=>a.space===21&&a.y>2240?mogoGround(x,z)+.21:max(-1.32,pavement(x,z,a.y),raycast([a.space,x,a.y+.57,z],[0,-1,0],5,skip)?.y??-1000)+.21
let y=ground(a.x,a.z),alt=max(0,a.y-y),speed=t.roadV||0
if(use||press(9)){if(alt<.48&&abs(speed)<2)p.exiting=true;else t.autoland=true}
let u=p.climb=max(0,min(1,(p.climb??1)+d*(p.exiting?-1:1)/1.5)),q=min(1,max(0,(u-.15)/.67));h.roof=min(1,u*4,(1-u)*5);p.at=[t,-2.85*(1-q),[1.05,1.63,1.11,1.46,1.2][r]+1.54*sin(q*Math.PI),[.16,0,.28,.08,.18][r]];p.rotation=[0,0,0];if(p.exiting&&!u)return true
let go=u===1,gas=cl(p.walk.move.forward+Number(v.rt.held||held(0))-Number(v.lt.held||held(1))),lift=Number(k.rise.held||held(2))-Number(k.sink.held||held(3)),right=p.walk.move.right
if(!go)gas=lift=right=0;if(t.autoland){gas=0;lift=-1;if(alt<.3&&abs(speed)<1){p.exiting=true;t.autoland=false}}
h.boost=go&&!t.autoland&&(k.jet.held||held(4));if(h.boost)gas=1
let turn=t.steer82=(t.steer82||0)+(right-(t.steer82||0))*min(1,d*6),ang=t.rotation.y-turn*d*1.67/(1+abs(speed)*.004),s=sin(ang),c=cos(ang)
let target=gas*(gas<0?13:h.boost&&alt>8?377:alt>5?87:31);speed+=(target-speed)*min(1,d*(gas&&abs(target)>abs(speed)?1.24:3.3));let dz=speed*d,dir=Math.sign(dz),blocked=false
for(let x of [-3,-1.6,0,1.6,3]){let m=raycast([a.space,a.x+c*x,a.y+.88,a.z-s*x],[-s*dir,0,-c*dir],abs(dz)+(abs(x)>2?1:3.35),skip);if(dir&&m?.thing?.at){blocked=true;break}}
if(blocked){if(abs(speed)>10){spark(t,0,-3);wound(t,min(25,abs(speed)*.25),-3);sound('cdn/sfx-heavy-dull-vehicle-body-collision.mp3',t)}speed=0}else{a.x-=s*dz;a.z-=c*dz}
y=ground(a.x,a.z);t.v82=(t.v82||0)+(lift*(h.boost?63:16)-(t.v82||0))*min(1,d*6);if(a.y<=y&&t.v82<0)t.v82=0;a.y=max(y,a.y+d*t.v82);t.rotation=[cl(t.v82/28)*.22,ang,-turn*min(.46,alt*.2)];t.roadV=speed
if(engine)engine.rate=.82+min(1,abs(speed)/66);if(!roar)roar=sound('cdn/sfx-powerful-flying-jet-roar-loop.mp3',t,{loop:true});roar.gain=min(.6,abs(speed)/210)
if(b.lamp.pressed||press(6)){h.lamp=!h.lamp;sound('cdn/sfx-vintage-dashboard-toggle-switch-click.mp3',t)}if(b.alarm.pressed||press(7)){h.field=!h.field;sound('cdn/sfx-warm-crystalline-harmonic-chime.mp3',t)}if(k.bell.pressed||press(8))sound('cdn/sfx-heroic-brass-sci-fi-three-note-horn.mp3',t)
if(h.field&&!hum)hum=sound('cdn/sfx-soft-crystal-resonance-hum-loop.mp3',t,{loop:true,gain:.2});if(!h.field&&hum){hum.stop(.2);hum=null}
if(go&&(b.pulse.pressed||press(5))&&now>h.fire+.63){h.side=!h.side;h.fire=now;t.pending82=true;sound('cdn/sfx-hydraulic-piston-hiss-and-thump.mp3',t)}if(t.pending82&&now>h.fire+.12){hit(p,t,s,c);t.pending82=false}
hud.style=`position:absolute;bottom:calc(env(safe-area-inset-bottom) + 6px);left:50%;transform:translateX(-50%);color:#cef8ff;white-space:pre;text-align:center;font:800 ${touch?10:13}px/1.65 Arial;padding:5px 11px;background:linear-gradient(120deg,#052557ed,#070f22ee);border-top:2px solid #ffce37;border-bottom:3px solid #e72439;`;hud.text=`${Math.round(abs(speed)*3.6)} KM/H    ALT ${Math.round(alt)} M    HULL ${Math.round(100-(t.harm||0))}%    ${t.autoland?'LANDING':now>h.fire+.63?'FIST READY':'RETRACT'} `+(touch?'':'\n'+(v.padCheck.label?'R2/L2 Thrust   ×/○ Lift   L3 Boost   ← Fist   ↑ Light   → Shield   ↓ Horn':'W/S Thrust   Space/Ctrl Lift   Shift Boost   K Fist   L Light   J Shield   H Horn   E Land / Exit'))
for(let [i,key] of keys.entries())key.style=touch?`position:absolute;right:calc(env(safe-area-inset-right) + ${5+i%2*61}px);bottom:${43+Math.floor(i/2)*46}px;width:58px;padding:15px 0;text-align:center;font:bold 10px Arial;color:white;background:${held(i)||i===7&&h.field||i===6&&h.lamp?'#a32237':'#09214aed'};border:1px solid #74dafa;border-radius:9px;z-index:25`:off
}
export function step(){if(live){let active=false;for(let p of having('voyage'))if(p.player===me&&p.voyage.seat===live&&p.voyage.mode===3)active=true;if(!active){for(let o of [hud,...keys])o.style=off;hum?.stop(.2);roar?.stop(.3);live=hum=roar=null}}
for(let t of having('kryptonJet','at')){let h=t.kryptonJet,r=h.fit,now=time.now;if(!t.bits82){t.bits82=[222,223,224,224,225,225,226,226,227,228,229].map(rolling=>spawn({rolling,passable:true,at:[t,0,0,0],rotation:[0,0,0]}));for(let rubyJet of [1,2])t.bits82.push(spawn({rubyJet,passable:true,at:[t,0,0,0],rotation:[0,0,0]}));t.bits82[9].light.lamp={range:70,intensity:0,angle:.46,castShadow:false}}
let [seat,stick,f,g,l,m,n,o,ring,light,trim,roof,shield]=t.bits82;roof.at=[t,0,1.33,1.35];roof.rotation.x=h.roof*1.04;roof.size.y=r===2?1.55:1;seat.at=[t,0,[1.12,1.57,.93,1.26,1.04][r],r===2?.35:.17];let w=[1,.63,1.65,1.11,1.29][r];stick.at=[t,0,[1.48,1.68,1.55,1.46,1.52][r],-.34*w];stick.size=[w,w,w];seat.size.x=max(1,w)
for(let i of [0,1]){let s=i?1:-1,j=i?g:f,u=i?m:l,e=i?o:n,q=h.fire&&!!i===h.side?max(0,min(1,(now-h.fire)*7,(h.fire+.48-now)*3.6)):0;j.at=[t,s*1.666,.74,-3.09-3.5*q];j.rotation.z=i?Math.PI:0;u.at=[t,s*1.666,.74,j.at.z+.24];u.size.z=1.41+q*3.5;e.at=[t,s*2.15,.86,3.07];e.size.z=h.boost?4+.36*sin(now*45):.22}
let b=h.boost?now*2%1:0;ring.at=[t,0,1,2+b*6];ring.size=[.001+b*4,.001+b*4,1];light.at=[t,0,.76,-3.32];light.light.lamp.intensity=h.lamp?95:0;let z=h.lamp?1:.001;light.size=[z,z,z];trim.size=[z,z,z*1.35];z=h.field?1+.027*sin(now*6):.001;shield.size=[z,z,z]}
for(let t of gone('kryptonJet'))for(let b of t.bits82||[])destroy(b)}
