import {ignite,surge} from './arrival'
import {sound} from 'lib/sound'
import 'lib/physics/hull'
import 'lib/physics/break'
import 'lib/physics/thread'
import 'lib/water/veil'
import 'lib/boxes/cursor'
import 'lib/sound/once'
import 'lib/sound/core'
import 'lib/sound/eared'
import 'lib/physics/asks'
import 'lib/boxes/typed'
import 'lib/motion/soles'
import 'lib/motion/strides'
import 'lib/motion/overlaid'
import 'lib/motion/slack'
const center='display:flex;align-items:center;justify-content:center;'
const emblem=spawn({style:`position:absolute;left:0;right:env(safe-area-inset-right);top:37%;transform:translateY(-50%);${center}flex-direction:column;pointer-events:none;text-align:center;color:#e2f0ff;text-shadow:0 2px 0 #566777,0 5px 0 #172335,0 8px 18px #01040e;`,children:[spawn({text:"G A N N O N ’ S",style:`font: bold min(4.6vw,3.8vh) sans-serif;letter-spacing:.22em;color:#ff4757;margin-bottom:1.3vh;`}),...['WORLD','COLLIDER'].map((text,i)=>spawn({text,style:`font: 1000 min(${i?13.6:17.7}vw,${i?12:15}vh)/1.04 sans-serif;letter-spacing:-.03em;color:#edf6ff;animation:metal 4s ease-in-out infinite alternate;@keyframes metal{0%{color:#b2cde1}55%{color:#fff}100%{color:#d6e4ff}}`}))]})
const prompt=spawn({press:{},text:'',style:`position:absolute;bottom:14%;left:50%;transform:translateX(-50%);white-space:nowrap;${center}letter-spacing:.13em;font: bold clamp(14px,3vmin,21px) sans-serif;padding:17px 26px;border-radius:40px;box-shadow:0 5px 25px #ff475751;background:#ff4757;animation:beat 2s ease-in-out infinite;@keyframes beat{0%,100%{opacity:.68}50%{opacity:1}}`})
const gear=spawn({text:'⚙',press:{},style:`position:absolute;bottom:calc(16px + env(safe-area-inset-bottom));right:calc(20px + env(safe-area-inset-right));${center}background:#ffffff16;border:1px solid #ffffff33;border-radius:50%;width:52px;height:52px;font:30px sans-serif;color:#eef7ff;`});const root=spawn({children:[emblem,prompt,gear],style:'display:none'})
let started=0
export function title(p,dt,n){let v=p.voyage,yes=v.mode===0;root.style=yes?`position:absolute;inset:0;opacity:${1-Math.min(1,surge*2)};`:'display:none';if(!yes){started=0;return}started+=dt;prompt.text=pointer.touch?'TAP TO PLAY':'PRESS '+v.ok.label+' TO PLAY';if(!surge&&(gear.press.pressed||v.settings.pressed)){open('spawn:settings/sound');return}if(!surge&&started>.08&&(n.ok||v.map.pressed||v.lt.pressed||v.rt.pressed||v.ultimate.pressed||v.one.pressed||v.two.pressed||v.three.pressed||v.four.pressed||pointer.down||prompt.press.pressed||Object.values(n).some(Boolean)||v.fire.pressed||v.trick.pressed||v.fight.pressed||v.use.pressed||p.walk.jump.pressed||v.any.pressed))ignite();if(surge>.76){v.mode=2}}
let tracks=[],last='';export function soundtrack(v){let state=v.mode<3||v.mode===7?'void':v.boss>0?'attack':'coast';if(last===state)return;last=state;for(let s of tracks)s.stop(state==='void'?0:.78);tracks=[];function add(name,gain,group){tracks.push(sound(name,null,{loop:true,gain,group}))}if(state==='void'){add('cdn/music-majestic-dimensional-odyssey-slow-orchestral-synth-strings-brass-arpeggios-sweeping-title-theme-loop.mp3',.47,'music');add('cdn/sfx-deep-dimensional-resonating-crystal-hum-loop.mp3',.31,'sfx')}else{add('cdn/sfx-beach-gentle-waves-gulls-distant-buoy-bell-coastal-wind-loop.mp3',.4,'sfx');if(state==='attack')add('cdn/music-tense-maritime-thriller-urgent-orchestral-low-strings-staccato-dark-horns-percussion-loop.mp3',.56,'music')}}
