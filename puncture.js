import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='u8',local=true,pointerEvents='none',shader=material()
export function mesh(m,l,t){build(m,g=>{
 const seed=t.puncture*41
 function ring(i,r,z){let a=i%24*Math.PI/12,f=r*(1+.1*Math.sin(i%24*79+seed)+.045*Math.cos(i%24*53+seed));return [Math.cos(a)*f,Math.sin(a)*f,z]}
 for(let i=0;i<24;i++){
 const band=(r,h,R,H)=>g.quad(ring(i,r,h),ring(i,R,H),ring(i+1,R,H),ring(i+1,r,h))
 g.color(.083,.004,60);g.tri([0,0,.037],ring(i,.224,.04),ring(i+1,.224,.04))
 g.color(.29,.012,60);band(.224,.04,.286,.096)
 g.color(.72+.14*Math.sin(seed+i),.018,80);band(.286,.096,.35,.062)
 g.color(.35,.016,64);band(.35,.062,.42,.027)
 if(i%4===0){g.color(.72,.02,78);g.tri(ring(i,.34,.067),ring(i,.5,.036),ring(i+1,.36,.064))}
 }
})}
export function inverse(r,x,y,z){let c=Math.cos(r.y),s=Math.sin(r.y),u=x*c-z*s,v=x*s+z*c;c=Math.cos(r.x);s=Math.sin(r.x);let w=y*c+v*s,k=v*c-y*s;c=Math.cos(r.z);s=Math.sin(r.z);return [u*c+w*s,w*c-u*s,k]}
export function dent(t,h){let b=t.at,r=t.rotation
 let [x,y,z]=inverse(r,h.x-b.x,h.y-b.y,h.z-b.z),[i,j,k]=inverse(r,h.nx,h.ny,h.nz)
 if(!Number.isFinite(i+j+k))return
 if(!t.dents)t.dents=[]
 if(t.dents.length>=80)destroy(t.dents.shift())
 t.dents.push(spawn({at:[t,x+i*.003,y+j*.003,z+k*.003],passable:true,puncture:t.dents.length%5,size:[.089,.089,.089],rotation:[-Math.atan2(j,Math.hypot(i,k)),Math.atan2(i,k),t.dents.length*2.4]}))}
