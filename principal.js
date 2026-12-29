import {redWish} from './savoy'
import {alpineWish} from "./singleMission"
import {bondWish} from "./commander"
import {jackWish} from "./jackProfile"
import {helenWish} from './helen'
import {familyWish} from './parrProfile'
import {wishes} from './willowWhispers'
import {smokedPanel} from "./colliderUI"
import {speaker} from 'lib/sound'
import {cast,worlds} from './catalog'
import {signs} from './linebook'
import {sound,quietEffort} from './heroMix'
import {namesNY,inNY} from './cityVoice'
import {equipped} from './outfits'

// This device hears its own performer, never a network copy of someone else's queue.
const rank={willow:7,roam:0,combat:1,world:2,traffic:2,ride:3,emote:4,skin:5,back:6}
function interval(){return 35+25*Math.random()}
function state(p){return p.lineDesk??={bags:new Map(),queue:[],active:null,vuAt:-1e6,combatAt:-1e6,alert:-1e6,rest:interval()}}
// Use the same cheek and jaw controls as the Amity performances. Sample the
// actual clip, without a second audio source or a separate playback clock.
const curves=new Map()
function mouth(a,p){
 if(a.i>1||!p.performer?.portraitBody||p.fittingRoom||p.voyage.hero!==a.i||p.voyage.mode!==3)return
 const b=p.performer
 if(!a.face){a.face=b;if(!b['avatar/mood'])b['avatar/mood']={on:3}}
 if(a.face!==b||!b['avatar/mood'])return
 if(!curves.has(a.file)&&typeof speaker()?.decodeAudioData==='function'){
  curves.set(a.file,null)
  files.bytes(a.file).then(bytes=>speaker().decodeAudioData(new Uint8Array(bytes).buffer)).then(buffer=>{
   const samples=buffer.getChannelData(0),stride=Math.round(buffer.sampleRate/25),envelope=[]
   for(let k=0;k<samples.length;k+=stride){let power=0;for(let x=k;x<k+stride&&x<samples.length;x+=4)power+=samples[x]*samples[x];envelope.push(Math.min(1,10*Math.sqrt(power/stride)))}
   curves.set(a.file,envelope)
  }).catch(()=>{})
 }
 const f=b['avatar/mood'],x=(time.now-a.started)*25*a.actor.voiceProfile.rate,n=Math.floor(x),e=curves.get(a.file)
 const open=e?(e[n]||0)*(1-x+n)+(e[n+1]||0)*(x-n):0
 f.on=3;f.n[0]=open*.84;f.n[2]=.19*open;f.more[0]=open*.45
}
function cut(j){
 const a=j.active;if(!a)return
 const f=a.face?.['avatar/mood'];if(f){f.on=0;f.n[0]=0;f.n[2]=0;f.more[0]=0}
 a.clip?.stop(0);if(a.label)destroy(a.label);j.active=null
}
function clear(j){cut(j);j.queue.length=0;j.arrival=null}
function pick(j,key,options){
 let b=j.bags.get(key);if(!b){b={stack:[]};j.bags.set(key,b)}
 if(!b.stack.length||b.stack.some(line=>!options.includes(line))){
  let a=b.stack=[...new Set(options)]
  for(let i=a.length-1;i>0;i--){let n=Math.floor(Math.random()*(i+1));[a[i],a[n]]=[a[n],a[i]]}
  if(a.length>1&&a[a.length-1]===b.last){let f=a[0];a[0]=b.last;a[a.length-1]=f}
 }
 return b.last=b.stack.pop()
}
function caption(p,a){
 if(!a)return
 if(p.voyage.hideDialogue){if(a.label){destroy(a.label);a.label=null}return}
 if(a.label)return
 const name=spawn({text:a.actor.name.toUpperCase(),style:'color:#97e6ff;letter-spacing:.1em;font:900 .74em/1.4 Arial;'})
 const copy=spawn({text:a.text,style:'color:#eef8ff;font:600 1em/1.35 Arial;'})
 a.label=spawn({children:[name,copy],style:`position:absolute;z-index:8900;left:50%;bottom:calc(env(safe-area-inset-bottom) + ${p.voyage.seat?.motorArt===84&&(pointer.touch||canvas.width<600)?(canvas.height>460?'34%':'27%'):a.kind==='skin'?(canvas.width<canvas.height?'89.5%':a.i>=27?'33%':'18.5%'):p.voyage.seat?.motorArt===84&&(pointer.touch||canvas.width<600)?(canvas.height>460?'34%':'27%'):pointer.touch?'29%':a.i===20&&p.voyage.seat?'24%':p.voyage.destination===11?'21%':'10%'});transform:translateX(-50%);pointer-events:none;width:max-content;max-width:min(87%,46em);padding:.52em 1.12em .62em;${smokedPanel}border-left:2px solid #93eaff;text-align:left;box-shadow:0 3px 12px #03091652;font-size:clamp(14px,2.08vmin,27px);${p.voyage.destination===11&&a.kind!=='skin'&&pointer.touch&&canvas.height>canvas.width&&!p.voyage.seat?'top:auto;bottom:49%;max-width:79%;font-size:clamp(10px,1.72vh,13px);':a.i===27&&a.kind!=='skin'&&(pointer.touch||canvas.width<760)?'bottom:auto;top:calc(env(safe-area-inset-top) + 63px);font-size:clamp(11px,2.6vmin,15px);max-width:74%;':a.i===27&&a.kind!=='skin'?'bottom:max(122px,10%);':''}${(p.voyage.seat?.motorArt===52||p.voyage.seat?.motorArt===51)?(pointer.touch?'top:auto;bottom:31%;max-width:55%;font-size:11px;':'max-width:55%;bottom:max(130px,14%);'):''}${a.i===29&&pointer.touch&&a.kind!=='skin'?'top:calc(env(safe-area-inset-top) + 52px);bottom:auto;width:54vw;max-width:54vw;font-size:10px;':''}`})
}
function muted(p,i){return i===39&&equipped(p,cast[i]).slot===4|| i===8&&!!equipped(p,cast[i])?.disableVoiceLines}
function pump(p,j){
 const now=time.now,v=p.voyage
 if(j.active&&(!j.active.clip?.playing||j.active.city&&!inNY(p)))cut(j)
 while(!j.active&&j.queue.length){
  const a=j.queue.shift(),{actor,kind,i}=a
  if(a.expire<now||!actor.isSpeaking||!actor.dialogue)continue
  if(kind!=='skin'&&(v.hero!==i||!v.inGame||v.mode!==3||v.hp<=0||p.fittingRoom||p.showroom||muted(p,i)))continue
  let bag=a.options.filter(line=>(a.oneOff||actor.dialogue.clips[line]||i===32&&kind==='skin')&&(!namesNY(line)||inNY(p)))
  if(!bag.length&&kind==='world')bag=actor.dialogue.futureWorld.filter(line=>actor.dialogue.clips[line])
  if(!bag.length)continue
  a.text=pick(j,a.key,bag);a.city=namesNY(a.text)
  quietEffort();a.file=a.oneOff||actor.dialogue.clips[a.text]
  let tone=i===40?(kind==='skin'?actor.skins.find(s=>s.id===a.key):equipped(p,actor))?.voiceOverride:null;let fear=i===32&&(kind==='skin'?a.key.endsWith('nolanverse_fear_toxin'):equipped(p,actor)?.voiceOverride?.filter==='fear');a.clip=!a.file?{get playing(){return time.now<now+4},stop(){}}:sound(a.file,null,{group:'voice',resonance:tone?({undead:'fear',vengeance:'mineral',rage:'chitin'})[tone]:fear?'fear':i===31?({insectoid_resonant_subtle:'chitin',crystalline_echo_subtle:'mineral'})[equipped(p,actor)?.voiceOverride?.filter]:null,cyber:tone==='qward'||i===31&&equipped(p,actor)?.voiceOverride?.filter==='cybernetic_metallic_subtle',forge:i===30&&equipped(p,actor)?.voiceOverride?.filter==='resonant_metallic_echo',hood:i===46&&(kind==='skin'?a.key.endsWith('peacemaker_kingdom_come'):equipped(p,actor).slot===5)||(i===30||i===31)&&equipped(p,actor)?.voiceOverride?.filter==='helmeted_subtle'||i===27&&equipped(p,actor)?.voiceOverride==='hood',gain:1.04,rate:tone?({undead:.84,vengeance:.76,rage:.93,qward:.87})[tone]:fear?.72:actor.voiceProfile.rate})
  a.started=now;j.active=a;if(kind==='roam')j.rest=interval()
  if(kind==='combat')j.combatAt=now+12+6*Math.random()
  if(kind==='ride')j.vuAt=now
 }
 if(j.active)mouth(j.active,p)
 caption(p,j.active)
}
export function submit(p,i,kind,key,options,oneOff){
 if(p.player!==me)return
 const actor=cast[i];if(!actor?.isSpeaking||!actor.dialogue||!options?.length||kind!=='skin'&&muted(p,i))return
 const j=state(p),now=time.now
 if(j.active?.kind==='willow'&&kind!=='skin'&&kind!=='back')return
 if(kind==='roam'&&(j.active||j.queue.length))return
 if(kind==='combat'&&(j.combatAt>now||j.active&&j.active.kind!=='roam'))return
 if(kind==='ride'&&key!==44&&key!==50&&key!==51&&key!==80&&key!==83&&now-j.vuAt<10)return
 if(kind==='back')clear(j)
 if(kind==='skin'){cut(j);j.queue.length=0}
 if(kind==='ride'&&j.active?.kind!=='back')cut(j)
 if(j.active&&(j.active.kind==='roam'||kind==='emote'&&j.active.kind==='emote'||rank[kind]>rank[j.active.kind]&&j.active.kind==='combat'))cut(j)
 j.queue=j.queue.filter(a=>a.kind!==kind&&a.kind!=='roam'&&a.expire>=now)
 const item={i,actor,kind,oneOff,key:actor.id+'/'+kind+'/'+key,options,expire:now+(kind==='world'?10:5)}
 j.queue.push(item);j.queue.sort((a,b)=>rank[b.kind]-rank[a.kind]);pump(p,j)
}
export function wardrobeLine(p,i,skin){
 const a=cast[i];if(i===39&&(skin.slot===4||muted(p,i))){clear(state(p));return}if(!a?.isSpeaking){clear(state(p));return}
 submit(p,i,'skin',skin.id,a.dialogue?.skinReactions[skin.id])
}
// Retain the original replies to a driver, but play them through the same channel.
export function driverReply(p,i,text,clip){
 const d=cast[i]?.dialogue
 if(!d||!clip||p?.voyage?.hero!==i||!p.voyage.seat?.traffic)return
 const line=text.replace(/\[.*?\]\s*/g,'')
 submit(p,i,'traffic','car',[line],clip)
}
export function roarBreak(p){clear(state(p))}
export function gestureLine(p,k){let i=p.voyage.hero;submit(p,i,'emote',k,cast[i]?.dialogue?.emotes[signs[k]])}
export function landed(p){const j=state(p);j.hit=time.now}
export function returned(p){const j=state(p);j.afterKO=true}
export function deployed(p){state(p).spawned=true}
export function principal(p,dt){
 if(p.player!==me)return
 const j=state(p),v=p.voyage,i=v.hero,actor=cast[i],d=actor?.dialogue,now=time.now
 // The Bond portal can still be covering the arrival camera after the handoff.
 const waitingForBond=v.destination===9&&(p.aligningGate||(v.seat?.motorArt===53||v.seat?.motorArt===52||v.seat?.motorArt===51?v.seat.at.space:p.at.space)!==15)
 const free=!waitingForBond&&v.inGame&&v.mode===3&&!p.crossing&&!p.fittingRoom&&!p.showroom&&!p.inquiry&&!v.story&&!p.relay
 if(j.active?.kind==='skin'&&(!v.inGame&&v.mode===0||free&&i!==j.active.i))cut(j)
 if(!free){
  if(j.paper){if(j.paper.style!==undefined)destroy(j.paper);j.paper=null}
  if(j.active?.kind!=='skin')cut(j)
  j.queue.length=0
  if(!v.inGame){j.inWorld=false;j.ride=null;j.arrival=null}
  pump(p,j);return
 }
 const place=worlds[v.destination-1]?.profile??String(v.destination)
 if(!j.inWorld||place!==j.place||j.spawned||j.hero!==i){
  if(j.active?.kind!=='skin')cut(j)
  j.queue.length=0;j.ride=null;j.inWorld=true;j.place=place;j.hero=i;j.spawned=false
  j.rest=interval();j.arrival=now+2;j.afterKO=false;j.hit=null;j.lastHit=p.enemyHitAt;j.alert=-1e6
 }
 const wish=p.at.space===13&&v.destination===7&&!v.seat&&v.hp>0&&p.willowRequest?.i===i&&p.willowRequest.until>now?p.willowRequest:null
 if(wish&&wish!==j.wish){
  clear(j);j.wish=wish;j.twig=true;j.alert=now;j.rest=interval();j.afterKO=false
  let entry=i===43||i===41?[actor.dialogue.oneWishWillowWish,null]:i===38||i===37?[actor.wish,null]:i===36?['✿   '+actor.wish,null]:i>=30?[d.oneWishWillowWish,d.clips[d.oneWishWillowWish]]:i===29?redWish:i===28?alpineWish:i===27?bondWish:i===26?jackWish:i===25?helenWish:i===24?familyWish:wishes[i];if(entry){let [text,clip]=entry
   if(actor?.isSpeaking&&d&&clip&&!muted(p,i))submit(p,i,'willow','twig',[d.oneWishWillowWish],clip)
   else j.paper=spawn({style:`position:absolute;z-index:8899;${i===43?"white-space:pre;":""}bottom:16%;left:50%;transform:translateX(-50%) rotate(${i===37?-4:-1}deg);${i===38?'text-shadow:2px -2px 2px #281e19;letter-spacing:.14em;':''}color:#402217;background:linear-gradient(95deg,#ccac7e,#f5e2b9 18%,#f8e8c4 61%,#f4deb4 65%,#ead1a5);font:italic 600 clamp(16px,2.5vh,26px)/1.25 Georgia,serif;border:1px solid #9b592e;outline:1px solid #ad5a3a;outline-offset:-5px;box-shadow:2px 6px 17px #0009;width:max-content;max-width:78%;text-align:center;padding:.75em 1.2em;pointer-events:none`,text,ends:wish.until})
  }
 }
 if(j.paper&&(!wish||j.wish!==wish)){if(j.paper.style!==undefined)destroy(j.paper);j.paper=null}
 if(wish){pump(p,j);return}
 if(j.active?.kind==='willow'&&p.at.space!==13)cut(j)
 if(!actor?.isSpeaking||!d||v.hp<=0||p.deathClock||p.fallState){clear(j);j.ride=null;return}
 if(i===20&&p.feral?.hot>now+1.25){cut(j);j.queue.length=0;return}
 if(muted(p,i)){j.arrival=null;j.queue.length=0;j.afterKO=false;if(j.active?.kind!=='skin')cut(j);pump(p,j);return}
 pump(p,j)
 if(j.afterKO){j.afterKO=false;j.alert=now;submit(p,i,'back','',d.respawnLines)}
 if(!j.twig&&p.at.space===13&&Math.hypot(p.at.x+77,p.at.z+25)<16&&d.worldReactions[place]?.length>1){j.twig=true;submit(p,i,'world',place+'-twig',d.worldReactions[place].slice(1))}
 if(j.arrival!=null&&now>=j.arrival){j.arrival=null;submit(p,i,'world',place,place==='obsession_san_fernando_valley'?d.worldReactions[place]?.slice(0,1):d.worldReactions[place]||d.futureWorld);j.twig=false}
 const ride=v.seat||p.deck?.boat||null
 if(j.ride!==ride){j.ride=ride;j.queue=j.queue.filter(a=>a.kind!=='ride')
  if(ride&&!ride.traffic&&!ride.coaster?.wheel){let id=ride.motorArt,lines=d.vuReactions[id]||d.futureVehicle
   if(id===83&&i===32&&lines?.length===2)lines=[lines[ride.batCar?.style===2?1:0]]
   submit(p,i,'ride',id,lines)}
 }
 const impact=j.hit!=null||p.enemyHitAt!=null&&j.lastHit!==p.enemyHitAt
 j.lastHit=p.enemyHitAt;j.hit=null
 if(impact){j.alert=now;if(!ride&&Math.random()<.52)submit(p,i,'combat','',i>=27&&i<31?d.combatQuips.slice(1):d.combatQuips)}
 if(v.hit>.05||v.fire.held||v.fight.held||p.riotActive||p.valeCombat>now||v.boss||p.plunge)j.alert=now
 if(now-j.alert<7){if(j.active?.kind==='roam')cut(j);return}
 const at=ride?.at||p.at
 const moving=Math.hypot(at.x-(j.x??at.x),at.y-(j.y??at.y),at.z-(j.z??at.z))>.35*dt
 j.x=at.x;j.y=at.y;j.z=at.z
 if(moving&&dt>0&&!j.active&&!j.queue.length&&!p.vuPlacement){j.rest-=dt;if(j.rest<=0){j.rest=interval();submit(p,i,'roam','',d.ambientFreeRoam)}}
}
export function alkaliLine(p,k){let [line,file]=[["Alkali Lake... damn place still smells like cold steel, gun oil, and bad memories.","cdn/value.1ae59125c3020208cb45687ef7f3a0d500502709d4bdab6dc3b84f782e80a2d7.mp3"],["That tank... spent a lifetime tryin' to forget this room. Still makes my knuckles itch.","cdn/value.3e7f7a8b0acbd8e08b380f183fde180f7c2ced980642028efeb6e97ad95dd7df.mp3"],["Whoa—super-secret snowy concrete bunker with razor wire? Okay, definitely getting 'do not touch the glowing vats' vibes in here.","cdn/value.bd00c5379cc96ae35c238876171e86704d9b8d26205d50d7fc02f210e2920c49.mp3"]][k];submit(p,p.voyage.hero,'world','alkali'+k,[line],file)}
