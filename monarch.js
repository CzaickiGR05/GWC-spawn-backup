import {pose as joint} from 'lib/motion'
import {bodies} from 'lib/bodies'
import {sound} from 'lib/sound'
const {sin,cos,min,max,hypot,exp}=Math
export function glide(p,j,m,d,x,z,jump,r){let v=p.voyage,t=time.now,h=p.walk.jump,k=mainCamera.rotation.x;j.pitch=k
 if(j.slam){m.x=-34*sin(j.heading);m.z=-34*cos(j.heading);m.vy=-34;return}
 if(jump&&!(j.command>t)){if(t-j.last<.4&&m.airborne){v.hover=!v.hover;j.last=-5;m.vy=0;seal(p,-.8,1.04);sound('cdn/sfx-mystic-resonant-green-magic-whoosh.mp3',p)}else{j.last=t;if(!m.airborne||m.swims){m.vy=9;j.hop=t+.34;seal(p,-.82,.66)}}}
 let rush=v.hover&&z>.28&&(v.rt.held||v.dash.held)&&!v.lt.held&&!v.ultimate.held&&!j.ward&&!(j.command>t);v.jet+=((rush?1:0)-v.jet)*(1-exp(-d*(rush?3:10)))
 let speed=j.command>t?0:j.ward?2:v.hover?9:4.1,forward=z*speed+v.jet*53*cos(k),side=x*speed,g=1-exp(-d*(v.hover?6:13))
 if(j.dash>t){forward=j.f;side=j.l;g=1;seal(p,0,.53,true)}else if(j.blinked){g=1;j.blinked=false;seal(p,0,.85,true)}else if(j.strike>t){side=0;forward=j.strike-t<.16?4:0}
 m.x+=(side*cos(r)-forward*sin(r)-m.x)*g;m.z+=(-side*sin(r)-forward*cos(r)-m.z)*g
 if(v.hover){let y=j.command>t?(j.command-t>2.5?2:0):(h.held||p.touchWing?12:v.downJet.held?-12:0)+v.jet*53*sin(k);m.vy+=(y-m.vy)*(1-exp(-d*12))+9.81*d;if(!m.airborne&&y<=0&&!(j.command>t))v.hover=false}else if(m.airborne)m.vy-=10*d
}
export function seal(p,y,r,vertical=false){spawn({at:[p.at.space,p.at.x,p.at.y+y,p.at.z],rotation:[vertical?1.57:0,p.rotation.y,0],size:[r,1,r],sigil:3,passable:true,ends:time.now+.29})}
export function pose(p,b,j,d){let v=p.voyage,m=p.motion.move,t=time.now,a=b.axis,h=hypot(m.x,m.z),hover=v.hover,fly=v.jet,dive=j.slam,cast=j.command>t,spell=j.shot>t,ward=j.ward,e=j.until>t?j.emote:0
 let w=b.monarchStride=(b.monarchStride||0)+((!hover&&!m.airborne?min(1,h/3):0)-(b.monarchStride||0))*(1-exp(-12*d)),ph=b.beat=(b.beat||0)+d*w*(4+min(h,5)*.99),step=sin(ph)*w
 if(w>.55&&b.boot!==Math.floor(ph/Math.PI)){b.boot=Math.floor(ph/Math.PI);sound('cdn/sfx-heavy-medieval-armored-boot-stomp-clank.mp3',p,{gain:.33})}
 let hit=j.strike>t,u=hit?1-(j.strike-t)/j.duration:0,sweep=sin(u*3.14159),snap=min(1,max(0,(u-.23)*4)),twist=hit?(j.chain===2?-.4:(j.chain?1:-1)*(.95-2*snap))*sweep:spell?-.5*j.side:0
 function turn(o,x,y,z){let f=1-exp(-d*(hit||spell||dive?34:14)),r=b['joint'+o]||(b['joint'+o]=[0,0,0]);for(let [i,val] of [x,y,z].entries())r[i]+=(val-r[i])*f;joint(b,o,r[0],r[1],r[2],1)}
 b.rotation.x=dive?.26:-.41*fly;b.rotation.z=v.hp<=0?1.5:0;if(hover)b.at.y+=.052*sin(t*2.8)
 turn('chest',-.054*w,twist+.085*step,0);turn('head',dive?-.57:cast?.31:e===1?.24:ward?-.15:.055+.31*fly+(e===4?.08*sin(t*18):0),e===3?.64:-twist*.92,0)
 for(let s of [-1,1]){let side=s>0?'right':'left',leg=side+'UpperLeg',foot=side+'LowerLeg',arm=side+'UpperArm',hand=side+'LowerArm';let knee=max(0,s*cos(ph))*w*.83
 turn(leg,dive?(s>0?.56:1.24):hover?.21+s*.21-.31*fly:s*.56*step+knee*.51,-twist,s*(ward?.22:.06));turn(foot,dive?(s>0?0:-1.75):hover?-.29+s*.19:-knee,0,0)
 let x=hover?-.52:-s*.32*step-.15,y=0,z=.2,el=.36,curl=0
 if(cast){x=2.28;z=.72;el=.47}else if(dive){x=-.78;z=.74}else if(ward){x=.78;z=.34;el=1.36;curl=-1.12}else if(hit&&(s===j.side||!j.side)){x=j.chain===2?-.52+2.58*snap:1.36;y=s*(1.23-2.36*snap);el=j.chain===1?1.1:.19;z=.22}else if(spell&&s===j.side){x=1.38+(j.pitch||0);el=.27;z=.15}else if(e===1&&s>0){z=1.23;x=-.4}else if(e===2){x=.76;el=.87;curl=-1.58;z=.09}else if(e===3&&s>0){x=1;el=1.51;curl=sin(t*7)*.73}else if(e===4){z=.45;el=.8}
 turn(arm,x,y,s*(z-.83));turn(hand,el,0,s*curl)
 if(hover||j.hop>t||dive){let id=bodies.rest(b)?.rig?.bones?.[side+'Foot'];if(id!=null){let flare=b[side+'Jet'];if(!flare?.at)flare=b[side+'Jet']=spawn({alloy:1407,passable:true,bone:id,at:[b,0,-.072,0]});flare.alloy=fly>.45?1408:1407;flare.ends=t+.07}}
 }
}
