import {red} from './savoy'
import {balance as footwork} from './balanceRC'
import {single} from './singleMission'
import {equipped} from './outfits'
import {bond} from './commander'
import {raycast} from 'lib/ray'
const {sin,cos,PI,min,max,abs,hypot,atan2,exp}=Math,clamp=n=>min(1,max(0,n)),blend=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),arc=n=>sin(PI*clamp(n)),smooth=n=>clamp(n)**2*(3-2*clamp(n))
export function agentModel(at,r,skin){let o=spawn({fitting:true,at,rotation:[0,r,0],passable:true});o.rp73=skin?.id?.startsWith('bond_moore_');o.bern69=skin?.id?.startsWith('bond_lazenby_');o.cut007=skin?.slot||1;o.tuxStudio=true;o.bits=[];pose(o,null,.016);return o}
function pose(o,p,dt){
 let rp=p?p.voyage.hero===29:o.rp73,laz=p?p.voyage.hero===28:o.bern69,cut=rp?23+(p?equipped(p,red).slot:o.cut007):laz?18+(p?equipped(p,single)?.slot||1:o.cut007||1):p?equipped(p,bond)?.slot||1:o.cut007||1
 let v=p?.voyage,j=p?.mi6||{},seat=v?.seat,m=p?.motion.move,t=time.now,air=m?.airborne&&!seat,swim=m?.swims&&!seat,spd=m&&!seat?hypot(m.x,m.z):0,gesture=j.em>t?j.g:-1,studio=!p,i=0
 const ease=(name,x,k=14)=>o[name]=(o[name]??x)+(x-(o[name]??x))*(1-exp(-dt*k))
 let speed=ease('paceTux',spd),h=clamp(speed/3),run=clamp((speed-2)/5),phase=o.strideTux=(o.strideTux||0)+dt*speed*PI/(.79+.56*run),q=sin(phase),r=p?.rotation.y||0,dr=atan2(sin(r-(o.oldHeading??r)),cos(r-(o.oldHeading??r)));o.oldHeading=r
 let bank=ease('turnTux',max(-1,min(1,dr/max(.02,dt)*.3)))*h,attack=j.end>t?j.combo:-1,prog=clamp(1-(j.end-t)/(laz?.36:.46))||0,force=arc(prog*1.15)**2,load=j.reload>t,mag=load?1-(j.reload-t)/1.2:0,ult=j.um>t?2.6-j.um+t:-1,toss=j.toss>t?1-(j.toss-t)/.45:ult>=0&&ult<1?ult/.95:-1
 let aiming=(j.aim>t||p?.shoulder||load)&&!seat&&attack<0&&ult<0&&!j.drop&&!swim,draw=ease('drawTux',aiming?1:0,21),recoil=clamp(1-(t-(j.shot??-10))/.16)**2,tilt=aiming&&p.player===me?mainCamera.rotation.x:0,watch=j.scan>t,braced=j.drop,land=clamp(((j.land||0)-t)*5),vault=j.vault>t
 let stand=!air&&!seat&&!swim&&!braced&&draw<.05&&attack<0&&ult<0&&gesture<0&&toss<0,loop=t%8,act=watch?1:j.victory>t?2:stand&&loop>5.65&&h<.05?Math.floor(t/8)%3:-1,weight=watch||j.victory>t?1:act>=0?arc((loop-5.65)/2.35):0
 let skid=ease('sled',j.slide>t?1:0,19),cold=laz&&(p?.at.space===11||p?.at.space===15&&p.at.y>60),posh=laz&&p?.at.space===15&&!cold
 if(rp){toss=-1;if(ult>=0)draw=smooth(ult*2.2);if(act===2)act=0;if(act<0&&!p)weight=0}if(laz){toss=-1;if(cold&&act===0)act=3}
 let skate=seat?.motorArt===44?footwork(seat):null,sit=seat&&!skate?smooth(p.climb??1):0,bike=[24,26,80,84].includes(seat?.motorArt),shift=sin(t*1.36)*.006*(1-h),twist=ease('torque',attack>=0?(attack===0?-.56:.71)*sin(PI*(prog*1.6-.15)):draw*.27+.13*q*h+(studio?.15:0),24),pitch=ease('bend',sit*(seat?.wet?.29:bike?-.34:-.08)-.21*h-.09*run-.35*land-(braced?.6:0)-force*.19+(v?.hit||0)*.4+(swim?-1.13:0),20)
 if(rp){pitch*=.72;if(attack===2)twist+=force*1.73;if(p?.at.space===15&&!h)pitch+=.036}if(laz){pitch+=.62*skid+(braced?.99:0)+(posh?.04:0);twist+=attack===2?force*1.62:attack===1?force*.44:0}
 if(skate)pitch=skate.bend;let y=.95-skid*.55-.34*sit+.004*sin(t*3)-h*.033*(1+cos(phase*2))-.16*land-(air?.09:0),dy=cos(pitch),dz=sin(pitch),lean=shift+.048*bank
 let chest=(x,b,z)=>[lean+x*cos(twist)+z*sin(twist),y+b*dy-z*dz,b*dz+z*cos(twist)-x*sin(twist)]
 function bit(type,data,A,X=0,Y=0,Z=0,w=1){let b=o.bits[i++]??=spawn({at:[o,...A],passable:true,rotation:[0,0,0],size:[1,1,1],[type]:data});b[type]=data;if(type!=='connery'&&type!=='lazenby'){b.at=[o,...A];b.rotation=[X,Y,Z]}b.size=[w,w,w];return b}
 function limb(A,B,C,leg,side){let diff=P=>P.map((x,k)=>x-A[k]);bit('barathea',{joint:diff(B),tip:diff(C),leg,side,cut,billow:drag},A)}
 let drag=ease('cloth',q*h*.62+bank*.25+(air?.55:0)-land*.7+.06*sin(t*3),8)
 let body=bit(laz?'bern':'savile',{part:0,cut:laz&&cut===19?1:cut,sway:drag},[lean,y,0],pitch,twist,-bank*.075)
 let speak=p?.lineDesk?.active?.i===(rp?29:laz?28:27)||j.voiceEnd>t,eyes=sin(t*.94)*.67+.15*sin(2.7*t),look=draw>.1?0:eyes,head=[0,.804,-.012],blink=clamp(1-abs((t+.2*sin(t))%3.48-.17)*13)
 let face=bit(rp?'mayfair':laz?'lazenby':'connery',{era:cut,blink,look,brow:rp?.03+.83*(gesture===2?1:act===0?weight:0):.08+.69*weight+.15*sin(t*1.9)**2,speech:speak?.12+.84*sin(t*14)**2:0,smirk:gesture===3?1:rp?.06+.44*weight:.24+weight*.54},head,0,0,0)
 // The head rotates about the atlas, not the eye plane. Carry this socket through the
 // same transforms as the wool collar and neck even at the extremes of a bank.
 let nod=max(-.43,min(.48,-pitch*.56+tilt*draw*.57-(act===1?.35*weight:0)+(gesture===3?.16:0))),pan=(laz&&act===2?weight*1.35:0)+.23*look-twist*.7+(seat?.turnInput||0)*.31,cant=.02+.02*sin(t)+bank*.043
 let Y=.078*cos(cant)*cos(nod)+.012*sin(nod),Z=.078*cos(cant)*sin(nod)-.012*cos(nod),X=-.078*sin(cant)
 face.at=[body,X*cos(pan)+Z*sin(pan),.726+Y,Z*cos(pan)-X*sin(pan)]
 face.rotation=[nod,pan,cant]
 let ux=(m?.x||0)*cos(r)-(m?.z||0)*sin(r),uz=(m?.z||0)*cos(r)+(m?.x||0)*sin(r)
 for(let s of [-1,1]){
  const right=s>0,X=.084*s,step=phase+(right?0:PI),lift=max(0,cos(step)),stride=(.395+.28*run)*sin(step)*h,idle=(1-h)*s*.039
  let F=[X+s*(.034*(1-h))-(ux/max(.1,spd))*stride,.088+h*lift*(.15+.16*run),idle-uz/max(.1,spd)*stride]
  if(air)F=[X,.23+(right?.17:0)+(vault?.11:0),right?-.22:.24];if(braced)F=[X,right?.08:.24,right?-.16:.22]
  if(attack===2&&right)F=[X,.088+.4*force,-.17*force]
  if(rp&&attack===2&&right)F=[.18,.14+.66*force,-.77*force];if(laz){if(braced)F=[X,.57,-.78];if(attack===2&&right)F=[X+.32*force,.09+.85*force,-.74*force];F=blend(F,[s*.14,.1,right?-.79:-.28],skid)}
  if(swim)F=[X,.85+.18*s*sin(8*t),.79]
  if(p&&!seat&&!air&&!swim&&!braced){let a=p.at,b=raycast([a.space,a.x+F[0]*cos(r)+F[2]*sin(r),a.y-.49,a.z-F[0]*sin(r)+F[2]*cos(r)],[0,-1,0],.78,p);F[1]+=ease('plant'+s,b?.at?max(-.18,min(.21,b.at.y-a.y+.94)):0,28)}
  F=blend(F,[s*(bike?.25:.16),.085,bike?.02:-.53],sit)
  let K=[(F[0]+X)*.5,(F[1]+y)*.5+.2*sit,F[2]*.48-.043-.14*h*lift-.16*land-.2*sit-(air?.16:0)-(right&&attack===2?force*.33:0)]
  if(skate){F=s>0?[.114,.09,0]:[-.26,.26+.12*skate.kick,.42];K=[X,y-.43,s>0?-.11:-.13]}limb([X+lean,y,0],K,F,true,s);bit(cut>=20&&!rp?'bern':'savile',{part:1,cut:laz&&cut===19?1:cut,sway:0},F,swim?-1:-lift*h*.44,-.115*s)
  let A=chest(s*.199,.523,0),E=[s*.31,y+.25,A[2]+.053-.12*s*q*h],H=[s*.292,y-.03+.23*run,A[2]-.094-.285*s*q*h],grasp=1,roll=-s*.075,rx=.09+.63*run
  if(studio){H=[s*.083,y+.154+(right?.028:0),-.186-(right?.029:0)];E=[s*.322,y+.246,.034];roll=-s*.61;rx=.24}
  if(air){H=[s*.39,y+.18+s*.17,-s*.22];if(vault&&right)H=[.31,y-.015,-.25]}
  if(swim){let e=t*5.8+s*1.57;H=[s*.29,y+.47*cos(e),-.53-.5*sin(e)];grasp=0}
  if(act>=0){let target=act===2?right?[-.125,y+.521-.133*weight,-.18]:[-.29,y,-.07]:[s*.074,y+(act===1?.39:.22),-.315];H=blend(H,target,weight);roll-=s*weight*.89;rx+=.3*weight}
  if(gesture===0&&right){H=[.34+.1*sin(t*9),y+.78,-.25];roll=2.9;grasp=0}
  if(gesture===1){H=[s*.35,y+.98+.04*sin(t*9),-.16];roll=s*2.82;grasp=3}
  if(gesture===2||gesture===3){H=[s*(gesture===2?-.132:.087),y+(gesture===2?.36:.21+.03*sin(t*12)),-.18];roll=-s*1.23}
  if(attack>=0){let striking=attack===2||right===(attack===1);grasp=attack===0?0:3;H=striking?[s*(.27-.29*force),y+.41+(attack===0?.23*(1-prog):0),-.21-.54*force]:[s*.145,y+.427,-.249];rx=1.3;roll=attack===0?1.35:0}
  if(braced){H=[s*.113,y+.14,-.72];rx=.74;grasp=3}
  if(toss>=0&&right){H=[.293,y+.19-.19*sin(PI*toss*2),.17-.82*smooth(toss)];grasp=toss>.55?0:2}
  if(ult>1.04&&right){H=blend(H,[.056,y+.558,-.187],arc((ult-1.04)/1.56)**.45);roll=-1.42}
  if(draw>.01){let az=.62*cos(tilt),ay=.61+.64*sin(tilt)+.069*recoil,aimH=right?[.235,y+ay,-az+.07*recoil]:[.158,y+ay-.045,-az+.036];if(load)aimH=[right?.125:.097,y+.41-(right?0:.22*arc(mag)),-.376];H=blend(H,aimH,draw);H[0]-=right?arc(draw)*.23:0;grasp=2;rx=(right?.71:.73)+tilt*draw;roll=0}
  if(rp){if(ult>=0&&!right)H=[.135,y+.44,-.56];if(j.gadget>t&&!right){H=[-.18,y+.48,-.67];rx=1.57;grasp=3}if(act===0)H=blend([s*.272,y-.04,-.018],right?[.013,y+.52,-.178]:[-.27,y-.06,-.022],weight);if(act===1)H=blend([s*.272,y-.04,-.018],[s*.055,y+.415,-.283],weight);if(ult>=0&&right)H=[.23,y+.49,-.59+.23*(1-draw)]}if(laz){if(act===1||act===3)H=blend(H,act===1?[s*.042,y+.59,-.173]:[-s*.19,y+.52,-.09],weight);if(act===0&&right&&loop>6.8)H=blend(H,[-.19,y+.19,-.23],weight);if(braced||skid>.1)H=[s*.4,y+.18,.23];if(attack===2||ult>=0)H=[s*.24,y+.36,-.36];if(load&&!right)H=[-.13,y+.39-.15*arc(mag),-.55];if(draw>.4&&!right&&!load)H=[-.04,y+.52+.6*sin(tilt),-.63];if(attack>=0)grasp=3}
  if(skate){H=[s*.72,y+.1+s*skate.lean,.03];E=[s*.47,y+.23,-.06]}else if(seat){let wheel=seat.turnInput||0;H=blend(H,[s*(bike?.31:.162)-wheel*.028,y+(seat.wet?.415:seat.xrState?.36:seat.dbFive?.327:bike?.34:.345)-wheel*.12*s,bike?-.554:seat.dbFive?-.462:-.467],sit);grasp=2;rx=1.21}
  for(let k=0;k<3;k++)H[k]=ease('fist'+s+'d'+k,H[k],attack>=0?47:23)
  let dist=hypot(...A.map((x,i)=>H[i]-x)),bend=Math.sqrt(max(0,.315**2-.25*dist**2)),elbow=blend(A,H,.5)
  if(H[1]>y+.09||dist>.68||seat||swim)E=[elbow[0]+s*(.031+.45*bend),elbow[1]-.81*bend,elbow[2]+.31*bend];
  for(let k=0;k<3;k++)E[k]=ease('arm'+s+'d'+k,E[k],30)
  limb(A,E,H,false,s);bit('cufflinks',3+grasp*2+(right?0:1)+(cut===39?80:cut===23?60:cut===8?40:cut===3&&!right?20:0),H,rx,0,roll)
  let U=E.map((x,k)=>x-H[k]);if(!right)bit('cufflinks',cut===23||cut===34?12:cut===8?12:[2,3,6,11,12,13,14,15,16,25,28,29,30,33].includes(cut)?11:0,H,atan2(U[2],U[1]),0,-Math.asin(U[0]/max(.001,hypot(...U))))
  else {let G=[H[0]-.02,H[1]-.04,H[2]-.064];bit(laz?'sterling':'cufflinks',laz?2:1,G,tilt+.16*recoil+arc(mag)*.24,arc(mag)*.47,0,draw>.41?1:.0001);if(laz)bit('sterling',1,[G[0]-.046-.19*arc(mag),G[1]-.1*arc(mag)+.116*sin(tilt),G[2]-.116*cos(tilt)],tilt,0,0,draw>.41?1:.0001);else bit('cufflinks',2,[G[0],G[1]-.038-.135*(1-smooth((mag-.59)*3)),G[2]],-mag*3,0,0,load&&mag>.59&&mag<.89?1:.0001)}
 }
 if(cut===23){let b=bit('bern',{cut,part:2,sway:0},[0,0,0]);b.at=[face,0,0,0]}
 if([3,8,10,11,15,30,36,38,39].includes(cut)){
  let cap=bit('savile',{part:2,cut,sway:0},[0,0,0]);cap.at=[face,0,0,0]
  if(cut===8){let glass=bit('shield007',true,[0,0,0]);glass.at=[face,0,0,0]}
 }
 while(o.bits.length>i)destroy(o.bits.pop())
}
export function step(dt){for(let o of having('fitting'))if(o.tuxStudio)pose(o,null,dt)
 for(let p of having('player','voyage')){let o=p.dinnerRig,v=p.voyage
 if(v.hero!==27&&v.hero!==28&&v.hero!==29||o&&!!o.rp73!==(v.hero===29)||o&&!!o.bern69!==(v.hero===28)||!v.inGame||p.crossing){if(o){for(let b of o.bits)destroy(b);destroy(o);p.dinnerRig=null;p.mi6=null;if(p.player===me&&Math.abs(p.size.y-1.88)<.001)p.size=[.6,1.8,.6]}continue}
 let tall=v.hero===29?1.85:1.88;if(p.player===me&&Math.abs(p.size.y-tall)>.001){if(!v.seat)p.at.y+=(tall-p.size.y)*.5;p.size=[.552,tall,.552]}
 if(o&&v.hero===28&&o.cut007!==equipped(p,single)?.slot){for(let b of o.bits)destroy(b);destroy(o);o=null}
 if(!o)o=p.dinnerRig=agentModel([p,0,-.94,0],0,v.hero===29?{id:"bond_moore_lald_red_tie",slot:1}:v.hero===28?equipped(p,single):null);o.tuxStudio=false
 let seat=v.seat,u=seat?smooth(p.climb??1):0,side=seat&&![50,51,52,53,80,83].includes(seat.motorArt)?-1.03*(1-u):0
 o.at=[p,side,-tall*.5+((seat?.motorArt===87||seat?.motorArt===86||seat?.motorArt===85)||seat?.batCar?0:seat?.motorArt===44?0:seat?.wet?.21:seat?.xrState||seat?.dbFive?.33:.22)*u+.21*sin(PI*u),0];o.rotation=[0,-.63*sin(PI*u),0];pose(o,p,dt)
 }}
