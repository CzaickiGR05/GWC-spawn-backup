import {breaths} from './foleyBank'
import {effort as sound,speaking,quietEffort} from './heroMix'
import {equipped} from './outfits'
import {cast} from './catalog'
import {merged} from './gamma'
// Timbre and register by roster position. Last two are Smart Hulk and Weapon XI.
const register=[[0,1],[1,.94],[2,1.08],[3,1.05],[4,1.08],[4,.83],[0,1.08],[5,1.04],[3,.94],[5,.96],[5,1.12],[11,.84],[8,.89],[5,.86],[6,1],[7,.97],[9,.83],[10,.78],[0,.87],[10,1.09]]
export function exert(p,dt,talking){
 const v=p.voyage,h=v.hero,t=time.now,m=p.motion.move
 if(h===18)return
 const j=p.exertion??={last:{}}
 if(!v.inGame||v.mode!==3||p.crossing||p.fittingRoom||p.showroom){j.hp=v.hp;j.air=false;j.run=0;if(!v.inGame||v.mode!==3)j.clip?.stop(.08);return}
 const key=h===12&&merged(p)?18:h===8&&equipped(p,cast[h]).disableVoiceLines?19:h
 if(j.key!==key){j.clip?.stop(.06);Object.assign(j,{key,hp:v.hp,air:false,run:0,next:0,idle:t+12+Math.random()*10})}
 const [bank,rate]=register[key],speed=Math.hypot(m.x,m.z),loss=j.hp-v.hp,land=j.air&&!m.airborne&&j.vy< -11,leap=!j.air&&m.airborne&&m.vy>3,surface=j.wet&&!m.swims
 j.hp=v.hp;j.air=m.airborne;j.vy=m.vy;j.wet=m.swims
 if(talking||speaking()||p.bark?.playing||p.ramble?.voice?.playing||p.visitorVoice?.playing||p.armor?.voice?.playing||p.gridVoice?.playing||p.radio?.playing||p.gamma?.taunt?.playing){quietEffort();j.run=0;return}
 function play(k,gain,delay){
  let i=j.last[k]===undefined?Math.floor(Math.random()*2):1-j.last[k];j.last[k]=i
  j.clip?.stop(.055);j.kind=k;j.next=t+delay;j.idle=t+18+Math.random()*19
  j.servo?.stop(.05)
  if(key===11){
   j.servo=sound(breaths[11][k+i],null,{gain:gain*.58,rate:.87+.08*Math.random()})
   j.clip=sound(breaths[4][k+i],null,{gain,rate:.91+.08*Math.random(),group:'voice'})
   return
  }
  j.clip=sound(breaths[bank][k+i],null,{gain,rate:rate*(.94+.12*Math.random()),group:'voice'})
 }
 if(v.hp<=0){if(loss>0){play(4,.88,2)}return}
 if(loss>0&&(j.kind!==2||t>=j.next||loss>=20)){play(2,loss>=15?.79:.59,.66);return}
 if(v.seat||p.deck||m.swims||p.fallState||p.inquiry||v.hover){j.run=0;return}
 if(speed>5&&!j.air)j.run=Math.min(6,j.run+dt);else if(speed>1)j.run=Math.max(0,j.run-dt*.4)
 const tired=j.run>3&&speed<1;if(speed<1)j.run=0
 if(t<j.next||talking||p.bark?.playing||p.ramble?.voice?.playing||p.visitorVoice?.playing||p.armor?.voice?.playing||p.gamma?.vocal?.playing||p.gridVoice?.playing||p.applauseAt>t)return
 if(v.fight.pressed||p.effortTap===t)play(0,.5,.56)
 else if(land||leap)play(0,land?.41:.32,.74)
 else if(surface||tired)play(6,.4,1.6)
 else if(t>j.idle&&!j.air&&speed<.25&&!v.fire.held&&!v.boss&&!p.riotActive)play(6,v.hp<40?.32:.18,1.7)
}
