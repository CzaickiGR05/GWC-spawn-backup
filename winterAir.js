import {sound} from 'lib/sound'
import {hour,coast} from './falls'
import {speaking} from './heroMix'
const beds={
 frost:'cdn/sfx-soft-cold-mountain-wind-in-pines-loop.mp3',
 village:'cdn/sfx-gentle-small-town-wind-rustling-flags-distant-street-life-loop.mp3',
 square:'cdn/sfx-busy-sidewalk-crowd-indistinct-conversations-laughter-footsteps-outdoors-loop.mp3',
 pub:'cdn/sfx-cozy-small-tavern-subdued-conversation-glasses-clinking-no-music-loop.mp3',
 hearth:'cdn/sfx-crackling-campfire-loop.mp3',
 film:'cdn/sfx-vintage-cinema-film-projector-soft-mechanical-whir-loop.mp3',
 bridge:'cdn/sfx-distant-harbor-gulls-bridge-tires-and-breeze-no-music-loop.mp3',
 city:'cdn/sfx-new-york-avenue-passing-taxis-soft-tires-occasional-distant-horn-and-street-chatter-outdoors-loop.mp3',
 docks:'cdn/sfx-gentle-sea-sloshing-against-pier-pillars-loop.mp3',
 gulls:'cdn/sfx-distant-gulls-calling-over-quiet-harbor-air-loop.mp3',
 market:'cdn/sfx-bustling-outdoor-street-market-murmuring-crowd-vendors-carts-no-music-loop.mp3',
 wing:'cdn/sfx-soft-delicate-antique-shop-brass-wind-chimes-room-tone-loop.mp3',
 clamp:'cdn/sfx-office-lobby-muffled-voices-elevator-dings-soft-ventilation-loop.mp3',
 roof:'cdn/sfx-soft-airy-wind-gusts-high-above-distant-city-streets-no-whistling-loop.mp3',
 water:'cdn/sfx-muffled-underwater-drone-breathing-anchor-chain-grinding-loop.mp3',
 pool:'cdn/sfx-indoor-swimming-pool-quiet-echoing-water-laps-loop.mp3',
 school:'cdn/sfx-school-hallway-lockers-closing-footsteps-indistinct-voices-loop.mp3',
 retail:'cdn/sfx-department-store-register-dings-low-crowd-murmur-no-music-loop.mp3',
 apartment:'cdn/sfx-residential-queens-sidewalk-people-murmur-distant-traffic-and-bicycles-loop.mp3'
}
const layers=new Map()
let bell,nextBell=0
function fade(n){let t=Math.min(1,Math.max(0,n));return t*t*(3-2*t)}
export function winterAir(p,a,dt){
 if(a?.space!==11||!p.voyage.inGame||p.voyage.mode!==3||p.showroom||p.fittingRoom){for(const s of layers.values())s.clip.stop(.38);layers.clear();bell?.stop(.35);bell=null;return}
 const {x,y,z}=a,h=hour(),day=fade((h-6)/2)*fade((20-h)/2),nearby=(X,Z,r,b)=>fade((r+b-Math.hypot(x-X,z-Z))/b),room=(X,Z,w,d,H=13)=>fade((w+2-Math.abs(x-X))/3)*fade((d+2-Math.abs(z-Z))/3)*fade((H-y)/2)
 const west=fade((-x-80)/135),east=fade((x-80)/135),shore=fade((.22-coast(x,z))/.26),pier=nearby(745,460,140,145),sky=fade((y-13)/45),town=nearby(-600,-6,47,55),china=nearby(600,110,32,45),apt=nearby(960,0,45,75)
 const rooms={pub:room(-621,-59,9,7),hearth:room(-842,-19.5,8,6,12),film:room(-526,-42,14,15),wing:room(600,78,15,14),clamp:room(600,-170,31,25,23),pool:room(-360,-144,15,15),school:room(-600,216,15,15),retail:room(-480,96,24,15)}
 const indoor=Math.max(...Object.values(rooms)),wet=fade((.6-y)/.75),mix=(p.voyage.seat?.at?.space===11?.6:1)*(speaking()?.45:1),out=(1-indoor*.92)*(1-sky)*(1-wet),woods=fade((Math.abs(z)-235)/120),bay=Math.max(pier*east,shore*(west+east))
 const gains={frost:west*(.078+woods*.1+.04*(1-day)),village:west*(1-woods)*(.038+.095*day),square:town*(.025+.12*day),bridge:(1-west-east)*.19,city:east*(1-.74*bay)*(1-.65*apt)*(.1+.095*day),market:china*(.08+.1*day),apartment:apt*.12,docks:bay*.21,gulls:bay*.09*day}
 for(let k in gains)gains[k]*=out
 for(let k in rooms)gains[k]=rooms[k]*(1-wet)*(k==='school'?.03+.11*day:k==='pub'?.23:.165)
 gains.roof=sky*.18;gains.water=wet*.19
 if(town*out>.28&&time.now>=nextBell){nextBell=time.now+38+17*Math.abs(Math.sin(time.now));bell=sound('cdn/sfx-distant-small-town-church-clock-bell-double-chime-long-reverb.mp3',null,{gain:.145*town*out*mix})}
 for(let k in gains){const goal=gains[k]*mix;let s=layers.get(k);if(!s){if(goal<.004)continue;s={clip:sound(beds[k],null,{loop:true,gain:0}),gain:0};layers.set(k,s)}
 s.gain+=(goal-s.gain)*(1-Math.exp(-dt*(goal>s.gain?2.4:3.3)));s.clip.gain=s.gain
 if(goal<.002&&s.gain<.002){s.clip.stop(.1);layers.delete(k)}
 }
}
