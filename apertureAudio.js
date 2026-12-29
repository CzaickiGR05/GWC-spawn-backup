import {sound} from 'lib/sound'
const shots=['cdn/portalgun-shoot-blue-energy-blast-z2weuzb4.mp3','cdn/portal-gun-shoot-red-laser-k98qfhey.mp3']
const opens=['cdn/sfx-portal-open-magic-whoosh-6f1giqbp.mp3','cdn/portal-open-magic-swirl-xy88ynuz.mp3']
const closes=['cdn/sfx-portal-close-scifi-shut-3qedyw1c.mp3','cdn/portal-close-sci-fi-rift-u4xl12e7.mp3']
const ins=['cdn/sfx-portal-enter-energy-whoosh-drzn05ao.mp3','cdn/sfx-portal-enter-magic-shimmer-qe4qwgcd.mp3']
const outs=['cdn/portal-exit-sci-fi-teleport-rp84zopc.mp3','cdn/portal-exit-sci-fi-teleport-2pc7c1c8.mp3']
export function fireSound(i){sound(shots[i],null,{gain:.47})}
export function openSound(i,at,old){if(old)sound(closes[i],old,{gain:.21});sound(opens[i],at,{gain:.38})}
export function shutSound(g){if(g.some(Boolean))sound('cdn/portal-close-sci-fi-rift-u4xl12e7.mp3',null,{gain:.37})}
export function transit(i,space,b,player=false){
 const at=player?null:[space,...b.a]
 sound(ins[i],at,{gain:player?.34:.16})
 delayed.push({name:outs[1-i],at,gain:player?.42:.21,t:time.now+.085})
}
const delayed=[]
export function tickSounds(){while(delayed.length&&delayed[0].t<=time.now){let e=delayed.shift();sound(e.name,e.at,{gain:e.gain})}}
