import {equipped} from './outfits'
import {stripe} from './alpha'
const {sin,cos,min,abs}=Math
export function gremlin(at,r,skin,ally=false){let o=spawn({at,rotation:[0,r,0],fitting:true,passable:true});o.cut=skin?.slot||1;o.bits=[];o.ally=ally;animate(o);return o}
export function goneGremlin(o){if(o){if(o.booster)destroy(o.booster);for(let b of o.bits)destroy(b);destroy(o)}}
export function animate(o,p){let j=p?.alpha||{},t=time.now,m=p?.motion.move,seat=p?.voyage.seat||j.cab,run=m&&!seat?min(1,Math.hypot(m.x,m.z)/5):o.ally?.8:0,b=sin(t*19)*run,d=j.dash>t,f=j.end>t?(j.end-t)/j.duration:0,h=sin(f*3.14),idle=!p||run||seat||h||j.drop?-1:Math.floor(t/3)%5,a=o.ally?6:0,fluff=o.cut===3
function bit(i,k,parent,x,y,z,u=0,r=0,w=0){k+=(o.cut-1)*20;let l=o.bits[i]??=spawn({scales:k,passable:true,at:[parent,x,y,z],rotation:[0,0,0]});l.scales=k;l.at=[parent,x,y,z];l.rotation=[u,r,w];return l}
const spin=j.combo===2?f*2*Math.PI:0,husk=o.cut===2,hip=husk?.059:.076
let body=bit(0,a,o,0,(fluff?.197:.302)+.023*abs(b)+.006*sin(t*5)-(d?.065:j.land>t?.049:0),0,d?-1:j.drop?-.76:seat?-.4:-.22-.5*h*(j.combo===1),spin),head=bit(1,a+1,body,0,fluff?.317:.35,-.056,.24+.1*sin(t*4)+.32*h,idle===2?.54*sin(t*3):.12*sin(t*2),.06*sin(t*5))
for(let i=0;i<2;i++){let s=i?1:-1;bit(2+i,2,head,s*(fluff?.15:.102),0,0,0,i?0:3.14,s*(j.drop||d?-.78:.09*sin(t*6)+.14*sin(t*34)*Math.max(0,cos(t*3))))
bit(4+i,a+3,body,s*(husk?.104:.128),.22,0,seat?1.75+s*.12*sin(t*6):j.em>t||j.howl>t?2+.5*sin(t*14):j.bright&&i?2.51:j.drop?1.52:d?1.05+b:idle===0&&i?2.12:idle===1?1.25+.09*sin(t*33):.32+s*b+h*(j.combo===2?2.4:1.46)+(j.fire>t&&i?1.5:0),s*h*(2*f-1),s*(idle===1||idle===0&&i||j.bright&&i?-.35:.19));bit(6+i,a+4,o,s*hip*cos(spin),(fluff?.19:husk?.294:.303)+.02*abs(b),-s*hip*sin(spin),seat?1.4:-s*b+(spin&&i?.53*h:0),spin,s*.15);bit(8+i,j.frenzy>t?11:10,head,s*(fluff?.072:.051),fluff?.009:.026,fluff?-.135:-.104,0,0,s*.36)}if(o.cut===2&&!o.acidMistEmitter){o.acidMistEmitter=spawn({fitting:true,at:[body,0,.26,.02],passable:true,color:[.75,.14,123],'fx/emit':{smoke:.055,push:[0,.32,0],lasts:.4}});o.bits[11]=o.acidMistEmitter}if(!a)bit(10,5,head,0,0,0,.1*b,0,.11*sin(t*27)*Number(idle===2))}
export function step(){for(let p of having('player','voyage')){let v=p.voyage,o=p.alphaRig,j=p.alpha,own=p.player===me;if(v.hero!==22||!v.inGame||p.crossing){if(o){goneGremlin(o);p.alphaRig=null}if(j){for(let b of j.pack||[])goneGremlin(b);if(j.hud)destroy(j.hud);j.cleanup?.();p.alpha=null}if(own&&p.size.y===Math.fround(.85)){p.size=[.6,1.8,.6];p.at.y+=.475;p.motion.move.step=.32}continue}
if(own&&p.size.y!==Math.fround(.85)){if(!v.seat)p.at.y+=(.85-p.size.y)/2;p.size=[.44,.85,.44]}let skin=equipped(p,stripe);if(o&&o.cut!==skin.slot){goneGremlin(o);o=null}if(!o)o=p.alphaRig=gremlin([p,0,-.425,0],0,skin);const raised=v.seat&&v.seat.motorArt!==44&&!j?.cab
// Seat top meets folded thighs. Keep the short Mogwai at dashboard height.
const lift=skin.slot===3?.157:.089
if(raised){
 const cushion=[p,0,lift+(skin.slot===3?.029:.166),-.09]
 if(!o.booster)o.booster=spawn({plush:7,passable:true,at:cushion,size:[1,skin.slot===3?1:1.17,1]})
 o.booster.at=cushion
}else if(o.booster){destroy(o.booster);o.booster=null}
o.at=j?.cab?[j.cab,0,j.lift,j.slide]:v.seat?.motorArt===44?[v.seat,0,.012,.14]:[p,0,raised?lift:-.425,v.seat?-.1:0];animate(o,p);if(j?.hud&&(v.mode!==3||v.seat)){destroy(j.hud);j.hud=null}}}
