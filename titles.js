import {present,approach,leaveGlass} from './handoff'
import {preferences} from './speechSettings'
import {touchFX,focusFX,enter,wheelFX} from './kinetic'
import {cue,pickTone} from './menuTone'
import {capKey,hint,heading} from './chrome'
import {insideWestview} from './hexField'
const newlyweds='cdn/wandavision-a-newlywed-couple-song-nkz04lyl.mp3'
import {collider,channels} from './wiki'
import {ignite,surge} from './arrival'
import {sound} from './heroMix'
const center='display:flex;align-items:center;justify-content:center;'
let coreOverlay=null,retired=false
// Retire detached controls left on screens already open during the title redesign.
let cleanTitleButtons=true
function clearOldControls(){
 for(const item of having('press','style','text')){
  const css=item.style
  if((css.includes('bottom:14%')&&css.includes('#8ff9ff'))||(item.text==='⚙'&&css.startsWith('position:absolute; bottom:calc(16px + env(safe-area-inset-bottom))')))destroy(item)
 }
 cleanTitleButtons=false
}
function makeTitle(){
 const stamp=(text,style)=>spawn({text,style}),micro='position:absolute;font:600 clamp(9px,1.62vmin,15px) Arial;letter-spacing:.11em;color:#a3b9cc;',left='left:calc(3vw + env(safe-area-inset-left));',right='right:calc(3vw + env(safe-area-inset-right));',top='top:calc(4vh + env(safe-area-inset-top));',bottom='bottom:calc(2vh + env(safe-area-inset-bottom));'
 const gear=spawn({press:{},text:pointer.touch?'⚙   SETTINGS':'[ OPTIONS / ESC ]    SETTINGS',style:micro+left+bottom+'height:42px;display:flex;align-items:center;cursor:pointer;&:hover{color:white}'})
 const prompt=spawn({press:{},style:`position:absolute;left:50%;top:86%;transform:translate(-50%,-50%);${center}gap:.54em;padding:1.2em 2.6em;white-space:nowrap;font:800 clamp(15px,3vmin,32px) Arial;letter-spacing:.06em;color:#fff;background:radial-gradient(ellipse,#448acf44,transparent 68%);animation:collidePulse 2.4s infinite;cursor:pointer;@keyframes collidePulse{50%{text-shadow:0 0 15px #7deaff;opacity:.69}}&:hover{color:#b2ffff}`,children:[...(pointer.touch?[stamp('TAP TO COLLIDE','')]:[stamp('PRESS',''),stamp('×',center+'border:1.5px solid;border-radius:50%;width:1.1em;height:1.1em;font-size:1.26em;'),stamp('/','color:#8e9da8'),stamp('ENTER ↵','border:1px solid;border-radius:4px;padding:.2em .42em;font-size:.78em'),stamp('TO COLLIDE','')])]})
 const root=spawn({style:'display:none',children:[stamp('v1.04.22  //  SYSTEMS NOMINAL',micro+top+right+'@media(max-width:500px){display:none}'),gear,prompt]})
 return {root,prompt,gear}}
