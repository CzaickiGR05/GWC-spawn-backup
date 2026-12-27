import {equipped} from './outfits'
import {bruce} from './bruce'
const {sin,cos,min,max,hypot}=Math
export function knight(at,r,skin){let o=spawn({fitting:true,at,rotation:[0,r,0],passable:true});o.bits=[];o.cut007=skin?.slot||1;o.knight=true;pose(o,null,.016);return o}
function tether(o,p,hand,hook){
 let line=o.cord
 if(!hook||!p||p.at.space!==hook[0]){if(line){destroy(line);o.cord=null}return}
 let x=0,y=-.06,z=0
 for(let node=hand;node;node=node.at.space){let r=node.rotation,a=node.at
 if(r){let c=cos(r.z),s=sin(r.z);[x,y]=[c*x-s*y,s*x+c*y];c=cos(r.x);s=sin(r.x);[y,z]=[c*y-s*z,s*y+c*z];c=cos(r.y);s=sin(r.y);[x,z]=[c*x+s*z,c*z-s*x]}
 x+=a.x;y+=a.y;z+=a.z;if(node===p)break}
 let X=hook[1]-x,Y=hook[2]-y,Z=hook[3]-z,L=max(.001,hypot(X,Y,Z))
 if(!line)line=o.cord=spawn({at:[hook[0],x,y,z],rotation:[0,0,0],size:[.017,.017,L],color:[.65,.028,238],passable:true,fitting:true,'shape/box':true})
 line.at=[hook[0],x+X/2,y+Y/2,z+Z/2];line.rotation=[Math.asin(Y/L),Math.atan2(-X,-Z),0];line.size.z=L;line.ends=time.now+.25
}
const driverHip={0:.676,16:.414,30:.49,50:.335,51:.256,52:.239,53:.209,81:.51,82:.49}
function pose(o,p,d){let t=time.now,j=p?.dark||{},v=p?.voyage,m=p?.motion.move,bay=v?.story>=21?p.inquiry:null,seat=v?.seat||(bay?.pilot?{motorArt:0}:null),air=m?.airborne&&!seat&&!bay?.hang&&!(bay&&m.swims),spd=m&&!seat?hypot(m.x,m.z):0,w=air?0:min(1,spd/4),a=o.phase=(o.phase||0)+min(15.6,spd*2.55)*d,f=t%24,e=j.em>t?j.sign:-1,hit=j.swing>t?sin((j.swing-t)*7.85):0,cast=j.throw>t?sin((j.throw-t)*10):0,dip=j.land>t?sin((j.land-t)*8):0,gl=o.gl=((o.gl||0)+d*9*(j.glide?1:0))/(1+d*9),prep=j.end>t,i=0
// Driver hip relative to chassis floor; recline the torso in low coupes and counter-rotate the head.
let cab=seat?.batCar?[.27,.26,.43,.31,.49][seat.batCar.style]:seat&&driverHip[seat.motorArt],recline=cab?(cab<.39?.43:.22):0
let move=!seat&&!air&&!prep&&j.melee,side=0
let id=move?.id,phase=move?min(1,(t-move.start)/move.duration):0,ext=sin(Math.PI*max(0,min(1,(phase-.1)/.76)))**1.45,wind=sin(Math.PI*min(1,phase/.31)),lead=[-1,1,-1,1,-1,1][id],twist=(ext-.54*wind)*(id===2?.98:id===0?.38:.71)*(lead||0)
if(move)hit=0
function part(k,b,x,y,z,A=0,B=0,D=0){
 if(move){let active=lead===side,kick=id===2
 if(k===1){A=-.1-.23*ext+(kick?.63*ext:0)+(id===4?.24*ext:0);B=twist;D=kick?-.37*lead*ext:lead*(wind-ext)*.13;y-=.076*wind+(id===3?.1*ext:0);z-=.125*ext}
 if(k===2){A=-.6*b.rotation.x;B=-.82*twist}
 if(k===4){A=.48;B=0;D=side*.28;if(active&&!kick){A+=[1.31,1.41,0,.98,1.69,1.01][id]*ext+(id===5?1.96:-.54)*wind;D+=side*([.06,.22,0,1.05,.16,.34][id]*ext+.42*wind);B=-side*(id===3?.9:.36)*ext}}
 if(k===5){A=1.81;B=-side*.46;D=0;if(active&&!kick){A-=ext*[1.67,1.7,0,.51,.86,1.43][id];B+=side*ext*.44;D=-side*(id===3?1.22:.12)*ext}}
 if(k===8||k===20){A=active?(kick?2.18*ext+1.14*wind:.39*ext):-.24*ext;B=-twist*.62;D=side*(.16+(kick&&active?.49:.04)*ext)}
 if(k===9)A=kick&&active?-1.24*wind-.18*ext:-.26-.28*wind
 if(k>=10&&k<=17)B=-twist*.085
 }
if(bay?.diveForCover){let f=bay.diveForCover;if(k===1)A=-1.26*f;if(k===4)A=f*2.49;if(k===5)A=f*.23;if(k===9)A=-.68*f}
if(bay?.dusting&&side>0){if(k===4){A=.65+.42*sin(t*6);B=1.27;D=-.39}if(k===5)A=1.47}
if(bay?.cradling&&k===4){A=1.46;D=.29*side;B=-side*.19}if(bay?.cradling&&k===5){A=.36;D=-side*.33;B=-.25*side}
if(bay?.carry){let free=move||prep||gl>.1||j.down||hit||side>0&&(cast||j.hook||p.shoulder);if(!free){if(k===4){A=2.62;B=0;D=.17*side}if(k===5){A=.94;B=0;D=-.36*side}if(k===6){A=.11;D=-.26*side}}}
if(bay?.hang){if(k===4&&side<0){A=2.74;B=.43;D=.05}if(k===5&&side<0)A=.21;if(k===4&&side>0&&bay.caught){A=.47;B=0;D=.18}if(k===5&&side>0&&bay.caught)A=.21;if(k===8||k===20){A=side>0?.08:.62+.24*sin(t*4);if(move)A+=.86*ext}if(k===9)A=side>0?-.16:-.84}
if(bay&&m?.swims&&!j.hook&&!move&&!prep&&!seat&&!bay.hang){if(k===1)A=-.94;if(k===2)A=.91;if(k===4&&!p.shoulder&&!cast){A=t*4+side*1.57;D=.39*side}if(k===8||k===20)A=.31*sin(t*6)*side;if(k===9)A=-.29}
if(k!==22)k+=23*(o.cut007-1);let q=o.bits[i++]??=spawn({saga:k,at:[b,x,y,z],rotation:[A,B,D],passable:true});if(q.saga!==k)q.saga=k;q.at=[b,x,y,z];let h=move?.freeze>t?0:1-Math.exp(-(move?36:21)*d);q.rotation.x+=(A-q.rotation.x)*h;q.rotation.y+=(B-q.rotation.y)*h;q.rotation.z+=(D-q.rotation.z)*h;return q}
let root=part(1,o,0,.91+.007*sin(t*2)+w*(.043*cos(2*a)-.045)-.16*dip,0,recline-.17*w-(.85-(j.flight?.pitch||0)*.63)*gl-.65*dip-(j.down?.64:0)-(v?.hit>0?.24:0),hit*(j.combo===1?-1:.56)-cast*.44,(j.bank||0)*.59-(p?.walk.move.right||0)*.14*(1-gl)),head=part(2,root,0,o.cut007===31?.727:.768,o.cut007===31?-.019:0,-recline*.95+.13*w+.7*gl+(prep?-.38:.036*sin(t)),.18*sin(t*.86)+(e===2?.26*sin(13*t):0)),eyes=part(3,head,.0008*sin(t*1.17),-.008,0);let blink=(t+.28*sin(.91*t))%4.1;eyes.size.y=min(1,.015+Math.abs(blink-.16)*(blink<.16?13:8))
for(let s of [-1,1]){side=s;let swing=s===(j.combo===1?-1:1)?hit:0,aim=s>0&&(p?.shoulder||j.hook),fold=!air&&!seat&&!w&&(f>3&&f<6||s===1&&f>10&&f<13||s<0&&f>17&&f<19),up=part(4,root,s*(o.cut007===3?.295:o.cut007===10?.287:[4,5,6].includes(o.cut007)?.217:.241),.46,0,seat?.96-recline:prep?.76:j.hook&&s>0?1.43+Math.atan2(j.hook[2]-p.at.y-.46,hypot(j.hook[1]-p.at.x,j.hook[3]-p.at.z))+.17*w:aim?1.42:e===1?2.5:e===0&&s>0?1.53:fold?.55:-s*sin(a)*w*.65+swing*1.83+(s>0?cast*1.93:0),0,s*(.17+gl*1.34+swing*.49)),el=part(5,up,0,-.294,0,fold?1.32:seat?.56:prep?1.06+.1*sin(t*32):.18+w*.69+hit*.31,fold?s*.92:0,fold?-s*1.32:0),hand=part(6,el,0,-.26,0);if(seat?.batCar){
 // Solve two-link reach in the seat frame for a pair of grips on the turned wheel.
 let angle=-.61*(seat.turnInput||0),dx=s*.19*cos(angle)-up.at.x,dy=.41+s*.18*sin(angle),dz=-.511+(cab<.39?.14:.06)-s*.062*sin(angle),y=dy*cos(recline)+dz*sin(recline)-.46,z=dz*cos(recline)-dy*sin(recline),r=hypot(dx,z),L=min(.553,hypot(r,y)),A=Math.acos(max(-1,min(1,(.294*.294+L*L-.26*.26)/(.588*L)))),B=Math.acos(max(-1,min(1,(L*L-.294*.294-.26*.26)/(.588*.26))))
 up.rotation=[Math.atan2(r,-y)-A,Math.atan2(-dx,-z),0];el.rotation=[B,0,0];hand.rotation.x=-.49
 }if(s>0){tether(o,p,hand,j.hook);if(bay){bay.grip=hand;if(bay.carry)bay.spine=root}}for(let n=0;n<5;n++)part(7,hand,n===4?-s*.031:0,n===4?-.032:-.075,(n-1.5)*.021,prep||gl>.5?.1:1.1,0,-s*.3)
let thigh=part(s>0?20:8,root,s*(o.cut007===3?.119:.101),0,0,seat?1.54:air?.43+s*.38:w*(.31+.69*s*sin(a)+.18*max(0,s*cos(a)))+dip*1.24+(s<0&&j.combo===1?hit*.95:0),0,s*.08);part(9,thigh,0,-.423,0,seat?-1.32:air?-.71:-.04-w*(.2+1.08*max(0,s*cos(a+.38)))-1.57*dip)}
let coat=o.cut007===17||o.cut007===26,bare=o.cut007===13||o.cut007===25,b=root;for(let n=0;n<8;n++){let q=part(10+n,b,0,coat?(n?-.101:.011):n?-.178:.54,coat?0:n?0:.198,n?.044*sin(t*5-n*.68)*(w+.3):-.086-.37*w-.58*gl,0,.016*sin(t*3-n)+hit*.038);if(coat){let spring=q.flap??={v:0,x:0},target=n?.04*sin(t*5-n*.61)*(w+.45):-.05-.38*w-.65*gl;let dt=min(d,.032);spring.v+=dt*((target-spring.x)*125-spring.v*17);spring.x+=spring.v*dt;q.rotation.x=spring.x}
q.size=bare||seat||!coat&&gl>.32?[.001,.001,.001]:[coat?1:1+gl*3,1,1];b=q}
let wing=part(23,root,0,.545,.143,-.28+.038*sin(t*6),0,.026*sin(t*4));wing.size=!seat&&gl>.32?[gl,.91+.09*gl,gl]:[.001,.001,.001]
let mistIndex=i+1;if(o.cut007===15){if(o.bits[mistIndex]?.saga){destroy(o.bits[mistIndex]);o.bits[mistIndex]=null}let mist=o.bits[mistIndex]??=spawn({at:[root,0,.63,0],toxinVeil:true,passable:true});mist.at=[root,0,.63,0]}
else if(o.bits[mistIndex]?.toxinVeil){destroy(o.bits[mistIndex]);o.bits[mistIndex]=null}
let pc=part(22,root,0,.33,-.56,.17);pc.size=prep?[1,1,1]:[.001,.001,.001]
if(o.cut007===25){let h=min(.033,d),r=o.swingJar??={x:0,v:0,s:0,y:0},y=p?.velocity?.y||0;r.v+=.062*(r.s-spd)+.023*(y-r.y)+h*(11*w*sin(a)+12*twist+9*gl-33*sin(r.x)-3.8*r.v);r.x=max(-.88,min(.88,r.x+r.v*h));r.y=y;r.s=spd;part(18,root,.255,.059,.135,r.x,twist*.4,.22+.08*cos(a)*w)}
if(o.cut007===26){let parent=root;for(let j=0;j<5;j++){let target=j?.24*sin(t*6-j)*(.25+w+gl):-.48-.87*w-.97*gl,q=part(19,parent,j?0:-.113,j?-.124:.54,j?0:.117,target,0,-.14);let f=q.windTail??={v:0,x:target},h=min(d,.032);f.v+=h*(95*(target-f.x)-13*f.v);q.rotation.x=f.x+=h*f.v;parent=q}}
while(o.bits.length>i+(o.cut007===15?1:0)){let old=o.bits.pop();if(old)destroy(old)}}
export function step(d){for(let o of having('fitting'))if(o.knight&&!o.actor)pose(o,null,d);for(let p of having('voyage','walk')){let v=p.voyage,o=p.wayneRig;if(v.hero!==32||!v.inGame||p.crossing){if(o){if(o.cord)destroy(o.cord);for(let q of o.bits)destroy(q);destroy(o);p.wayneRig=null;p.dark=null}continue}if(!o){o=p.wayneRig=knight([p,0,-.9,0],0);o.actor=true}o.cut007=p.inquiry?.civil?41:equipped(p,bruce).slot;let hip=v.seat?.batCar?p.at.y:v.seat&&driverHip[v.seat.motorArt],driving=hip&&p.at.parent===v.seat
 o.at=[p,0,driving?hip-.91-p.at.y:v.seat?-.71:-.9,driving?(hip<.39?-.14:-.06):0];pose(o,p,d)}}
