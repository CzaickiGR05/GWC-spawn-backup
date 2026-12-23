import {hasRead} from './readActive'
import {delivery} from './delivery'
import {sound} from './heroMix'
const words=[
 ['MARC','Keep moving. The night belongs to Khonshu.',3.5,'cdn/value.073d3d129371bbd9e16507cb04ccb0f007890378f3997f6647a718e91c52c97d.mp3'],
 ['MARC',"Justice is served—and Steven didn't even have to see it.",4.1,'cdn/value.5810e0b3623c764e27dad7049059f01d67553be9b317eee0a1c7ba76ddee899b.mp3'],
 ['STEVEN',"Whoa, mate, maybe let's not do that again, yeah?",4,'cdn/value.4c49e3751d1845bbc8eeb76ffc382647ddd32e4960082df90b150eb32ffccc24.mp3'],
 ['KHONSHU','You think you can outrun the moon?',3,'cdn/value.1ad92798bc10d5baec5e21a5c82a5434a744646e05312c1763589c0c8eced17c.mp3'],
 ['MARC','Steven? You still with me, buddy?',2.4,'cdn/value.b5ac3d59199fe64b50ae0b4481622245606ed5e87cdfa5cf59b4a3cac58a1542.mp3']]
let cap,voice,until
export function hushMoon(){voice?.stop(.08);voice=null;if(cap&&until>time.now)destroy(cap);cap=null}
export function gesture(p,k){
 let j=p.luna||(p.luna={}),t=time.now,v=p.voyage
 if(v.seat||p.fallState||p.shoulder||p.motion.move.airborne||p.motion.move.swims||j.ult>t||j.dash>t||j.swing>t||j.aim>t||v.hp<=0)return
 hushMoon();let [who,line,len,src]=words[k];until=t+len+.12
 j.em=until;j.sign=k;j.spoke=t;j.idle=0
 if(hasRead(p))return
 voice=sound(src,null,{group:'voice',gain:k===4?.72:1,rate:k===3?.87:who==='STEVEN'?1:delivery(9)})
 cap=spawn({text:who+'    /    '+line,ends:until,style:`position:absolute;bottom:${pointer.touch?'31%':'16%'};left:50%;transform:translateX(-50%);max-width:78%;background:linear-gradient(105deg,#101826ef,#14253ded);border-left:4px solid #efcc83;padding:11px 18px;text-align:center;font:700 clamp(14px,1.5vmin,23px)/1.38 Arial;color:#f4faff;pointer-events:none`})
}
