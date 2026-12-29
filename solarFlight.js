import {raycast} from "lib/ray"
// Iron Man's thrust curve, with Kal's jump-hold launch and a level hover.
export function solarFlight(p,m,d,right,forward,r){
 const j=[40,44,45].includes(p.voyage.hero)?p.ringState:p.solar,v=p.voyage,t=time.now,k=mainCamera.rotation.x
 const rise=p.walk.jump.held||p.touchWing,descend=v.flightC.held||v.magDown.held||v.trick.time>.25&&v.trick.held||p.touchDown
 const boost=forward>.28&&(v.dash.held||v.magFast.held||p.magFast||v.umR.held&&!v.umL.held)&&!v.lt.held&&!p.shoulder&&!v.ultimate.held&&!j.down
 const g=1-Math.exp(-9*d)
 j.jet=(j.jet||0)+((boost?1:0)-(j.jet||0))*(1-Math.exp(-d*(boost?4:9)))
 j.burn=boost?Math.min(1,(j.burn||0)+d*.43):0
 let speed=1
 if([40,44,45].includes(v.hero)){
  if(!(j.probe>t)){let floor=raycast(p.at,[0,-1,0],120,p);j.clearance=floor?Math.max(0,floor.distance-.9):120;j.probe=t+.07}
  if(!Number.isFinite(j.altitude))j.altitude=0; j.altitude+=((j.clearance||0)-j.altitude)*(1-Math.exp(-5*d))
  speed+= (p.walk.highFlight.value-1)*Math.min(1,Math.max(0,(j.altitude-3)/97))
 }
 const thrust=[40,44,45].includes(v.hero)?j.jet*48*speed:j.jet*(88+254*j.burn**3),f=forward*12*speed+thrust*Math.cos(k),l=right*12*speed
 const y=(rise?16:descend?-16:0)*Math.sqrt(speed)+thrust*Math.sin(k)
 m.x+=(l*Math.cos(r)-f*Math.sin(r)-m.x)*g
 m.z+=(-l*Math.sin(r)-f*Math.cos(r)-m.z)*g
 m.vy+=(y-m.vy)*g+9.81*d
 const yaw=r-(j.yaw??r);j.yaw=r
 j.bank=((j.bank||0)+(Math.max(-.65,Math.min(.65,-right*.56-Math.sin(yaw)*j.jet*6))-(j.bank||0))*g)
 j.pitch=k*j.jet;p.rotation.y=r
 if(!m.airborne&&y<=0&&t-j.takeoff>.28){j.fly=false;j.land=t+.42}
}
