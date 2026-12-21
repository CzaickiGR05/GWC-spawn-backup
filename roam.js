import {dialogue,aimVoice} from './dialogue'
import {beats} from './delivery'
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
const brodyLines=[
 // [New York City accent, friendly] Morning. Everything quiet down here? ...Good, let’s keep it that way.
 "cdn/value.e9113c7669387ef1a68edaa5de3577cb9b0762c274037061d3732cf485a641b1.mp3",
 // [New York City accent, friendly] Hey, how’s it going? Everybody staying dry?
 "cdn/value.0d98914a0057f740122fd22e7440831142e8086a3604254dac582539b1f497d1.mp3",
 // [New York City accent, relieved] Yeah—finally. Something goes right on this island.
 "cdn/value.29768056dcc3864b7baff12278af40659f93ab09ab93320731eca2552c0dfec8.mp3",
 // [New York City accent, triumphant] Hah! Look at that. I can do anything—I’m the Chief of Police.
 "cdn/value.3195ccdd0da81e2c88c5a2759ead19520c3f082587d0459c3118d285789d424c.mp3",
 // [New York City accent, alarmed] Are you out of your mind? Nobody’s going in that water.
 "cdn/value.1aa3073e9b66b5c14baf20832f52aa603fbb74d72ba2f7dbda14bb8390396b8d.mp3",
 // [New York City accent, stern] Listen to me—the beach is closed. End of story.
 "cdn/value.d963c99d95676e20e9f01ff4f2b6cefdd198f0636e5f37f46bc30a57fb20fb7b.mp3",
 // [New York City accent, amused] Heh... unbelievable. I left New York for peace and quiet.
 "cdn/value.28fbe6ba10f783e84bf957e73c97c2f45d02e233b57a67ea6e7ea31167bc6adc.mp3",
 // [New York City accent, dry humor] Heh. Yeah, sure. Why not? Just another day on Amity.
 "cdn/value.0dd09025c7f255adf7af1cd4afa82a6872e999362a6e2ca37817ab8dc8467645.mp3",
 // [New York City accent, nervous] [sharp exhale] Nope—too deep. I don’t do water. Back to dry land.
 "cdn/value.451731959cf0ecce783f13df99053cc29d3df08e8fec2aa3ef1259d0a89853dc.mp3",
 // [New York City accent, nervous] Okay, that’s far enough. Ugh, I hate this... come on, back to the sand.
 "cdn/value.b69df325e9faa21abceaa546b9bc3a3795e82b925ed19f2711aa916dc47d963a.mp3",
]
let altMask=0, swimWarned=false, ashore=0
function take(k){
 const bit=1<<k, line=brodyLines[2*k+((altMask&bit)?1:0)]
 altMask^=bit
 return line
}
let speech,curve,mouth,who,spokenAt=0
function hush(){speech?.stop(.04);if(who?.['avatar/mood']){const f=who['avatar/mood'];f.on=0;f.n[0]=0;f.n[2]=0;f.more[0]=0}if(mouth)destroy(mouth);mouth=who=speech=null}
function speak(p,line){
 if(who)hush()
 who=actor(p)
 // A point in the performer's face, forward relative to their facing.
 mouth=spawn({portraitVoice:true,passable:true,at:[who,0,who.size.y*.399,-.105]})
 speech=dialogue(line,who,mouth)
 curve=beats[line];spokenAt=time.now
 if(!who['avatar/mood'])who['avatar/mood']={on:3}
}
function talking(){
 if(!speech?.ready){spokenAt=time.now;return}
 aimVoice(speech,who)
 const t=(time.now-spokenAt)*25
 if(!curve||t>=curve.length+1){hush();return}
 const f=who['avatar/mood'];if(!f)return
 const j=Math.floor(t),a=Number(curve[j]||0),b=Number(curve[j+1]||0),open=(a+(b-a)*(t-j))/9
 f.on=3;f.n[0]=open*.84;f.n[2]=.19*open;f.more[0]=open*.45
}
function reaction(p,k){act(actor(p),['hello','cheer','no','laugh'][k]);speak(p,p.voyage.hero?'cdn/value.4aa5c3cb126c941cba9d6e1dedf07fee2b1e3a4b73f2980ed4703516592a10d9.mp3':take(k))}
export function roam(p,dt,n,photos){let v=p.voyage,a=p.at,m=v.mode;if(who&&(m!==3||!who.portraitBody))hush();if(who)talking();if(m===3&&refreshed!==v.hero){dress(p,v.hero);refreshed=v.hero}let near=null;if(m===3)for(let stop of [bell,...ports])if(!(stop===bell&&v.boss>0)&&Math.hypot(stop.x-a.x,stop.z-a.z)<(stop===bell?5.6:3.8)){near=stop;break}
 let f=draw(p,near),key=overlay(p,n),go=select(p,{...n,world:v.map.pressed},photos);if(m<3){if(!v.inGame){combat(p,dt,{});if(dorsal){destroy(dorsal);dorsal=null}}if(go==='title'){v.mode=0;v.inGame=false}if(go==='deploy'){combat(p,dt,{});v.mode=3;v.inGame=true;v.cool=v.charge=0;dress(p,v.hero);respawn(p);tell('Break crates to charge up. Ring the bell at the pier’s end.',5)}if(go==='resume')v.mode=3;return}
 if(m!==3){if(key===0)v.mode=3;if(key>0&&LevelManager.canChange(p)){v.mode=[3,1,2,0][key];if(key===3){v.inGame=false;v.destination=0}else v.destination=v.destination||1}return}
 if(n.pause||f.pause){v.mode=4;return}if(v.map.pressed||f.map){v.mode=5;return}
 if(a.z < -7 && !passed){passed=true;tell('Follow the planks past the Orca to the bell',2.3)}
 v.hit=Math.max(0,v.hit-dt*2.6);if(v.hp<=0){if((death+=dt)>.86)respawn(p);return}if(a.y< -6||Math.abs(a.x)>85||a.z>68){respawn(p);tell('Back at Amity Pier');return}
 if(v.hero)v.hours+=dt/3600
 const button=f.use||v.use.pressed;if(button&&near){sound('cdn/sfx-heavy-brass-latch-click.mp3',[1,near.x,1.2,near.z]);if(near===ports[0]){v.mode=6;return}if(near!==bell)tell(near.name+'   •   '+near.note)}
 let k=[n.up||v.one.pressed,n.right||v.two.pressed,n.down||v.three.pressed,n.left||v.four.pressed].findIndex(Boolean);if(f.pose){k=pose++%4}if(k>=0)reaction(p,k)
 let wet=a.y< -1.06||p.motion.move.swims;v.panic=wet&&!v.hero;fear=Math.max(0,fear-dt)
 if(!wet && !p.motion.move.airborne && a.y>-.45){ashore+=dt;if(ashore>.8)swimWarned=false}else ashore=0
 if(v.panic&&!swimWarned){
   swimWarned=true
   if(!p.motion.move.swims)act(actor(p),'0 shake head | 1.4 look down')
   if(!who&&fear<=0){speak(p,take(4));fear=60}
   tell('Deep water   /   Get Brody to shore')
 }
 if(wet&&a.z< -56){if(!dorsal){dorsal=spawn({fin:true,at:[1,0,-1.3,0],rotation:[0,0,0],size:[1,1.7,1.4],passable:true});tell('FIN SIGHTED   /   Return to shore');sound('cdn/sfx-startled-heavy-sea-splash.mp3',[1,a.x,.1,a.z-5],{gain:1.25})}dorsal.at.x=a.x+2.6*Math.sin(time.now*2);dorsal.at.z=a.z-5-2*Math.cos(time.now*2);dorsal.rotation.y=(time.now*2)%6.28319;if(a.z< -64)a.z+=dt*6.7;}else if(dorsal){destroy(dorsal);dorsal=null}
 let was=v.boss,full=v.charge>=100;combat(p,dt,{...f,fire:(v.hero?v.fire.held:v.fire.pressed)||f.fire,reload:v.reload.pressed||f.reload,fight:v.fight.pressed||f.fight,trick:v.trick.pressed||f.trick,ultimate:v.ultimate.pressed||v.lt.held&&v.rt.held||f.ultimate,bell:button&&near===bell});if(was&&!v.boss){page.moment('Amity Harbor is clear',9,3);tell('HARBOR CLEAR   /   Ring again for a rematch');drop([1,0,1,-32],500)}if(!was&&v.boss){page.moment('Something took the bait',2,6);tell('Keep firing   •   Jump the lunge!')}
 if(full&&v.charge===0)page.moment(v.hero?'USS Indianapolis':'Smile, you son of a…',3,5);if(v.hp<=0){combat(p,dt,{});page.moment('Too close to the edge',4,2)}
}
