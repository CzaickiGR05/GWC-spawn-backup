import {sound} from 'lib/sound'
const tones=['cdn/value.5eb297b5d70b9f74f622f2fc9449334e9ff378cb2b6464e1b20918df3ebbc6fb.mp3', 'cdn/value.d54259237e1fb02be12655750266ded65481f77c713741bbcf9d151588afa26a.mp3', 'cdn/value.5fc9dc5faccbec42b8ebaf96371fe7410415411356da52925cea1d95422e1d48.mp3', 'cdn/value.d6932632e8985253cb73de10f2c58f01fb8553702d92a8639c77887f0b8ceefe.mp3']
let last=-1
export function cue(i=0){if(time.now-last<.04&&time.now>=last)return;last=time.now;sound(tones[i],null,{group:'sfx',gain:i===0?.37:.52})}
export function pickTone(k,n={}){if(k==='close'||k==='back'||k==='pause'||n.pause||n.back)cue(2);else if(k==='ok'||k==='travel'||k==='route'||n.ok)cue(1);else if(k!=null||n.left||n.right||n.up||n.down||n.search||n.next||n.prev||n.list||n.info)cue()}
