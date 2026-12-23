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
let titleView=null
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
const stamp=(text,style)=>spawn({text,style})
const emblem=spawn({style:'position:absolute;left:7%;top:15%;width:86%;pointer-events:none;color:#fff0cd;',children:[stamp('G A N N O N ’ S','font:900 min(4.7vw,4vh) Arial;letter-spacing:.15em;border-left:1.3em solid #ee482c;padding-left:.7em;margin-bottom:3vh;'),...['WORLD','COLLIDER'].map((text,i)=>stamp(text,enter(2+i*3,-1)+`;font:1000 min(${i?17:22}vw,${i?20:25}vh)/.87 Arial;letter-spacing:-.04em;transform-origin:left;transform:scaleX(.86);color:${i?'#ff5134':'#fff1ce'};text-shadow:0 .035em #101821,.025em .055em #101821,.045em .075em #de9f4a;`))]})
const prompt=spawn({press:{},text:'',style:`position:absolute;left:7%;bottom:11%;background:#fff0ce;border-left:14px solid #ed482c;padding:1em 1.6em;font:900 clamp(14px,2.6vmin,27px) Arial;letter-spacing:.07em;color:#101c27;animation:breathe 3s ease-in-out infinite;@keyframes breathe{0%,100%{box-shadow:5px 5px #e34527}50%{box-shadow:5px 5px #e34527,0 0 32px #ffc88899;transform:scale(1.026)}}&:hover{background:#ffc36a}`})
const gear=spawn({press:{},style:`position:absolute;right:calc(6% + env(safe-area-inset-right));bottom:11%;display:flex;align-items:center;justify-content:center;gap:.22em;font-size:clamp(14px,2.6vmin,27px);height:3.15em;width:3.15em;border:2px solid #fff0cd;background:#10202b;border-radius:.6em;cursor:pointer;&:hover{background:#bc3826}`,children:[stamp('⚙',touchFX+';color:#fff1cd;font: bold 1.85em Arial;')]})
const root=spawn({children:[stamp('','position:absolute;inset:0;background:radial-gradient(ellipse at 22% 43%,#071019ce,transparent 65%),linear-gradient(90deg,#08141df2,transparent 86%),linear-gradient(transparent 70%,#071520);'),spawn({style:'position:absolute;inset:0;pointer-events:none;',children:[heading("TITLE")]}),emblem,prompt,gear,spawn({style:'position:absolute;inset:0;pointer-events:none;',children:[channels(),collider()]})],style:'display:none'})
return {root,prompt,gear}}
let started=0
export function title(p,dt,n){let v=p.voyage,yes=v.mode===0&&!v.inGame;if(!yes&&cleanTitleButtons)clearOldControls();if(!titleView){if(!yes)return;titleView=makeTitle()}const {root,prompt,gear}=titleView;root.style=yes?`position:absolute;inset:0;opacity:${1-Math.min(1,surge*2)};`:'display:none';if(!yes){destroy(prompt);destroy(gear);destroy(root);titleView=null;started=0;return}started+=dt;prompt.text=pointer.touch?'TAP TO PLAY':'PRESS '+(v.lt.label?'✕':'ENTER')+' TO PLAY';if(!surge&&preferences(v,n,gear.press.pressed||v.settings.pressed))return;if(!surge&&started>.08&&(n.ok||v.map.pressed||v.lt.pressed||v.rt.pressed||v.ultimate.pressed||v.one.pressed||v.two.pressed||v.three.pressed||v.four.pressed||pointer.down||prompt.press.pressed||Object.values(n).some(Boolean)||v.fire.pressed||v.trick.pressed||v.fight.pressed||v.use.pressed||p.walk.jump.pressed||v.any.pressed)){cue(3);ignite()};if(surge>.76){v.mode=2}}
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
const lakeScore='cdn/music-friday-the-thirteenth-waiting-lobby-v5isn8s1.mp3'
const malibuDrive='cdn/music-driving-with-the-top-down-umyn71n4.mp3'
let coastMix=-1
const betrayed='cdn/music-betrayed-avengers-doomsday-soundtrack-i0rjvihv.mp3'
let blendWest=-1,scoreTick=-1,tracks=[],last='';export function soundtrack(v,p){let playing=v.destination!==4&&v.inGame&&v.mode>=3&&v.mode!==7,place=v.seat?.at||p.deck?.boat?.at||p.at,here=place.x>950
const piano='cdn/music-haggstrom-peaceful-piano-lgwc09h2.mp3'
let state=v.inGame&&place.space===10?'overworld':v.destination===4&&v.inGame&&place.space===9?'crystalLake':v.story?'off':!playing?'score':here?'garden':insideWestview(place)?'westview':place.space===7||place.space===6||place.space===1&&place.x< -1500?'marvel_new_york':v.boss>0?'attackShore':'amityLoop'
valleySounds(p,state==='garden'&&v.mode===3)
// Stop any old world loop left by a live edit, including a detached music handle.
for(let o of having('sound/loop')){let l=o.sound.loop,n=l.name,owner=n===piano?'overworld':n===lakeScore?'crystalLake':n===malibuDrive||n===betrayed?'marvel_new_york':n===newlyweds?'westview':n.includes('hub-base-track-quiet-npbk0hzg')?'marvel_new_york':n.includes('551eaba38102')?'amityLoop':n.includes('tense-maritime')?'attackShore':n.includes('majestic-dimensional')?'score':n.includes('artisans-home')||n.includes('medieval-fantasy-battle-drums')?'garden':null
let motor=n.includes('engine-idl')||n.includes('engine-idle');let orphan=motor&&(!l.of?.at||l.of!==v.seat&&(!l.of.traffic||l.of.stolen||!l.of.engine))
let stale=n.includes('medieval-fantasy-battle-drums')||orphan||n.includes('shimmering-magic-hum')||state==='score'&&n.startsWith('cdn/')&&owner!=='score'||state!=='garden'&&n.includes('gentle-waterfall')||state==='garden'&&(n.includes('engine-')||n.includes('summer-breeze-pine')||n.includes('gentle-waterfall'))||!v.story&&(n.includes('panicked-beach')||n.includes('chrissies-death')||n.includes('main-title-beach')||n.includes('detective-noir'))
if(stale||owner&&owner!==state){l.gain=0;destroy(o)}}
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
if(last===state){if(state==='crystalLake'&&tracks[0])tracks[0].gain=.42;if(state==='marvel_new_york'){if(tracks.length>=2&&tracks.every(t=>t.playing!==false)){balance();return}}else if(state==='off'||tracks.length===1&&tracks[0].playing!==false)return}
coastMix=-1;blendWest=-1;let previous=last;last=state;for(let s of tracks){s.gain=0;s.stop(0)};tracks=[];function add(name,gain,group,where=null){tracks.push(sound(name,where,{loop:true,gain,group}))}if(state==='score'){add('cdn/music-majestic-dimensional-odyssey-slow-orchestral-synth-strings-brass-arpeggios-sweeping-title-theme-loop.mp3',.47,'music')}else{
 if(state==='garden'){add('cdn/music-artisans-home-whimsical-marimba-kmg2kr7w.mp3',.48,'music')}
 if(state==='crystalLake')add(lakeScore,.42,'music')
 if(state==='westview')add(newlyweds,.36,'music')
 if(state==='marvel_new_york'){add('cdn/hub-base-track-quiet-npbk0hzg.mp3',0,'music');add(betrayed,0,'music');balance()}
 if(state==='overworld')add(piano,.42,'music')
 if(state==='amityLoop')add('cdn/value.551eaba38102cdf7b8b33bb1c1118018ee864c4a4d97deb022b62bc5da7558af.mp3',.38,'music')
 if(state==='attackShore')add('cdn/music-tense-maritime-thriller-urgent-orchestral-low-strings-staccato-dark-horns-percussion-loop.mp3',.56,'music')}}
