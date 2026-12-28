// From the steering stem to the rubber, then back into the rider's chest frame.
export function grip(yaw,s){return [.32*s*Math.cos(yaw)+.115*Math.sin(yaw),-.5+.115*Math.cos(yaw)-.32*s*Math.sin(yaw)]}
export function reachBar(seat,s,height,pitch,roll,width,shoulder,a,b){
 let [x,z]=grip(seat.barYaw||0,s),y=1.035-height;z-=.18;if(seat.motorArt===84){let yaw=seat.barYaw||0;x=.295*s*Math.cos(yaw);z=-.513-.295*s*Math.sin(yaw);y=1.173-height}
 let h=y*Math.cos(pitch)+z*Math.sin(pitch),f=y*Math.sin(pitch)-z*Math.cos(pitch)
 let dx=x*Math.cos(roll)+h*Math.sin(roll)-width*s,down=shoulder-h*Math.cos(roll)+x*Math.sin(roll)
 let flex=Math.acos(Math.min(1,Math.max(-1,(dx*dx+down*down+f*f-a*a-b*b)/(2*a*b))))
 return [Math.atan2(Math.hypot(dx,f),down)-Math.atan2(b*Math.sin(flex),a+b*Math.cos(flex)),Math.atan2(-dx,f),flex]
}
