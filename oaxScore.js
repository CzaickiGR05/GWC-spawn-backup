import {sound} from 'lib/sound'
import {context,groups,output} from 'lib/sound/core'
export const serenade='cdn/mucha-muchacha-by-esquivel-y1ahk7gk.mp3'
const tracks=['cdn/sfx-breeze-in-dry-grass-distant-cicadas-loop.mp3','cdn/sfx-gentle-surf-on-a-sandy-shore-loop.mp3',serenade,'cdn/music-lucha-libre-combat-mariachi-trumpet-fanfare-driving-drums-fast-strumming-guitars-loop.mp3','cdn/sfx-small-indoor-crowd-arena-reverb-distant-murmur-loop.mp3','cdn/sfx-small-waterfall-rocky-stream-loop.mp3']
let loops=[],last=0,preview=null,was=false,echo,hoverSong
export function previewOax(on,centered=false){if(on&&!centered&&!hoverSong)hoverSong=sound(serenade,null,{gain:.29,group:'music',loop:true});if(!on||centered){hoverSong?.stop(.19);hoverSong=null}if(was===on)return;was=on;if(!on){preview?.stop(.26);preview=null;return}preview=sound('cdn/sfx-warm-desert-wind-distant-single-wrestling-bell-five-seconds.mp3',null,{gain:.22,group:'sfx'})}
// A local, filtered exterior bus: never change another world's mixer.
let air
function breeze(){let a={volume:0,live:true};air=a;files.bytes(tracks[0]).then(b=>context.decodeAudioData(new Uint8Array(b).buffer)).then(b=>{if(!a.live)return;let src=context.createBufferSource(),low=context.createBiquadFilter(),gain=context.createGain(),delay=context.createDelay(),reverb=context.createGain();src.buffer=b;src.loop=true;low.type='lowpass';gain.gain.value=0;src.connect(low);low.connect(gain);low.connect(delay);delay.delayTime.value=.12;delay.connect(reverb);reverb.connect(gain);reverb.connect(delay);reverb.gain.value=0;gain.connect(output);Object.assign(a,{src,gain,low,reverb});src.start()}).catch(()=>{if(a.live)a.alt=sound(tracks[0],null,{loop:true,gain:.14})})}
export function score(p,inside,active,dt){if(!p){for(let o of loops)o?.stop(.35);loops=[];if(air){air.live=false;air.src?.stop();air.alt?.stop(.25);air.gain?.disconnect();air.reverb?.disconnect();air=null}return}
 const t=time.now,b=p.voyage.seat?.at||p.at,x=b.x,z=b.z,dist=Math.hypot(x+28,z-222),town= Math.hypot(x-144,z-230)<184
 let k=1-Math.exp(-dt*3);echo=(echo||0)+(+!!inside-(echo||0))*k
 if(!air)breeze();if(air.gain){air.gain.gain.value=(groups.sfx?.gain??1)*(.25-.16*echo);air.reverb.gain.value=.4*echo;air.low.frequency.value=12500-11850*echo}
 if(last<t&&town){last=t+18+Math.random()*27;sound(Math.random()<.6?'cdn/sfx-rooster-crowing-across-a-village.mp3':'cdn/sfx-distant-church-bell-in-a-small-town.mp3',null,{gain:.14-.09*echo})}
 let targets=[0,Math.max(0,Math.min(1,(z-292)/85,1)+Math.max(0,1-Math.hypot(x+580,z-285)/95))*.36,active?.035:.29-.075*echo,active?.39:0,dist<23?.17*echo:0,Math.max(0,1-Math.hypot(x+345,z+185)/46)*.48]
 for(let i=1;i<tracks.length;i++){let gain=targets[i];if(gain&&!loops[i])loops[i]=sound(tracks[i],null,{loop:true,gain:0,group:i===2||i===3?'music':'sfx'});let o=loops[i];if(o){o.gain+=(gain-o.gain)*k;if(!gain&&o.gain<.001){o.stop(.18);loops[i]=null}}}}
