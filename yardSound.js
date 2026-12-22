import {sound} from 'lib/sound'
const fight='cdn/music-industrial-action-thriller-heavy-metallic-percussion-driving-distorted-bass-tense-staccato-strings-prison-riot-loop.mp3'
const siren='cdn/sfx-outdoor-prison-lockdown-siren-distant-slow-rising-falling-mechanical-alarm-loop.mp3'
const orders=['cdn/value.070495a9f711ff40ef890729ee589138c76eeee115501a7237396612ab8f8173.mp3','cdn/value.1dc0c49899b1d8fe3f69866e358dc799c00ba0898e35b8479ba65907c510d3f6.mp3']
let drums,horn,pa,line=0,next=0
export function yardSound(p,inside,dt){
 const t=time.now,v=p.voyage
 if(!inside){if(horn){horn.stop(.75);drums?.stop(.8);pa?.stop(.35);horn=drums=pa=null}p.yardMix=0;return}
 const live=v.mode===3&&!p.fittingRoom
 if(!horn){horn=sound(siren,null,{loop:true,group:'sfx',gain:.01});next=t+2.8}
 if(live&&t>=next&&!pa?.playing){pa=sound(orders[line++%orders.length],null,{group:'voice',gain:.87});next=t+20+line%3*3;p.barkAt=t+7}
 const fighting=p.riotActive&&!v.seat
 if(fighting&&!drums)drums=sound(fight,null,{loop:true,group:'music',gain:.01})
 let mix=p.yardMix||0;mix+=(Number(!!fighting)-mix)*Math.min(1,dt*2);p.yardMix=mix
 const duck=live?pa?.playing?.52:1:.23
 if(drums)drums.gain=.46*mix*duck
 horn.gain=(.12+.055*Math.sin(t*.68))*duck
}