let started=0,wasTouch=false,cleanupGear=0
export function title(p,dt,n){let v=p.voyage,yes=v.mode===0&&!v.inGame;if(!yes){if(coreOverlay)destroy(coreOverlay.root);coreOverlay=null;started=0;return}
 if(cleanupGear++<6)for(let b of having("style","text"))if(b.text==="⚙"&&b.style.includes("#fff1cd"))destroy(b);if(!retired){retired=true;for(let b of having("style","text"))if(b.text==="⚙"&&b.style.includes("#fff1cd"))destroy(b);for(let b of having('style','children')){if(Array.from(b.children).some(o=>o?.style?.includes('ellipse at 22% 43%')||o?.style?.includes('animation:collidePulse')))destroy(b)}coreOverlay=null}
 if(coreOverlay&&(wasTouch!==pointer.touch||coreOverlay.root.children.length!==3||!coreOverlay.cleanEdge)){destroy(coreOverlay.root);coreOverlay=null}wasTouch=pointer.touch; if(!coreOverlay){for(let b of having('style')){let s=b.style;if(s.includes('ellipse at 22% 43%')||s.includes('top:15%;width:86%')||s.includes('ellipse,#448acf44')||s.includes('left:7%;bottom:11%')||s.includes('width:3.15em')||s.includes('transform:scaleX(.86);color:')||s.includes('border-left:1.3em solid #ee482c'))destroy(b)}coreOverlay=makeTitle();coreOverlay.cleanEdge=true};const {root,prompt,gear}=coreOverlay;root.style=`position:absolute;inset:0;z-index:25;background:linear-gradient(to bottom,#030610 0px,#030610 6px,rgba(3,6,16,0) 3.5vh);opacity:${1-Math.min(1,surge*3)};`;if(surge>.87&&surge<1.21)approach((surge-.87)/.30);started+=dt
 if(!surge&&preferences(v,n,gear.press.pressed||v.settings.pressed||n.pause))return
 if(!surge&&started>.08&&(n.ok||prompt.press.pressed)){ignite()}
 if(surge>1.19)v.mode=2}
