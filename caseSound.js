import {sound} from './heroMix'
export function callout(e){sound('cdn/sfx-radio-static-burst.mp3',null,{gain:.21,rate:1.32});sound('cdn/sfx-heavy-brass-latch-click.mp3',null,{gain:.12,rate:1.49})
 if(e.tier===2)e.siren=sound('cdn/sfx-wailing-fire-engine-siren-loop.mp3',e.motors[1].root,{loop:true,gain:.77,rate:1.19})
 if(e.tier===3){e.alarm=sound('cdn/sfx-retro-scifi-warning-resonant-bell-klaxon-loop.mp3',[21,-300,10,86],{loop:true,gain:.6,rate:1.36})}
}
export function stopSound(e){for(let b of [e.siren,e.alarm])b?.stop(.55);e.siren=e.alarm=null}
export function bells(e){if(e.alarm&&e.distance<90&&!(e.bell>e.age)){sound('cdn/sfx-wrestling-bell.mp3',[21,-300,9,85],{rate:1.57,gain:.4});e.bell=e.age+1.39}}
