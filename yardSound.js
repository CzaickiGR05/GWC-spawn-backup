import {sound} from './heroMix'
const fight='cdn/music-industrial-action-thriller-heavy-metallic-percussion-driving-distorted-bass-tense-staccato-strings-prison-riot-loop.mp3'
const siren='cdn/sfx-outdoor-prison-lockdown-siren-distant-slow-rising-falling-mechanical-alarm-loop.mp3'
const orders=['cdn/value.12b920d46bb5d62b66116bb497c107fe01dc3f74d6ba4618216643f6843d6be6.mp3','cdn/value.d2e5287b1ae60a787da7b06701c4c9fcaf0b377c31c2c6fd805d02f68a83f92a.mp3']
let drums,horn,pa,line=0,next=0
export function yardSound(p,inside,dt){
 const t=time.now,v=p.voyage
 if(!inside||v.destination!==3||p.at.space!==7){
  const fade=p.at.space===7&&v.destination===3
  horn?.stop(fade?.75:.025);drums?.stop(fade?.8:.025);pa?.stop(fade?.35:.025)
  horn=drums=pa=null;p.yardMix=0;return
 }
 const live=v.mode===3&&!p.fittingRoom
 if(horn&&!horn.of?.sound?.loop){horn.stop(.04);horn=null}
 if(drums&&!drums.of?.sound?.loop){drums.stop(.04);drums=null}
 if(!horn){horn=sound(siren,null,{loop:true,group:'sfx',gain:.01});next=t+2.8}
 if(live&&t>=next&&!pa?.playing){pa=sound(orders[line++%orders.length],null,{group:'voice',gain:.87});next=t+20+line%3*3;p.barkAt=t+7}
 const fighting=p.riotActive&&!v.seat
 if(fighting&&!drums)drums=sound(fight,null,{loop:true,group:'music',gain:.01})
 let mix=p.yardMix||0;mix+=(Number(!!fighting)-mix)*Math.min(1,dt*2);p.yardMix=mix
 const duck=live?pa?.playing?.52:1:.23
 if(drums)drums.gain=.74*mix*duck
 horn.gain=(.12+.055*Math.sin(t*.68))*duck
}