let birdsAt=0,fallBed,birdCall
function valleySounds(p,active){
 const a=p.voyage.seat?.at||p.at
 const amount=active?Math.max(0,1-Math.hypot(a.x-1238,a.z+30)/18):0
 if(amount>0){
 if(!fallBed)fallBed=sound('cdn/sfx-light-splashing-brook-water-trickling-over-stones-loop.mp3',[4,1238,3,-30],{loop:true,gain:.01,group:'sfx'})
 fallBed.gain=.38*amount
 }else if(fallBed){fallBed.stop(.18);fallBed=null}
 if(!active){birdCall?.stop(.12);birdCall=null;birdsAt=0;return}
 if(!birdsAt)birdsAt=time.now+7
 if(time.now>birdsAt){birdsAt=time.now+14+Math.random()*17
 birdCall=sound('cdn/sfx-two-brief-bright-finch-chirps-isolated.mp3',[4,a.x+Math.random()*10-5,a.y+4,a.z-4],{gain:.15,rate:.9+Math.random()*.25,loop:false})}
}
const gremlinsScore='cdn/music-late-for-work-jerry-goldsmith-fsojviqo.mp3'
const lakeScore='cdn/music-friday-the-thirteenth-waiting-lobby-v5isn8s1.mp3'
const malibuDrive='cdn/music-driving-with-the-top-down-umyn71n4.mp3'
let coastMix=-1
const betrayed='cdn/music-betrayed-avengers-doomsday-soundtrack-i0rjvihv.mp3'
let blendWest=-1,scoreTick=-1,tracks=[],last='';export function soundtrack(v,p){let playing=v.destination!==4&&v.inGame&&v.mode>=3&&v.mode!==7,place=v.seat?.at||p.deck?.boat?.at||p.at,here=place.x>950
const piano='cdn/music-haggstrom-peaceful-piano-lgwc09h2.mp3'
let state=v.mode===2||p.lboScore?'orrery':place.space===21||place.space===15||place.space===14||place.space===13?'off':v.inGame&&place.space===11?'gremlins':v.inGame&&place.space===10?'overworld':v.destination===4&&v.inGame&&place.space===9?'crystalLake':v.story?'off':!playing?'score':here?'garden':insideWestview(place)?'westview':place.space===7||place.space===6||place.space===1&&place.x< -1500?'marvel_new_york':v.boss>0?'attackShore':'amityLoop'
valleySounds(p,state==='garden'&&v.mode===3)
// Stop any old world loop left by a live edit, including a detached music handle.
for(let o of having('sound/loop')){let l=o.sound.loop,n=l.name,owner=n===gremlinsScore?'gremlins':n===piano?'overworld':n===lakeScore?'crystalLake':n===malibuDrive||n===betrayed?'marvel_new_york':n===newlyweds?'westview':n.includes('hub-base-track-quiet-npbk0hzg')?'marvel_new_york':n.includes('551eaba38102')?'amityLoop':n.includes('tense-maritime')?'attackShore':n.includes('majestic-dimensional')?'score':n.includes('artisans-home')||n.includes('medieval-fantasy-battle-drums')?'garden':null
let motor=n.includes('engine-idl')||n.includes('engine-idle');let orphan=motor&&(!l.of?.at||l.of!==v.seat&&(!l.of.traffic||l.of.stolen||!l.of.engine))
let stale=n.includes('medieval-fantasy-battle-drums')||orphan||n.includes('shimmering-magic-hum')||state==='score'&&n.startsWith('cdn/')&&owner!=='score'||state!=='garden'&&n.includes('gentle-waterfall')||state==='garden'&&(n.includes('engine-')||n.includes('summer-breeze-pine')||n.includes('gentle-waterfall'))||!v.story&&(n.includes('panicked-beach')||n.includes('chrissies-death')||n.includes('main-title-beach')||n.includes('detective-noir'))
if(state!=='orrery'&&(stale||owner&&owner!==state)){l.gain=0;destroy(o)}}
function balance(){
 let u=place.space===7?Math.min(1,Math.max(0,(-place.x-5080)/2540)):0,target=u*u*(3-2*u)
 let dt=Math.min(.1,Math.max(0,time.now-scoreTick));scoreTick=time.now
 if(blendWest<0)blendWest=target
 else blendWest+=Math.max(-dt*.32,Math.min(dt*.32,target-blendWest))
 const coastTarget=place.space===7?Math.max(0,Math.min(1,(-place.x-5490)/180,(place.x+7010)/120,(place.z-80)/160,(1430-place.z)/250)):0
 coastMix=coastMix<0?coastTarget:coastMix+Math.max(-dt*.65,Math.min(dt*.65,coastTarget-coastMix))
 if(coastMix>0&&tracks.length===2)tracks.push(sound(malibuDrive,null,{loop:true,gain:0,group:'music'}))
 const inland=Math.cos(coastMix*Math.PI/2)*(1-(p.yardMix||0))
 tracks[0].gain=.34*Math.cos(blendWest*Math.PI/2)*inland;tracks[1].gain=.29*Math.sin(blendWest*Math.PI/2)*inland
 if(tracks[2]){let level=.85;for(let c of having("eye")){if(c.eye.malibuMusic.max>0)level=c.eye.malibuMusic.value}tracks[2].gain=level*Math.sin(coastMix*Math.PI/2);if(coastMix===0)tracks.pop().stop(0)}
}
if(last===state){if(state==='crystalLake'&&tracks[0])tracks[0].gain=.42;if(state==='marvel_new_york'){if(tracks.length>=2&&tracks.every(t=>t.playing!==false)){balance();return}}else if(state==='orrery'||state==='off'||tracks.length===1&&tracks[0].playing!==false)return}
coastMix=-1;blendWest=-1;let previous=last;last=state;for(let s of tracks){s.gain=0;s.stop(0)};tracks=[];function add(name,gain,group,where=null){tracks.push(sound(name,where,{loop:true,gain,group}))}if(state==='score'){add('cdn/music-majestic-dimensional-odyssey-slow-orchestral-synth-strings-brass-arpeggios-sweeping-title-theme-loop.mp3',.47,'music')}else{
 if(state==='garden'){add('cdn/music-artisans-home-whimsical-marimba-kmg2kr7w.mp3',.48,'music')}
 if(state==='gremlins')add(gremlinsScore,.29,'music')
 if(state==='crystalLake')add(lakeScore,.42,'music')
 if(state==='westview')add(newlyweds,.36,'music')
 if(state==='marvel_new_york'){add('cdn/hub-base-track-quiet-npbk0hzg.mp3',0,'music');add(betrayed,0,'music');balance()}
 if(state==='overworld')add(piano,.42,'music')
 if(state==='amityLoop')add('cdn/value.551eaba38102cdf7b8b33bb1c1118018ee864c4a4d97deb022b62bc5da7558af.mp3',.38,'music')
 if(state==='attackShore')add('cdn/music-tense-maritime-thriller-urgent-orchestral-low-strings-staccato-dark-horns-percussion-loop.mp3',.56,'music')}}
