import {dial,rim} from './wiki'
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
const emblem=spawn({style:`position:absolute;left:0;right:env(safe-area-inset-right);top:37%;transform:translateY(-50%);${center}flex-direction:column;pointer-events:none;text-align:center;color:#e2f0ff;text-shadow:0 2px 0 #566777,0 5px 0 #172335,0 8px 18px #01040e;`,children:[spawn({text:"GANNON’S",style:`font: bold min(3.5vw,3.8vh) sans-serif;letter-spacing:.54em;color:#8fedff;margin-bottom:1.3vh;`}),...['WORLD','COLLIDER'].map((text,i)=>spawn({text,style:`font: 1000 min(${i?13.6:17.7}vw,${i?12:15}vh)/1.04 sans-serif;font-style:italic;letter-spacing:-.065em;text-shadow:0 2px #72ccff,0 5px #26568a,0 8px #13254e,0 10px #070f2c,0 14px 26px #040616,0 0 40px #59cbff77;color:#edf6ff;animation:metal 4s ease-in-out infinite alternate;@keyframes metal{0%{color:#b2cde1}55%{color:#fff}100%{color:#d6e4ff}}`}))]})
const prompt=spawn({press:{},text:'',style:`position:absolute;left:50%;bottom:14%;transform:translateX(-50%);white-space:nowrap;${center}letter-spacing:.13em;font: bold clamp(14px,3vmin,21px) sans-serif;padding:17px 26px;border-radius:4px;border-bottom:3px solid #8ff9ff;box-shadow:0 5px 35px #55dfff44;border:2px solid #c1ecff;border-radius:3px 23px;background:linear-gradient(110deg,#075777,#12163d 48%,#562790);color:white;animation:beat 2s ease-in-out infinite;@keyframes beat{0%,100%{opacity:.86}50%{opacity:1}}`})
const gear=spawn({text:'⚙',press:{},style:`position:absolute; bottom:calc(16px + env(safe-area-inset-bottom));right:calc(20px + env(safe-area-inset-right));${center}background:#122143;border:3px double #abeaff;border-radius:50%;width:52px;height:52px;font:30px sans-serif;color:#eef7ff;`});const root=spawn({children:[spawn({style:'position:absolute;inset:0;background:linear-gradient(transparent 55%,#050821cc);pointer-events:none'}),spawn({style:'position:absolute;top:7%;left:50%;transform:translateX(-50%);width:76px;height:3px;background:linear-gradient(90deg,#63ecff 49%,transparent 49% 51%,#c575ff 51%)'}),dial(false,'width:76vmin;height:76vmin;left:50%;top:39%;transform:translate(-50%,-50%);opacity:.31;'),rim(false),emblem,prompt,gear],style:'display:none'})
return {root,prompt,gear}}
let started=0
export function title(p,dt,n){let v=p.voyage,yes=v.mode===0&&!v.inGame;if(!yes&&cleanTitleButtons)clearOldControls();if(!titleView){if(!yes)return;titleView=makeTitle()}const {root,prompt,gear}=titleView;root.style=yes?`position:absolute;inset:0;opacity:${1-Math.min(1,surge*2)};`:'display:none';if(!yes){destroy(prompt);destroy(gear);destroy(root);titleView=null;started=0;return}started+=dt;prompt.text=pointer.touch?'TAP TO PLAY':'PRESS '+v.ok.label+' TO PLAY';if(!surge&&(gear.press.pressed||v.settings.pressed)){open('spawn:settings/sound');return}if(!surge&&started>.08&&(n.ok||v.map.pressed||v.lt.pressed||v.rt.pressed||v.ultimate.pressed||v.one.pressed||v.two.pressed||v.three.pressed||v.four.pressed||pointer.down||prompt.press.pressed||Object.values(n).some(Boolean)||v.fire.pressed||v.trick.pressed||v.fight.pressed||v.use.pressed||p.walk.jump.pressed||v.any.pressed))ignite();if(surge>.76){v.mode=2}}
let tracks=[],last='';export function soundtrack(v){let state=v.mode<3||v.mode===7?'score':v.destination!==1||!v.inGame?'off':v.boss>0?'attackShore':'amityLoop';if(last===state&&(state==='off'||tracks.length&&tracks[0].playing!==false))return;last=state;for(let s of tracks)s.stop(state==='score'||state==='off'?0:.78);tracks=[];function add(name,gain,group,where=null){tracks.push(sound(name,where,{loop:true,gain,group}))}if(state==='score'){add('cdn/music-majestic-dimensional-odyssey-slow-orchestral-synth-strings-brass-arpeggios-sweeping-title-theme-loop.mp3',.47,'music')}else{
 if(state==='amityLoop')add('cdn/value.551eaba38102cdf7b8b33bb1c1118018ee864c4a4d97deb022b62bc5da7558af.mp3',.38,'music')
 if(state==='attackShore')add('cdn/music-tense-maritime-thriller-urgent-orchestral-low-strings-staccato-dark-horns-percussion-loop.mp3',.56,'music')}}
