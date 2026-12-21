import {draw,overlay,tell} from './pad'
import {combat} from './combat'
import {ports} from './ports'
import {LevelManager,worlds} from './catalog'
import {select} from './select'
import {dress,actor} from './actors'
import {act} from 'lib/avatar/acts'
import {sound} from 'lib/sound'
import {drop} from './gannoid'
let refreshed=-1
let death=0,pose=0,dorsal=null,fear=0,passed=false
const bell={name:'Ring pier bell',x:1.9,z:-33}
export function respawn(p){p.at=worlds[(p.voyage.destination||1)-1].spawn;p.rotation.y=0;p.motion.move.vy=0;for(let c of having('eye')){c.eye.look.tilt=c.eye.look.turn=0}p.voyage.hp=100;p.voyage.boss=0;death=0}
function reaction(p,k){act(actor(p),['hello','cheer','no','laugh'][k]);sound(p.voyage.hero?'cdn/value.4aa5c3cb126c941cba9d6e1dedf07fee2b1e3a4b73f2980ed4703516592a10d9.mp3':'cdn/value.e3522ba726d1002e744a102ef158a292194172dc09c4cf6eb081ba03e73a994b.mp3',p,{group:'voice',rate:1+.035*k})}
export function roam(p,dt,n,photos){let v=p.voyage,a=p.at,m=v.mode;if(m===3&&refreshed!==v.hero){dress(p,v.hero);refreshed=v.hero}let near=null;if(m===3)for(let stop of [bell,...ports])if(!(stop===bell&&v.boss>0)&&Math.hypot(stop.x-a.x,stop.z-a.z)<(stop===bell?5.6:3.8)){near=stop;break}
 let f=draw(p,near),key=overlay(p,n),go=select(p,{...n,world:v.map.pressed},photos);if(m<3){if(!v.inGame){combat(p,dt,{});if(dorsal){destroy(dorsal);dorsal=null}}if(go==='title'){v.mode=0;v.inGame=false}if(go==='deploy'){combat(p,dt,{});v.mode=3;v.inGame=true;v.cool=v.charge=0;dress(p,v.hero);respawn(p);tell('Break crates to charge up. Ring the bell at the pier’s end.',5)}if(go==='resume')v.mode=3;return}
 if(m!==3){if(key===0)v.mode=3;if(key>0&&LevelManager.canChange(p)){v.mode=[3,1,2,0][key];if(key===3){v.inGame=false;v.destination=0}else v.destination=v.destination||1}return}
 if(n.pause||f.pause){v.mode=4;return}if(v.map.pressed||f.map){v.mode=5;return}
 if(a.z < -7 && !passed){passed=true;tell('Follow the planks past the Orca to the bell',2.3)}
 v.hit=Math.max(0,v.hit-dt*2.6);if(v.hp<=0){if((death+=dt)>.86)respawn(p);return}if(a.y< -6||Math.abs(a.x)>85||a.z>68){respawn(p);tell('Back at Amity Pier');return}
 if(v.hero)v.hours+=dt/3600
 const button=f.use||v.use.pressed;if(button&&near){sound('cdn/sfx-heavy-brass-latch-click.mp3',[1,near.x,1.2,near.z]);if(near===ports[0]){v.mode=6;return}if(near!==bell)tell(near.name+'   •   '+near.note)}
 let k=[n.up||v.one.pressed,n.right||v.two.pressed,n.down||v.three.pressed,n.left||v.four.pressed].indexOf(true);if(f.pose){k=pose++%4}if(k>=0)reaction(p,k)
 let wet=a.y< -1.06||p.motion.move.swims;v.panic=wet&&!v.hero;fear-=dt;if(v.panic&&fear<=0){if(!p.motion.move.swims)act(actor(p),'0 shake head | 1.4 look down');sound('cdn/value.a17d897a25a9edf00e90f22acfdb27f2686da2c1d44bcd641f0c83c4335b3b0c.mp3',p,{group:'voice'});fear=6;tell('Deep water   /   Get Brody to shore')}
 if(wet&&a.z< -56){if(!dorsal){dorsal=spawn({fin:true,at:[1,0,-1.3,0],rotation:[0,0,0],size:[1,1.7,1.4],passable:true});tell('FIN SIGHTED   /   Return to shore');sound('cdn/sfx-startled-heavy-sea-splash.mp3',[1,a.x,.1,a.z-5],{gain:1.25})}dorsal.at.x=a.x+2.6*Math.sin(time.now*2);dorsal.at.z=a.z-5-2*Math.cos(time.now*2);dorsal.rotation.y=(time.now*2)%6.28319;if(a.z< -64)a.z+=dt*6.7;}else if(dorsal){destroy(dorsal);dorsal=null}
 let was=v.boss,full=v.charge>=100;combat(p,dt,{...f,fire:(v.hero?v.fire.held:v.fire.pressed)||f.fire,reload:v.reload.pressed||f.reload,fight:v.fight.pressed||f.fight,trick:v.trick.pressed||f.trick,ultimate:v.ultimate.pressed||v.lt.held&&v.rt.held||f.ultimate,bell:button&&near===bell});if(was&&!v.boss){page.moment('Amity Harbor is clear',9,3);tell('HARBOR CLEAR   /   Ring again for a rematch');drop([1,0,1,-32],500)}if(!was&&v.boss){page.moment('Something took the bait',2,6);tell('Keep firing   •   Jump the lunge!')}
 if(full&&v.charge===0)page.moment(v.hero?'USS Indianapolis':'Smile, you son of a…',3,5);if(v.hp<=0){combat(p,dt,{});page.moment('Too close to the edge',4,2)}
}
