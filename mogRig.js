import {equipped} from './outfits'
import {gizmo} from './gizmo'
const {sin,cos,min,abs}=Math
export function little(at,r,skin){let o=spawn({at,rotation:[0,r,0],fitting:true,passable:true});o.cut=skin?.slot||1;o.bits=[];pose(o);return o}
function pose(o,p){let j=p?.mog||{},t=time.now,m=p?.motion.move,v=p?.voyage,seat=v?.seat,run=m&&!seat?min(1,Math.hypot(m.x,m.z)/5):0,b=sin(t*21)*run,roll=j.roll>t||j.drop,hot=j.flash>t,shield=!seat&&(j.bright||hot),aim=j.arrow>t,h=j.end>t?sin((j.end-t)*9):0,em=j.emEnd>t,scale=roll?.001:1
function bit(i,parent,k,x,y,z,a=0,r=0,d=0,s=scale){if(o.cut===5&&k<=4)k+=30;let l=o.bits[i]??=spawn({plush:k,passable:true,at:[parent,x,y,z],rotation:[0,0,0],size:[1,1,1]});l.at=[parent,x,y,z];l.rotation=[a,r,d];l.size=[s,s,s];return l}
let body=bit(0,o,0,0,.257+.02*abs(b)+.005*sin(t*4)+.13*h,0,j.combo===1?h*6.28:j.combo===2?-h:0,0,.05*sin(t*3)),head=bit(1,body,1,0,.291,-.02,.06*sin(t*3),j.no>t?.58*sin(t*24):.18*sin(t*1.6),.08*sin(t*2))
for(let i=0;i<2;i++){let s=i?1:-1;bit(2+i,head,2,s*.156,0,0,0,i?0:Math.PI,s*(.09*sin(t*5)+.19*b+(shield?-.42:.12*sin(t*31)*Math.max(0,cos(t*2)))))
bit(4+i,body,3,s*.137,.091,0,shield&&i?2.59:seat?.motorArt===44?1.18+s*(seat.turnInput||0)*.24:seat||aim?1.55:em||j.song>t?2+.43*sin(t*14):.24+s*b+1.6*h,0,s*(shield&&i?-.31:.28));bit(6+i,body,4,s*.073,-.14,0,seat?1.46:j.combo===2?h*1.9:-s*b);bit(8+i,head,13,s*.076,.014,-.16,0,0,0,shield||sin(t*2)>.997?scale:.001)}
bit(10,o,8,0,.235,0,t*16,0,0,roll?1:.001);bit(11,o,7,0,0,0,0,0,0,seat&&seat.motorArt!==44?1:.001);bit(12,o,5,-.14,.36,-.227,0,0,0,aim&&o.cut!==5?1:.001);bit(13,o,14,-.15,.4,-.2,0,0,0,hot?1:.001)
let cut=o.cut;if(cut>1){function gear(parent,k,y=0,z=0){let b=spawn({movieGear:k,at:[parent,0,y,z],rotation:[0,0,0],passable:true});o.bits.push(b);return b}
if(!o.bits[14]){gear(head,cut);if(cut===2)for(let i of [-1,1])o.bits.push(spawn({tintLens:i===1?2:1,at:[head,i*.082,.013,-.194],size:[.123,.078,.001],passable:true}));if(cut===3||cut===5)gear(body,10+cut);if(cut===5)gear(body,25)}
if(cut===4)o.bits[14].rotation.z=.06*b+.025*sin(t*5);if(cut===5){let bow=o.bits[16];bow.at=aim?[body,-.14,.1,-.23]:[body,0,0,.175];bow.rotation=[0,aim?0:1.57,aim?0:.79]}}
}
export function step(){for(let p of having('player','voyage')){let v=p.voyage,o=p.littleRig,own=p.player===me;if(v.hero!==21||!v.inGame||p.crossing){if(o){for(let b of o.bits)destroy(b);destroy(o);p.littleRig=null}if(own&&p.size.y<.8){p.size=[.6,1.8,.6];p.at.y+=.54;p.motion.move.step=.32}if(p.mog){p.mog.hud&&destroy(p.mog.hud);for(let b of p.mog.mob||[])destroy(b);p.mog=null}continue}
if(own&&p.size.y!==Math.fround(.72)){p.size=[.43,.72,.43];if(!v.seat)p.at.y-=.54}let skin=equipped(p,gizmo);if(o&&o.cut!==skin.slot){for(let b of o.bits)destroy(b);destroy(o);o=null}if(!o)o=p.littleRig=little([p,0,-.36,0],0,skin);o.at=v.seat?.motorArt===44?[v.seat,0,.052,.106]:[p,0,v.seat?.09:-.36,v.seat?-.09:0];pose(o,p);if(p.mog?.hud&&(v.mode!==3||v.seat&&v.seat.motorArt!==44)){destroy(p.mog.hud);p.mog.hud=null}}}
