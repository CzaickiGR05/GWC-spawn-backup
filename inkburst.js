import {sound} from 'lib/sound'
const {sin,cos,min,max,atan2,hypot}=Math
export const schema={birth:"time",duration:"f32"}
export const local=true
export function blot(a,h,dir){
 const [x,y,z]=h?[h.nx,h.ny,h.nz]:dir.map(d=>-d),yaw=atan2(x,z),pitch=-atan2(y,hypot(x,z)),at=[a.space,a.x+x*.017,a.y+y*.017,a.z+z*.017]
 const base=spawn({inkburst:{birth:time.now,duration:h?2.85:.28},symbiote:12,at,passable:true,rotation:[pitch,yaw,time.now*8],ends:time.now+3})
 sound('cdn/sfx-wet-heavy-slime-splat.mp3',at,{gain:.86,rate:.88+.1*cos(time.now*9)})
 const drops=[]
 for(let i=0;i<24;i++){
 let b=i*2.4+time.now*7,r=1.8+3*sin(i*18)**2,u=cos(b)*r,v=sin(b)*r,w=1.3+2*cos(i*13)**2,c=v*sin(pitch)+w*cos(pitch)
 drops.push({o:spawn({at,passable:true,symbiote:8,ends:time.now+.46}),vx:u*cos(yaw)+c*sin(yaw),vy:v*cos(pitch)-w*sin(pitch),vz:-u*sin(yaw)+c*cos(yaw),r:.13+.26*cos(i*21)**2})
 }
 base.scatter={drops,at}
}
export function ooze(){for(let base of having("inkburst")){if(!base.scatter)continue;let {drops,at}=base.scatter,life=base.inkburst.duration,t=time.now-base.inkburst.birth
 if(t>=life&&base.at)destroy(base)
 else if(base.at){let f=min(1,t/.124),s=(.22+.78*(1-(1-f)**3)+.16*sin(f*Math.PI))*min(1,(life-t)/min(.63,life*.52));base.size=[s,s,s]}
 
 if(t<.44)for(let {o,vx,vy,vz,r} of drops){if(!o.at)continue;let s=r*(1-t/.44),l=t*(1-t*.92);o.at=[at[0],at[1]+vx*l,at[2]+vy*l-4.8*t*t,at[3]+vz*l];o.rotation=[-atan2(vy-10*t,hypot(vx,vz)),atan2(vx,vz),0];o.size=[s,s,s*1.9]}
}}
