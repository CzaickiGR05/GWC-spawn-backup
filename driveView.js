import {cue} from './menuTone'
const views=['CHASE','CLOSE','OVERHEAD','NOSE']
const badge=spawn({style:'display:none',text:'',press:{}})
let current,until=0
export function viewSwitch(p){
 const v=p.voyage,t=v.mode===3&&v.hp&&!p.exiting&&!p.showroom?v.seat:null
 if(!t?.at||t.coaster||t.ruined){current=null;badge.style='display:none';return}
 if(current!==t){current=t;until=time.now+4}
 if((t.rotor?.air?v.switcher.released&&v.switcher.time<.18:v.switcher.pressed)||badge.press.pressed){
  p.driverAngle=((p.driverAngle||0)+1)%views.length
  const look=mainCamera.eye.look;look.tilt=0;look.turn=t.rotation.y
  until=time.now+2;cue()
 }
 const touch=pointer.touch
 badge.text=(touch?'VIEW':v.padCheck.label?'□  CAMERA':'C  CAMERA')+'   /   '+views[p.driverAngle||0]
 badge.style=`position:absolute;left:${touch?65:50}%;top:calc(env(safe-area-inset-top) + ${t.batCar&&!touch?52:16}px);transform:translateX(-50%);background:linear-gradient(110deg,#06121ff0,#112338d9);border-bottom:1px solid #83ebff9c;color:#dcf9ff;letter-spacing:1.7px;font:700 11px Arial;white-space:pre;padding:${touch?15:10}px 17px;opacity:${touch||time.now<until?1:.54};transition:opacity .28s;`
}
export function driveView(c,p,t,model,small,now,dt){
 if(t.motorArt===86||t.motorArt===82){let i=p.driverAngle||0,b=t.at,a=t.rotation.y,m=i===3?-3.42:i===2?.1:i===1?7:11;c.at=[b.space,b.x+m*Math.sin(a),b.y+[5,3.7,19,1.28][i],b.z+m*Math.cos(a)];c.rotation=[[-.32,-.31,-1.55,0][i],a,t.rotation.z*.21];c.camera=1+(t.kryptonJet?.boost?.16:0);return}
 const i=p.driverAngle||0,b=t.at,id=t.motorArt,k=model.sea,jet=id===42,rc=id===44,look=c.eye.look
 const {sin,cos,max,min}=Math,hit=k?0:t.shock||0
 const base=id===84?5.3:id===83?max(9.7,6.5*canvas.height/canvas.width):rc?(small?2.2:4.45):jet?max(29,24*canvas.height/canvas.width):k?15:id===40?4.25:id===26?3.74:id===80?4.1:id===24?4.65:8
 const h=rc?(small?.44:1.11):jet?2.8:k?3:1.35
 const past=p.camTrack,cut=!past||past.t!==t||i===3||past.i===3
 const ease=1-Math.exp(-10*dt),mix=(x,y)=>cut?y:x+(y-x)*ease
 const d=mix(past?.d,base*[1,jet?.87:.72,1.54,0][i]),pitch=mix(past?.pitch,[.27,.155,1.14,.085][i])
 p.camTrack={t,i,d,pitch}
 const a=look.turn,r=max(-1.49,min(i===3?1.15:0,look.tilt-pitch))+hit*.045*sin(now*64)
 c.camera=(i===1?.97:1.05)+(k?0:min(.21,(t.pace||0)*.004))+hit*.09+(id===50&&t.coupe?.start ? .034*sin(Math.min(1,(time.now-t.coupe.start)/1.8)*Math.PI):0)
 if(i===3){
  // Rigid forward mount; allow free look without swinging through the pilot.
  const l=model.l+.26,y=jet?3.7:k?2.25:rc?.35:id===40?.85:1.23,yaw=t.rotation.y,tilt=t.rotation.x
  const ahead=l*cos(tilt)-y*sin(tilt)
  c.at=[b.space,b.x-sin(yaw)*ahead,b.y+y*cos(tilt)+l*sin(tilt),b.z-cos(yaw)*ahead]
  c.rotation=[r+tilt*.72,a,t.rotation.z*.26];return
 }
 c.at=[b.space,b.x+sin(a)*cos(r)*d,b.y+h-sin(r)*d,b.z+cos(a)*cos(r)*d]
 c.rotation=[r,a,k?0:t.rotation.z*.13+hit*.028*sin(now*43)]
}
