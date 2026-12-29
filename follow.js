import {director} from './reelOrbit'
import {driveView} from './driveView'
import {orbitCamera} from "./orrery"
import {poolCam} from "./pool"
import {chase} from './coaster'
import {tiny,byId} from './fleet'
import {exposing} from './stills'

import {raycast} from 'lib/ray'
import {surge,passage} from './arrival'
let wind=0,arm=3.45,zoom=0,cling=0
on('frame',(now,dt)=>{for(const c of having('eye')){let p=c.eye.own,v=p?.voyage;if(v?.mode===6&&p.leadLens){c.at=[5,0,62,0];c.rotation=[-.112,0,0];c.camera=.31;continue}if(p?.showroom&&p.vuStudio){c.at=[5,0,100,50];c.rotation=[0,0,0];c.camera=.31;continue}if(p?.poolGame){poolCam(c);continue}if(p?.pausedPose?.cameraAt&&v.mode===4&&!p.fittingRoom){c.at=p.pausedPose.cameraAt;c.rotation=[-.112,0,0];c.camera=.31;continue}if(v?.inGame&&(v.mode===4||v.mode===5)&&!p.fittingRoom&&!p.crossing){
 const saved=c.beforeWardrobe
 if(saved){c.at=saved.at;c.rotation=saved.rotation;c.camera=saved.fov;c.beforeWardrobe=null}
 if(c.at.space===p.at.space)continue
 }else if(!p?.fittingRoom)c.beforeWardrobe=null
 if(p?.fittingRoom&&v.mode===4&&!c.beforeWardrobe&&c.at.space===p.at.space){const a=c.at,r=c.rotation;c.beforeWardrobe={at:[a.space,a.x,a.y,a.z],rotation:[r.x,r.y,r.z],fov:c.camera}}
 if(p?.prismStage?.cameraAt&&v.mode===1){c.at=p.prismStage.cameraAt;c.rotation=[-.112,0,0];c.camera=.31;continue}if(p?.fittingRoom){c.at=p.fittingRoom.cameraAt||[5,0,50,0];c.rotation=[-.112,0,0];c.camera=.31;continue}if(v?.mode===2&&orbitCamera(c))continue;if(v&&(v.mode===0||surge>0&&v.mode===2)){passage(c);continue}if(!v||v.mode===2||v.mode===7||(!v.destination&&v.mode===1)){let a=.19*Math.sin(now*.31);let d=(canvas.width<canvas.height?13:10)-surge*7;c.at=[2,d*Math.sin(a),1000+.42*Math.sin(now*.55),d*Math.cos(a)];c.rotation=[-.03*Math.sin(now*.55),a,0];continue}if(!p.at)continue;if(v.mode===1){if(p.showOwl&&exposing(c,dt))continue;c.at=[3,0,50,5];c.rotation=[0,0,0];c.camera=.48;continue}
 if(v.hero===32&&p.dark?.end>time.now){let h=p.dark.end-time.now,r=p.rotation.y,a=p.at,z=h>1.87?-1.72:h>.54?-.17:-1.16,x=h>1.87?.61:h>.54?.001:-.74;c.at=[a.space,a.x+Math.sin(r)*z+Math.cos(r)*x,a.y+(z===-.17?.59:.45),a.z+Math.cos(r)*z-Math.sin(r)*x];c.rotation=[z===-.17?-.51:-.1,r+(z===-.17?.19:z===-1.72?2.8:3.71),0];c.camera=z===-.17?.88:.84;continue}
 if(p.crossing){c.at=[2,0,900,0];c.rotation=[0,0,0];continue}if(p.caseCam&&director(c,p,dt))continue;if(p.caseCam){c.at=p.caseCam.at;c.rotation=p.caseCam.r;c.camera=p.caseCam.f;continue}if(p.finalShot){p.finalShot.director.frame(p,c,p.finalShot);continue}
 if(p.deck?.boat?.at){let d=p.deck,t=d.boat,b=t.at,a=t.rotation.y,x=d.x,z=d.z,y=d.floor+1.49+.016*Math.sin(d.steps*9.52),s=Math.sin(a),q=Math.cos(a);c.at=[b.space,b.x+x*q+z*s,b.y+y-t.rotation.x*z+t.rotation.z*x,b.z+z*q-x*s];c.rotation=[c.eye.look.tilt,c.eye.look.turn,t.rotation.z];c.camera=1.31;continue}
 const ride=p.voyage?.seat;if(ride?.coaster){chase(c,ride);continue}if(ride?.at){driveView(c,p,ride,byId.get(ride.motorArt),tiny(p),now,dt);continue}
 if(p.at.x< (p.at.y>4.15?-3.22:-5.34)&&p.at.x> -13.2&&p.at.z> -18.67&&p.at.z< -11.32&&p.at.y>3.1&&p.at.y<9.8){let a=c.eye.look.turn;c.at=[p.at.space,p.at.x-.23*Math.sin(a),p.at.y+.68,p.at.z-.23*Math.cos(a)];c.rotation=[c.eye.look.tilt,a,0];c.camera=1.21;arm=.37;continue}
 zoom+=((p.shoulder&&v.mode===3?1:0)-zoom)*(1-Math.exp(-16*dt))
 const narrow=canvas.width<canvas.height,wide=me.fov||(narrow?1.3:canvas.height<480?.95:1.1)
 const phase=p.dramatic,boom=Math.max(0,1-(time.now-(p.lastHurt??-8))/.52)**2,cinema=phase==null?0:Math.sin(phase*.766)
 const m=p.motion.move
 cling+=((p.weaving?.wall?1:0)-cling)*(1-Math.exp(-dt*10))
 wind+=(((v.hero===3||v.hero===14||v.hero===16)&&!p.shoulder?Math.min(1,Math.max(0,(Math.hypot(m.x,m.vy,m.z)-8)/30)):0)-wind)*(1-Math.exp(-dt*6))
 const asgard=v.hero===15?p.gob:v.hero===13?p.storm:null,flight=asgard?.glide||0
 // Lift also covers stationary hover, where glide drops to zero.
 const odin=v.hero===13,air=odin?Math.min(1,Math.max(asgard?.lift||0,flight)):0
 if(v.hero===15)wind=flight;else if(odin)wind=air*(.65+.15*flight)*(1-.75*zoom);else if((v.hero!==3&&v.hero!==14&&v.hero!==16))wind=v.hero>=4?v.jet:0
 c.camera=.205*wind+wide*(1-(odin?.16:.25)*zoom-.13*cinema+.12*boom)
 const left=v.hero===9?(p.luna?.ult||0)-time.now:0,moon=Math.max(0,Math.min(1,(2.85-left)*2,left*1.7)),glide=v.hero===9?p.moonRig?.open||0:0
 c.camera+=(1.15-c.camera)*moon+.05*glide
 const spread=v.hero===32?(p.wayneRig?.gl||0)*(1-zoom):0
 const giant=v.hero===8&&p.merc?.super>time.now?Math.min(1,(p.merc.super-time.now)*2,(1.65-p.merc.super+time.now)*3):0;const a=c.eye.look.turn+(moon?moon*Math.atan2(Math.sin(p.luna.yaw-c.eye.look.turn),Math.cos(p.luna.yaw-c.eye.look.turn)):0)+(v.hero===2&&p.gates>0?.86*Math.sin(p.gates*2.094):0),t=v.hero===44?.014*Math.max(0,1-6*(time.now-(p.ringState?.toll??-5)))*Math.sin(time.now*92)+Math.max(-1.22,Math.min(.99,c.eye.look.tilt-.18)):v.hero===41?Math.max(-1.56,Math.min(1.56,c.eye.look.tilt)):Math.max(-1.22,Math.min(.99,c.eye.look.tilt-.18))*(1-moon)+.19*moon,s=Math.sin(a),o=Math.cos(a),point=[p.at.space,p.at.x,p.at.y+(v.hero===46?.68:[40,44,45].includes(v.hero)?2.22*(p.ringState?.wide||0):v.hero===38?.52:v.hero===37?.42:v.hero===36?.5:[11,12,16].includes(v.hero)?.66:0)+2.78*moon+3.4*giant+(p.fallState?-.09:v.hero===22?(p.alpha?.cab?1.24:.34):v.hero===21?.28:v.hero===2?.31:.63*(1-cling))+.045*zoom+(odin?.19*zoom+air*(.41-.54*zoom):0),p.at.z],side=v.hero===46?.55:v.hero===41?.88:[40,44,45].includes(v.hero)?.85:spread>0?(narrow?.41:.68)*(1-spread):v.hero===38?(narrow?.88:1.19):v.hero===37?(narrow?.7:.96)+.17*zoom:v.hero===36?(narrow?1.05:1.65)+.39*zoom:v.hero===35?(narrow?.42:.61)+.09*zoom:v.hero===34?.82:v.hero===31?.82:v.hero===30?.74:v.hero>=27?(narrow?.41:.68)-.065*zoom:v.hero===26&&p.rad?.fly?.32-p.rad.bank*.65:v.hero>=21?.32:v.hero>=18?(narrow?.38:.69):odin?(narrow?.48:.71)+zoom*((c.eye.thorShoulder?.value||1.08)*(narrow?.67:1)-(narrow?.48:.71))+air*(narrow?.19:.48)*(1-.65*zoom):flight>.001?(.71-.27*zoom)*(1-.62*flight):[11,12,16].includes(v.hero)?1.36:narrow?.52-.24*zoom:.71-.27*zoom,dist=spread*(narrow?4.9:1.95)+([40,44,45].includes(v.hero)?4.2-1.46*zoom+(p.ringState?.pull||0)+9*(p.ringState?.wide||0):v.hero===38?(narrow?6.8:5.36)-zoom+(p.germ?.lock>time.now?3:0):v.hero===37?(narrow?5.9:4.54)-1.3*zoom:v.hero===36?(narrow?7.8:5.9)-1.35*zoom+(p.mall?.lock>time.now?3:0):v.hero===34?(narrow?4.35:3.85)-1.25*zoom+(p.crown?.lock>time.now?6:0):v.hero===33?(narrow?3.65:3.24)-1.12*zoom:v.hero===31?4.3-1.8*zoom+(p.solar?.pull||0):v.hero===30?4.6-1.6*zoom:v.hero>=27?(narrow?3.25:2.88)-1.18*zoom+(p.mi6?.um>time.now?v.hero===29?-.94*Math.max(0,Math.sin((p.mi6.um-time.now)*1.21)):1.15:0):(v.hero===26?(p.rad?.speed||0)*2:0)+(v.hero===22?(p.alpha?.cab?6:2.5-.65*zoom):v.hero===21?2.07-.68*zoom:(v.hero>=18?zoom*1.05:0)+([11,12,16].includes(v.hero)?2.55:0)+6.55*moon+1.1*glide+11*giant+wind*(v.hero===4?3:v.hero===13?0:1.75)+(p.fallState?4.75:v.hero===2&&p.rush?5.3:3.45)+(odin?air*(1.1+(c.eye.thorChase?.value||1.65))*(1-.16*zoom)-zoom*(narrow?.52:.86):-zoom*(narrow?1.88:2.2)))),len=Math.hypot(dist,side),dir=[(s*Math.cos(t)*dist+side*o)/len,-Math.sin(t)*dist/len,(o*Math.cos(t)*dist-side*s)/len]
 if(!p.inCab&&p.at.space===21&&Math.abs(p.at.x-300)<40&&Math.abs(p.at.z-180)<40&&p.at.y< -6){let pos=[21,p.at.x,p.at.y+.64,p.at.z],hit=raycast(pos,dir,3.8,p);arm=Math.min(3.55,hit?Math.max(.08,hit.distance-.24):4,arm+dt*12);c.at=[21,pos[1]+dir[0]*arm,pos[2]+dir[1]*arm,pos[3]+dir[2]*arm];c.rotation=[t,a,0];c.camera=1.14;continue}
 if(p.inCab&&p.at.space===21){let q=p.inCab;c.at=[21,300.57,q.floor+1.68,181.66];c.rotation=[-.14,Math.PI,0];c.camera=1.28;arm=.6;continue}
 // Keep the chase arm underground all the way through the rising driveway.
 if(p.at.space===21&&p.at.x>-866&&p.at.x< -618&&Math.abs(p.at.z+700)<76){
   let {x,y,z}=p.at, road=X=>Math.max(-31,Math.min(6,-31+(X+740)*.37))
   let ramp=x>=-743&&Math.abs(z+700)<6.3&&y<road(x)+8.3&&y>road(x)-1
   if(ramp||x< -707&&y<5.8){
     let reach=ramp?Math.min(len,3.65):y> -25?1.3:3.85
     let pos=[21,x,ramp?Math.min(road(x)+6.18,y+.62):y+.67,z]
     let hit=raycast(pos,dir,reach,p);if(hit)reach=Math.max(0,hit.distance-.28)
     // Shorten along the sightline, not vertically, even before terrain streams in.
     if(ramp)for(let d=.06;d<=reach+.06;d+=.06){let X=x+d*dir[0],Y=pos[2]+d*dir[1]-road(X),Z=z+d*dir[2]+700
       if(Y<.32||X>=-740&&X< -637&&(Math.abs(Z)>4.51||Y>6.48-.14*Math.abs(Z))){reach=Math.max(0,d-.06);break}}
     arm=reach;c.at=[21,x+dir[0]*reach,pos[2]+dir[1]*reach,z+dir[2]*reach];c.rotation=[t,a,0];c.camera=1.18;continue
   }
 }
 if(p.at.space===13&&Math.min(Math.abs(p.at.x+77),Math.abs(p.at.x-21))<10.38&&p.at.z< -24.56&&p.at.z> -38.89&&p.at.y<7.989){
  if(p.at.x<0&&v.mode===3&&p.willowClose>time.now){
   const sec=p.willowClose-time.now, dx=p.at.x+77
   const shift=(dx>0?-1:1)*Math.max(.04,Math.min(.91,1.02-Math.abs(dx))),z=1.17+.055*sec
   c.at=[13,-77+shift,5.543,-31.65+z];c.rotation=[-.064,Math.atan2(shift,z+.053),0];c.camera=2*Math.atan(Math.max(.648,.81*canvas.height/canvas.width));continue
  }
  let h=raycast(point,dir,2.45,p);arm=Math.min(2.22,h?Math.max(.1,h.distance-.19):3,arm+dt*6);c.camera=narrow?1.32:1.155;c.rotation=[t-.052,a,0];c.at=[13,point[1]+dir[0]*arm,Math.min(7.69,point[2]+dir[1]*arm+.19),point[3]+dir[2]*arm];continue
 }
 if(p.at.space===13&&p.binRead&&v.mode===3){c.at=[13,-169.12,4.913,-55.014];c.rotation=[-1.487,0,0];c.camera=2*Math.atan(Math.max(.346,.39*canvas.height/canvas.width));continue}
 if(p.at.space===13&&p.at.z< -60.22&&p.at.z> -66.32&&p.at.x> -170.72&&p.at.x< -163.24&&p.at.y<7.1&& (p.at.z< -60.86||Math.abs(p.at.x+168.12)<1.03)){
  point[2]=Math.min(6.52,p.at.y+.57);let h=raycast(point,dir,2.16,p);let shelf=dir[2]<-.01&&point[3]>-65.39?(point[3]+65.39)/-dir[2]:3;arm=Math.min(1.78,shelf,h?Math.max(.08,h.distance-.24):2,arm+dt*5);c.camera=narrow?1.34:1.18;c.rotation=[t-.065,a,0];c.at=[13,point[1]+dir[0]*arm,Math.min(6.94,point[2]+dir[1]*arm+.16),point[3]+dir[2]*arm];continue
 }
 if(p.at.space===13&&p.at.x>-175&&p.at.x< -155&&p.at.z< -46.65&&p.at.z> -60.8&&p.at.y<7.97){let side=(p.shopSide||0),across=[o,0,-s],off=side*(canvas.width<canvas.height?.26:.8);let wall=side>.01?raycast(point,across,off+.2,p):null;if(wall)off=Math.max(0,wall.distance-.21);point[1]+=o*off;point[3]-=s*off;point[2]+=.31*side;let hit=raycast(point,dir,2.61,p);arm=Math.min(2.43-.52*side,hit?Math.max(.08,hit.distance-.18):3,arm+dt*6);let close=Math.max(0,1-arm/1.56);c.camera=1.16-side*.14;c.rotation=[t-.09*close-.139*side,a+.105*side,0];c.at=[13,point[1]+dir[0]*arm,Math.min(7.72,point[2]+dir[1]*arm+.38*close),point[3]+dir[2]*arm];continue}
 if(p.at.space===13&&Math.abs(p.at.x+195)<5.38&&Math.abs(p.at.z-100)<(p.homeStride?7.4:4.86)&&p.at.y<7.58){point[2]=Math.min(7.07,p.at.y+.64);let hit=raycast(point,dir,2.47,p);arm=Math.min(2.2,hit?Math.max(.1,hit.distance-.23):3,arm+dt*5);let lift=Math.max(0,1-arm*.66),rise=lift*.62,extra=raycast([13,point[1]+dir[0]*arm,point[2]+dir[1]*arm,point[3]+dir[2]*arm],[0,1,0],rise+.18,p);if(extra)rise=Math.min(rise,Math.max(0,extra.distance-.15));c.camera=1.29;c.rotation=[t-lift*.28,a,0];c.at=[13,point[1]+dir[0]*arm,point[2]+dir[1]*arm+rise,point[3]+dir[2]*arm];continue}
 const h=raycast(point,dir,len+.21,p),reach=h?Math.max(.26,h.distance-.2):len
 arm=Math.min(len,reach,arm+dt*(11+32*giant+21*moon))
 if(p.at.space===11&&Math.abs(p.at.x+840)<5.9&&p.at.z< -16.17&&p.at.z> -24.9&&p.at.y<10.2&&arm<.92){c.at=[11,p.at.x-.37*s,p.at.y+p.size.y*.36,p.at.z-.37*o];c.rotation=[t,a,0];c.camera=1.21;continue}
 
 if(v.hero===26)c.camera+=.22*(p.rad?.speed||0);if(v.hero===24){let j=p.parr||{};if(j.um>time.now)c.camera*=1+.42*Math.min(1,(j.um-time.now)*4,(2.68-j.um+time.now)*4)}
 if(v.hero===23){let j=p.wish||{};if(j.um>time.now)c.camera*=.75;else if(j.cast>time.now)c.camera*=.92}
 c.rotation=[t+(phase!=null?.19*cinema:0)+boom*.05*Math.sin(now*72)+((v.hero===3||v.hero===14||v.hero===16)?0:.034)*Math.max(0,1-(time.now-(p.shotAt??-5))/.145)**2+.017*v.hit*Math.sin(now*52),a+boom*.024*Math.cos(now*63),-.055*cinema+(odin?.035*(1-zoom):.064)*(asgard?.roll||0)*flight];c.at=[p.at.space,point[1]+dir[0]*arm,Math.max(v.hero===17?-125:v.story>=21?-15:-1.04,point[2]+dir[1]*arm),point[3]+dir[2]*arm]
 if(v.hero===43&&p.diagram?.end>time.now&&!v.seat){let yaw=p.diagram.yaw,cam=p.at;c.at=[cam.space,cam.x-10*Math.sin(yaw)+4*Math.cos(yaw),cam.y+3.8,cam.z-10*Math.cos(yaw)-4*Math.sin(yaw)];c.rotation=[-.19,yaw+Math.PI-.29,0];c.camera=1.12;continue}
 if(v.hero===41&&!v.seat){let j=p.lab,blend=1;
 if(j?.gates?.[0]&&j.gates[1])for(let q of j.gates){
   let [u,v,w]=q.n;if(Math.abs(v)>.4)continue
   let x=p.at.x-q.a[0],y=p.at.y-q.a[1],z=p.at.z-q.a[2],d=x*u+z*w,side=Math.abs(x*w-z*u),face=s*u+o*w
   if(d<0||Math.abs(y)>1.2)continue
   if(face>0&&side<1)blend=Math.min(blend,Math.max(0,(d-.28)/2.8,side*3-2))
   if(face<0&&side<1.6)blend=Math.min(blend,Math.max(0,(d-.34)/3.6,side*1.5-1.4))
 }
 blend=Math.min(1,blend);let reach=.19+2.96*blend,shift=.23+.68*blend;
 let off=[s*Math.cos(t)*reach+o*shift,-Math.sin(t)*reach,o*Math.cos(t)*reach-s*shift],L=Math.hypot(...off),hit=raycast(point,off.map(n=>n/L),L,p),weight=hit&&hit.thing!==p.lab?.cube?Math.max(.06,hit.distance-.15)/L:1;c.at=[p.at.space,point[1]+off[0]*weight,point[2]+off[1]*weight,point[3]+off[2]*weight];c.camera=1.08}
 if(v.hero===25&&p.elasticState?.um>time.now){let j=p.elasticState,r=j.r,d=Math.min(9,(j.distance||5)*.54),ang=r-.98;c.at=[p.at.space,p.at.x-Math.sin(r)*d+Math.sin(ang)*9,p.at.y+4.35,p.at.z-Math.cos(r)*d+Math.cos(ang)*9];c.rotation=[-.34,ang,-.06];c.camera=1.04}
 else if(v.hero===25&&p.elasticState?.glide)c.camera*=1.32
}})
