import {sound} from './heroMix'

// Chief: Chris iP95p4xoKVk53GoZ742B; Hooper: Will bIHbv24MWmeRgasZH58o.
const lines={
 intro:["Hooper! … Oh, God. It’s just me.",5.3,'cdn/value.e0fe0a70350abf8790d9637b782baacdefdf93704ed5196eccb8a7d13d7a4357.mp3'],
 tank:["There! Hooper’s air tank. Gotta grab it.",3.9,'cdn/value.57a8ed4cabf44e3a97cf349e7534f2b662362944fb9905e8a01e6d5ab65df2f2.mp3'],
 throw:["Up front. Then right in his mouth.",3.4,'cdn/value.1b6a5085ea3b8b24c9a6ef433cc2b1a2742b7b93a60edc559e4da972d9d709ec.mp3'],
 climb:["Deck’s going under! Get up that mast!",4.1,'cdn/value.f1072a810632849168d7a0e685c3289f3387857679eb957162461c516f7a8f12.mp3'],
 brace:["Hold on! Here he comes!",2.1,'cdn/value.ee83e9cd417a1f6f1f8775858f3a68ccea3fe91f5c785ad0b79984eeafe25260.mp3'],
 rifle:["Steady, Martin. Get him close. Hit that tank.",3.9,'cdn/value.dce32fea30b08dd9f98f085d9a39fb9d66bb021689e8b30a962d6a64eaf9818e.mp3'],
 blow:["Blow up! Come on, blow up!",2.9,'cdn/value.8715cff5d3c4bceda0e281b2a9a74572f37153f5423746c2a7b46c4d867c458f.mp3'],
 smile:["Smile, you son of a—!",2.4,'cdn/value.45d0477c66533554b609fae8b7a750712cd58fee27856a5bb8b46b7fba93dcb5.mp3'],
 reunion:["Martin! I thought I lost you!",3.3,'cdn/value.1e512a8992d85e8f28b20bba2346f9d7759e7f9ebed968963e73cc7897219322.mp3'],
 shore:["Hooper! … Grab a barrel. Let’s go home.",4.2,'cdn/value.b08cb411dd0a19cf156d949f67735c8f0e63101665ffe48c2e315ecd052be930.mp3']
}
const hits={
 water:['cdn/sfx-short-footstep-splash-in-surf.mp3',.26],
 pickup:['cdn/sfx-heavy-metal-scuba-cylinder-clunk-strap-rattle.mp3',.51],
 lunge:['cdn/sfx-huge-wave-crashes-over-boat-deck-spray.mp3',.58],
 throw:['cdn/sfx-heavy-object-air-whoosh.mp3',.45],
 wedge:['cdn/sfx-steel-pipe-crushed-metal-dent-hiss.mp3',.59],
 step:['cdn/sfx-single-heavy-boot-on-hollow-dock-plank.mp3',.23],
 crack:['cdn/sfx-dry-wood-cracking-splintering-break.mp3',.56],
 ram:['cdn/sfx-massive-impact-wood-boat-hull-splintering-crunch.mp3',.83],
 brace:['cdn/sfx-thick-hemp-rope-pulled-taut-creak.mp3',.43],
 shot:['cdn/sfx-single-m1-garand-rifle-shot-crisp-crack-deep-outdoor-echo.mp3',.61],
 ping:['cdn/sfx-m1-garand-empty-steel-clip-eject-bright-metallic-ping.mp3',.68],
 reload:['cdn/sfx-rifle-reload-metal-cartridges-bolt-click.mp3',.44],
 hit:['cdn/sfx-heavy-wet-fleshy-thump-water-splatter.mp3',.33],
 splash:['cdn/sfx-huge-ocean-splash.mp3',.47],
 boom:['cdn/sfx-thunderous-pressurized-tank-explosion-ocean-water-geyser-roaring-spray.mp3',.95],
 fail:['cdn/sfx-terrifying-orchestral-low-brass-sting.mp3',.43],
 win:['cdn/sfx-distant-seagulls-over-gentle-surf.mp3',.23]
}
const beds={
 ocean:'cdn/sfx-wind-and-heavy-ocean-swells-against-boat-loop.mp3',
 flood:'cdn/sfx-water-rushing-into-flooded-wooden-cabin-gurgling-loop.mp3',
 strain:'cdn/sfx-wooden-boat-hull-creaking-ropes-straining-waves-lapping-loop.mp3',
 gale:'cdn/sfx-strong-wind-whistling-through-mast-rigging-halyards-slapping-loop.mp3',
 pulse:'cdn/sfx-steady-heartbeat-double-thump-close-loop.mp3',
 hunt:'cdn/music-suspense-pulsating-cellos-low-strings-loop.mp3',
 home:'cdn/music-triumphant-orchestral-finale-immediate-soaring-horns-joyous-sweeping-strings-ocean-adventure-major-key-loop.mp3'
}
export function score(s){
 const a=s.audio={beds:{},shots:new Set(),paused:false,ended:false,won:false,voice:null}
 const quiet=()=>{for(const c of a.shots)c.stop(.04);a.shots.clear();a.voice?.stop(.04);a.voice=null}
 const speak=()=>{a.voice=sound(a.line[2],null,{group:'voice',from:Math.max(0,s.t-a.start)})}
 s.say=key=>{
  if(a.ended||!lines[key])return
  a.voice?.stop(.04);a.line=lines[key];a.start=s.t
  s.words=a.line[0];s.until=s.t+Math.max(3,a.line[1]+.23)
  if(!a.paused)speak()
 }
 s.fx=key=>{
  if(a.ended||a.paused||!hits[key])return
  if(key==='boom'||key==='win')a.won=true
  if(key==='fail'){quiet();a.line=null;s.until=0}
  const [name,gain]=hits[key],pitch=key==='step'||key==='water'||key==='shot'||key==='hit'
  const c=sound(name,null,{gain,rate:pitch?1+.065*Math.sin(17*s.t):1,group:key==='fail'?'music':'sfx'})
  if(c)a.shots.add(c)
 }
 s.mute=value=>{
  if(a.ended||a.paused===value)return
  a.paused=value
  if(value){quiet();for(const b of Object.values(a.beds))b.clip.gain=0}
  else if(a.line&&s.t-a.start<a.line[1]-.08)speak()
 }
 s.stop=()=>{
  if(a.ended)return
  a.ended=true;quiet();s.words='';s.until=0
  for(const b of Object.values(a.beds))b.clip.stop(.12)
  a.beds={}
 }
 function ride(key,gain,speed,rate=1){
  let b=a.beds[key]
  if(!b){
   if(!gain)return
   const clip=sound(beds[key],null,{group:key==='home'||key==='hunt'?'music':'sfx',loop:true,gain:gain*speed,rate})
   if(!clip)return
   b=a.beds[key]={clip,value:0,rate}
  }
  b.value+=(gain-b.value)*speed
  if(!gain&&b.value<.002){b.clip.stop(.04);delete a.beds[key];return}
  b.clip.gain=b.value
  if(rate!==b.rate){b.rate=rate;b.clip.rate=rate}
 }
 s.mix=dt=>{
  if(a.ended||a.paused)return
  for(const c of a.shots)if(!c.playing)a.shots.delete(c)
  const home=a.won||s.stage==='win'||s.stage==='out',fail=s.stage==='fail',active=!home&&!fail
  const breath=s.focus||s.final,fast=1-Math.exp(-14*dt),soft=1-Math.exp(-3*dt)
  const air=active?(breath?.21:s.aim?.71:1)*(a.voice?.playing?.56:1):0
  ride('ocean',home?.095:fail?.034:air*.15,fast)
  ride('flood',s.beat===0?air*.21:0,soft)
  ride('strain',air*(s.beat===2?.07:.22),fast)
  ride('gale',s.beat?air*.19:0,fast)
  ride('pulse',active&&breath?(s.final?.39:.29):0,fast,s.final?1.08:.93)
  ride('hunt',active&&!s.final?(s.stage==='intro'?.08:s.beat===0?.105:s.beat===1?.16:.18+.045*s.pass)*(s.focus?.31:1):0,fast)
  ride('home',home?(s.stage==='out'&&s.age<1?.21:.34):0,soft)
 }
}
