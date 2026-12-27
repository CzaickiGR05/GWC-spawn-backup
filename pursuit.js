import {drive as dynamics} from './handling'
import {sound} from './heroMix'
import {build,material} from 'lib/mesh'
import {strokes} from './dcLetters'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,pointerEvents='none'
export const shader=material({}, {},0,{fragment:`
let tag=pursuit(c.thing);
if(tag>=50. && tag<=52.){s.emissive=s.color*color_l(c.thing);}
`})
const {sin,cos,min,max,abs,PI}=Math,lim=(x,v=1)=>max(-v,min(v,x))
// The transform at road level never tips; the sprung cradle carries the doors, lamps and occupants.
export function motor(kind,x,y,z,yaw){
 let id=kind==='van'?2:kind==='police'?1:0,root=spawn({pursuit:1,passable:true,at:[21,x,y,z],rotation:[0,yaw,0]}),parts=[]
 function part(k,parent,x=0,y=0,z=0,r=0,extra={}){let a=spawn({pursuit:k,at:[parent,x,y,z],rotation:[r,0,0],passable:true,...extra});parts.push(a);return a}
 let floor=y>6.1&&y<6.3?6.036-y:0,body=part(10+id,root,0,floor),m={root,body,id,kind,parts,floor,speed:0,rack:0,slide:0,tilt:0,lean:0,heave:0,nod:0,spin:0,roll:0,door:0,damage:0,flip:false,bail:false,tire:false,wheels:[],doors:[],flash:[],time:abs(x+z)%4,motorArt:id===2?30:8}
 let lamp=(color,intensity,range,angle=0)=>({color,'light/lamp':{intensity,range,angle,castShadow:false}})
 m.beam=part(1,body,0,id===2?.96:.75,-2.64,-.095,lamp([.99,.05,82],116,31,.87))
 for(let s of [-1,1]){
  m.doors.push(part(20+2*id+(s>0),body,s*.968,0,id===2?-1.53:-.99))
  for(let a of [-1,1])m.wheels.push(part(30+id,body,s*.858,.37,a*(id===2?1.69:1.5)))
  if(id===1)m.flash.push(part(s<0?50:51,body,s*.383,1.644,0,0,lamp(s<0?[.65,.25,28]:[.68,.23,255],0,9)))
 }
 m.crew=part(40+id,body);if(!id)m.rider=part(43,body,.52,0,0);m.wreck=part(60+id,body,0,-.5,0);m.wreck.size=[.001,.001,.001]
 m.tail=part(52,body,0,.683,id===2?2.61:2.47,0,{color:[.5,0,0]})
 m.engine=sound(id===0?'cdn/sfx-deep-throaty-1969-big-block-american-v8-engine-idle-rumbling-loop.mp3':'cdn/sfx-vintage-v8-truck-engine-idle-low-growl-loop.mp3',root,{loop:true,gain:.2})
 return m
}
export function scrap(m){if(!m||m.dead)return;m.dead=true;m.engine?.stop(.12);m.squeal?.stop(.09);for(let a of m.parts.reverse())destroy(a);destroy(m.root);m.parts.length=0}
export function drive(m,dt,X,Z,speed,disabled=false){
 if(m.dead||dt<=0)return
 let {root:t,body:b,id}=m,v=id===2,a=t.rotation.y,p=t.at,x=p.x,z=p.z,old=m.speed,stop=disabled||m.flip||speed<=0
 dt=min(.2,dt);m.time+=dt;m.flats=m.tire?4:0
 for(let left=dt;left>0;left-=.018){let d=min(left,.018),dx=X-x,dz=Z-z,distance=Math.hypot(dx,dz),err=distance<.05?0:Math.atan2(cos(a)*dx-sin(a)*dz,-cos(a)*dz-sin(a)*dx)
 let desired=stop?0:min(speed,m.tire?14:27,abs(err)<.1?28:max(7.6,Math.sqrt(5.8*max(6,min(17,distance))/max(.07,sin(min(1.57,abs(err)))))))
 let gas=lim((desired-m.speed)*.79+min(.87,.00125*desired*desired+.08)),turn=stop?0:lim(err*(1.68+.004*m.speed*m.speed)+.36*(m.yawRate||0)-.09*m.slide)
 let [f,u,r,w]=dynamics(m,d,m.speed,m.slide,m.rack,gas,turn,stop,0,0,false)
 // Limited arcade traction assist when the driver asks for full lock at intersections.
 if(stop){f=max(0,min(f,m.speed-d*(disabled||m.flip?23:13)));w*=Math.exp(-10*d);u*=Math.exp(-11*d)}else if(abs(err)>.085){let lock=lim(-2.34*err,min(.18*f,13/max(6,f)));w+=(lock-w)*min(1,d*5);u*=Math.exp(-7*d)}
 if(f<=.01&&stop)f=u=w=0
 m.speed=f;m.slide=u;m.rack=r;m.yawRate=w;a+=w*d;x+=(-sin(a)*f+cos(a)*u)*d;z+=(-cos(a)*f-sin(a)*u)*d;m.spin-=d*f/.37
 let pitch=lim(.0045*(f-old)/dt,.057)+(m.tire?.024:0),bank=lim(m.corner*(v?.011:.008),.094)+(m.tire?.045:0)
 m.nod+=((pitch-m.tilt)*125-m.nod*20)*d;m.lean+=((bank-m.heave)*105-m.lean*17)*d;m.tilt+=m.nod*d;m.heave+=m.lean*d
 }
 p.x=x;p.z=z;t.rotation.y=a
 let f=m.speed,damage=max(0,min(1,m.damage)),idle=disabled||m.flip?0:.0024*sin(71*m.time),bounce=idle+.001*min(10,f)*sin(x*2+z*3)-(m.tire?.036:0)
 m.roll+=lim((m.flip?PI:0)-m.roll,dt*5.8);let lift=(v?2.34:id===1?1.71:1.37)*max(0,-cos(m.roll))+abs(sin(m.roll))
 b.at.y=m.floor+bounce+lift;b.rotation=[m.tilt,0,m.heave+m.roll]
 for(let i=0;i<4;i++){let o=m.wheels[i],flat=m.tire&&i===1;o.at.y=(flat?.27:.37)-bounce-o.at.x*m.heave+o.at.z*m.tilt;o.rotation=[m.spin,i%2?0:-m.rack*.47,0];if(o.flatWheel!==flat){o.flatWheel=flat;o.pursuit=flat?33:30+id}}
 m.door+=lim((m.bail&&!m.flip?1:0)-m.door,dt*3.3);m.doors[0].rotation.y=-1.02*m.door;m.doors[1].rotation.y=.93*m.door
 let hide=m.bail?.001:1;m.crew.size=[hide,hide,hide];if(m.rider){m.rider.size=[hide,hide,hide];m.rider.at.x=.65+.26*sin(m.time*2)+.07*sin(m.time*4);m.rider.rotation.z=-.13-.11*sin(m.time*2)}let h=damage>.09?1:.001;m.wreck.size=[h,h,h];m.wreck.at.y=h<1?.32:0;m.wreck.rotation.x=damage*.088
 m.beam.light.lamp.intensity=m.flip?0:(116-75*damage)*(damage>.65&&sin(m.time*22)>.45?.08:1)
 m.tail.color.l=stop||f<old-.03?1:.4
 for(let i=0;i<m.flash.length;i++){let o=m.flash[i],phase=(m.time*1.41+i*.5)%1,on=phase<.14||phase>.21&&phase<.34;o.color.l=on?1:.32;o.light.lamp.intensity=on?20:0}
 if(m.engine){m.engine.gain=m.flip||disabled?.012:.22+.17*min(1,f*.12);m.engine.rate=(v?.8:.96)*(m.rpm||1)}
 let skid=min(1,max(stop?1:0,(m.slip-.113)*4,m.tire?.46:0))*max(0,min(1,(f-2)*.3))
 if(skid>.05&&!m.squeal)m.squeal=sound('cdn/sfx-rubber-tires-skidding-on-asphalt-loop.mp3',t,{gain:.1,loop:true});if(m.squeal){m.squeal.gain=skid*.48;if(skid<.03){m.squeal.stop(.12);m.squeal=null}}
}
export function mesh(m,l,t){let k=t.pursuit;if(k===1)return
 build(m,g=>{
 let id=k%10,door=k>=20&&k<30;if(door)id=Math.floor(id/2)
 let v=id===2,c=id===1,far=l>3,n=far?12:24,black='#101318',steel='#aab7c2',white='#edf0ef',blue='#103768',paint=v?'#e2e4dd':c?'#132a45':'#17191e',H=v?1.21:c?.992:.92,R=v?2.28:c?1.48:1.34,F=v?-1.53:-.99,L=v?2.57:2.43
 function C(a=black,r=.51,b=0,e=0){g.color(a).metalness(b).roughness(r).emissive(a,e)}function coat(){C(paint,.225,.48)}function chrome(){C(steel,.24,.79)}function B(x,y,z,w,h,d,r=0){g.box([x-w/2,y-h/2,z-d/2],[x+w/2,y+h/2,z+d/2],far?0:r)}function rod(a,b,r){g.cylinder(a,b,r,r,far?4:8)}
 function word(text,width,x,y,z,s=0){if(l>5)return;g.save();g.translate(x,y,z);g.rotate(0,s*PI/2,0);let u=width/(text.length*6),at=-width*.5+u;for(let ch of text){for(let line of (strokes[ch]||'').split(' ')){let p;for(let i=0;i<line.length;i+=2){let q=[at+line[i]*u,(3-line[i+1])*u,0];if(p)g.cylinder(p,q,u*.65,u*.65,4);p=q}}at+=6*u}g.restore()}
 if(k===50||k===51){C(k===50?'#ff1529':'#1767ff',.12,.1,1);B(0,0,0,.697,.127,.285,.04);for(let j=-2;j<=2;j++){C(k===50?'#ff6951':'#5ebaff',.19,.13,2);B(j*.128,0,0,.092,.081,.29,.014)}return}
 if(k===52){C('#ff1222',.16,.14,1.78);for(let s of [-1,1])for(let j=0;j<3;j++)B(s*(.589+.117*j),0,0,.093,.137,.044,.016);return}
 if(k>=60){C('#383434',.88,.17);B(-.31,H+.025,-1.83,.81,.062,.83,.03);chrome();for(let s of [-1,1])for(let j=0;j<6;j++)rod([-.27,H+.061,-1.76],[s*(.17+.043*j),H+.07,-1.41-.175*j],.008);C(black);for(let j=0;j<5;j++)B(-.54+j*.12,H+.072,-1.78,.056,.01,.33);return}
 if(k>=40){for(let s of k===43?[1]:id===0?[-1]:[-1,1]){let x=k===43?0:s*.46,y=H+.15,z=F+.69;C(c?'#223451':'#23262b',.77);g.sphere([x,y-.245,z],[.245,.302,.174],12);C(c?'#97664c':'#151517',.72);g.sphere([x,y,z],[.108,.149,.128],12);C(c?blue:'#312e30');g.sphere([x,y+.084,z],[.121,.08,.143],10);if(!c){C('#aa765e');B(x,y+.01,z-.118,.144,.036,.022)}C();for(let a of [-1,1])rod([x+a*.18,y-.21,z],[x+a*.14,y-.197,z-.34],.063)}return}
 if(k>=30){let flat=k===33;function drum(x,r){g.cylinder([-x,0,0],[x,0,0],r,r,n)}C('#151618',.86);drum(.121,flat?.269:.366);C('#333539',.72);drum(.126,.279);chrome();drum(.131,.246);C(black);drum(.134,.215);chrome();drum(.151,c?.128:.071);for(let s of [-1,1]){if(!flat&&!far){C('#232427',.76);g.torus([s*.085,0,0],[1,0,0],.331,.041,24)}for(let i=0;i<(c?9:5);i++){let a=i*PI*2/(c?9:5);C(v||c?steel:'#777e86',.27,.75);rod([s*.143,0,0],[s*.143,.236*cos(a),.236*sin(a)],c?.022:.034)}}return}
 if(door){let s=k%2?1:-1,D=v?1.07:1.19;C(c?white:paint,.23,.34);B(0,(H+.24)*.5,D*.5,.093,H-.24,D-.013,.037);C();B(-.063*s,.65,.59,.064,.51,.94,.025);B(.044*s,.38,D*.5,.022,.07,D);chrome();B(.064*s,H-.124,D-.165,.045,.047,.183,.014);rod([0,H,0],[-s*.147,R-.045,v?.47:.592],.04);rod([0,H,D],[-s*.147,R-.045,D],.042);C();B(s*.108,H+.066,.145,.231,.131,.18,.04);chrome();B(s*.132,H+.066,.234,.17,.088,.012);if(c){C(blue);word('GCPD',.86,.055*s,.689,.59,s);B(.053*s,.498,.59,.013,.054,1.18);C('#d79e40',.3,.37);B(.054*s,.445,.59,.015,.024,1.18)}return}
 // Separate fenders surround the tire wells. Belt line, pillars and inset rear lights.
 C();B(0,.325,0,1.45,.34,4.62,.077);B(0,.576,.28,1.38,.42,3.11);coat();B(0,H-.143,(F-L)/2,1.974,.277,L+F+.08,.109);B(0,.548,-L+.207,1.94,.533,.42,.083);B(0,.59,L-.237,1.94,.68,.484,.088)
 let rf=F+(v?.47:.592),rb=v?2.52:c?.98:.709;coat();B(0,R-.033,(rb+rf)/2,1.715,.125,rb-rf+.166,.06)
 C('#24394b',.106,.53);g.quad([-.92,H,F],[.92,H,F],[.82,R-.04,rf],[-.82,R-.04,rf]);if(!v)g.quad([-.91,H,1.73],[.91,H,1.73],[.82,R,rb],[-.82,R,rb]);C();B(0,H-.082,F+.127,1.79,.145,.32,.058);g.torus([-.456,H-.045,F+.32],[0,0,1],.168,.019,14)
 coat();if(v){B(0,.874,-2.051,1.94,.256,1.015,.044);B(0,1.586,1.035,1.981,1.485,3.06,.106);B(0,.621,.386,1.964,.7,1.664,.05);C();B(0,1.465,2.568,.022,1.649,.026);B(0,.446,2.592,1.99,.208,.16,.044)}else B(0,H-.165,1.462,1.995,.387,1.944,.095)
 for(let s of [-1,1]){
  let A=v?1.69:1.5;coat();B(.925*s,.564,v?.37:.602,.149,.668,v?.99:.775,.036);C();B(s*.945,.245,0,.121,.124,1.987,.032);B(.469*s,H-.15,F+.89,.47,.569,.204,.061);B(.469*s,H+.041,F+.89,.266,.22,.178,.06)
  for(let j of [-1,1]){coat();let path=[];for(let n=0;n<=12;n++)path.push([s*.965,.361+.465*sin(n*PI/12),j*A+.487*cos(n*PI/12)]);g.tube(path,.045,6);C();rod([.911*s,.356,A*j],[.728*s,.356,A*j],.397)}
  if(!v){C('#203444',.14,.4);g.quad([.926*s,H,.177],[.811*s,R,.177],[.811*s,R,rb],[.926*s,H,1.57]);coat();g.hull([[.97*s,H,1.159],[.97*s,H,1.766],[.84*s,R,rb],[.819*s,R,rb-.146],[.804*s,H,1.49]]);chrome();rod([s*.94,H,.21],[s*.94,H,1.62],.014)}
  if(c){C(white,.31,.3);B(.975*s,.694,.597,.058,.568,.772,.022);C(blue);word('POLICE',.659,1.014*s,.679,.598,s);B(1.007*s,.498,.595,.011,.054,.77);chrome();B(1.019*s,.863,.855,.035,.035,.152);C();B(s*.383,.594,-2.52,.075,.809,.127,.033);B(s*.381,1.558,0,.131,.115,.199);C(white);word('GCPD',.497,s*1.01,.904,1.55,s)}
  if(v){C('#848786');B(s*.997,1.548,1.021,.019,1.07,.023);B(s*.997,1.088,1.733,.02,.043,1.516);C();B(s*.998,.93,1.117,.022,.089,2.996);B(.169*s,1.284,2.589,.171,.044,.049);C('#e62715',.23,.16,.61);B(.865*s,.989,2.566,.138,.405,.048)}
  chrome();rod([.526*s,.253,2.28],[.526*s,.253,L+.081],.071);C();rod([.526*s,.253,L+.081],[.526*s,.253,L+.091],.054)
 }
 C();B(0,.688,-L,.986,.343,.101,.049);B(0,.343,-L,1.972,.167,.105,.052);chrome();for(let i=-2;i<=2;i++)B(0,.697+i*.051,-L-.058,.93,.016,.027);B(0,.415,L,.482,.15,.055,.021);C();word(v?'FREIGHT':c?'GOTHAM':'FURY',.389,0,.416,L+.032)
 if(!v&&!c){coat();B(0,1.004,2.326,1.964,.092,.204,.038);B(0,.942,-1.623,.716,.16,.767,.076);C();B(0,.956,-2.004,.566,.061,.032)}if(c){C();B(0,1.588,0,1.51,.065,.314,.03);rod([.748,.939,2.087],[.741,1.868,2.258],.012);rod([-.39,.539,-2.561],[.39,.539,-2.561],.048)}
 for(let s of [-1,1]){C();B(.715*s,.69,-L,.469,.293,.133,.056);for(let a of [.61,.814]){chrome();rod([s*a,.699,-L],[s*a,.699,-L-.08],.104);C('#ffe9bf',.12,.03,4);if(c||v)B(s*a,.697,-L-.082,.179,.141,.043,.017);else g.cylinder([s*a,.699,-L-.076],[s*a,.699,-L-.098],.085,.085,16)}C('#f58025',.19,.14,1.17);B(s*.897,.527,-L-.036,.109,.048,.035)}
 })}
