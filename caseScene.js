import {dress,pose,undress} from './caseRig'
import {motor,scrap} from './pursuit'
import {callout,stopSound} from './caseSound'
import {sound} from './heroMix'
import {drop} from './gannoid'
const {sin,cos,hypot:H}=Math
export function prop(e,k,x,y,z,r=0){let o=spawn({at:[21,x,y,z],rotation:[0,r,0],passable:true,incidentArt:k});e.props.push(o);return o}
function mark(e,o,kind,hp){o.crimeKind=kind;o.maxCrime=hp;o.valeHP=hp;o.valeDead=false;o.floorY=o.at.y;o.valeWind=0;o.valeNext=0;e.targets.push(o)}
export function person(e,kind,x,y,z,yaw=0){let boss=kind==='boss',hp=({hood:42,pipe:52,gun:68,rifle:78,heavy:135,boss:300})[kind]
 let o=spawn({at:[21,x,y,z],size:[1,1,1],passable:true,rotation:[0,yaw,0],riot:true,...(hp?{jewel:boss?22:20}:{})})
 if(hp)mark(e,o,kind,hp);else o.crimeKind=kind
 let j={o,kind,h:dress(o,kind),x,z,i:e.actors.length,gun:kind==='gun'||kind==='rifle',big:kind==='heavy'||boss,clip:3,dir:Math.random()<.5?-1:1};e.actors.push(j);if(hp)e.crew.push(j);o.next=e.age+1+j.i*.18;return j}
function wheels(e,k,x,z,yaw,hp){let m=motor(k,x,6.055,z,yaw);e.motors.push(m)
 if(hp){e.car=m;let o=spawn({at:[21,x,6.055,z],passable:true,rotation:[0,yaw,0],size:[1,1,1],riot:true,jewel:20});o.crimeAuto=true;e.engine=o;mark(e,o,k,hp);e.motorHP=1}return m}
export function begin(p,site){let {x,y,z,tier,dx,dz}=site,e=p.gcpd={...site,originalX:x,originalZ:z,crew:[],actors:[],motors:[],targets:[],props:[],cover:[],age:0,since:0,remaining:0,pinned:true,engaged:false,cleared:false,clearAge:0,away:0,nextAttack:0,nextAssist:0,canUse:false,distance:H(p.at.x-x,p.at.z-z)}
 if(tier===1){let r=Math.atan2(-dx,-dz);e.victim=person(e,'civilian',x,y,z,r);person(e,'hood',x+dx*1.16,y,z+dz*1.16,r+Math.PI);person(e,'pipe',x-1.69*dx,y,z-1.69*dz,r);e.remaining=2}
 else if(tier===2){let yaw=Math.atan2(-dx,-dz);wheels(e,'car',x,z,yaw,94).speed=17;for(let s of [1,2])wheels(e,'police',x-12*s*dx,z-12*s*dz,yaw).speed=16.5
 e.remaining=3;let j=person(e,'gun',x,y,z,yaw);j.o.inCab=true;e.rolling=true}
 else{wheels(e,'van',-296,111.1,-Math.PI/2,128);wheels(e,'police',-314,114.5,-.58);wheels(e,'police',-281,116.5,.85)
 for(let [kind,u,w] of [['rifle',-306,94],['gun',-292,95],['gun',-299,91],['heavy',-308,100],['heavy',-290,104],['boss',-301,97]]){let j=person(e,kind,u,y,w,Math.PI);if(kind==='boss'){e.bossHP=1;e.boss=j.o}}
 e.remaining=6
 for(let [u,w] of [[-306,95],[-292,96],[-302,103]])e.cover.push(prop(e,5,u,y,w))
 for(let s of [-1,1]){let lamp=prop(e,3,-300+s*5,9.42,83.1);let l=spawn({at:[21,-300+s*5,9.55,84],earthLife:true,passable:true,color:[.65,.245,24],'light/lamp':{intensity:55,range:13,castShadow:false}});e.props.push(l);(e.lamps??=[]).push(l)}
 for(let i=0;i<7;i++){prop(e,i%3===0?1:2,-302.61+5.1*Math.sin(i*2.14),y,86+i*.83,.41*i);if(i%2===0)prop(e,2,-298+i*.24,y,109+i*.26,.51*i)}
 officers(e)}
 callout(e);return e}
export function officers(e){for(let i=1;i<e.motors.length;i++){let m=e.motors[i],a=m.root.at,r=m.root.rotation.y;m.bail=true;let j=person(e,'cop',a.x+Math.cos(r)*1.54,6.06,a.z-Math.sin(r)*1.54,r);j.o.next=e.age+i*.64}}
export function bail(e){if(!e.rolling)return;let a=e.car.root.at,r=e.car.root.rotation.y;e.rolling=false;e.car.bail=true;e.engine.valeDead=true;e.motorHP=0;e.car.damage=1;e.car.speed=0
 sound('cdn/sfx-heavy-old-car-door-latch-clunk.mp3',e.car.root);stopSound(e)
 for(let i=0;i<3;i++){let x=(i===1?-1:1)*1.82,z=i===2?1.52:-.45,u=a.x+x*cos(r)+z*sin(r),w=a.z+z*cos(r)-x*sin(r);let j=i?person(e,i===1?'pipe':'rifle',u,6.06,w,r):e.crew[0];j.o.inCab=false;j.o.at=[21,u,6.06,w];j.x=u;j.z=w;j.o.next=e.age+1+i*.32}
 officers(e)}
export function clear(p,e){if(e.cleared)return;e.cleared=true;e.engaged=false;e.canUse=false;p.gothamFight=false;stopSound(e);sound('cdn/sfx-heroic-brass-sci-fi-three-note-horn.mp3',null,{gain:.34,rate:1.12});drop([21,e.x,e.y+.4,e.z],[0,12,35,75][e.tier]);page.moment(['','Purse recovered in Gotham','I stopped the getaway car','Gotham National Bank is safe'][e.tier],10,8)}
export function closeCase(p){let e=p.gcpd;if(!e)return
 for(let j of e.actors){if(j.beam?.at)destroy(j.beam);if(j.o.cocoon?.at)destroy(j.o.cocoon);undress(j.h);if(j.o.at)destroy(j.o)}
 if(e.engine?.at)destroy(e.engine);for(let m of e.motors)scrap(m);for(let o of e.props)if(o.at)destroy(o);stopSound(e);p.gcpd=null;p.gothamFight=false;p.lastCall=e.tier;p.callDelay=45+45*Math.random()}
