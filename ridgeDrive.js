// Local survey from the north kerb at -660,-600 to the carriage court.
const pts=[[180,60],[169,60],[135,55],[120,35],[105,15],[103,-12],[119,-39],[108,-65],[79,-73],[54,-58],[46,-31],[57,-4],[51,17],[30,29],[0,29],[-14,29]]
export const lane=[]
let length=0
for(let i=1;i<pts.length-2;i++)for(let j=0;j<(i===13?9:8);j++){
 let t=j/8,[x,z]=[0,1].map(k=>{let [a,b,c,d]=pts.slice(i-1,i+3).map(q=>q[k]);return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*b-a-3*c+d)))})
 let last=lane[lane.length-1];if(last)length+=Math.hypot(x-last.x,z-last.z);lane.push({x,z,s:length})
}
for(let [i,a] of lane.entries()){
 let b=lane[i+1]||a,c=lane[i-1]||a,D=Math.hypot(b.x-c.x,b.z-c.z);a.u=(b.z-c.z)/D;a.v=(c.x-b.x)/D
 let t=Math.min(1,Math.max(0,(a.s-35)/(length-68)));a.h=32*t*t*(3-2*t);a.w=2.52+1.15*Math.max(0,1-a.s/11,(a.s-length+30)/30)
}
const soft=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)}
export function grade(x,z,y){
 let dx=Math.max(0,Math.abs(x)-28),dz=Math.max(0,Math.abs(z-5)-28),r=Math.sqrt(dx*dx+dz*dz)
 let base=soft((95-r)/89)*soft((159-x)/46)
 y+=(6-y)*soft((133-Math.abs(x))/32)*soft((125-Math.abs(z))/32)
 let h=y+(38-y)*base+Math.sin(x*.12+z*.05)*Math.cos(z*.15)*base*(1-base)*9
 if(x< -17||x>175||z< -96||z>77)return h
 let best=256,road=0
 for(let i=1;i<lane.length;i++){
 let a=lane[i-1],b=lane[i],X=x-a.x,Z=z-a.z;if(X*X+Z*Z>441)continue
 let u=b.x-a.x,v=b.z-a.z,t=Math.min(1,Math.max(0,(X*u+Z*v)/(u*u+v*v))),d=(X-u*t)**2+(Z-v*t)**2
 if(d<best){best=d;road=6+a.h+(b.h-a.h)*t}}
 return h+(road-h)*soft((16-Math.sqrt(best))/10.6)
}
