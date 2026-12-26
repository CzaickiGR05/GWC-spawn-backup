const {hypot:H,min,max,sin,abs,exp,atan2}=Math,cl=(n,r)=>max(-r,min(r,n)),unit=n=>max(0,min(1,n))
// Tangential pump and tension constraint shared with open-world webs.
export function tension(m,x,z,dt,b,dx,dy,dz,r,u,height){
 let gain=1-exp(-dt*2.5),pace=H(m.x,m.z)
 m.x+=(x*(pace+3)-m.x)*gain;m.z+=(z*(pace+3)-m.z)*gain;m.vy-=32*dt
 let reel=b.short*unit((u+dt)/.48),radial=(dx*m.x+dy*m.vy+dz*m.z)/r
 let pull=max(-4,min(17,(r-b.r+reel)/dt))
 if(height<=4.6&&dy>1.2){let rise=max(-5,min(6,(2.95-height)*3.5));pull=max(pull,radial+(rise-m.vy)*r/dy)}
 let adjust=(pull-radial)/r;m.x+=dx*adjust;m.z+=dz*adjust;m.vy+=dy*adjust
 let speed=H(m.x,m.z,m.vy);if(speed>48){m.x*=48/speed;m.z*=48/speed;m.vy*=48/speed}
}
export function chase(s,I,d){if(!d)return
 let f=s.flight??={x:0,z:0,vy:0,hand:-1,free:0,roll:0},a=s.age,h=I.swing&&I.up>=-.05,drive=I.up|| (h?1:0),edge=abs(s.x)>10,ground=edge?8.04:0,low=s.y<=ground+.09,lot=s.car>=2600
 let fast=sin(a*.11)>0,pace=fast?23:16
 s.car=min(2600,s.car+d*pace);let gap=s.car+s.z
 s.task=lot?'INTERCEPT  •  '+Math.round(H(s.x,s.z+2600))+' m':(gap<0?'AHEAD  ':'SEDAN  ')+Math.round(abs(gap))+' m   /   '+(fast?'ACCELERATING':'TRAFFIC')
 if(gap>175){s.stage='fail';s.task='Lost the sedan';return}
 f.free-=d;f.roll-=d;s.boost-=d;f.zip=(f.zip||0)-d
 if(I.zip&&I.up>=-.05){s.fx(2);f.zip=.36;f.free=.36;f.line=null;f.z=-39;f.vy=min(19,(19-s.y)*2);s.end={x:(I.side||s.x||1)>0?10:-10,y:16,z:s.z-24};s.web=.34}
 if(I.jump){s.fx(6);f.line=null;f.free=.54;f.roll=.58;f.vy=min(19,12+max(0,f.vy)*.5);f.z=min(-20,f.z-4)}
 if(!h||I.f)f.line=null
 if(h&&!I.f&&!f.line&&f.free<=0){let side=f.hand*=-1,X=s.x+side*13;if(abs(X)>22)X=side*21;let Y=max(31,s.y+9),Z=s.z-18,r=H(X-s.x,Y-s.y,18);f.line={x:X,y:Y,z:Z,r,short:min(8,max(2,r-Y+s.y+4)),start:a};f.z=min(-20,f.z-2-max(0,-f.vy)*.45);s.fx(2)}
 let b=f.line;f.pose=0;f.phase=0;f.lean=0
 if(b){let dx=b.x-s.x,dy=b.y-s.y,dz=b.z-s.z,r=max(.1,H(dx,dy,dz)),along=-dz,u=a-b.start
 tension(f,I.side*.54,-1,d,b,dx,dy,dz,r,u,s.y-ground+1);f.pose=f.hand===1?1:2;f.phase=unit(.5-along/(b.r*1.5));f.lean=cl(atan2(along,dy),.92);s.end=b;s.web=.07
 if(along< -14||u>1.9||dy<2){f.line=null;f.free=s.y>19?.89:.41;f.vy=min(f.vy,s.y>19?1:12)}
 }else if(f.zip>0)f.pose=5;else{f.vy-=d*(I.f?70:32);if(I.f){f.vy=min(-14,f.vy);f.pose=8;f.phase=.5}else if(f.roll>0){f.pose=3;f.phase=1-f.roll/.58}
 let target=-drive*(edge?17:12);f.z+=(target-f.z)*(1-exp(-d*(low?7:drive<0?5:.38)))}
 f.x+=(I.side*15-f.x)*(1-exp(-d*5));f.z=cl(f.z,38);if(I.up<-.05){s.boost=0;f.zip=0}else if(s.boost>0)f.z=-43;else if(gap<10&&h&&I.up<=0)f.z=max(f.z,-pace+min(14,(10-gap)*.48))
 let X=cl(s.x+d*f.x,17.6);if(abs(X)<10||s.y>=8||edge)s.x=X;else if(h)f.vy=max(f.vy,10)
 ground=abs(s.x)>=10?8.04:0;s.y=max(ground,min(32,s.y+f.vy*d));if(s.y===ground||s.y===32)f.vy=0
 s.z=max(-2611,min(60,s.z+f.z*d));f.air=s.y>ground+.1
 if(s.z< -1170&&s.z> -1274)s.warn='BRIDGE   /   ZIP HIGH OR DIVE UNDER'
 if(s.z< -1276&&s.z> -1324&&s.y>7&&s.y<12){f.vy=13;f.z=-9}
 if(a>32)s.say(4);if(s.car>2250)s.say(5)
 for(let o of s.city){if(o.at.z>s.z+146)o.at.z-=540;if(o.at.z<s.z-395)o.at.z+=540}
 for(let o of s.rings)if(o.at.z>s.z){if(H(s.x-o.at.x,s.y-12)<5){s.boost=1.55;s.fx(6);s.chain=(s.chain||0)+1}o.at.z-=420}
 if(gap<0)s.warn='SEDAN BEHIND  •  DIVE TO INTERCEPT';if(s.boost>0)s.warn='SLIPSTREAM  × '+s.chain
 for(let [i,o] of s.cars.entries()){let q=s.car-i*13;o.at=[22,lot?i*3:3.9*sin(q*.045-i),0,-q];o.rotation.y=lot?1.12:-.17*Math.cos(q*.045-i)}
 if(!lot&&abs(gap)<16){s.warn='DIVE ONTO THE SEDAN';if(I.f&&s.y<10&&abs(s.x-s.cars[0].at.x)<7)return true}
 if(lot){s.warn='DIVE TO THE LOT';if(abs(gap)<48&&I.f&&s.y<9)return true}
}
