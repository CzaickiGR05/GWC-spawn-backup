import {hasRead} from './readActive'
import {delivery} from './delivery'
import {equipped} from './outfits'
import {wade} from './wade'
import {cancel} from './mercAction'
import {sound} from './heroMix'
import {insideWestview} from './hexField'
const takes=[
 ["Hey there! Yeah, you holding the controller. Don't drop me off a roof.",5.4,'cdn/value.f95d68e5a14d37c8ac7ab9a0319fd1bc3da9280a5855d47f0e5436a7a763dc6b.mp3'],
 ['Maximum effort! Somebody clip that!',3.9,'cdn/value.63359a20103e8cd4d8408d44cf55d19a7684b88c7e9f8ee24918086036dacabb.mp3'],
 ["Really? That's the button you pressed?",2.9,'cdn/value.4331f6beb1b22217fd689d3af2ea25be676b8b41c78b56a01c7aa7fe140dfc98.mp3'],
 ["Oh, that was brutal—and we're still keeping a T-rating!",5.6,'cdn/value.ac0fcf337c5c08b496e968ed7d2f2027f5d42357b66b4f5de94586dd0b1f823a.mp3'],
 ['Whoa, did we just drop the budget to 1950s cable?',4.2,'cdn/value.d3d276779c9bd133ecf7cec88a2ffdc212236ac5784108283f0f183aeaa394a6.mp3']
]
let speaker,caption,until=0
export function quiet(){speaker?.stop(.07);speaker=null;if(caption&&until>time.now)destroy(caption);caption=null}
export function jab(p,k){
 let j=p.merc||(p.merc={}),[text,len,src]=takes[k]
 if(k<4){if(j.super>time.now||p.fallState||p.voyage.seat||p.voyage.fire.held||p.voyage.focusGun.held||p.voyage.lt.held)return;cancel(j);p.shoulder=false;p.touchAim=false}
 quiet()
 if(k<4){j.em=time.now+Math.min(4,len);j.face=k;j.emStart=time.now;j.idle=0}
 else j.surprise=time.now+1.2
 if(hasRead(p)||equipped(p,wade).disableVoiceLines)return
 speaker=sound(src,null,{rate:delivery(8),group:'voice',gain:1});until=time.now+len+.1
 caption=spawn({style:`position:absolute;bottom:${pointer.touch?'29%':'16%'};left:50%;transform:translateX(-50%);max-width:78%;background:linear-gradient(100deg,#170c17f5,#081525e8);border-left:5px solid #dc3348;padding:10px 18px;text-align:center;font:700 clamp(14px,1.52vmin,24px)/1.35 Arial;color:#fff0ce;pointer-events:none;`,text,ends:until})
}
export function remarks(p,j,dt){let v=p.voyage,t=time.now;if(v.mode!==3||v.hp<=0){quiet();return}
 if(speaker&&equipped(p,wade).disableVoiceLines)quiet()
 let inside=insideWestview(v.seat?.at||p.at);if(inside&&!j.inside)jab(p,4);j.inside=inside
 if(j.hp>v.hp)j.regen=t+2.4
 if(v.hp<100&&t>=(j.regen||0))v.hp=Math.min(100,v.hp+12*dt);j.hp=v.hp
}
