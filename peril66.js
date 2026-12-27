import {fx66} from './bayFoley'
const {sin:S,cos:C,hypot:H,atan2:A,min,max,abs}=Math
export const P=(x,y,z)=>[66,x,y,z], sat=x=>max(0,min(1,x))
export function point(b,x,y,z){let c=C(b.r),s=S(b.r);return P(b.x+x*c+z*s,b.y+y,b.z+z*c-x*s)}
export function setBay(p,s){
 let add=s.add=opts=>{let o=spawn({passable:true,...opts});s.props.push(o);return o},art=(k,x,y,z)=>add({buoy66:k,at:P(x,y,z),rotation:[0,0,0]}),b=s.bird
 s.solid=(x,y,z,w,h,d)=>add({channel66:true,at:P(x,y,z),passable:false,size:[w,h,d],rotation:[0,0,0]})
 s.deck=[[0,1,1.6,6.55,2.8,23],[0,1,-11,4.45,2.8,2.8],[0,1,-13,2,2.8,1.4],[0,1,13.45,5.8,2.8,1.1],[0,3.575,-.5,4.36,2.35,11],[0,5.475,1.5,4.29,1.45,5],[0,8.2,-7,.2,11.6,.2],[0,13.87,-7,1.46,.26,.81]].map(t=>s.solid(...t))
 art(5,0,0,0);for(let i=0;i<28;i++)art(4,38*S(i*8.38),-16,41*C(i*5.7))
 s.targs=[];s.foam=[]
 function target(k,x,y,z){let o=art(k,x,y,z),q={x,y,z,k,o};s.targs.push(q);if(k===2)q.floor=s.solid(x,.31,z,4.53,.44,3.45);if(k===1)q.floor=s.solid(x,.23,z,2,.64,2);return q}
 for(let a of [[11,-3],[-14,3],[0,21],[0,-20],[29,9],[-26,-10]])target(1,a[0],0,a[1]);for(let a of [[9,11],[-9,-11],[18,-16],[-19,18]])target(2,a[0],0,a[1]);
 for(let i=0;i<9;i++){let z=65+i*72,x=12*S(i*2.23);target(1,x+23,0,z);target(1,x-23,0,z);for(let j=-1;j<=1;j++)target(0,x+j*9,.49,z+8*C(i+j));if(i%2)s.foam.push({x,z:z-29,o:add({spritz66:2,at:P(x,0,z-29)})})}
 for(let a of [[-2.47,2.81,7.1],[2.1,2.81,-8.9],[.18,5.16,-3.6]])target(3,...a)
 for(let i=0;i<8;i++)target(0,23*S(i*.786+.44),.39,23*C(i*.786+.44))
 s.fx=[];s.burst=(k,x,y,z,len=1)=>{let f=s.fx.find(q=>q.end<=s.t);if(!f){if(s.fx.length>=16)return;f={o:add({at:P(x,y,z),spritz66:k,size:[1,1,1]})};s.fx.push(f)}f.o.at=P(x,y,z);f.o.spritz66=k;f.o.size.y=.001;f.end=s.t+len;f.len=len}
 s.wave=add({spritz66:6,at:P(0,0,0)});s.warn=add({spritz66:3,at:P(0,-90,0),size:[3,1,3]});s.spray=add({spritz66:4,at:P(0,-90,0),rotation:[0,0,0]});s.curl=add({spritz66:6,at:P(0,-90,0)});
 s.stun=()=>{if(s.fish&&H(s.fish.x-p.at.x,s.fish.z-p.at.z)<19)s.fish.frozen=s.t+2.5}
 s.contact=(q,R,n,um,pull)=>{let [,x,y,z]=q,hit=false,sh=s.fish,t=s.t;for(let o of s.targs){if(o.gone||o.k===2||H(x-o.x,y-o.y-(o.k===1?1.3:0),z-o.z)>R+(o.k===1?1.22:.83))continue
 if(o.k===1){if(o.lit>t)continue;o.lit=t+5;s.ping=t+5;fx66('ping',.36);s.burst(0,o.x,1,o.z,.65);s.flash('SONAR   /   Target highlighted');hit=true;continue}
 s.explode(o,false);hit=true}
 if(sh&&!s.out&&!s.clamp&&!s.finish){let L=Infinity;for(let i=-2;i<4;i++)L=min(L,H(x-sh.x+S(sh.r)*i,y-sh.y,z-sh.z+C(sh.r)*i));if(L<R+1.04){hit=true;let damage=um?min(sh.max*.05,sh.hp-1):n;sh.hp=max(.14*sh.max,sh.hp-damage);sh.hit=t+.15;s.total+=damage;if(n===56||um||(n===23&&sh.wind)){sh.freeze=t+(n===56?3.2:1.8);sh.mode='stun';sh.wind=false;sh.start=t;s.flash(n===56?'DORSAL STRIKE   /   STUNNED':'CHARGE BROKEN')}
 if(sh.hp<.15*sh.max){s.finish=t;s.flash('ROBIN   /   Grab the ladder!');s.say(3);p.dark.down=false;p.dark.hook=null}}}
 if(hit&&!um)p.voyage.charge=min(100,p.voyage.charge+(n===23?4:8));return hit}
 s.explode=(o,hurt)=>{o.gone=true;o.o.at.y=-90;fx66('boom',.37);s.burst(0,o.x,o.y,o.z);if(o.k===3)s.traps++;else s.mines++;if(hurt)s.hurt(o.k===3?12:17)}
 s.aimAt=(O,D,hook)=>{let best=null,score=Infinity;let addPoint=(x,y,z,r,kind)=>{let dx=x-O[1],dy=y-O[2],dz=z-O[3],l=H(dx,dy,dz),dot=(dx*D[0]+dy*D[1]+dz*D[2])/l;if(l>(hook?90:85)||dot<.69)return;let err=Math.sqrt(max(0,1-dot*dot))*l,margin=r+l*(pointer.touch?.098:.048);if(err>margin)return;let v=err/margin+l*.0012;if(v<score){best=[66,x,y,z,l,kind];score=v}}
 if(hook){let a=point(b,0,-b.ladder+.7,.65);for(let j=0;j<4;j++)addPoint(a[1],a[2]+j*b.ladder*.26,a[3],2.4,'ladder');if(s.ship){addPoint(0,14.75,-7,2,'mast');for(let u of [-10,9,0])addPoint(0,u?3.68:7.4,u,3.4,'deck')}}
 for(let o of s.targs)if(!o.gone){if(hook){if(o.k===1||o.k===2)addPoint(o.x,1.96,o.z,2.41,'perch')}else if(o.k!==2)addPoint(o.x,o.y+(o.k===1?1.4:0),o.z,1,'')}
 let q=s.fish;if(q&&!s.finish)for(let i=-2;i<4;i++)addPoint(q.x-S(q.r)*i,q.y,q.z-C(q.r)*i,1.7,'');return best}
}
export function seaStep(p,s,d){let t=s.t,b=s.bird,a=p.at
 for(let f of s.fx){if(f.end<t){if(f.o.at.y!==-90)f.o.at.y=-90}else f.o.size.y=.001+1-(f.end-t)/f.len}
 s.wave.at=P(b.x,b.y<19?.15:-90,b.z)
 for(let o of s.targs){if(o.gone)continue;let l=H(a.x-o.x,a.z-o.z);if(l>112)continue;let k=o.k;if(k!==3){o.o.at.y=o.y+S(t*2+o.x)*.094;o.o.rotation.z=.034*C(t+o.z)}if(k===1){o.o.rotation.y=(o.lit>t?2:.3)*t;continue}if(k===2)continue
 if((s.pilot&&b.y<2.3&&l<3.2)||!s.pilot&&H(l,a.y-o.y)<(k===3?1.28:2.16))s.explode(o,true)}
 if(s.pilot)for(let f of s.foam)if(H(b.x-f.x,b.z-f.z)<4.5&&b.y<12&&t>s.hit){b.vy=6;s.hurt(9);s.flash('SPRAY   /   Gain altitude!')}
}
export function hunt66(p,s,d){let q=s.fish,t=s.t,a=p.at,u=t-q.start,ratio=q.hp/q.max,fast=ratio<.43,H2=H(a.x-q.x,a.z-q.z),yaw=A(q.x-a.x,q.z-a.z),h=a.y,depth=h< -1.4||q.round%3===1,goal=h< -1.4?max(-11,h):-.53
 const step=k=>{q.mode=k;q.start=t;u=0};s.warn.at.y=-90;s.danger='';q.wind=false;q.pitch=0;q.roll=0
 if(s.finish){q.r=yaw;q.x+=(a.x+S(yaw)*4-q.x)*d*3;q.z+=(a.z+C(yaw)*4-q.z)*d*3;q.y+=(-.5-q.y)*d*3;q.open=.81;return}
 if(q.frozen>t){q.mode='stun';q.freeze=q.frozen;q.start=t}
 let move=(speed,ang)=>{q.r+=A(S(ang-q.r),C(ang-q.r))*min(1,d*5);q.x-=S(q.r)*d*speed;q.z-=C(q.r)*d*speed}
 if(q.mode==='breach'){q.y=-2+6*S(u*1.92);q.pitch=1.1*C(u*1.92);q.open=1;if(u>1.57)step('circle')}
 else if(q.mode==='circle'){let radius=fast?10:16;move(fast?10:7.8,yaw+(q.round%2?1:-1)*(1.57+Math.atan((radius-H2)*.14)));q.open=.35+.14*S(t*3);q.y+=((depth?min(-3,goal):goal)-q.y)*d*2;if(u>(fast?3:4.7)){step(q.round%3===2?'wake':'wind');fx66('ping');q.aim=yaw;q.px=a.x;q.pz=a.z}}
 else if(q.mode==='stun'){q.open=.94;q.roll=.92*S(min(1,u)*1.57);q.y+=(goal-q.y)*d;s.danger='STUNNED  •  Strike the flank';if(t>=q.freeze){q.round++;step('circle')}}
 else if(q.mode==='wind'||q.mode==='wake'){let wake=q.mode==='wake';q.wind=!wake;q.open=1;q.r+=A(S(yaw-q.r),C(yaw-q.r))*min(1,d*6);q.y+=(goal-q.y)*d*2.2;let x=wake?q.px:q.x,z=wake?q.pz:q.z;s.warn.at=P(x,wake?min(.24,h):q.y+.94,z);s.warn.size.x=wake?4.4:2.5+.4*S(9*t);s.danger=wake?'MINE WAKE  •  Leave the ring':depth?'BARREL ROLL  •  Hit the snout':'FIN CHARGE  •  Throw a Batarang';if(u>(fast?1.62:2.42)){if(wake){s.burst(0,x,goal,z);fx66('boom');if(H(x-a.x,z-a.z)<4.4&&h<3)s.hurt(19);q.round++;step('circle')}else{q.r=yaw;q.lockY=goal;q.deep=depth;q.rushTime=min(2.7,(H2+8)/19);step('rush')}}}
 else {move(19,q.r);q.open=1;q.roll=q.deep?u*7:0;q.y+=(q.lockY+.46-q.y)*d*5;let x=q.x-S(q.r)*2.7,z=q.z-C(q.r)*2.7;if(H(x-a.x,q.y-h,z-a.z)<2.77){fx66('bite');s.hurt(fast?21:16);step('circle');q.round++}else if(u>q.rushTime){step('circle');q.round++}}
}
