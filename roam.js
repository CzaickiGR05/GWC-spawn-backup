import {nearby as oxNear,use as oxUse} from './mercado'
import {intent as crimeIntent} from './crimeTargets'
import {freeWorld} from './freeWorld'
import {wreck} from './wreck'
import {gestureLine,landed,returned,deployed} from './principal'
import {inNY,namesNY} from './cityVoice'
import {blockEmote} from "./mine"
import {surfaceSwap} from './waterEntry'
import {delivery} from './delivery'
import {exert} from './exertion'
import {wander,boardVoice} from './wander'
import {chatter} from "./battleTalk"
import {silent} from "./friday"
import {snack} from './eddie'
import {greet} from './ghost'
import {speak as hail} from './thunder'
import {roar} from './gamma'
import {iron as rackHero} from './ironProfile'
import {equip as wearMark,equipped as currentMark} from './outfits'
import {jab} from "./maximum"
import {salute} from "./liberty"
import {command} from "./optic"
import {starkRadio} from './starkRadio'
import {openSkins,skinStep} from './skins'
import {wheel} from './relay'
import {hidePause,veilHUD} from './pad'
import {duty} from './duty'
import {closestStop} from './chart'
import {site,readSite} from "./realm"
import {finalTake,cut,duration} from './lastShot'
import {immune} from './durability'
import {tumble,reset} from './trauma'
import {garage} from "./garage"
import {holster} from './combat'
import {bank} from './geography'
import {dialogue,aimVoice} from './dialogue'
import {beats} from './delivery'
import {draw,overlay,tell} from './pad'
import {fightStep} from './combat'
import {ports} from './ports'
import {cast,LevelManager,worlds} from './catalog'
import {select} from './select'
import {dress,actor} from './actors'
import {act} from 'lib/avatar/acts'
import {sound,quietEffort} from './heroMix'
import {drop} from './gannoid'
let refreshed=-1
let pose=0,dorsal=null,fear=0,passed=false
const bell={name:'Ring pier bell',x:1.9,z:-33}
import {clearSelection} from './select'
export function respawn(p,stop){p.optic=null;p.voyage.hover=false;p.voyage.jet=0;p.armor=null;if(stop){let a=stop.at;if((freeWorld(a[0],a[1]))!==p.voyage.destination)stop=null}clearHunt(p);if(p.player===me)clearSelection();cut(p);reset(p);p.motion.move.x=p.motion.move.z=0;p.voyage.hit=0;p.at=stop?.at??worlds[(p.voyage.destination||1)-1].spawn;surfaceSwap(p,stop?.fromHero,p.voyage.hero);p.rotation.y=stop?.r??(p.at.space===22?.9:p.at.space===15?.32:0);p.reviveStop=null;p.motion.move.vy=0;for(let c of having('eye')){c.eye.look.tilt=0;c.eye.look.turn=p.rotation.y}p.voyage.hp=100;p.voyage.boss=0;p.deathClock=0}
const brodyLines=[
 // [subtle natural North Jersey and New York metro accent, understated, friendly] Morning. Everything quiet down here? ...Good, let’s keep it that way.
 "cdn/value.5ce2d68b3a14c78b0fb5c435355ba2d285d3fb07cd96d7bc1ca0398fc3eb37f2.mp3",
 // [subtle natural North Jersey and New York metro accent, understated, friendly] Hey, how’s it going? Everybody staying dry?
 "cdn/value.4f64b9b1eba79dd97a66c26057ce66d263cce19e042d229d54955d54b2838933.mp3",
 // [subtle natural North Jersey and New York metro accent, understated, relieved] Yeah—finally. Something goes right on this island.
 "cdn/value.9b7dae08136c5f817878edf1fa4e1f72267033689cac2caf877f506183c6bc9c.mp3",
 // [subtle natural North Jersey and New York metro accent, understated, triumphant] Hah! Look at that. I can do anything—I’m the Chief of Police.
 "cdn/value.2e3da0adc8e4dddb8e1cca025e448bf92954a1cd77bb26b354afcf6315c687e6.mp3",
 // [subtle natural North Jersey and New York metro accent, understated, alarmed] Are you out of your mind? Nobody’s going in that water.
 "cdn/value.855305c5b20ab201e9d6457a0a8e8ee686d0a7f5a75d2ac2129c5af4c1973814.mp3",
 // [subtle natural North Jersey and New York metro accent, understated, stern] Listen to me—the beach is closed. End of story.
 "cdn/value.656fcfa2c6b7b892f9cb34321169703c8c15b6b7b3046a88ea9fc645f167dc8e.mp3",
 // [subtle natural North Jersey and New York metro accent, understated, amused] Heh... unbelievable. I left New York for peace and quiet.
 "cdn/value.30c78b1244fcc928b35e0e6a2f868194c18ce6b3369431f5a46195380bdd7d8f.mp3",
 // [subtle natural North Jersey and New York metro accent, understated, dry humor] Heh. Yeah, sure. Why not? Just another day on Amity.
 "cdn/value.7572b58aa72f047d1c73899e96bc79f0cf27373a61c2787d59df530bc0493ed5.mp3",
 // [subtle natural North Jersey and New York metro accent, understated, nervous] [sharp exhale] Nope—too deep. I don’t do water. Back to dry land.
 "cdn/value.1f3d1f5d64646d9b6b0d98941752de5cfdfef116894518716febbb0098f6942b.mp3",
 // [subtle natural North Jersey and New York metro accent, understated, nervous] Okay, that’s far enough. Ugh, I hate this... come on, back to the sand.
 "cdn/value.6d9774ea25c67925a289a0becaa9d0d5a89df4188bc3d10c8e7dbdc49821cd1d.mp3",
]
let swimWarned=false, ashore=0
// Compare actual recordings: several reactions share the same first take.
function choose(p,a,b){
 const recentVoices=p.voiceHistory||(p.voiceHistory=new Map()),lastClip=p.lastSpokenClip
 if(!a||a===lastClip)return b
 if(!b||b===lastClip)return a
 return (recentVoices.get(a)||0)<=(recentVoices.get(b)||0)?a:b
}
function take(p,k){if(k===3&&!inNY(p))return brodyLines[7];return choose(p,brodyLines[2*k],brodyLines[2*k+1])}
let speech,curve,mouth,who,spokenAt=0
function hush(){speech?.stop(.04);if(who?.['avatar/mood']){const f=who['avatar/mood'];f.on=0;f.n[0]=0;f.n[2]=0;f.more[0]=0}if(mouth)destroy(mouth);mouth=who=speech=null}
function speak(p,line){
 if(cast[p.voyage.hero]?.isSpeaking===false||cast[p.voyage.hero]?.dialogue)return
 if(!line||line===p.lastSpokenClip)return
 quietEffort();
 (p.voiceHistory||(p.voiceHistory=new Map())).set(line,time.now);p.lastSpokenClip=line
 if(who)hush()
 who=actor(p)
 // A point in the performer's face, forward relative to their facing.
 mouth=spawn({portraitVoice:true,passable:true,at:[who,0,who.size.y*.399,-.105]})
 speech=dialogue(line,who,mouth,p.voyage.hero===1)
 curve=beats[line]||'0'.repeat(140);spokenAt=time.now
 if(!beats[line]){const current=speech;speech.onBeat=c=>{if(speech===current)curve=c}}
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
const variants=["cdn/value.5277ebb58705db47abeb07a6ca08b6c32c4ae9174c4eee74eb335d60bce0eb97.mp3", "cdn/value.26f8665b2ebec430cf69c32dd54bd514333190922de44a9d01e8f2baf50d5f48.mp3", "cdn/value.db4bde88dea06990ca071b2ce968dde9df9ab5a7ad310c2b8c96a767319ee895.mp3", "cdn/value.035616c5dab0a7ef17e359bd0eaadbc7d7ceb7ceb7e4736a8692f1154349fd12.mp3", "cdn/value.499564d5193a184a0ee82638bfcad990189c144c111ce993c554926fbe1e458c.mp3", "cdn/value.6c52e151d37ef90fb40352f3dfc5bcf06e431c1739d37ff731f12277a308c25c.mp3", "cdn/value.2f6bc57647bab1b885b6b3931ef296a0b77d22614e3452062ffc108bea4391d3.mp3", "cdn/value.730ef9774247ffd5468050a78d2e0124e963ffc8d2b63fe44665b3ca27a4092d.mp3", "cdn/value.aafe02ca9d4823933eae2137620472d10a6ec354bdf89eed8fee45a80617ca5d.mp3", "cdn/value.c3b35bedfb63143291284eb0f3614d7ecbf821414d27cf993ac158a689f3936f.mp3", "cdn/value.290a895b5a0e0df94f9cfae13d638da6a20922f6475a1de477da8afe5246ad8a.mp3", "cdn/value.3894473cb29d77399ad58917bfe1f18a407478df57f07c6252212a730ca277a7.mp3", "cdn/value.4d17ad601b00d5b7ac5679ec46775bc85e2401aba5ba7ffb75d63aa8bf33fe34.mp3", "cdn/value.25de02b9124fc4a5332787c4aa7d4bc22a4e59907f4f2740ad2d27e846168d77.mp3", "cdn/value.cdc4b0bd0f29006656f67b4f89ab50fea92a18c90f2a5ce93339a5951a8dbad2.mp3", "cdn/value.6aecbf6d5ea98a1540b4d47dfefb8180e217608289568fad103b74c195a8f8dd.mp3", "cdn/value.48bb34b39cfdfdb991cbd9b6f8e4bdb007584664155b2b035711189885291e93.mp3", "cdn/value.6c907d629c4e00e7fd29af09cf9db4a663cc8731180924d2052b8760d68b86fe.mp3", "cdn/value.9df7a2cf3af4c5f63a8bc3bbefc0ee3f8c049b21a08b03f2272204ac5984647a.mp3", "cdn/value.2a7318d30d43ad4a5d5a6cdeeb5f1714dca2995df1868302102d13472a606c77.mp3"]
function alternate(p,i,first){return choose(p,first,variants[i])}
import {peterSays,peterPose} from './parker'
import {emote} from './wings'
import {royal,quip} from './iron'
import {gesture} from './lunarLines'
import {shout} from './gridFight'
import {taunt} from './siege'
import {rasp} from './still'
import {hiss} from './spores'
function reaction(p,k){if(p.voyage.hero===46){Object.assign(p.peace??={},{sign:k,em:time.now+2});gestureLine(p,k);return}if(p.voyage.hero===43){Object.assign(p.diagram??={},{sign:k,em:time.now+2});return}if(p.voyage.hero===42){Object.assign(p.den??={},{sign:k,em:time.now+2});gestureLine(p,k);return}if(p.voyage.hero===41){Object.assign(p.lab??={},{sign:k,em:time.now+2.3});return}if([40,44,45].includes(p.voyage.hero)){Object.assign(p.ringState??={},{sign:k,em:time.now+2.4});gestureLine(p,k);return}if(p.voyage.hero===39){Object.assign(p.therapy??={},{sign:k,em:time.now+2.3});gestureLine(p,k);return}if(p.voyage.hero===38){Object.assign(p.germ??={},{sign:k,em:time.now+2.4});hiss([5,6,7,8][k],p);return}if(p.voyage.hero===37){Object.assign(p.clark??={},{sign:k,em:time.now+2.34});rasp([10,3,10,3][k],p);return}if(p.voyage.hero===36){Object.assign(p.mall??={},{sign:k,em:time.now+2.34,stareYaw:p.rotation.y});return}if(p.voyage.hero===34){Object.assign(p.crown??={},{sign:k,em:time.now+2.1});if(k===1)spawn({at:[p,0,.77,0],color:[.9,.16,80],'fx/emit':{glow:4,dust:9,lasts:.2},ends:time.now+.8});return}gestureLine(p,k);if(p.voyage.hero===35){Object.assign(p.scav??={},{sign:k,em:time.now+2.6});return}if(p.voyage.hero===33){Object.assign(p.lucha??={},{sign:k,em:time.now+2.5});return}if(p.voyage.hero===32){let j=p.dark??={};j.sign=k;j.em=time.now+2.4;return}if(p.voyage.hero===31){let j=p.solar??={};j.sign=k;j.em=time.now+2.4;return}if(p.voyage.hero===30){let j=p.polarity??={};j.sign=k;j.em=time.now+2.4;return}if(p.voyage.hero>=27){let j=p.mi6??={};j.g=k;j.em=time.now+2.2;return}if(p.voyage.hero===26){let j=p.rad??={};j.em=time.now+2;j.g=k;return}if(p.voyage.hero===25){let j=p.elasticState??={};j.em=time.now+2;j.g=k;return}if(p.voyage.hero===24){let j=p.parr??={};j.em=time.now+2.4;j.g=k;return}if(p.voyage.hero===23){let j=p.wish??={};j.gesture=k;j.em=time.now+2;return}if(p.voyage.hero===22){(p.alpha??={}).em=time.now+2;return}if(p.voyage.hero===21){(p.mog??={}).emEnd=time.now+2;return}if(p.voyage.hero===20){let j=p.feral??={};j.em=k;j.emEnd=time.now+2.45;if(k===0||k===1)j.blades=time.now+2.6;return}if(p.voyage.hero===19){let j=p.peak??={};j.em=k;j.emEnd=time.now+2.4;return}if(p.voyage.hero===18)return blockEmote(p,k);if(p.voyage.hero===17)return silent(p,k);if(p.voyage.hero===16)return snack(p,k);if(p.voyage.hero===15)return mock(p,k);if(p.voyage.hero===14)return greet(p,k);if(p.voyage.hero===13){hail(p,k);return}if(p.voyage.hero===12){roar(p,k);return}if(p.voyage.hero===11){taunt(p,k);return}if(p.voyage.hero===10){shout(p,k);return}p.applauseAt=time.now+2.65;if(p.voyage.hero===9){gesture(p,k);return}if(p.voyage.hero===8){jab(p,k);return}if(p.voyage.hero===7){salute(p,k,tell);return}if(p.voyage.hero===6){command(p,k,tell);return}if(p.voyage.hero===5){royal(p,k,tell);return}if(p.voyage.hero===4){quip(p,k,tell);return}if(p.voyage.hero===3){peterSays(p,k);return}if(p.voyage.hero===2){emote(p,k);return}p.idleBlock=time.now+4;act(actor(p),['hello','cheer','no','laugh'][k]);speak(p,p.voyage.hero?alternate(p,16+k,'cdn/value.15b6eb248dd91778d9ce2caed1f7d03c008b7b2f9cce905d125e6c5d809fa682.mp3'):take(p,k))}
import {startCase,investigate} from './firstLight'
import {startCove,cove} from "./cove"
import {pinsNear} from './crests'
export function roam(p,dt,n,photos){p.profileLive=cast[p.voyage.hero]?.dialogue!=null;playRoam(p,dt,n,photos);exert(p,dt,!!who);peterPose(p);const role=cast[p.voyage.hero];if(!role?.isSpeaking||role.dialogue)return;if(boardVoice(p)&&who)hush();starkRadio(p,dorsal);wander(p,!!who||[p.voyage.one,p.voyage.two,p.voyage.three,p.voyage.four].some(k=>k.pressed))}
import {unthread as detachWeb} from './aerial'
import {neighborhood} from './nyAtlas'
function playRoam(p,dt,n,photos){if(p.voyage.mode===6)return desk(p,n);if(wheel(p,n)){if(who)hush();if(p.relay)veilHUD(p);return}if(p.fittingRoom){if(p.fittingRoom.i>=28||p.fittingRoom.i===3)veilHUD(p);skinStep(p,dt,n);return}let v=p.voyage,a=p.at,m=v.mode;pinsNear(p,p.player===me&&m===3&&!p.inquiry&&v.inGame)
if(p.inquiry){let k=overlay(p,n),chapter=v.story,toMenu=k===2;if(k===3)k=2;if(k===8){hidePause();openSkins(p,v.hero);return}if(v.story===24||v.story===25)harborStory(p,dt,k);else if(v.story===23)disguise(p,dt,k);else if(v.story===22)polarStory(p,dt,k,toMenu);else if(v.story===21)sharkStory(p,dt,k,toMenu);else if(v.story===20)breakStory(p,dt,k,toMenu);else if(v.story===19)tideStory(p,dt,k,toMenu);else if(v.story===18)allyStory(p,dt,k,toMenu);else if(v.story===17)clubStory(p,dt,k,toMenu);else if(v.story===16)ironStory(p,dt,k,toMenu);else if(v.story===15)river(p,dt,k,toMenu);else if(v.story===14)ash(p,dt,k,toMenu);else if(v.story===13)festival(p,dt,k,toMenu);else if(v.story===12)watch(p,dt,k,toMenu);else if(v.story===11)round(p,dt,k,toMenu);else if(v.story===5)finale(p,dt,k);else if(v.story===4)hunt(p,dt,k);else if(v.story===3)nightWatch(p,dt,k);else if(v.story===2)cove(p,dt,k);else investigate(p,dt,k);if(p.nextCove){p.nextCove=false;v.story=2;v.singlePerspective=true;startCove(p);return}if(p.returnDesk){toMenu=true;p.returnDesk=false}if(!p.inquiry){hidePause();let r=p.storyHome;if(r){v.hero=r.hero;v.destination=r.dest;p.at=r.at;v.hp=r.hp;v.charge=r.charge;p.rotation.y=r.yaw;p.storyHome=null;p.motion.move.vy=0;p.caseCam=null;dress(p,v.hero)}if(toMenu)openStory(p,chapter)}else if(v.mode===3&&m===4)overlay(p,{});return}if(who&&(m!==3||!who.portraitBody))hush();if(who)talking();if(m===3&&cast[v.hero]?.isSpeaking&&!cast[v.hero].dialogue){visitor(p);if(a.x> -1500&&a.x<950&&v.hero<2)remarks(p)}if(m===3&&refreshed!==v.hero){dress(p,v.hero);refreshed=v.hero}let near=m===3&&!v.seat&&a.space!==15&&a.x>950?site(p,dt):null;if(m===3&&v.destination===1&&a.space===1&&!v.seat&&a.x<950)for(let stop of [bell,...ports])if(!(stop===bell&&v.boss>0)&&Math.hypot(stop.x-a.x,stop.z-a.z)<(stop===bell?5.6:3.8)){near=stop;break}
 let door=a.space===22?oxNear(p):neighborhood(p,m,tell);if(door)near=door;
 if(m===3&&!v.seat&&!p.deck&&v.destination===3){let X=a.x+3000,Z=a.z,Y=a.y;let gate=(name,x,y,z,r)=>({nyDoor:true,name,lift:[7,x-3000,y,z],r});
 if(Math.hypot(a.x+5213,Z-6004)<4&&Y<18)near={nyDoor:true,name:'Inspect  •  Ushabti',note:'CHAMBER OF THE ENNEAD   /   Ushabti   •   Vessels for imprisoned gods.'};if(Y<5&&Math.hypot(X+1410.35,Z+515.2)<5)near={nyDoor:true,name:'Inspect  •  Vision residence',note:'2800 Sherwood Drive   /   Wanda & Vision   •   Westview, NJ'}
 if(Y<5&&Math.hypot(X+1540,Z+134)<4)near={nyDoor:true,name:'Inspect  •  Steel hatch',note:'S.H.I.E.L.D.   /   ZOLA ARCHIVE     •     Underground access sealed'}
 if(Math.hypot(a.x+5970,Z-459,Y-38)<6)near={nyDoor:true,name:'Inspect  •  Overload Console',note:'SECTOR 16   /   Iron Will   •   Overload offline'};if(Math.abs(a.x+6476.45)<4.6&&Math.abs(Y-28.67)<2.7&&Math.abs(Z-738)<10.08){
 let dz=1.441;for(let bay of having('alloy','ny'))if(bay.baySkin&&Math.abs(bay.at.z-Z)<dz){dz=Math.abs(bay.at.z-Z);let skin=rackHero.skins.find(s=>s.id===bay.baySkin),can=v.hero===4&&currentMark(p,rackHero)!==skin;near={nyDoor:true,name:(can?'Equip':v.hero===4?'Wearing':'Inspect')+'  •  '+skin.name,wear:can?skin:null,note:skin.name+'   /   '+skin.firstAppearance}}
 }if(Y>140&&near?.nyDoor)near=null
 if(a.x< -7000){if(Math.hypot(a.x+9000,Z-137)<9&&Y<14)near={nyDoor:true,name:'Inspect  •  The sovereign',note:'DOOMSTADT   /   Victor von Doom   •   In bronze, eternal.'};if(Math.hypot(a.x+9000,Z+302)<8&&Y<111)near={nyDoor:true,name:'Inspect  •  Throne of Doom',note:'CASTLE DOOM   /   Seat of the sovereign of Latveria'}}
 if(a.space===7){if(Y<5&&Math.hypot(X+120,Z-562)<14)near=gate('Board Shuttle to Helicarrier',-130,781,805,-.56)
 if(Math.hypot(X+162,Z-745)<10&&Math.abs(Y-781)<3)near=gate('Elevator  •  Hangar Bay',-162,765.3,745,0)
 if(Math.hypot(X+162,Z-745)<10&&Math.abs(Y-765)<3)near=gate('Elevator  •  Flight Deck',-162,781,745,0)
 if(Math.hypot(X+130,Z-648)<11&&Math.abs(Y-765)<3)near={nyDoor:true,name:'Inspect containment cell',note:'S.H.I.E.L.D.   /   Reinforced glass   •   Cell unoccupied'} }
 if(a.space===6){near=null;if(Z> -521)near=gate('Elevator  •  Library',-17.38,1.88,-570,Math.PI);if(Y<19){p.at=[6,-3000,26,-536];p.motion.move.vy=0}}
 else if(Y<5&&Math.abs(Math.abs(X+14)-3.38)<1.69&&Math.abs(Z+572)<2.45)near={nyDoor:true,name:'Pull hidden volume  •  Cerebro',lift:[6,-3000,26,-519],r:0}
 else if(Math.abs(Math.abs(X)-6)<2.2&&Math.abs(Z+568)<2.3&&Y>5)near=Y<10?gate('Elevator  •  Tower',0,11.9,-568,Math.PI):gate('Elevator  •  Gallery',5.72,6.55,-567,Math.PI)
 if(Y<5&&Math.hypot(X,Z-17)<5)near=gate('Elevator  •  Penthouse',20.6,182.22,6,-Math.PI/2)
 if(Y>80&&Y<85&&Math.abs(X)<16&&Z>213&&Z<266)near=null; if(Y<4&&Math.hypot(X,Z-267)<4.4)near=gate('Elevator  •  Daily Bugle   /   22',0,81.49,221,Math.PI)
 if(Y>80&&Y<85&&Math.hypot(X,Z-219)<3.6)near=gate('Elevator  •  Street',0,1.25,269,Math.PI)
 if(Y>181&&Y<185&&X>18.5&&X<24&&Math.abs(Z-6)<2.4)near=gate('Elevator  •  Street',0,1.25,20,Math.PI)
 } if(m===3&&v.hp<=0){
  if(!p.deathClock){p.reviveStop=closestStop(p);p.deathClock=0;garage(p,dt,n);holster(p);fightStep(p,dt,{});draw(p,null,true);finalTake(p)}
  p.deathClock+=dt;tumble(p,dt);if(p.taken)devour(p,dt)
  if(p.deathClock>=(p.finalShot?.seconds??duration())&&(!p.fallState?.flying||p.deathClock>2.65)){respawn(p,p.reviveStop||closestStop(p));returned(p)}
  return
 }
 if(m===3&&p.fallState&&!v.seat&&tumble(p,dt)){holster(p);draw(p,null);p.shoulder=false;return}
 if(m===3&&(v.seat||p.deck)&&(n.pause||v.map.pressed)){v.mode=n.pause?4:5;return}
 if(m!==3)garage(p,dt,n);
 if(!v.inGame||m===3)p.castReturn=null
 else if(!p.castReturn&&(m===4||m===1||m===2)&&!p.at.parent){
  const a=p.at
  p.castReturn={fromHero:v.hero,at:[a.space,a.x,a.y,a.z],r:p.rotation.y,world:freeWorld(a.space,a.x)}
 }
 if(m===3&&garage(p,dt,n)){if(v.hero===22&&v.seat)wreck(p,dt,{},[],null,null);if(v.hero===21&&v.seat?.motorArt===44)brave(p,dt,{},[],null,null);hidePause();draw(p,null,true);holster(p);return}let f=draw(p,near),key=overlay(p,n),go=select(p,{...n,world:v.map.pressed},photos);if(a.space===15&&m===3){if(f.use)p.bondTouch=true;if(f.fire)p.bondShot=true;if(f.fight)p.bondPunch=true;}if(m<3){if(!v.inGame){if(dorsal){destroy(dorsal);dorsal=null}}if(go==='story'||go?.storyArchive){openStory(p,0,go?.storyArchive);return}if(go==='title'){v.mode=0;v.inGame=false;select(p,{},photos)}if(go==='deploy'){deployed(p);fightStep(p,dt,{});v.mode=3;v.inGame=true;v.cool=v.charge=0;dress(p,v.hero);respawn(p,p.castReturn?.world===v.destination?p.castReturn:v.hero===6&&v.destination===3?{at:cast[6].owl.arrival,r:0}:v.hero===4&&v.destination===3?{at:cast[4].owl.arrival,r:-1.57}:null);if(v.hero===8)tell('F • Katanas   /   Click • Dual pistols   /   Shift • Bodyslide   /   Q • Galactipool',5);else if(v.hero===7)tell('Hold Shift to guard • Tap to parry • Hold click for Power Throw • T to Assemble',6);else if(v.hero===4)tell("Double tap Space or Cross to hover   •   Forward + Shift or R1 to jet",5);else if((v.hero===3||v.hero===14||v.hero===16)||v.destination===1||v.destination===2)tell((v.hero===3||v.hero===14||v.hero===16)?(pointer.touch?'Jump, then hold SWING':v.padCheck.label?'Jump, then hold R1   /   Release and jump to launch':'Space, then hold right click   /   Release and jump to launch'):v.destination===2?'Artisans   •   Explore the valley':'Break crates to charge up. Ring the bell at the pier’s end.',5)}if(go==='resume'){v.destination=p.castReturn?.world??(freeWorld(p.at.space,p.at.x));v.mode=3};return}
 if(m!==3){if(key===7){hidePause();openSkins(p,v.hero);return}if(key===4){hidePause();openStory(p);return}if(key===5||key===6){if(key===6&&!(v.cleared&1))return;p.findCase=key===6?4:5;v.mode=3;overlay(p,{});v.mode=5;return}if(key===0){hidePause();v.mode=3;}if(key>0&&(LevelManager.canChange(p)||p.paddling&&key!==1)){v.mode=[3,1,2,0][key];if(key===3){v.inGame=false;v.destination=0;fightStep(p,dt,{});garage(p,dt,n);draw(p,null);overlay(p,{})}else v.destination=v.destination||1}return}
 if(f.ward){openSkins(p,v.hero);return}if(n.pause||f.pause){v.mode=4;return}if(v.map.pressed||f.map){v.mode=5;return}
 if(a.space===1&&Math.abs(a.x)<6&&a.z < -7 && !passed){passed=true;tell('Follow the planks to the bell',2.3)}
 v.hit=Math.max(0,v.hit-dt*2.6);if(a.space!==22&&a.space!==21&&a.x< -7000&&(a.y< (v.hero===17?-120:-6)||a.x< -11150||(a.z< -2470||a.z>7900))){p.at=[7,-9000,8,156];p.motion.move.vy=0;return}if(a.space===11&&(Math.abs(a.x)>1450||Math.abs(a.z)>760||a.y< -65)){respawn(p);return}if(a.space!==22&&a.space!==21&&a.space!==15&&a.space!==14&&a.space!==13&&a.space!==11&&a.space!==9&&a.x>= -7000&&(a.y< (v.hero===17?-120:-6)||(a.x< -1500?a.x> -1515||(a.z< -2470||a.z>7900):Math.abs(a.x-(a.x>950?1200:0))>630||Math.abs(a.z)>460))){respawn(p);tell(v.destination===5?"Back at Steve's World":v.destination===3?'Back in Midtown' :v.destination===2?'Back at Artisan Plaza':'Back at Amity Pier');return}
 if(v.hero===3)v.parkerHours+=dt/3600;if(v.hero===6)v.scottHours+=dt/3600;if(v.hero===5)v.doomHours+=dt/3600;if(v.hero===1)v.hours+=dt/3600
 const button=f.use||v.use.pressed;if(button&&near?.ox){oxUse(p,near,tell);return}if(button&&near?.wear){wearMark(p,rackHero,near.wear);sound('cdn/sfx-heavy-brass-latch-click.mp3',null,{rate:1.35});tell('HALL OF ARMOR   /   '+near.wear.name+'   •   Equipped',2);return}if(button&&near?.note){tell(near.note,5);sound('cdn/sfx-heavy-brass-latch-click.mp3');return}if(button&&near?.lift){detachWeb(p);p.at=near.lift;p.rotation.y=near.r;p.motion.move.x=p.motion.move.z=p.motion.move.vy=0;for(let c of having('eye')){c.eye.look.turn=near.r;c.eye.look.tilt=0}sound(near.name.startsWith('Elevator')?'cdn/sfx-modern-lift-ascending-ding-then-doors-glide-open.mp3':'cdn/sfx-short-sliding-metal-glass-door.mp3');return}if(button&&near?.nyDoor){tell(near.name+"   /   Interior not open yet",3);return}if(button&&near?.realm)readSite(p,near,tell);else if(button&&near){sound('cdn/sfx-heavy-brass-latch-click.mp3',[a.space,near.x,1.2,near.z]);if(near!==bell)tell(near.name+'   •   '+near.note)}
 let k=[n.up||v.one.pressed,n.right||v.two.pressed,(n.down&&!v.wheelPad.held)||p.wheelTap||v.three.pressed,n.left||v.four.pressed].findIndex(Boolean);if(f.gesture>=0)k=f.gesture;if(f.pose){k=p.emoteIndex||0;p.emoteIndex=(k+1)%4}if(k>=0)reaction(p,k)
 let wet=a.y< -1.06&&!inVault(p)||p.motion.move.swims;v.panic=wet&&!v.hero;fear=Math.max(0,fear-dt)
 if(!wet && !p.motion.move.airborne && a.y>-.45){ashore+=dt;if(ashore>.8)swimWarned=false}else ashore=0
 if(v.panic&&!swimWarned){
   swimWarned=true
   if(!p.motion.move.swims)act(actor(p),'0 shake head | 1.4 look down')
   if(!who&&fear<=0){speak(p,take(p,4));fear=60}
   tell('Deep water   /   Get Brody to shore')
 }
 if(a.space!==10&&a.space!==9&&a.x> -1500&&borderHunt(p,dt,wet))return
 let fishPoint=null;if(v.boss)for(let f of having("tackle","at"))if(f.tackle===1)fishPoint=[1,f.at.x,Math.max(.4,f.at.y),f.at.z];if(f.fight)p.effortTap=time.now;let was=v.boss,full=v.charge>=100;let actions={...f,holding:f.holding||v.trick.held,aim:p.shoulder,fire:(v.hero?v.fire.held:v.fire.pressed)||f.fire,reload:!v.umR.held&&v.reload.pressed||f.reload,fight:v.fight.pressed||f.fight,trick:v.hero!==46&&v.hero>=35&&v.dash.pressed||((v.hero===3||v.hero===14||v.hero===16||v.hero>=17&&v.hero<27)?v.spDodge.pressed:v.trick.pressed)||f.trick,ultimate:v.ultimate.pressed||v.umL.held&&v.umR.held&&full||f.ultimate,bell:button&&near===bell};if(a.space===21)crimeIntent(p,actions,full);fightStep(p,dt,actions);if(a.x<950&&was&&!v.boss){page.moment('Amity Harbor is clear',9,3);tell('HARBOR CLEAR   /   Ring again for a rematch');drop([1,0,1,-32],500,fishPoint)}if(a.x<950&&!was&&v.boss){page.moment('Something took the bait',2,6);tell('Keep firing   •   Jump the lunge!')}
 if(cast[v.hero]?.dialogue){if(p.enemyHitAt===time.now||a.space===1&&was>v.boss)landed(p)}
 else if(cast[v.hero]?.isSpeaking)chatter(p,p.enemyHitAt===time.now||a.space===1&&was>v.boss,!!who)
 if(full&&v.charge===0)page.moment(v.hero===46?'Project Butterfly':v.hero===45?'Space Artillery Construct':v.hero===44?'F-Sharp Symphony':v.hero===43?'Turret Fleet':v.hero===42?'Companion Cube Chute Glitch':v.hero===41?"The Infinite Fall Trap":v.hero===40?'Green Lantern Robo!':v.hero===39?'Async Retrieval':v.hero===38?'Pitfalls':v.hero===37?'Saturn Devouring':v.hero===36?'AMC Collapse':v.hero===35?'Buzz-Krieg!':v.hero===34?'Golden Gateway Annihilator':v.hero===33?'Anaconda Squeeze!':v.hero===32?"Infinite Prep Time":p.liberty?.team>time.now?'Avengers... Assemble.':v.hero===29?'Under the Table':v.hero===28?'Never Eat Red Snow':v.hero===27?'Shocking. Positively shocking.':v.hero===26?'Extreme Radburst':v.hero===25?'Runaway Train':v.hero===24?'Train Exercise':v.hero===23?'Brick by Brick':v.hero===22?'Snow Plow Takeover':v.hero===21?'Bright Light!':v.hero===20?'Hot Claws':v.hero===19?'Cooking a Cursed Skull':v.hero===18?'Firework Frenzy':v.hero===17?'Sleeping Bag Killer':v.hero===16?'Venom-Mobile':v.hero===15?'Disintegrative Pumpkin Bombs':v.hero===14?'Drum Solo':v.hero===13?'Odinforce Blessing':v.hero===12?'Gamma Lab Accident':v.hero===11?'Arc Reactor Explosion':v.hero===10?'Electrified Penalty':v.hero===9?'Khonshu Embodied':v.hero===8?'Galactipool':v.hero===7?'Flying-Wing Crash':v.hero===6?'Planet Splitting Force':v.hero===5?'Sentinel Command':v.hero===4?'Unibeam':(v.hero===3||v.hero===14||v.hero===16)?'Web Blossom':v.hero===2?'3 Powerup Gates':v.hero?'USS Indianapolis':'Smile, you son of a…',3,5);if(v.hp<=0){fightStep(p,dt,{});page.moment('Too close to the edge',4,2)}
}

const extras=["cdn/value.2c4530c93610b88802073367d0cb854be2b81c196ddd5baf02affad00150c2e1.mp3", "cdn/value.19e2879ae17586235638f399a488254169c2b1bc91e0039a76782c7ee49ee114.mp3", "cdn/value.a90612bbf895f7047a2e0a788f739f7c2877335e6e94e4083aa229a7a3c0d15d.mp3", "cdn/value.a57066be3fc19da1f036bd14f74144f0abdaccc3d5a40c432e3460a297fd4150.mp3", "cdn/value.bc565d09e006521d94392dd8bb55bf2cb6e36e347f77d2d35e030f557f3e79c2.mp3", "cdn/value.38cfcbdde8adcf84393b068f4bab6b1cbc1ea63ff36291a2cd2500d5a679ed07.mp3", "cdn/value.224b6a338235ce183cfd6cef8927674492b1b54289f30d7c474655ca6590e92e.mp3", "cdn/value.77d20c5bfe87a4cb47a376ca1a55ac001442306e5eeedc1efc66391eec1cc724.mp3", "cdn/value.a33e682623e52af0b40f575b143ec493cfc572c68b622855c26d8d251dc3d42b.mp3", "cdn/value.c2ec58192730590ef52337f2562eafe99271f80f07f0e42940f1216bf20e16ba.mp3", "cdn/value.0f6ba20f4398aac677d0fe7109f54bd16bb99ea66a5c8651896c910aded78e33.mp3", "cdn/value.1df90b8fa8782d4b6db946bb51b4c803628013640bbb391a5a9cba5b407d5e18.mp3"]
const heardExtra=[]
const aboard=['cdn/value.d32239fa4283a54b7293db17dd134c72f40b17a22016f967eb85130e32357746.mp3', 'cdn/value.da1b995ea9d5fd5bc1e0826c2e04f50b9f2c10408f0e335e87be87e31507bebe.mp3', 'cdn/value.7bff8382174a6088a758dbc4f21a28a43523a3f4c348f088fd2552550ba72d5b.mp3', 'cdn/value.06efd14672332836474d89bc14167503218a4dfa0db5cd5fc6a71fbbecd2969d.mp3']
function remarks(p){if(p.voyage.hero>=5)return;
 let ride=p.voyage.seat||p.deck?.boat,previous=p.lastBoard;p.lastBoard=ride
 if(ride?.traffic&&ride!==previous&&ride.motorArt!==undefined){p.nextCue=time.now+6;let id=p.voyage.hero*2+ride.motorArt;speak(p,alternate(p,12+id,aboard[id]));return}

 let v=p.voyage,now=time.now,old=p.cueState,wet=p.motion.move.swims||p.at.y< -1.06&&!inVault(p)
 let state=p.cueState={hero:v.hero,hp:v.hp,boss:v.boss,wet,fin:!!dorsal,load:p.loadingGun,tether:p.castTime,money:v.gannoidsBalance,deep:wet?(old?.deep||now):0,aim:p.shoulder}
 if(!old||old.hero!==v.hero||who||v.hp<=0||p.deck||v.seat||p.fallState||p.nextCue>now)return
 let event= v.hp<43&&old.hp>=43?1:v.boss&&!old.boss?4:state.fin&&!old.fin?0:!wet&&old.deep&&now-old.deep>2?3:v.hero?state.tether!=null&&state.tether!==old.tether?2:state.money>old.money?5:-1:state.load&&!old.load?2:state.money>old.money?5:-1
 if(event<0)return
 let i=event+6*v.hero;if(heardExtra[i]>now)return
 // The two line warnings describe a thrown tether, never an ordinary harpoon shot.
 if(i===8){
  heardExtra[i]=Infinity
  const seen=p.voiceHistory?.has(variants[8]);if(seen&&p.voiceHistory?.has(extras[8]))return
  p.nextCue=now+9;speak(p,seen?extras[8]:variants[8]);return
 }
 heardExtra[i]=now+49;p.nextCue=now+7;speak(p,alternate(p,i,extras[i]))
}
const visitorLines=[['cdn/value.ab157f8cba3c57251d1cb1b500cd574890523774b6d5003f9bf711044818eab4.mp3','cdn/value.3dbbbc356b3b7bd618f1ee2b58831983298988ed5bc4874202287f9de4acaf59.mp3'],['cdn/value.430adb6ef627906d97c8a8e34fd76903dead98b94bc500d828c41df51f7a14c8.mp3','cdn/value.7b3aca0a1a0a616d8669773b0f415c81ecb62f2c60b98c49ec6a2af37316f71c.mp3'],['cdn/value.b0daba68bc946dfde2b79c35bfb04a4233dbc78ac4115f72372dd8a76873ce01.mp3','cdn/value.c2a7580f9ec9c9c6b5558cbffb3fd184e6bcfce762fcecce80e64e1df6467c82.mp3']]
function visitor(p){if(p.voyage.hero>=18)return;let v=p.voyage,h=v.hero,key=v.destination*10+h;if(p.visiting!==key){p.visiting=key;p.travelCue=time.now+14+Math.random()*11;p.visitorVoice?.stop(.05)}
const place=v.seat?.at||p.deck?.boat?.at||p.at
if(!((v.destination===1&&place.space===1&&place.x> -1500)||(v.destination===2&&place.space===4)))return
if(h===3){
 if(time.now>=p.travelCue&&!v.seat&&v.hp>0&&!p.bark?.playing&&!p.showroom&&!p.fallState&&!v.fire.held&&!(p.spBusyUntil>time.now)){
 let sea=v.destination===1
 if(sea?dorsal||v.boss>0:!(p.valeCombat>time.now)){peterSays(p,sea?4:5);p.travelCue=Infinity}
 }return}
if(!(h===2?v.destination===1:h<2&&v.destination===2)||time.now<p.travelCue||v.boss||v.seat||p.fallState||v.hp<=0||p.showroom||p.valeCombat&&v.destination===2||who||p.bark?.playing||p.nextCue>time.now||v.fire.held)return
let first=0;if(h===1&&p.at.z>35)first=1;if(h===0&&p.at.z>14)first=1;if(h===2&&p.at.z>-14)first=1
let prev=p.travelLast||(p.travelLast={});if(prev[h]===first)first=1-first;prev[h]=first;p.travelCue=time.now+107+Math.random()*65;p.nextCue=time.now+8
let line=visitorLines[h][first];if(h===2)p.bark=p.visitorVoice=sound(line,p,{group:'voice',rate:delivery(2)});else speak(p,line)}

function clearHunt(p){if(dorsal)destroy(dorsal);dorsal=null;p.taken=false;p.pullUnder=0}
function borderHunt(p,dt,wet){
 let a=p.at,v=p.voyage,d=a.space===1&&wet&&!p.deck&&!v.seat?-bank(a.x,a.z):0
 if(d<48||immune(p)){if(dorsal)clearHunt(p);return false}
 if(!dorsal){
  dorsal=spawn({white:{},at:[1,a.x,-1.76,a.z-8],rotation:[0,0,0],size:[8,8,8],passable:true})
  dorsal.stalk=0;dorsal.heading=mainCamera.rotation.y+.68
  tell('FIN SIGHTED   /   Return to shore');sound('cdn/sfx-startled-heavy-sea-splash.mp3',null,{gain:.85})
 }
 let o=dorsal;if(!o.white)return false
 if(!Number.isFinite(o.heading))o.heading=mainCamera.rotation.y+.68
 let t=o.stalk=(o.stalk||0)+dt
 if(!o.strike&&d>=54&&t>.7&&!me.god){o.strike=.001;sound('cdn/sfx-huge-ocean-splash.mp3',null,{gain:.62,rate:1.18})}
 if(o.strike)o.strike+=dt
 let u=Math.min(1,(o.strike||0)/.88),r=o.heading+=dt*(1-u)*.68,dist=8-5.22*u*u
 o.rotation.y=r;o.rotation.x=-.19*u;o.at=[1,a.x-dist*Math.sin(r),-1.86+.18*u,a.z-dist*Math.cos(r)]
 o.white.beat+=dt*(5+8*u);o.white.turn=.8*(1-u);o.white.bite=.14+.9*Math.sin(u*2.1);o.white.rush=u
 if(u<1)return false
 p.taken=true;p.reason='TAKEN BY THE GREAT WHITE';v.hp=0;v.hit=1;p.impactTime=time.now
 sound('cdn/sfx-startled-heavy-sea-splash.mp3',null,{gain:1.2,rate:.72});page.moment('Past the last buoy',4,2);return true
}
function devour(p,dt){let t=p.deathClock;p.pullUnder=Math.min(5,t*3.8);if(!dorsal)return
 let o=dorsal,r=o.heading,u=Math.min(1,t*1.4),dist=2.78-2.5*u
 o.at=[1,p.at.x-dist*Math.sin(r),-1.68-3*u*u,p.at.z-dist*Math.cos(r)];o.rotation.x=-.19+.66*u;o.white.bite=.91*Math.max(0,1-t*5);o.white.beat+=dt*10
}

import {mock} from './osborn'

import {brave} from './threeRules'

import {openStory,desk} from './storyDesk'
LevelManager.routes.set('world_slice',(p,l)=>{
 let v=p.voyage,a=p.at;if(l.sourcePlaySpaceId!==1)return false
 p.storyHome=v.inGame?{hero:v.hero,dest:v.destination,at:[a.space,a.x,a.y,a.z],yaw:p.rotation.y,hp:v.hp||100,charge:v.charge}:null
 hush();holster(p);detachWeb(p);v.seat=null;v.boss=0;v.hover=false;v.jet=0;v.inGame=true;v.story=l.chapterNumber;v.singlePerspective=true;v.destination=1;v.hero=0;v.charge=0;dress(p,0);v.mode=4;draw(p,null);hidePause();if(v.story===1)startCase(p);else if(v.story===5)castOff(p);else if(v.story===4)launchHunt(p);else if(v.story===3)startAurora(p);else startCove(p);return true
})

LevelManager.routes.set('jaws_lbo_01_first_light',LevelManager.routes.get('world_slice'))

LevelManager.routes.set('jaws_lbo_02_boy_and_blood',LevelManager.routes.get('world_slice'))

import {aboard as startAurora,nightWatch} from './nightWatch'
LevelManager.routes.set('jaws_lbo_03_teeth_in_the_hull',LevelManager.routes.get('world_slice'))

import {launchHunt,hunt} from './hunt'
LevelManager.routes.set('jaws_lbo_04_break_the_radio',LevelManager.routes.get('world_slice'))

import {castOff,finale} from './oneShot'
LevelManager.routes.set('jaws_lbo_05_one_shot',LevelManager.routes.get('world_slice'))

import {round,cageStart} from './threeMinutes'
LevelManager.routes.set('spiderman_2002_ch1_wrestler_and_thief',p=>{let v=p.voyage,a=p.at;p.storyHome=v.inGame?{hero:v.hero,dest:v.destination,at:[a.space,a.x,a.y,a.z],yaw:p.rotation.y,hp:v.hp||100,charge:v.charge}:{hero:3,dest:3,at:worlds[2].spawn,yaw:0,hp:100,charge:0};hush();holster(p);detachWeb(p);v.seat=null;v.hover=false;v.jet=v.boss=0;v.inGame=true;v.story=11;v.singlePerspective=true;v.destination=v.hero=3;v.mode=4;draw(p,null);hidePause();cageStart(p);return true})

import {watch,startWatch} from './watch'
LevelManager.routes.set('spiderman_2002_ch2_neighborhood_watch',p=>{let v=p.voyage,a=p.at;p.storyHome=v.inGame?{hero:v.hero,dest:v.destination,at:[a.space,a.x,a.y,a.z],yaw:p.rotation.y,hp:v.hp||100,charge:v.charge}:{hero:3,dest:3,at:worlds[2].spawn,yaw:0,hp:100,charge:0};hush();holster(p);detachWeb(p);v.seat=null;v.hover=false;v.jet=v.boss=0;v.inGame=true;v.story=12;v.singlePerspective=true;v.destination=v.hero=3;v.mode=4;draw(p,null);hidePause();startWatch(p);return true})

import {festival,festivalStart} from './festival'
LevelManager.routes.set('spiderman_2002_ch3_panic_at_the_festival',p=>{let v=p.voyage,a=p.at;p.storyHome=v.inGame?{hero:v.hero,dest:v.destination,at:[a.space,a.x,a.y,a.z],yaw:p.rotation.y,hp:v.hp||100,charge:v.charge}:{hero:3,dest:3,at:worlds[2].spawn,yaw:0,hp:100,charge:0};hush();holster(p);detachWeb(p);v.seat=null;v.hover=false;v.jet=v.boss=0;v.inGame=true;v.story=13;v.singlePerspective=true;v.destination=v.hero=3;v.mode=4;draw(p,null);hidePause();festivalStart(p);return true})

import {ash,ashStart} from './ash'
LevelManager.routes.set('spiderman_2002_ch4_goblins_ultimatum',p=>{let v=p.voyage,a=p.at;p.storyHome=v.inGame?{hero:v.hero,dest:v.destination,at:[a.space,a.x,a.y,a.z],yaw:p.rotation.y,hp:v.hp||100,charge:v.charge}:{hero:3,dest:3,at:worlds[2].spawn,yaw:0,hp:100,charge:0};hush();holster(p);detachWeb(p);v.seat=null;v.hover=false;v.jet=v.boss=0;v.inGame=true;v.story=14;v.singlePerspective=true;v.destination=v.hero=3;v.mode=4;draw(p,null);hidePause();ashStart(p);return true})

import {river,riverStart} from './river'
LevelManager.routes.set('spiderman_2002_ch5_final_choice_on_the_bridge',p=>{let v=p.voyage,a=p.at;p.storyHome=v.inGame?{hero:v.hero,dest:v.destination,at:[a.space,a.x,a.y,a.z],yaw:p.rotation.y,hp:v.hp||100,charge:v.charge}:{hero:3,dest:3,at:worlds[2].spawn,yaw:0,hp:100,charge:0};hush();holster(p);detachWeb(p);v.seat=null;v.hover=false;v.jet=v.boss=0;v.inGame=true;v.story=15;v.singlePerspective=true;v.destination=v.hero=3;v.mode=4;draw(p,null);hidePause();riverStart(p);return true})

import {beginIron,ironStory} from './gesell'
LevelManager.routes.set('xmen_fc_ch1_revenge_is_magnetic',p=>{let v=p.voyage,a=p.at;p.storyHome=v.inGame?{hero:v.hero,dest:v.destination,at:[a.space,a.x,a.y,a.z],yaw:p.rotation.y,hp:v.hp||100,charge:v.charge}:{hero:30,dest:3,at:worlds[2].spawn,yaw:0,hp:100,charge:0};hush();holster(p);detachWeb(p);v.seat=null;v.hover=false;v.jet=v.boss=0;v.inGame=true;v.story=16;v.singlePerspective=true;v.destination=3;v.hero=30;hidePause();beginIron(p);return true})
import {beginClub,clubStory} from './club'
LevelManager.routes.set('xmen_fc_ch2_a_new_weapon',p=>{let v=p.voyage,a=p.at;p.storyHome=v.inGame?{hero:v.hero,dest:v.destination,at:[a.space,a.x,a.y,a.z],yaw:p.rotation.y,hp:v.hp||100,charge:v.charge}:{hero:30,dest:3,at:worlds[2].spawn,yaw:0,hp:100,charge:0};hush();holster(p);detachWeb(p);v.seat=null;v.hover=false;v.jet=v.boss=0;v.inGame=true;v.story=17;v.singlePerspective=true;v.destination=3;v.hero=30;hidePause();beginClub(p);return true})
import {beginAllies,allyStory} from './allies'
LevelManager.routes.set('xmen_fc_ch3_unlikely_allies',p=>{let v=p.voyage,a=p.at;p.storyHome=v.inGame?{hero:v.hero,dest:v.destination,at:[a.space,a.x,a.y,a.z],yaw:p.rotation.y,hp:v.hp||100,charge:v.charge}:{hero:30,dest:3,at:worlds[2].spawn,yaw:0,hp:100,charge:0};hush();holster(p);detachWeb(p);v.seat=null;v.hover=false;v.jet=v.boss=0;v.inGame=true;v.story=18;v.singlePerspective=true;v.destination=3;v.hero=30;hidePause();beginAllies(p);return true})

import {beginTide,tideStory} from './tide'
LevelManager.routes.set('xmen_fc_ch4_magneto_unleashed',p=>{let v=p.voyage,a=p.at;p.storyHome=v.inGame?{hero:v.hero,dest:v.destination,at:[a.space,a.x,a.y,a.z],yaw:p.rotation.y,hp:v.hp||100,charge:v.charge}:{hero:30,dest:3,at:worlds[2].spawn,yaw:0,hp:100,charge:0};hush();holster(p);detachWeb(p);v.seat=null;v.hover=false;v.jet=v.boss=0;v.inGame=true;v.story=19;v.singlePerspective=true;v.destination=3;v.hero=30;hidePause();beginTide(p);return true})

import {beginBreak,breakStory} from './divide'
import {beginShark,sharkStory} from './shark66'
LevelManager.routes.set('batman_1966_lbo_1_shark_attack',p=>{let v=p.voyage,a=p.at;p.storyHome=v.inGame?{hero:v.hero,dest:v.destination,at:[a.space,a.x,a.y,a.z],yaw:p.rotation.y,hp:v.hp||100,charge:v.charge}:{hero:32,dest:10,at:worlds[9].spawn,yaw:0,hp:100,charge:0};hush();holster(p);detachWeb(p);v.seat=null;v.hover=false;v.jet=v.boss=0;v.inGame=true;v.story=21;v.singlePerspective=true;v.destination=10;v.hero=32;hidePause();beginShark(p);return true})
LevelManager.routes.set('xmen_fc_ch5_the_break',p=>{let v=p.voyage,a=p.at;p.storyHome=v.inGame?{hero:v.hero,dest:v.destination,at:[a.space,a.x,a.y,a.z],yaw:p.rotation.y,hp:v.hp||100,charge:v.charge}:{hero:30,dest:3,at:worlds[2].spawn,yaw:0,hp:100,charge:0};hush();holster(p);detachWeb(p);v.seat=null;v.hover=false;v.jet=v.boss=0;v.inGame=true;v.story=20;v.singlePerspective=true;v.destination=3;v.hero=30;hidePause();beginBreak(p);return true})

function inVault(p){let a=p.at;return a.space===21&&Math.abs(a.x+780)<48&&Math.abs(a.z+700)<42}

import {beginPolar,polarStory} from './polar'
LevelManager.routes.set('batman_1966_lbo_2_holy_hologram',p=>{let v=p.voyage,a=p.at;p.storyHome=v.inGame?{hero:v.hero,dest:v.destination,at:[a.space,a.x,a.y,a.z],yaw:p.rotation.y,hp:v.hp||100,charge:v.charge}:{hero:32,dest:10,at:worlds[9].spawn,yaw:0,hp:100,charge:0};hush();holster(p);detachWeb(p);v.seat=null;v.hover=false;v.jet=v.boss=0;v.inGame=true;v.story=22;v.singlePerspective=true;v.destination=10;v.hero=32;hidePause();beginPolar(p);return true})

import {beginDisguise,disguise} from './disguise'
LevelManager.routes.set('batman_1966_lbo_3_fiendish_disguise',p=>{let v=p.voyage,a=p.at;p.storyHome=v.inGame?{hero:v.hero,dest:v.destination,at:[a.space,a.x,a.y,a.z],yaw:p.rotation.y,hp:v.hp||100,charge:v.charge}:{hero:32,dest:10,at:worlds[9].spawn,yaw:0,hp:100,charge:0};hush();holster(p);detachWeb(p);v.seat=null;v.hover=false;v.jet=v.boss=0;v.inGame=true;v.story=23;v.singlePerspective=true;v.destination=10;v.hero=32;hidePause();beginDisguise(p);return true})

import {beginHarbor,harborStory} from './harborFinal'
LevelManager.routes.set('batman_1966_lbo_4_bomb_run',p=>{let v=p.voyage,a=p.at;p.storyHome=v.inGame?{hero:v.hero,dest:v.destination,at:[a.space,a.x,a.y,a.z],yaw:p.rotation.y,hp:v.hp||100,charge:v.charge}:{hero:32,dest:10,at:worlds[9].spawn,yaw:0,hp:100,charge:0};hush();holster(p);detachWeb(p);v.seat=null;v.hover=false;v.jet=v.boss=0;v.inGame=true;v.story=24;v.singlePerspective=true;v.destination=10;v.hero=32;hidePause();beginHarbor(p,24);return true})
LevelManager.routes.set('batman_1966_lbo_5_submarine_showdown',p=>{let v=p.voyage,a=p.at;p.storyHome=v.inGame?{hero:v.hero,dest:v.destination,at:[a.space,a.x,a.y,a.z],yaw:p.rotation.y,hp:v.hp||100,charge:v.charge}:{hero:32,dest:10,at:worlds[9].spawn,yaw:0,hp:100,charge:0};hush();holster(p);detachWeb(p);v.seat=null;v.hover=false;v.jet=v.boss=0;v.inGame=true;v.story=25;v.singlePerspective=true;v.destination=10;v.hero=32;hidePause();beginHarbor(p,25);return true})
