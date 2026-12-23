import {context,output,groups} from "lib/sound/core"
import {sound} from 'lib/sound'
const tones=['cdn/value.5eb297b5d70b9f74f622f2fc9449334e9ff378cb2b6464e1b20918df3ebbc6fb.mp3', 'cdn/value.d54259237e1fb02be12655750266ded65481f77c713741bbcf9d151588afa26a.mp3', 'cdn/value.5fc9dc5faccbec42b8ebaf96371fe7410415411356da52925cea1d95422e1d48.mp3', 'cdn/value.d6932632e8985253cb73de10f2c58f01fb8553702d92a8639c77887f0b8ceefe.mp3']
let last=-1,menuClock=0
on("frame",(_,elapsed)=>{menuClock+=elapsed})
export function cue(i=0){if(menuClock-last<.04&&menuClock>=last)return;last=menuClock;if(time.scale===0&&context&&output){uiNote(i);return}sound(tones[i],null,{group:'sfx',gain:i===0?.37:.52})}
export function pickTone(k,n={}){if(k==='close'||k==='back'||k==='pause'||n.pause||n.back)cue(2);else if(k==='ok'||k==='travel'||k==='route'||n.ok)cue(1);else if(k!=null||n.left||n.right||n.up||n.down||n.search||n.next||n.prev||n.list||n.info)cue()}
function uiNote(i){
 const now=context.currentTime,volume=groups.sfx?.gain??1
 for(let [hz,delay,len,level] of (i===1?[[660,0,.085,.095],[990,.05,.15,.08]]:i===2?[[554,0,.083,.08],[370,.039,.116,.08]]:[[880,0,.052,.068],[1760,0,.023,.025]])){
 let osc=context.createOscillator(),env=context.createGain(),t=now+delay
 osc.type='sine';osc.frequency.setValueAtTime(hz*1.11,t);osc.frequency.exponentialRampToValueAtTime(hz,t+.016)
 env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(level*(typeof volume==='number'?volume:1),t+.003);env.gain.linearRampToValueAtTime(0,t+len)
 osc.connect(env);env.connect(output);osc.start(t);osc.stop(t+len+.001)
 }
}
