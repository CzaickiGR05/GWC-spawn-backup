import {sport} from './coupe'
import {rimGrip} from './blowout'
export const schema={grip:'range',steering:'range'}
const settings=spawn({handling:{grip:{value:1,min:.65,max:1.4},steering:{value:1,min:.6,max:1.4}}})
const {abs,sign,min,max,tanh,exp}=Math,clip=(x,m)=>max(-m,min(m,x)),slow=(x,n)=>sign(x)*max(0,abs(x)-n)
export function drive(t,dt,v,u,rack,gas,turn,brake,sand,water,boat){
 let bat=t.motorArt===83?Math.min(4,t.batCar?.style||0):-1,GT=bat===0||bat===1,classic=bat===2,muscle=t.motorArt===87||bat===3,heavy=bat===4
 let plush=t.motorArt===85,trike=t.motorArt===84,ev=t.motorArt===80,arm=ev?.77+.37*(t.modular?.gap||0):.74,coupe=t.motorArt===50,S=coupe?sport(t):0,rc=t.motorArt===44,cart=rc||t.motorArt===40,scooter=trike||t.motorArt===26,bike=ev||t.motorArt===24,ford=t.motorArt===16,w=t.yawRate||0,m=abs(v),gear=t.gear||0
 let h=t.contacts,grade=h?(h[0]+h[1]-h[2]-h[3])/(rc?1.34:cart?2.88:scooter?2.64:6.12):0
 let contact=h?min(1,max(0,1-(t.at.y-(h[0]+h[1]+h[2]+h[3])/4-.09)*6)):1
 if(!boat&&!scooter&&!(t.shift>0)){let next=m>[10,19,50][gear]?gear+1:m<[0,7,15][gear]?gear-1:gear;if(next!==gear){gear=next;t.shift=.22}}
 t.gear=gear;t.shift=max(0,(t.shift||0)-dt)
 let mask=t.flats||0,front=(mask&1)+((mask>>1)&1),rear=((mask>>2)&1)+((mask>>3)&1),loss=mask?1-rimGrip():0
 let lateral=0
 for(let left=dt;left>0;left-=.008){let d=min(left,.008),s=abs(v),reverse=v*gas<-.05
 rack+=clip(turn-rack,(t.motorArt===30?1.98:boat?1.05:(scooter?(turn?3.45:4.35):turn?2.65:3.35)*settings.handling.steering.value)*d)
 if(boat){
 let throttle=t.propeller||0,cmd=brake&&s>.25?-sign(v):brake?0:gas
 throttle+=(cmd-throttle)*(1-exp(-d*(cmd*throttle<0?5:2.35)));t.propeller=throttle
 let wash=abs(throttle),helm=(v*.039+throttle*.094)/(1+.028*s)
 w+=(-rack*helm-w)*d*(.84+wash*.48+s*.042)
 let force=throttle*(throttle*v<0?4.3:throttle<0?1.78:3.08)
 v+=d*(force-v*(.061+.0096*s+.34*abs(w)+.021*abs(u))-u*w)
 v=max(-5.3,v);u+=d*(v*w-u*(.84+.09*s+.31*abs(u)));continue}
 let friction=9.1*settings.handling.grip.value*contact*(1-sand*(plush?.35:trike?.32:heavy?.18:scooter?.47:t.motorArt===8?.19:.36))*(1-water*.79)
 // Small CVT: centrifugal clutch, no stepped shift interruption. My pick: ~48 mph on level asphalt.
 let clutch=scooter?(t.clutch=(t.clutch||0)+(abs(gas)-(t.clutch||0))*(1-exp(-12*d))):1
 let power=t.motorArt===86?gas*(reverse?9:gas<0?3:[11,8,6.2][gear]*(t.shift>0?.23:1)):plush?gas*(reverse?6.75:gas<0?3:[5.16,4.18,4.06][gear]*(t.shift>0?.28:1)):trike?gas*(reverse?8:gas<0?2.6:5.4*clutch/(1+.006*s*s)):ev?gas*(reverse?9:gas<0?2.5:8.2/(1+.00026*s*s)):gas*(reverse?(scooter?7.4:8.9):scooter?(gas<0?2.25:4.25/(1+.0034*s*s))*clutch:v<-.1?3.5:(GT?[8.2,6.8,bat===0?6.58:6.12]:classic?[5.84,4.97,3.91]:muscle?[10.2,7.3,5.43]:heavy?[7.42,5.78,4.49]:coupe?[5.2+3.5*S,3.92+2*S,2.62+2*S]:rc?[5.9,3.8,2]:cart?[7.4,4.1,2.0]:t.motorArt===30?[4.21,3.11,2.14]:bike?[4.75,3.46,2.21]:ford?[10.1,6.35,4.65]:t.motorArt===8?[7.47,4.51,2.78]:[5.45,3.95,2.78])[gear]*(t.shift>0?.23:1)),long=clip(power,friction)
 let frontLoad=.54-clip((brake?-6:long)*.015,.14),angle=rack*(plush?.47:GT?.477:classic?.605:heavy?.52:coupe?.51+.13*S:t.motorArt===30?.436:scooter?.54:bike?.43:.56)/(1+(rc?.027:cart?.009:scooter?.011:.0038)*s*s)
 let frontSlip=(u-w*(rc?.335:cart?.72:trike?.79:scooter?.66:bike?arm:GT?2.12:classic?1.76:muscle?1.648:heavy?1.72:1.39)-v*Math.tan(angle))/max(3.7,s),rearSlip=(u+w*(rc?.335:cart?.72:trike?.79:scooter?.66:bike?arm:GT?2.10:classic?1.76:muscle?1.648:heavy?1.52:1.67))/max(3.7,s)
 let F=-friction*frontLoad*tanh(7.8*frontSlip)*(reverse?.77:1),R=-friction*(1-frontLoad)*tanh((GT?10.35:muscle?7.65:classic?8.35:ford?8.5:9.4)*rearSlip)*(t.motorArt===86?1-.46*sand:plush&&gas>0&&!reverse?.76+.24*min(1,s/18):muscle&&gas>0&&!reverse?.74+.26*min(1,s/24):ford&&gas>0&&!reverse?.83+.17*min(1,s/26):1)*(brake?.13:ev?1-.21*Math.max(0,gas)/(1+s*.07):1)
 if(mask){
 let load=clip(w*v*.037,.19),left=1+load,right=1-load
 F*=max(.05,1-loss*.5*((mask&1?left:0)+(mask&2?right:0)))
 R*=max(.05,1-loss*.5*((mask&4?left:0)+(mask&8?right:0)))
 long*=reverse?1-.17*(front+rear):1-.26*rear
 w-=sign(v)*min(1,s/4)*(t.flat||0)*(.34+.06*Math.sin(t.spin*5))*d
 }
 let drag=v*(.025+(trike?.0085:rc?.017:cart?.0046:scooter?.0022:bike?.0037:.0028)*s+(heavy?.145:.29)*sand)+abs(F*Math.sin(angle))*sign(v)
 if(mask)drag+=sign(v)*(front+rear)*(.24+.071*s)
 let ax=long-drag-clip(grade,.35)*9.81-w*u
 v=slow(max(scooter||ev?-2.35:-7,v+d*ax),d*((brake?5.3*contact:0)+(!gas?.53:.11)))
 lateral=F+R;u+=(lateral+w*v)*d;w+=((R*(rc?.335:cart?.72:trike?.79:scooter?.66:bike?arm:GT?2.10:classic?1.76:muscle?1.648:heavy?1.52:1.67)-F*(rc?.335:cart?.72:trike?.79:scooter?.66:bike?arm:GT?2.12:classic?1.76:muscle?1.648:heavy?1.72:1.39))/(rc?.24:cart?.94:trike?1.05:scooter?.68:bike?1.57*arm*arm:plush?3.38:GT?3.81:heavy?3.46:2.37)-w*(.37+2.6/(1+s)))*d
 if(s<2){u*=exp(-d*6);w*=exp(-d*(2-s)*3)}
 t.frontSlip=frontSlip;t.rearSlip=rearSlip
 t.slip=max(muscle&&gas>0&&s<9?.32*(1-s/9):ford&&gas>0&&s<7?.23*(1-s/7):0,abs(frontSlip),abs(rearSlip))*min(1,s/4)
 }
 t.yawRate=w;t.corner=lateral;t.rpm=.83+.95*min(1,abs(v)/[11,20,32][gear])+.18*abs(gas)
 return [v,u,rack,w]
}
