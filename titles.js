import {collider,channels} from './wiki'
import {ignite,surge} from './arrival'
import {sound} from 'lib/sound'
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
const emblem=spawn({style:'position:absolute;left:7%;top:15%;width:86%;pointer-events:none;color:#fff0cd;',children:[stamp('G A N N O N ’ S','font:900 min(4.7vw,4vh) Arial;letter-spacing:.15em;border-left:1.3em solid #ee482c;padding-left:.7em;margin-bottom:3vh;'),...['WORLD','COLLIDER'].map((text,i)=>stamp(text,`font:1000 min(${i?17:22}vw,${i?20:25}vh)/.87 Arial;letter-spacing:-.04em;transform-origin:left;transform:scaleX(.86);color:${i?'#ff5134':'#fff1ce'};text-shadow:0 .035em #101821,.025em .055em #101821,.045em .075em #de9f4a;`))]})
const prompt=spawn({press:{},text:'',style:`position:absolute;left:7%;bottom:11%;background:#fff0ce;border-left:14px solid #ed482c;padding:1em 1.6em;font:900 clamp(14px,2.6vmin,27px) Arial;letter-spacing:.07em;color:#101c27;box-shadow:5px 5px #e34527;&:hover{background:#ffc36a}`})
const gear=spawn({text:'SOUND',press:{},style:`position:absolute;right:calc(6% + env(safe-area-inset-right));bottom:11%;padding:1em .5em;color:#fff1cc;border-bottom:3px solid #ff563a;font:bold clamp(11px,2vmin,22px) monospace;`})
const root=spawn({children:[stamp('','position:absolute;inset:0;background:linear-gradient(90deg,#08141df2,transparent 86%),linear-gradient(transparent 70%,#071520);'),emblem,prompt,gear,collider(),channels()],style:'display:none'})
return {root,prompt,gear}}
let started=0
export function title(p,dt,n){let v=p.voyage,yes=v.mode===0&&!v.inGame;if(!yes&&cleanTitleButtons)clearOldControls();if(!titleView){if(!yes)return;titleView=makeTitle()}const {root,prompt,gear}=titleView;root.style=yes?`position:absolute;inset:0;opacity:${1-Math.min(1,surge*2)};`:'display:none';if(!yes){destroy(prompt);destroy(gear);destroy(root);titleView=null;started=0;return}started+=dt;prompt.text=pointer.touch?'TAP TO PLAY':'PRESS '+v.ok.label+' TO PLAY';if(!surge&&(gear.press.pressed||v.settings.pressed)){open('spawn:settings/sound');return}if(!surge&&started>.08&&(n.ok||v.map.pressed||v.lt.pressed||v.rt.pressed||v.ultimate.pressed||v.one.pressed||v.two.pressed||v.three.pressed||v.four.pressed||pointer.down||prompt.press.pressed||Object.values(n).some(Boolean)||v.fire.pressed||v.trick.pressed||v.fight.pressed||v.use.pressed||p.walk.jump.pressed||v.any.pressed))ignite();if(surge>.76){v.mode=2}}
let tracks=[],last='';export function soundtrack(v,p){let playing=v.inGame&&v.mode>=3&&v.mode!==7,here=(v.seat?.at||p.deck?.boat?.at||p.at).x>950
let state=v.story?'off':!playing?'score':here?'garden':v.boss>0?'attackShore':'amityLoop'
// Stop any old world loop left by a live edit, including a detached music handle.
for(let o of having('sound/loop')){let l=o.sound.loop,n=l.name,owner=n.includes('551eaba38102')?'amityLoop':n.includes('tense-maritime')?'attackShore':n.includes('majestic-dimensional')?'score':n.includes('artisans-home')||n.includes('medieval-fantasy-battle-drums')?'garden':null
let motor=n.includes('engine-idl')||n.includes('engine-idle');let orphan=motor&&(!l.of?.at||l.of!==v.seat&&(!l.of.traffic||l.of.stolen||!l.of.engine))
let stale=orphan||n.includes('shimmering-magic-hum')||state==='score'&&n.startsWith('cdn/')&&owner!=='score'||state!=='garden'&&n.includes('gentle-waterfall')||state==='garden'&&n.includes('engine-')||!v.story&&(n.includes('panicked-beach')||n.includes('chrissies-death')||n.includes('main-title-beach')||n.includes('detective-noir'))
if(stale||owner&&owner!==state){l.gain=0;destroy(o)}}
if(state==='garden'&&last===state&&tracks.length===4){tracks[0].gain=p.valeCombat?0:.43;tracks[1].gain=p.valeCombat?.4:0;return}if(last===state&&(state==='off'||tracks.length&&tracks[0].playing!==false))return;let previous=last;last=state;for(let s of tracks){s.gain=0;s.stop(0)};tracks=[];function add(name,gain,group,where=null){tracks.push(sound(name,where,{loop:true,gain,group}))}if(state==='score'){add('cdn/music-majestic-dimensional-odyssey-slow-orchestral-synth-strings-brass-arpeggios-sweeping-title-theme-loop.mp3',.47,'music')}else{
 if(state==='garden'){add('cdn/music-artisans-home-whimsical-marimba-kmg2kr7w.mp3',.43,'music');add('cdn/music-upbeat-medieval-fantasy-battle-drums-lute-loop.mp3',0,'music');add('cdn/sfx-summer-breeze-pine-forest-birds-loop.mp3',.23,'');add('cdn/sfx-gentle-waterfall-loop.mp3',.62,'',[4,1238,3,-30])}
 if(state==='amityLoop')add('cdn/value.551eaba38102cdf7b8b33bb1c1118018ee864c4a4d97deb022b62bc5da7558af.mp3',.38,'music')
 if(state==='attackShore')add('cdn/music-tense-maritime-thriller-urgent-orchestral-low-strings-staccato-dark-horns-percussion-loop.mp3',.56,'music')}}
