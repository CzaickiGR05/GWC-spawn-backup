// Amity clapboard houses: use the actual wall behind the shutters instead of
// transferring grip to the edges of every slat, sill, hanging sign and eave.
const {sin,cos,abs,min,max,hypot,atan2}=Math
const sat=x=>min(1,max(0,x)), smooth=x=>sat(x)**2*(3-2*sat(x))
function face(p,dx,dz,reach){
 let a=p.at,best=null,score=10
 if(a.x< -1500){for(let o of having('highrise','at','size')){if(o.highrise>2)continue;let base=o.at.y-o.size.y/2,H=o.size.y;if(a.y<base-.4||a.y>base+H+2)continue;for(let [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){let X=a.x-o.at.x,Z=a.z-o.at.z,depth=(u?o.size.x:o.size.z)/2,half=(u?o.size.z:o.size.x)/2,side=-v*X+u*Z,gap=-u*X-v*Z-depth;if(dx*u+dz*v>.29&&abs(side)<half+.07&&gap>-.09&&gap<reach&&gap<score){score=gap;best={x:u,z:v,f:0,o,depth,side,half,H,base,gap}}}}return best}
 for(let o of near(p,14,'waterfront')){
  let k=o.waterfront;if(k!==7&&(k<8||k>13))continue
  let r=o.rotation.y,S=sin(r),C=cos(r),A=k===7?3:4.25,H=k===12?5:k===13?4:k===7?2.55:5.62+(k-8)*.63
  for(let i=0;i<4;i++){
   let u=[-S,S,-C,C][i],v=[-C,C,S,-S][i],dot=dx*u+dz*v
   if(dot<.29)continue
   let X=a.x-o.at.x,Z=a.z-o.at.z,side=-v*X+u*Z,half=i<2?A:3,depth=i<2?3:A
   let gap=-u*X-v*Z-depth,store=i===0&&k>=8&&k<=11,base=o.at.y
   if(abs(side)>half+.06||gap<-.07||gap>reach+(store&&a.y<base+3.4?1.64:0)||a.y>base+H+2.08||a.y<base-.4)continue
   let rank=gap+.6*(1-dot);if(rank>=score)continue
   score=rank;best={x:u,z:v,f:0,o,depth,side,half,H,base,store,front:i===0,gable:i<2,gap}
  }
 }
 return best
}
function roof(w){return w.base+w.H+(w.gable?1.94-1.82*abs(w.side)/w.half:.17)}
function brace(w,y){
 let h=y-w.base,edge=smooth((h-w.H+1.3)/1.35)
 if(!w.front)return .39+edge*.35
 let canopy=w.store?1.56*smooth((h-.6)/1.16)*smooth((4.24-h)/1.2):0
 let sign=w.store?1.64*smooth((abs(w.side)-2.9)/.72)*smooth((5.04-h)/.98)*smooth((h-2.14)/.85):0
 return .57+max(canopy,sign,.25*edge)
}
function place(p,w,y){let d=w.depth+w.gap,a=w.o.at;p.at=[p.at.space,a.x-w.x*d-w.z*w.side,y,a.z-w.z*d+w.x*w.side]}
export function approach(p,dx,dz,reach){return p.at.space===1?face(p,dx,dz,reach):null}
export function climb(p,s,w,up,side,run,dt){
 if(!w.o?.at){s.wall=null;return false}
 let m=p.motion.move,v=p.voyage,y=w.height??p.at.y,speed=run?9.3:3.3,t=time.now
 if(y<w.base+1.04&&up<-.12&&!w.over){s.wall=null;s.noWall=t+.3;return false}
 if(!w.over){
  w.side=max(-w.half+.07,min(w.half-.07,w.side+side*dt*speed))
  y=max(w.base+.94,y+up*speed*dt)
  let top=roof(w),gap=brace(w,y)
  w.gap+=(gap-w.gap)*(1-Math.exp(-dt*23))
  if(up>.05&&y>top-.42)w.over={t,y,gap:w.gap,top}
 }
 let yaw=v.spYaw=p.rotation.y=atan2(-w.x,-w.z)
 if(w.over){let a=w.over,u=sat((t-a.t)/.43)
  w.gap=a.gap-(a.gap+.99)*smooth((u-.16)/.84)
  y=a.y+(a.top+(w.gable?.94:1.37)-a.y)*smooth(u)+.65*sin(Math.PI*u)
  v.spPose=8;v.spPhase=u
  if(u>=1){s.wall=null;s.noWall=t+.32;s.free=t+.18}
 }else{
  if(hypot(up,side)>.01)w.direction=atan2(side,up)
  w.f=(w.f+hypot(up,side)*speed*dt*.27)%1;v.spPose=run?7:6;v.spPhase=w.f;v.spPitch=w.direction||0
 }
 w.height=y;place(p,w,y);m.x=m.y=m.z=m.vy=0;m.wings=1;m.airborne=true;m.swims=false;m.stands=false;s.climbing=true;return true
}
