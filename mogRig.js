import {equipped} from './outfits'
import {gizmo} from './gizmo'
const {sin,cos,min,abs}=Math
export function little(at,r,skin){let o=spawn({at,rotation:[0,r,0],fitting:true,passable:true});o.cut=skin?.slot||1;o.bits=[];pose(o);return o}
function pose(o,p){let j=p?.mog||{},t=time.now,m=p?.motion.move,v=p?.voyage,seat=v?.seat,run=m&&!seat?min(1,Math.hypot(m.x,m.z)/5):0,b=sin(t*21)*run,roll=j.roll>t||j.drop,hot=j.flash>t,shield=!seat&&(j.bright||hot),aim=j.hold>t&&!roll,h=j.end>t?sin((j.end-t)*9):0,em=j.emEnd>t,scale=roll?.001:1
function bit(i,parent,k,x,y,z,a=0,r=0,d=0,s=scale){if(o.cut===5&&k<=4)k+=30;let l=o.bits[i]??=spawn({plush:k,passable:true,at:[parent,x,y,z],rotation:[0,0,0],size:[1,1,1]});l.at=[parent,x,y,z];l.rotation=[a,r,d];l.size=[s,s,s];return l}
let body=bit(0,o,0,0,.257+.02*abs(b)+.005*sin(t*4)+.13*h,0,j.combo===1?h*6.28:j.combo===2?-h:0,0,.05*sin(t*3)),head=bit(1,body,1,0,.291,-.02,.06*sin(t*3),j.no>t?.58*sin(t*24):.18*sin(t*1.6),.08*sin(t*2))
for(let i=0;i<2;i++){let s=i?1:-1;bit(2+i,head,2,s*.156,0,0,0,i?0:Math.PI,s*(.09*sin(t*5)+.19*b+(shield?-.42:.12*sin(t*31)*Math.max(0,cos(t*2)))))
bit(4+i,body,3,s*.137,.091,0,shield&&i?2.59:(seat?.motorArt===87||seat?.motorArt===86||seat?.motorArt===85)||seat?.batCar||seat?.wet||seat?.xrState?1.32+s*(seat.turnInput||0)*.26:seat?.motorArt===44?1.18+s*(seat.turnInput||0)*.24:seat||aim?1.55:em||j.song>t?2+.43*sin(t*14):.24+s*b+1.6*h,0,s*(shield&&i?-.31:.28));bit(6+i,body,4,s*.073,-.14,0,seat?1.46:j.combo===2?h*1.9:-s*b);bit(8+i,head,13,s*.076,.014,-.16,0,0,0,shield||sin(t*2)>.997?scale:.001)}
bit(10,o,8,0,.235,0,t*16,0,0,roll?1:.001);bit(11,o,7,0,0,0,0,0,0,seat&&seat.motorArt!==85&&!seat.batCar&&!seat.wet&&!seat.xrState&&seat.motorArt!==44?1:.001);bit(12,o,5,-.14,.36,-.227,0,0,0,aim&&o.cut!==5?1:.001);bit(13,o,14,-.15,.4,-.2,0,0,0,hot?1:.001)
let cut=o.cut;if(cut>1){function gear(parent,k,y=0,z=0){let b=spawn({movieGear:k,at:[parent,0,y,z],rotation:[0,0,0],passable:true});o.bits.push(b);return b}
if(!o.bits[14]){gear(head,cut);if(cut===2)for(let i of [-1,1])o.bits.push(spawn({tintLens:i===1?2:1,at:[head,i*.082,.013,-.194],size:[.123,.078,.001],passable:true}));if(cut===3||cut===5)gear(body,10+cut);if(cut===5)gear(body,25)}
if(cut===4)o.bits[14].rotation.z=.06*b+.025*sin(t*5)}
let bow=cut===5?o.bits[16]:o.bits[12],age=t-j.nock,after=t-j.snap,up=aim?min(1,age/.087,(j.hold-t)/.105):0
up=up*up*(3-2*up)
let pulling=aim&&j.loose>t,draw=pulling?min(1,age/.15):0,kick=aim&&after>=0?Math.exp(-after*16):0
let pitch=aim?Math.max(-.8,min(.86,mainCamera.rotation.x)):0,tilt=pitch*up+.09*kick,depth=.21+.016*draw-.023*kick
let x=-.066-.1*(1-up),y=.116+depth*sin(tilt)-.11*(1-up),z=-depth*cos(tilt)+.16*(1-up)
let scaleBow=aim?Math.max(.001,up):cut===5?1:.001
bow.size=[scaleBow,scaleBow,scaleBow];bow.at=aim?[body,x,y,z]:[body,0,0,.175];bow.rotation=aim?[tilt,0,.59*(1-up)]:[0,1.57,.79]
let tip=cut===5?.034:.03,span=cut===5?.186:.18,pull=.142*draw+(aim&&after>=0?.032*sin(after*132)*Math.exp(-after*26):0)
if(!o.cords){o.cords=[-1,1].map(()=>spawn({bowCord:true,passable:true,at:[bow,0,0,0],rotation:[0,0,0],size:[1,1,1]}));o.shaft=spawn({plush:cut===5?17:cut===3?16:6,passable:true,at:[bow,0,0,0],size:[1,1,1]});o.bits.push(...o.cords,o.shaft)}
for(let i=0;i<2;i++){let line=o.cords[i],s=i?1:-1;line.at=[bow,0,s*span*.5*scaleBow,(tip+pull*.5)*scaleBow];line.rotation.x=-s*Math.atan2(pull,span);line.size=[scaleBow,scaleBow*Math.hypot(span,pull),scaleBow]}
let show=pulling?scaleBow:.001;o.shaft.size=[show,show,show];o.shaft.at=[bow,.011,0,tip+pull-(cut===3||cut===5?.18:.14)]
if(aim){body.rotation.z*=1-up;head.rotation.x=tilt*.64+.1*draw;head.rotation.y=-.15*up;head.rotation.z=-.12*draw;body.at.y-=.02*draw
for(let i=0;i<2;i++){let arm=o.bits[4+i],s=i?1:-1,dist=i?depth-tip-pull:depth+.05,dx=x+(i?.028+.068*kick:0)-s*.137,dy=y+(depth-dist)*-sin(tilt)-.091,dz=-dist*cos(tilt)+.16*(1-up),len=Math.hypot(dx,dy,dz);arm.rotation=[Math.acos(Math.max(-1,min(1,-dy/len))),Math.atan2(-dx,-dz),0];arm.size.y=len/.169;o.bits[2+i].rotation.z+=s*(.15*draw-.37*kick);o.bits[8+i].size=kick>.48?[1,1,1]:[.001,.001,.001]}}
}
export function step(){for(let p of having('player','voyage')){let v=p.voyage,o=p.littleRig,own=p.player===me;if(v.hero!==21||!v.inGame||p.crossing){if(o){for(let b of o.bits)destroy(b);destroy(o);p.littleRig=null}if(own&&p.size.y<.8){p.size=[.6,1.8,.6];p.at.y+=.54;p.motion.move.step=.32}if(p.mog){p.mog.hud&&destroy(p.mog.hud);for(let b of p.mog.mob||[])destroy(b);p.mog=null}continue}
if(own&&p.size.y!==Math.fround(.72)){let dy=(.72-p.size.y)/2;p.size=[.43,.72,.43];if(!v.seat)p.at.y+=dy}let skin=equipped(p,gizmo);if(o&&o.cut!==skin.slot){for(let b of o.bits)destroy(b);destroy(o);o=null}if(!o)o=p.littleRig=little([p,0,-.36,0],0,skin);o.at=(v.seat?.motorArt===87||v.seat?.motorArt===86||v.seat?.motorArt===85)||v.seat?.batCar?[p,0,-.16,-.05]:v.seat?.wet||v.seat?.xrState?[p,0,-.18,-.03]:v.seat?.coupe?[p,0,-.11,-.06]:v.seat?.motorArt===44?[v.seat,0,.052,.106]:[p,0,v.seat?.09:-.36,v.seat?-.09:0];pose(o,p);if(p.mog?.hud&&(v.mode!==3||v.seat&&v.seat.motorArt!==44)){destroy(p.mog.hud);p.mog.hud=null}}}
