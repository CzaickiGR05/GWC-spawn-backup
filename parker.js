import {smokedPanel} from './colliderUI'
import {hasRead} from './readActive'
import {delivery} from './delivery'
import {sound} from './heroMix'
const barks=[
 ["Hey everyone! Friendly neighborhood Spider-Man, reporting in.",3.9,"cdn/value.c93819fac4443628796fa7010a75e3eac13fc8c51888be7bac25d96fa714c656.mp3"],
 ["Yeah! Now that's how you stick a landing!",3.5,"cdn/value.effbcea17780e72c187ac5f6fdd779e3d62d3c1e47553de49aa849b20cb47aa7.mp3"],
 ["Seriously? I left my laundry in the dryer for this?",4,"cdn/value.719ad6ca17534c188559771ad1aaa030e25164ea501ba88c27291a3ab174e026.mp3"],
 ["Hah! Okay, admit it—you walked right into that one.",4.4,"cdn/value.1d42e7abceffd50a4b6cbd9c2f0ec6d1483d7befee0b6866ed1e3cb48dc49f2e.mp3"],
 ["Is that a shark fin? Okay. No low swings.",4.5,"cdn/value.124d357f577632612878331b75181804a7c380b720c1024d51790fe0d77c4022.mp3"],
 ["A dragon, a castle, and not a single parking ticket. I could get used to this.",5.5,"cdn/value.512d349b1b1960c15d6f5f1403274653a63de9c45239cb5ea38cfb3c190e5790.mp3"]
]
const subt=spawn({style:'display:none',text:''})
let speech=null,expiry=0,region=0
export function peterSays(p,k){
 const needed=k===5?2:k===4?1:0
 if(needed&&p.voyage.destination!==needed)return
 if(hasRead(p)){if(k<4)p.spEmote={k,start:time.now,length:[1.54,1.48,2.1,1.74][k]};return}
 region=needed
 const [line,take,file]=barks[k];speech?.stop(.05);p.bark=speech=sound(file,null,{rate:delivery(3),group:'voice'});expiry=time.now+take
 subt.text='SPIDER-MAN   /   '+line
 subt.style=`position:absolute;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom) + ${pointer.touch?'31%':'9%'});border-left:2px solid #90e4ff;max-width:67%;width:max-content;padding:9px 14px;'+smokedPanel+'font:600 clamp(14px,1.17vw,22px)/1.32 Arial;text-align:center;color:#fff5da;pointer-events:none;`
 if(k<4)p.spEmote={k,start:time.now,length:[1.54,1.48,2.1,1.74][k]}
}
export function peterPose(p){
 const v=p.voyage,active=v.hero===3&&v.mode===3&&v.hp>0&&!p.relay&&!p.crossing&&!p.showroom&&!p.fittingRoom
 if(speech&&(!active||time.now>=expiry||(region&&v.destination!==region))){speech.stop(.1);speech=null;subt.style='display:none'}
 let e=p.spEmote;if(!e)return
 const u=(time.now-e.start)/e.length
 if(!active||p.spBusyUntil>time.now||v.seat||p.fallState||u>=1||p.motion.move.airborne||p.motion.move.swims||Math.hypot(p.walk.move.right,p.walk.move.forward)>.2){p.spEmote=null;return}
 v.spPose=21+e.k;v.spPhase=u
}
