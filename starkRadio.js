import {smokedPanel} from './colliderUI'
import {inNY,namesNY} from './cityVoice'
import {delivery} from './delivery'
import {lakeVisit} from './lakeVisit'
const bank={
 "fin": [
  [
   "A shark. Great. I wore the shiny suit.",
   "cdn/value.59fffdbf5d9ffa53173136b7e75fc70ba9310a1a0ce720244ddbe56014137843.mp3"
  ]
 ],
 "ny": [
  [
   "There she is. New York. Still cheaper to fly than park.",
   "cdn/value.324b84cfabff398d77686c8e0ab0fd7fbf08e87866ecfdfbdf5844b225460f64.mp3"
  ],
  [
   "Somewhere down there, a guy's selling a twelve dollar pretzel. Respect.",
   "cdn/value.c1de032429aa7cc87cc4ca9efaa5e8994168d02078e0fa8daea6605275c1039a.mp3"
  ]
 ],
 "amity": [
  [
   "Amity Island. Little light on charging stations.",
   "cdn/value.e98077686939851201e96d7c728476cd06fcd0844c444583e9b17ef0cbb2bbcf.mp3"
  ],
  [
   "Salt air, vintage cars. I can work with this.",
   "cdn/value.d7648f88342d39eb02d2598b75a829acf0b1d81664e372909426675a03db4934.mp3"
  ]
 ],
 "valley": [
  [
   "A dragon. Okay. Let's compare flight notes.",
   "cdn/value.e3361fa271117ca79ff9605e68b1cf0c20852389ba723d0bc4803e5fc2003a98.mp3"
  ],
  [
   "Somebody built a castle without a single outlet.",
   "cdn/value.1ae813f7fb0f7b59ec52d9c56b957c0f8a7ca040a7b0f847df72231f30daf72e.mp3"
  ]
 ],
 "jet": [
  [
   "Let's open her up.",
   "cdn/value.1531069028470f4c4d1d413d0ce08be5c5100c289caf985925d39e83582a389e.mp3"
  ],
  [
   "Jarvis, how's my airspace?",
   "cdn/value.86a0c3a72db8e6e9b80b778e94a45455c0279026984a0a0834ea651114ed602d.mp3"
  ],
  [
   "And that would be the speed limit.",
   "cdn/value.93db3ec6546dafd1a1cd1f7d1c623faaba6c7f89e2d8dfabd701d32e068ca7f1.mp3"
  ]
 ],
 "land": [
  [
   "Yep. Felt that one.",
   "cdn/value.018d834886a330c5299f92532fc3709456484fbf64ac2343e955f6eaa438351f.mp3"
  ],
  [
   "Put the sidewalk on my tab.",
   "cdn/value.13d54add38d56c1869902591ae14de4046345517e47c2b7cd15885d03c3566e2.mp3"
  ]
 ],
 "beam": [
  [
   "Divert power to the chest.",
   "cdn/value.24bd312c9908617889b2a6bfc6e2cbc11e7056614b5daa0e14ea3f6c8520f36a.mp3"
  ],
  [
   "Here's the big one.",
   "cdn/value.1ad1f255ad996bef445d253e636354894611ab366acd322528269fdf5618f378.mp3"
  ]
 ],
 "lock": [
  [
   "Jarvis, mark 'em.",
   "cdn/value.f206bf7e4b37777fe55e1d1bddadf4739fbe80a160aa2919b0aaa4bd5f8b356c.mp3"
  ],
  [
   "Targets painted.",
   "cdn/value.023f7ebe41985fe9f22d7334838ca453af27c729c0817e4049d3e1950f75e426.mp3"
  ]
 ],
 "heat": [
  [
   "Palms are cooking. Give it a second.",
   "cdn/value.a7a3c3b31687899f86b64d62512ba8d5c75e8c53e9fea04ff4595f7b32585e6d.mp3"
  ],
  [
   "Okay, easy on the hardware.",
   "cdn/value.64c6546a5e9006737f84488cb1ef9df5f602b7476065286fdaa4d8c3e1b96794.mp3"
  ]
 ],
 "hurt": [
  [
   "Jarvis, run a damage check.",
   "cdn/value.4d18c2e7a52c5bcbbd68d14adc98df8613cfcd99f28ab20a1becc4ad26dcba5b.mp3"
  ],
  [
   "That sounded expensive.",
   "cdn/value.3c61a538f829a72fcf795607c654746685fc147ad13eed73b1d50dae20bca8b8.mp3"
  ]
 ],
 "gold": [
  [
   "Oh, we're collecting these? Fine.",
   "cdn/value.eb57169650293ba84482e65a6b9679ac1c2efc1dfc71734286797d886d69a466.mp3"
  ],
  [
   "Finally, a return on investment.",
   "cdn/value.61ca8adcf6d89a706122682b8413d456c8500113b0a11032ed8d74b1d7dabe96.mp3"
  ]
 ],
 "wet": [
  [
   "Good news. Seals work.",
   "cdn/value.f3605ef33efb3f01c2e07962d09310cdb5c757f901c3c2da11d55b1a68edfd19.mp3"
  ],
  [
   "Remind me to rinse out the boots.",
   "cdn/value.5df5207cccc9ad626b2516836ae8ca0ce851975df0c67f91f8feac4a28c8812c.mp3"
  ]
 ],
 "car": [
  [
   "I'll bring it back. Probably.",
   "cdn/value.d91851cb1c29897dd12cb67f48bdc32e9d7c9c292a6473c7e5305758b7297066.mp3"
  ],
  [
   "Huh. Forgot what a steering wheel felt like.",
   "cdn/value.e79c5361a5b01f67a17c48972ca47fe243f53fcc36b1e4972cc03845733f24a1.mp3"
  ]
 ],
 "boat": [
  [
   "Somebody really likes wood paneling.",
   "cdn/value.6be305116acc19bc7eca43b2e2cf233cd77c0ce883b60c46139876359e4ec4b1.mp3"
  ]
 ],
 "buggy": [
  [
   "Parker, you built a car? You built THIS car?",
   "cdn/value.5cbc739985d9623484de64f44dd8f024dbdfcb5f3e566eb242588e765b676c9d.mp3"
  ]
 ],
 "blazer": [
  [
   "Okay, Chief. Just borrowing the keys.",
   "cdn/value.eccba090c03af8e350259108e4797bee0c624f982134870ff02d58c435b84375.mp3"
  ]
 ],
 "tower": [
  [
   "Home sweet tax deduction.",
   "cdn/value.12ed86ea9163ff91064e6b962f3b973eabe3fc77fabf16702669ec217dda4be2.mp3"
  ]
 ],
 "ready": [
  [
   "Reactor's topped off. Your call.",
   "cdn/value.84511bb85f681f0b7d71dcaef1380f6c9a051a22f7d8b31c7c8b85ce8eabd2a7.mp3"
  ]
 ],
 "slam": [
  [
   "Special delivery.",
   "cdn/value.5b0ac1292deb2e426b370fbc15adb0b111b00744e30fe1bf39f1952f8b4fb7d7.mp3"
  ]
 ]
}
import {sound} from './heroMix'
let track,caption,old,next=0,visit=0,seen={},counts={}
function cut(){track?.stop(.07);track=null;if(caption)destroy(caption);caption=null}
export function starkRadio(p,fin){
 const v=p.voyage,j=p.armor||{},t=time.now,r=v.destination,ride=v.seat||p.deck?.boat,a=ride?.at||p.at
 if(p.lastTony==='ny'&&!inNY(p)){cut();p.lastTony=null}
 if(v.hero!==4||!v.inGame||v.hp<=0||p.crossing){cut();old=null;return}
 if(v.mode!==3||p.fittingRoom||p.relay||p.showroom){cut();return}
 const s={r,hp:v.hp,ride,jet:v.jet>.83,land:j.land>t,slam:j.slam,wet:p.motion.move.swims,fin:!!fin,heat:j.heat>.84,g:v.gannoidsBalance,beam:j.beam>t,lock:j.start!=null&&t-j.start>.32,ready:v.charge>=100,tower:r===3&&a.y>174&&a.y<190&&Math.hypot(a.x+2972,a.z)<34}
 let b=old;old=s
 if(!b||b.r!==r){cut();visit=t+(r===4?2:9);next=t+1;return}
 if(ride&&!ride.traffic||p.ignition?.voice?.playing||j.voice?.playing||j.until>t){cut();next=t+3;return}
 if(t<next||track?.playing||p.fallState)return
 let id=s.beam&&!b.beam?'beam':s.hp<43&&b.hp>=43?'hurt':s.fin&&!b.fin&&r===1?'fin':s.slam&&!b.slam?'slam':s.lock&&!b.lock?'lock':s.heat&&!b.heat?'heat':s.land&&!b.land?'land':s.jet&&!b.jet?'jet':s.ready&&!b.ready?'ready':!s.wet&&b.wet?'wet':s.tower&&!b.tower?'tower':s.g>b.g?'gold':null
 if(ride){if(ride!==b.ride)p.rideComment=t+(ride.traffic?2.4:1);if(!(t>=p.rideComment))return;p.rideComment=Infinity;id=ride.motorArt===1?'boat':ride.motorArt===8?'buggy':ride.traffic||ride.motorArt===16?'car':'blazer'}
 if(!id&&(r!==3||inNY(p))&&t>visit&&!v.fire.held&&!s.beam&&!v.boss){id=['','amity','valley','ny','lake'][r];visit=t+(r===4?48:140)}
 const pool=id==='lake'?lakeVisit[4]:bank[id];if(!id||!pool||seen[id]>t)return
 let n=counts[id]||0;counts[id]=n+1;let [line,file]=pool[n%pool.length];next=t+7;seen[id]=t+(id==='gold'?75:36)
 cut();track=sound(file,null,{rate:delivery(4),group:'voice'});p.lastTony=id
 caption=spawn({text:'IRON MAN   /   '+line,style:`position:absolute;bottom:${pointer.touch?'32%':'11%'};left:50%;transform:translateX(-50%);'+smokedPanel+'border-left:2px solid #90e4ff;max-width:68%;width:max-content;padding:9px 14px;font:600 clamp(14px,1.2vw,21px) Arial;color:#dff5ff;pointer-events:none;`,ends:t+(id==='lake'?5:4.1)})
}
