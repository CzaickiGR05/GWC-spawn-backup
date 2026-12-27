import {sound} from './heroMix'
const {sin,cos,min,max,hypot,exp}=Math
export function glide(p,j,m,d,x,z,jump,r){let v=p.voyage,t=time.now,h=p.walk.jump,k=mainCamera.rotation.x;j.pitch=k
 if(j.slam){m.x=-34*sin(j.heading);m.z=-34*cos(j.heading);m.vy=-34;return}
 if(jump&&!(j.command>t)){if(t-j.last<.4&&m.airborne){v.hover=!v.hover;j.last=-5;m.vy=0;seal(p,-.8,1.04);sound('cdn/sfx-mystic-resonant-green-magic-whoosh.mp3',p)}else{j.last=t;if(!m.airborne||m.swims){m.vy=9;j.hop=t+.34;seal(p,-.82,.66)}}}
 let rush=v.hover&&z>.28&&(v.umR.held&&!v.umL.held||v.dash.held)&&!v.lt.held&&!v.ultimate.held&&!j.ward&&!(j.command>t);v.jet+=((rush?1:0)-v.jet)*(1-exp(-d*(rush?3:10)))
 let speed=j.command>t?0:j.ward?2:v.hover?9:v.dash.held?7.6:4.1,forward=z*speed+v.jet*53*cos(k),side=x*speed,g=1-exp(-d*(v.hover?6:13))
 if(j.dash>t){forward=j.f;side=j.l;g=1;seal(p,0,.53,true)}else if(j.blinked){g=1;j.blinked=false;seal(p,0,.85,true)}else if(j.strike>t){side=0;forward=j.strike-t<.16?4:0}
 m.x+=(side*cos(r)-forward*sin(r)-m.x)*g;m.z+=(-side*sin(r)-forward*cos(r)-m.z)*g
 if(v.hover){let y=j.command>t?(j.command-t>2.5?2:0):(h.held||p.touchWing?12:(v.downJet.held||p.touchDown)&&!v.umR.held?-12:0)+v.jet*53*sin(k);m.vy+=(y-m.vy)*(1-exp(-d*12))+9.81*d;if(!m.airborne&&y<=0&&!(j.command>t))v.hover=false}else if(m.airborne)m.vy-=10*d
}
export function seal(p,y,r,vertical=false){spawn({at:[p.at.space,p.at.x,p.at.y+y,p.at.z],rotation:[vertical?1.57:0,p.rotation.y,0],size:[r,1,r],sigil:3,passable:true,ends:time.now+.29})}
export function pose(p,b,j,d){let v=p.voyage,m=p.motion.move,t=time.now,a=b.axis,h=hypot(m.x,m.z),hover=v.hover,fly=v.jet,dive=j.slam,cast=j.command>t,spell=j.shot>t,ward=j.ward,e=j.until>t?j.emote:0
 let w=b.monarchStride=(b.monarchStride||0)+((!hover&&!m.airborne?min(1,h/3):0)-(b.monarchStride||0))*(1-exp(-12*d)),ph=b.beat=(b.beat||0)+d*w*(4+min(h,7.6)*.99),step=sin(ph)*w
 let flex=a.iron.doomMotion.value,weight=cos(ph-.22)*w*flex,breath=sin(t*2.17+.21*sin(t*.7))*flex,idle=(1-w)*(hover||hitBusy()?0:1),air=m.airborne&&!hover&&!dive
 function hitBusy(){return cast||ward||spell||dive||j.strike>t||e||airborne()}
 function airborne(){return m.airborne}
 if(b.aloft&&!m.airborne)b.settle=t;b.aloft=m.airborne
 let land=sin(min(1,(t-(b.settle??-2))/.37)*Math.PI)*flex,contact=Math.floor((ph+1.45)/Math.PI)
 if(w>.55&&b.boot!==contact){b.boot=contact;sound('cdn/sfx-heavy-medieval-armored-boot-stomp-clank.mp3',p,{gain:.112*p.walk.footsteps.value})}
 let hit=j.strike>t,u=hit?1-(j.strike-t)/j.duration:0,sweep=sin(u*3.14159),snap=min(1,max(0,(u-.23)*4)),twist=hit?(j.chain===2?-.4:(j.chain?1:-1)*(.95-2*snap))*sweep:spell?-.5*j.side:0
 function turn(o,x,y,z){let f=1-exp(-d*(hit||spell||dive?34:o===b.head?9:18));for(let [axis,val] of [['x',x],['y',y],['z',z]])o.rotation[axis]+=(val-o.rotation[axis])*f}
 let sway=.027*weight+.012*idle*sin(t*1.36),bob=(.031*cos(2*ph)-.04)*w*flex+.006*breath-.102*land
 b.at=[a,0,0,0];a.at=[p,sway,.014+bob+(hover?.052*sin(t*2.8):0),0]
 turn(a,dive?.26:-.41*fly,0,v.hp<=0?1.5:0)
 let wind=.13*sin(ph-.28)*w*flex
 turn(b,-.083*w-.19*land+.018*breath-.093*sweep,twist+wind+.044*idle*sin(t*1.18),-.042*weight-.048*sweep*(j.side||1))
 turn(b.head,dive?-.57:cast?.31:e===1?.24:ward?-.15:.055+.31*fly+.05*w+.11*land-.023*breath+(e===4?.08*sin(t*18):0),e===3?.64:-twist*.92-wind*.82+.115*idle*sin(t*.92),.027*weight)
 for(let {s,arm,hand,leg,foot,wing} of b.links){arm.at.x=s*.3;arm.size=hand.size=foot.size=[1,1,1];let lift=max(0,s*cos(ph+.26)),knee=.085+w*flex*(.12+.97*lift*lift+.14*max(0,-s*sin(ph)))+.84*land,trail=s*sin(ph-.32)*w
 turn(leg,dive?(s>0?.56:1.24):hover?.21+s*.21-.31*fly+.035*s*breath:air?.42+s*.3:s*.61*step+knee*.51+s*.06*idle,-twist-wind*1.56,s*(ward?.22:.075));turn(foot,dive?(s>0?0:-1.75):hover?-.29+s*.19:air?-.9+s*.22:-knee,0,0)
 let x=hover?-.52+.049*breath:air?.18-s*.38:-.15-.45*trail*flex+.032*breath+.18*land,y=-s*.06,z=.18+.03*w+.02*breath+.13*land,el=.34+.21*w-.24*s*sin(ph-.58)*w*flex+.044*breath+.09*s+.26*land,curl=-.08
 if(hit&&s!==j.side&&j.side){el+=.59*sweep;x-=.42*sweep;z+=.17*sweep}
 if(cast){x=2.28;z=.72;el=.47}else if(dive){x=-.78;z=.74}else if(ward){x=.78;z=.34;el=1.36;curl=-1.12}else if(hit&&(s===j.side||!j.side)){x=j.chain===2?-.52+2.58*snap:1.36;y=s*(1.23-2.36*snap);el=j.chain===1?1.1:.19;z=.22}else if(spell&&s===j.side){x=1.38+(j.pitch||0);el=.27;z=.15}else if(e===1&&s>0){z=1.23;x=-.4}else if(e===2){x=.76;el=.87;curl=-1.58;z=.09}else if(e===3&&s>0){x=1;el=1.51;curl=sin(t*7)*.73}else if(e===4){z=.45;el=.8}
 turn(arm,x,y,s*z);turn(hand,el,0,s*curl)
 if(s<0){let f=.11+.32*w+.71*fly+(hover?.25:0)+(dive?.95:0)+.1*sin(t*4)*(.24+w+fly);wing.size=[1,1,1];turn(wing,-min(1.35,max(.08,f+.13*land+.17*sweep)),max(-.105,min(.105,-twist*.17-wind*.48)),e===1?.11:.049*weight);let tilt=max(.08,-wing.rotation.x);wing.rotation.x=-tilt;let pivot=b.mark>=190?.59:b.mark>=160?.605:.627;wing.at=[b,0,pivot*(1-cos(tilt))-.142*sin(tilt),.142*(1-cos(tilt))+pivot*sin(tilt)]}
 if(hover||j.hop>t||dive){if(!foot.flare?.at)foot.flare=spawn({alloy:1407,passable:true,at:[foot,0,-.49,0]});foot.flare.alloy=fly>.45?1408:1407;foot.flare.ends=t+.07}
 }
}
