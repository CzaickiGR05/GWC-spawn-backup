import {remarks,quiet} from './asides'
const {sin,cos,PI}=Math
export function mannequin(at,r){let root=spawn({fitting:true,passable:true,at,rotation:[0,r,0]});root.bits=[];pose(root);return root}
function pose(root,p){let n=0,v=p?.voyage,m=p?.motion?.move,t=time.now,j=p?.merc||{},seat=!!v?.seat,run=m&&!seat?Math.min(1,Math.hypot(m.x,m.z)/5):0,air=m?.airborne&&!seat,phase=j.phase||0,step=sin(phase)*run,em=j.em>t?j.face:-1,look=em>=0||j.idle>12,slash=j.slash>t,sw=slash?1-(j.slash-t)/.43:0,cut=sin(sw*PI),gun=j.aim>t||j.load>t,fire=Math.max(0,1-(t-(j.shot||-10))/.17),cosmic=j.super>t?1-(j.super-t)/1.65:0,grow=cosmic?Math.min(1,cosmic*4,(1-cosmic)*3):0,S=1+grow*4,roll=j.roll>t?1-(j.roll-t)/.54:0
function part(parent,k,x,y,z,a=0,b=0,d=0,w=1,h=1,l=1){let o=root.bits[n];if(!o){o=spawn({mercPart:k,passable:true,rotation:[0,0,0],at:[parent,x*S,y*S,z*S]});root.bits.push(o)}n++;if(o.mercPart!==k)o.mercPart=k;o.at=[parent,x*S,y*S,z*S];o.rotation=[a,b,d];o.size=[w*S,h*S,l*S];return o}
let crouch=sin(roll*PI),slam=cosmic?Math.min(1,Math.max(0,(cosmic-.46)*10))*grow:0
let torso=part(root,1,em===1?.07*sin(t*12):0,.9+.044*Math.abs(step)-.25*crouch-.32*slam,0,-.12*run-.6*(em===3?1:0)-.89*slam-roll*2*PI,slash&&j.combo===1?sw*2*PI:.07*step,em===1?.14*sin(t*12):0)
let head=part(torso,2,0,.694+.004*sin(t*3),-.007,.08*run+(em===3?.4:0),em===2?.49*sin(t*12):.045*sin(t),look?.18:0)
for(let s of [-1,1]){part(head,3,.05*s,.011,-.126,0,-s*.28,.13*s,1,slash||gun?.53:look?1.56:1,1)}
for(let s of [-1,1]){let a=-.54*step*s-.1,b=0,d=s*.14,e=.29+.31*run,f=0,g=0,recoil=j.side===s?fire:0
if(air){d=s*.58;a=.21}if(seat){a=1;e=.53;d=s*.05}if(em===0&&s===1){a=2.4;d=.72;e=.35;g=.49*sin(t*14)}if(em===1||em===3&&s===1||look&&em<0&&s===1){a=1.14;e=.48+.15*sin(t*10);d=.14*s}if(em===2){a=.84;b=s*.49;e=1;f=s*1.36}if(gun){a=1.27+recoil*.34+(j.pitch||0);b=s*.09;e=.32;d=0}if(slash){a=.45+cut*1.51;d=s*(.34+sin(sw*PI*2)*.86);b=s*(sw-.5)*2.9;e=.38}if(cosmic){a=2.92-2.17*slam;e=.12;d=s*.38}
let arm=part(torso,4,s*.246,.421,0,a,b,d),fore=part(arm,5,0,-.295,0,e,f,g)
let leg=part(torso,6,.108*s,-.038,0,seat?1.53:air?.78+.53*s:step*s*.9+.14+.9*crouch+.65*slam,0,s*.06),shin=part(leg,7,0,-.408,0,seat?-1.32:air?-1:-.13-.84*Math.max(0,-step*s)-1.54*crouch-.92*slam)
let draw=slash?Math.min(1,sw*7,(1-sw)*7):0
if(draw>.08)part(fore,8,0,-.312,0,.23+cut*1.5,0,s*(.58+cut*.7),1,draw,1);else part(torso,15,s*.25,.542,.157,0,0,-s*.605)
if(gun)part(fore,9,0,-.316,-.016,-1.57+recoil*.31+(j.load>t?(j.load-t)*7.85:0));else part(torso,9,s*.197,-.087,.016,-1.57)
let point=(em===1||em===3&&s===1||look&&em<0&&s===1)?.26:.001;part(fore,16,0,-.41,-.04,0,0,0,point,point*21,point)}
let h=cosmic?1:.0001;part(head,10,0,0,0,0,0,0,h,h,h)
}
export function step(dt){for(let p of having('player','voyage')){let v=p.voyage,o=p.poolRig;if(!v.inGame||v.hero!==8||p.crossing){if(o){if(p.player===me)quiet();for(let u of o.bits)destroy(u);destroy(o);p.poolRig=null;p.merc=null}continue}if(!o)o=p.poolRig=mannequin([p,0,-.9,0],0);let j=p.merc||(p.merc={}),m=p.motion.move;if(p.player===me)remarks(p,j,dt);j.phase=(j.phase||0)+dt*Math.min(15,Math.hypot(m.x,m.z)*2.38);o.at=[p,0,-.9,0];o.rotation.y=j.em>time.now||j.idle>12?mainCamera.rotation.y+PI-p.rotation.y:0;pose(o,p)}}
