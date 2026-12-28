import {promptKey,cueGlass as actionGlass} from './interactGlass'
import {cueGlass,keyGlass} from './interactGlass'
import {wheels,boardWheel,period,lift,vista} from './skyline'
import {lap,pose} from './circuit'
import {sound} from 'lib/sound'
export const schema={s:'f32',speed:'f32',wheel:'i8',cabin:'u8',start:'time',rider:'thing'}
let rail,parked,label
function hide(){if(label)label.style='display:none'}
function sign(text,active){if(!label)label=spawn({text:'',style:'display:none',press:{}});label.text=text;label.style=cueGlass+(pointer.touch?'top:18%;':'bottom:19%;')+(active?'cursor:pointer':'pointer-events:none')}
function click(rate=1){sound('cdn/sfx-heavy-brass-latch-click.mp3',null,{gain:.36,rate})}
function drive(t){let {x,y,z,b,yaw,pitch}=pose(t.coaster.s);t.at=[10,x,y-.007,z];t.rotation=[pitch,yaw,b];t.pace=t.coaster.speed}
function unload(p,t){let v=p.voyage;if(p.at.parent===t){p.at=t.coaster.wheel?[10,42+t.coaster.wheel*34,8.14,8.84]:[10,52,9.14,-8.5];p.rotation=[0,Math.PI,0];mainCamera.eye.look.turn=Math.PI;mainCamera.eye.look.tilt=-.16}v.seat=null;p.climb=undefined;p.motion.move.x=p.motion.move.z=p.motion.move.vy=0;destroy(t);hide();click(.82)}
export function step(){let p=mainCamera?.eye?.own,v=p?.voyage,t=v?.seat,a=t?.at||p?.at
 if(t?.coaster&&(!v.inGame||v.mode<3||v.destination!==5||p.at.parent!==t||v.hp<=0)){unload(p,t);t=null}
 wheels(v?.inGame&&a?.space===10);if(t?.coaster?.wheel)lift(t)
 if(!v?.inGame||a?.space!==10){if(rail){destroy(rail);rail=null}if(parked){destroy(parked);parked=null}hide();return}
 if(!rail)rail=spawn({skyRail:true,at:[10,42,20,-22],passable:true})
 let empty=true;for(let o of having('coaster')){if(!o.coaster.rider?.at||o.coaster.rider.voyage.seat!==o){if(!o.coaster.rider?.at)destroy(o);continue}if(o.coaster.wheel)continue;if(o.coaster.s<4||o.coaster.s>lap-5)empty=false}
 if(empty&&!parked)parked=spawn({rolling:40,at:[rail,10,-11.91,10],rotation:[0,-Math.PI/2,0],passable:true});if(!empty&&parked){destroy(parked);parked=null}
 if(v.mode!==3||p.showroom||p.vuPlacement||t&&!t.coaster)hide()
}
export function ride(p,dt){let v=p.voyage,t=v.seat;if(v.hero===36){if(t?.coaster)unload(p,t);else hide();return false}if(!t?.coaster){if(t||p.at.space!==10||p.showroom||p.vuPlacement||p.deck||v.hp<=0||v.mode!==3){hide();return false}
 let {x,y,z}=p.at,d=Math.hypot(x-52,z+10,y-9);let w=x<42?-1:1,fd=Math.hypot(x-42-w*34,z-7.5,y-8.2)
 if(fd<19&&fd<d){let near=fd<5.6;sign(near?promptKey(v)+'   /   Ride Ferris wheel':'FERRIS WHEEL   •   '+Math.round(fd)+' m   /   Gold lamps',near)
 if(!near||!(v.use.pressed||label.press.pressed))return false
 t=boardWheel(w);t.coaster.rider=p;mainCamera.eye.look.turn=0;mainCamera.eye.look.tilt=-.1
 }else{if(!parked||d>27){hide();return false}
 let near=d<5.3;sign(near?promptKey(v)+'   /   Ride Minecart':'MINECART COASTER   •   '+Math.round(d)+' m   /   Cyan lamps',near)
 if(!near||!(v.use.pressed||label.press.pressed))return false
 t=spawn({coaster:{rider:p},motorArt:40,at:[10,52,8.09,-12],rotation:[0,-Math.PI/2,0],passable:true})}v.hover=false;v.jet=0;v.seat=t;p.at=[t,0,1.04,.17];p.rotation=[0,0,0];p.motion.move.x=p.motion.move.z=p.motion.move.vy=0;p.climb=1;click();hide();return true}
 if(v.mode!==3)return false
 let r=t.coaster
 if(v.use.pressed||label?.press.pressed){unload(p,t);return true}
 if(r.wheel){let age=lift(t);if(age>=period){unload(p,t);return true}
 if(age>=period*.5&&!t.summit){t.summit=true;page.moment('On top of Steve’s World',3,3)}
 sign('FERRIS WHEEL   •   '+Math.round(t.at.y-7)+' m    /    '+promptKey(v)+'   Exit ride',true);return true}
 let before=r.s
 for(let left=dt;left>0;left-=1/120){let h=Math.min(left,1/120),s=r.s,q=pose(s),u=r.speed
 // Chain haul, coast under gravity and quadratic drag, trim before hairpin, station brakes.
 let accel=-9.81*Math.sin(q.pitch)-.085-.0018*u*u
 if(s<49)accel=Math.min(2.7,(5.9-u)*6)
 else if(s>82&&s<134&&u>10.3)accel=Math.min(accel,Math.max(-4.8,(10.3-u)*4))
 if(s>lap-31){let limit=Math.sqrt(7.8*(lap-s));if(u>=limit-.2)accel=-4.2}
 r.speed=Math.max(s<5?0:s>lap-2?.75:2,u+accel*h);r.s+=(u+r.speed)*.5*Math.cos(q.pitch)*h
 if(r.s>=lap){unload(p,t);return true}}
 if(before<49&&r.s>=49)page.moment('Over the crest at Steve’s World',3,5)
 if(Math.floor(before/(r.s<49?1.15:4))!==Math.floor(r.s/(r.s<49?1.15:4)))click(r.s<49?1.4:.72+r.speed*.022)
 drive(t);sign(Math.round(r.speed*3.6)+' KM/H    •    '+promptKey(v)+'   /   Exit ride',true);return true}
export function chase(c,t){if(t.coaster.wheel)return vista(c,t);let s=t.coaster.s,q=pose(s-4),a=pose(s+2),x=a.x-q.x,z=a.z-q.z;c.at=[10,q.x,q.y+3.05,q.z];c.rotation=[Math.atan2(a.y-q.y-1.95,Math.hypot(x,z)),Math.atan2(-x,-z),q.b*.36];c.camera=1.04+t.coaster.speed*.009}
