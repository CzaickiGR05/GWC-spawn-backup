import {hasRead} from './readActive'
import {delivery} from './delivery'
import {thor} from './odinson'
import {equipped} from './outfits'
import {sound} from './heroMix'
const {sin,cos,PI,min,max,hypot}=Math
export function bolt(a,b,gold,w=.32){let x=b.x-a.x,y=b.y-a.y,z=b.z-a.z,d=hypot(x,y,z);if(d<.05)return;spawn({forkBolt:2*Math.floor((time.now*12+a.x*1.7+a.z*3.1+100000)%14)+Number(!!gold),at:[a.space,a.x,a.y,a.z],rotation:[Math.asin(y/d),Math.atan2(-x,-z),0],size:[w,w,d],ends:time.now+.105,passable:true})}
export function speak(p,k){let j=p.storm||(p.storm={});j.sign=k;j.em=time.now+2.55;if(hasRead(p))return;sound(['cdn/value.3bf15eb75920ae36ba5ff644c0f9f98edbcdd0d37a9f0003ebb98532e557dacd.mp3','cdn/value.c81dc34b850732a2da89612d9ff54bcd4c1024e0bf509fe01b4ae086f2b1fedf.mp3','cdn/value.732a419704cddd547bd8891541ee4932e28b13629405b3a4f090a9c2232bc7e5.mp3','cdn/value.3b1529c6b9064e0d8978c82420eea8f9e57f2f7efbebfdd80865dccffb2b6679.mp3'][k],p,{group:'voice',rate:delivery(13)})}
export function ascend(p,m,dt,x,z,jump,r){let j=p.storm||(p.storm={}),t=time.now,h=p.walk.jump.held||p.touchWing;if(!m.airborne){j.fly=false;if(jump){m.vy=13;j.launch=t}}else if(jump){j.fly=!j.fly;j.launch=j.fly?t:Infinity}else if(h&&(j.launch===undefined||t-j.launch>.23))j.fly=true
let f=j.fly,u=1-Math.exp(-dt*(f?6:13)),speed=f?(mainCamera.eye.thorSpeed?.value||58):7.6;let turn=Math.atan2(sin(r-(j.yaw??r)),cos(r-(j.yaw??r)));j.yaw=r
j.roll=(j.roll||0)+((f?max(-1,min(1,turn/max(.001,dt)*.45-x*.8)):0)-(j.roll||0))*(1-Math.exp(-dt*6))
if(f){m.vy+=(((p.voyage.downJet.held||p.touchDown)&&!p.voyage.umR.held?-31:h?28:sin(mainCamera.rotation.x+.14)*z*speed*.84)-m.vy)*u+dt*9.81;if(p.at.y>925)m.vy=-6}else if(m.airborne)m.vy-=dt*6;m.x+=((x*cos(r)-z*sin(r))*speed-m.x)*u;m.z+=((-x*sin(r)-z*cos(r))*speed-m.z)*u;if(f||j.swing>t||j.aim>t){p.rotation.y=r;p.faceAimUntil=t+.12}}
import {pose,motion,play,stop} from 'lib/motion'
import {bodies} from 'lib/bodies'
import {hand} from 'lib/hands'
export function regalia(b,j,skin,dt,p){
 let R=bodies.rest(b);if(!R)return
 let t=time.now,seat=p?.voyage.seat,small=skin.weaponLoadout==='mjolnir',gold=j.ult>t,fly=j.fly&&!seat,s=j.speed||0,e=j.em>t?j.sign:-1,raise=j.raise>t||e===0||e===1,q=j.swing>t?1-(j.swing-t)/j.duration:0,h=sin(PI*q),twirl=j.idle>12&&j.idle<13.15,shot=j.shot,stow=j.stow&&!shot,glow=gold||raise||h>.4
 let n=0; b.bits??=[]
 function mount(k,bone,x,y,z,rx,ry,rz,visible){let o=b.bits[n];if(!o)o=b.bits[n]=spawn({uru:k,passable:true,at:[b,0,0,0],rotation:[0,0,0]});n++;o.uru=k;o.at=[b,x,y,z];o.bone=R.rig.bones[bone];o.rotation=[rx,ry,rz];let d=visible&&!seat?1:.0001;o.size=[d,d,d];return o}
 let cruise=fly?min(1,hypot(p.motion.move.x,p.motion.move.z)/47):0
 let u=1-Math.exp(-dt*6);j.glide=(j.glide||0)+(cruise-(j.glide||0))*u
 let g=j.glide,bank=j.roll||0
 const flow=mainCamera?.eye?.thorFlow?.value||1
 j.lift=(j.lift||0)+((fly?1:0)-(j.lift||0))*(1-Math.exp(-dt*9))
 j.lag=(j.lag||0)+(g-(j.lag||0))*(1-Math.exp(-dt*3.8))
 j.rise=(j.rise||0)+((fly?max(-1,min(1,p.motion.move.vy/26)):0)-(j.rise||0))*u
 const air=j.lift,rest=air*(1-g),wave=sin(t*2.65),sway=sin(t*1.68+.3),brake=min(1,max(0,(j.lag-g)*3.6))*air,push=min(1,max(0,(g-j.lag)*3)),lift=j.rise,turn=Math.abs(bank),fluid=air*flow
 if(!seat&&p){b.rotation.x=g*(-1.19+.53*Math.atan2(p.motion.move.vy,48))+flow*(.38*brake-.18*push+.052*wave*air-.08*rest);b.rotation.z=flow*(bank*(.43+.29*g)+.073*sway*air);if(air>.001)b.at.y+=flow*rest*(.073*wave+.022*sin(t*4.2))}
 let target=fly?-.32+.42*g+flow*(.08*sin(t*5)+.16*lift-.23*brake):-s*.36-.13-.05*sin(t*4);b.thorDrapeAngle=(b.thorDrapeAngle??target)+(target-(b.thorDrapeAngle??target))*(1-Math.exp(-7*dt))
 let C=R.place(R.rig.bones.chest),H=R.place(R.rig.bones.head)
 const cut=skin.visualOverride?.thorCut,half=cut===7||cut===8
 let cloak=mount(skin.dusk?30:cut===22?25:cut===25?26:cut===26?27:cut===18?21:cut===11?22:cut>=19?23:cut===4||cut===17?18:cut?17:8,'chest',half?-.12:0,.625-C[1]*b.size.y,.219-C[2]*b.size.y,max(-.63,min(.12,b.thorDrapeAngle)),fluid*(.068*bank+.026*sway),.022*sin(t*3)+fluid*(.083*bank+.04*sin(t*4)),![2,5,9,10,12,13,15,23,24].includes(cut))
 if(cut===26&&!seat)cloak.size=[.86,.82,.76];if(half&&!seat)cloak.size=[.54,.83,1]
 mount(cut===25?28:cut===26?29:cut===8?(gold?20:19):gold?10:9,'head',0,((cut===18||cut>=25)?.793:.735)-H[1]*b.size.y,cut>=25?.009:-.004,0,0,0,(glow||cut===8||cut===18||cut>=25)&&!(skin.aesir===19||skin.aesir>=21))
 if(cut===12&&!skin.aesir)mount(24,"head",0,.956-H[1]*b.size.y,-.165,0,0,0,true)
 const draw=j.windup?min(1,max(0,1-(j.windup-t)/j.draw)):0,load=sin(draw*PI),send=shot?max(0,1-(t-j.release)/.4):0,reach=shot?.back?1:0,settle=min(1,max(0,(t-(j.caught??-2))/.34)),kick=sin(PI*Math.sqrt(settle))*(1-settle),recover=1-settle
 const busy=!!(shot||j.windup||recover>0),action=busy&&!raise&&!h,carry=!busy&&!raise&&!fly&&!h&&!stow,run=carry?s:0
 j.stride=(j.stride||0)+dt*(6+6*s);let beat=sin(j.stride)
 let axe=stow?mount(small?7:6,'chest',small?.25:0,small?-.24:0,.223,0,0,small?.21:1.1,true):mount(small?7:6,'rightHand',0,-.09,-.015,small&&twirl&&!fly?t*21:raise?-3:fly&&!action&&!h?-2.68+.65*g:action?-1.91-.96*draw-.89*recover:carry?-1.73-.11*beat*run:-1.62+h*1.42,carry?-1.29:0,carry?-.41:.06,!shot)
 if(shot&&!seat){delete axe.bone;let a=shot.pos;axe.at=[a.space,a.x,a.y,a.z];axe.rotation=[small?t*23:(t-(j.release??t))*PI*6,shot.r,0];axe.size=[1,1,1]}
 const lead=fly&&!action&&!raise&&!h&&!stow
 if(fly){if(!b.portWing){let H=b.size.y;b.portWing=motion(R.rig,'Asgardian counterbalance',1,(m,t,k)=>{
 m.ik('leftHand',(-.48-.33*k)/H,(-.12+.32*k)/H,(.14+.08*k)/H);m.pole('leftHand',-.52,.08,.19)
 },{loop:true,keys:2,blends:9})}
 play(b,b.portWing,{blend:min(1,.12+.56*turn+.38*brake+.13*(1-g)+.08*sway),fade:.11,here:true});b.wingOut=true}
 else if(b.wingOut){stop(b,b.portWing,.09);b.wingOut=false}
 if(lead){if(!b.stormReach){let H=b.size.y;b.stormReach=motion(R.rig,'Storm reach',1,(m,t,k)=>{let a=k*.14;m.ik('rightHand',.38/H,(.52+.8*sin(a))/H,-.87*cos(a)/H);m.pole('rightHand',.45,.1,-.04)},{loop:true,keys:2,blends:11})}
 play(b,b.stormReach,{blend:g,fade:.09,here:true});b.leading=true}
 else if(b.leading){stop(b,b.stormReach,.065);b.leading=false}
 if(seat)return
 if(b.fist!==(!shot&&!stow)){b.fist=!shot&&!stow;hand(b,'right',b.fist?{index:[1,1],middle:[1,1],ring:[1,1],little:[1,1]}:null)}
 let f=air,w=raise||shot||twirl||fly||action?1:h,lean=fly?-.06*g:e===3?.13*sin(t*15):j.combo===2?-.36*h:0
 let twist=-.64*load+.58*send+.38*draw*draw+.21*reach+.21*recover-.79*kick
 if(!action&&fly)lean+=fluid*(.08*wave-.25*brake+.08*push)
 if(action)lean+=.16*load-.26*send+.33*kick
 pose(b,'chest',lean,action?twist:j.combo===1?(small?q*PI*2:-1.35*h):.93*h+fluid*(.31*bank+.13*sway),fluid*(-.16*bank+.04*wave),max(w,e===3?1:0));pose(b,'head',-lean*.69+.85*g,action?-twist*.8:e===2?.44*sin(10*t):fluid*(.24*bank-.09*sway),0,max(w,e===2||e===3?1:0))
 for(let i of [-1,1]){let side=i===1?'right':'left',right=i===1,angle=right?(raise?2.79:shot?1.52:fly?1.91+1.27*g:h?(j.combo===2?2.9-2.3*q:j.combo===1?2.6*q:1.39):twirl?.5:.02):fly?-.43-.28*g:.48
 if(action)angle=right?.12+1.42*draw-.94*load+(shot?1.12+.48*send+.42*reach:0)+1.44*recover-.84*kick:.19+.98*load-.83*send+.5*kick
 else if(right&&carry)angle=.03+.16*beat*run
 let free=fly&&!action&&!raise&&!h?flow:0
 angle+=free*(right?-.09*brake+.034*wave+.06*lift:.49*(1-g)+.99*brake+.25*sway-.19*push)
 pose(b,side+'UpperArm',angle,right?1.35*(q-.5)*h:0,right&&free?-.28+.07*turn:right&&carry?(!p&&cut?.12:.69+.08*run):right&&action?.58+.56*load-.32*send-.25*reach:i*(.31+.26*h+(right?.18*turn:.32*turn)+free*(right?.17*(1-g)+.32*brake:.29+.46*brake+.14*wave)),(!right&&fly||right&&free)?0:right&&!stow?1:w);pose(b,side+'LowerArm',right&&free?.1:right&&action?.1+1.51*load+.69*kick:right&&carry?.32+.14*run:.24+.44*h+free*(right?.24*(1-g)-.13*g:.22+.16*wave),0,0,(!right&&fly||right&&free)?0:right&&!stow?1:w)
 pose(b,side+'UpperLeg',-.12*g+i*(.21-.15*g)+flow*(.36*brake+.13*i*sway+.15*bank*i+.14*lift+(right?.19:0)*(1-g)),0,i*(.11+flow*(.16*turn+.13*brake)),f);pose(b,side+'LowerLeg',-.46+.29*g+i*(.26-.16*g)-flow*(.36*brake+.19*push+.11*i*wave+.16*turn),0,0,f)}
 if(p&&(fly||twirl||raise||gold||j.power>t)&&!(j.next>t)){j.next=t+.052;let a=p.at,r=p.rotation.y,top={space:a.space,x:a.x+.4*cos(r),y:a.y+(raise?1.53:.43),z:a.z-.4*sin(r)};bolt(top,{x:a.x+.65*sin(55*t)+sin(r)*(fly?3:0),y:a.y+.62*cos(t*51),z:a.z+.5+cos(r)*(fly?3:0)},gold,.24);if(raise&&e!==0)bolt(top,{...top,y:a.y+36},gold,1.4)}
}
export function step(dt){for(let p of having('player','voyage')){let v=p.voyage,o=p.prince;if(p.player===me)gust(p,v.hero===13&&v.inGame&&!p.crossing&&!v.seat&&p.storm?.fly);if(o){for(let bit of o.bits)destroy(bit);destroy(o);p.prince=null}if(v.hero===13&&v.mode===3&&v.inGame)v.thorHours+=dt/3600;if(v.hero!==13||!v.inGame||p.crossing){p.storm=null;continue}let b=p.performer;if(!b?.avatar)continue;let j=p.storm||(p.storm={}),m=p.motion.move;j.speed=min(1,hypot(m.x,m.z)/7);j.idle=j.speed||j.em>time.now||j.fly||j.shot||j.swing>time.now||j.raise>time.now?0:(j.idle||0)+dt;if(j.idle>14)j.idle=0;j.stow=m.swims&&!j.fly&&!j.shot;regalia(b,j,equipped(p,thor),dt,p)}}
let wind=null,fast=false,lastBank=0
function gust(p,active){
 if(!active){if(wind){wind.stop(.23);wind=null;fast=false;sound('cdn/sfx-low-swirling-whoosh-quick-fabric-snap.mp3',null,{rate:.81,gain:.39})}return}
 let m=p.motion.move,k=min(1,hypot(m.x,m.vy,m.z)/58),turn=Math.abs(p.storm.roll||0)
 if(!wind){sound('cdn/sfx-arcane-electric-spell-crack-burst.mp3',p,{gain:.66,rate:.79});wind=sound('cdn/sfx-soft-airy-wind-gusts-high-above-distant-city-streets-no-whistling-loop.mp3',null,{gain:.14,loop:true})}
 wind.gain=.17+.66*k;wind.rate=.85+.57*k+.12*turn
 if((fast&&k<.42||turn>.52&&k>.6)&&time.now>lastBank){sound('cdn/sfx-low-swirling-whoosh-quick-fabric-snap.mp3',null,{rate:.96+.35*k,gain:.52});lastBank=time.now+.94}
 if(k>.79)fast=true;else if(k<.42)fast=false
}
