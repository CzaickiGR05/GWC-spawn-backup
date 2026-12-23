// Backlit scent traces stay behind moving prey. Projection is camera-relative,
// not tied to a particular map, and hints expire with the surge.
import {foes} from './realm'
const {max,min,hypot,sin,cos,tan,round}=Math
let wash,marks=[],trail=[],last=0
function washOff(){if(wash){destroy(wash);wash=null}while(marks.length)destroy(marks.pop());trail=[]}
export function scents(p,active){
 if(!active||!mainCamera){washOff();return}
 const t=time.now,cam=mainCamera,a=cam.at,c=cam.rotation,b=p.at
 let q=0,k=canvas.height/(2*tan(cam.camera*.5)),up=sin(c.x),front=cos(c.x),s=sin(c.y),co=cos(c.y)
 const bright=min(1,max(0,(p.feral.surge-t)*2))*(.86+.14*sin(t*6))
 if(!wash)wash=spawn({style:'display:none'})
 wash.style=`position:absolute;inset:0;pointer-events:none;z-index:1;opacity:${bright};background:radial-gradient(ellipse at center,transparent 49%,#ff970515 66%,#aa25055e 88%,#640411a1 108%);`
 function spot(x,y,z,r,w,rim){
  x-=a.x;y-=a.y;z-=a.z;let f=-s*x-co*z,d=f*front+y*up;if(d<.45||q>=80)return
  let l=canvas.width*.5+k*(co*x-s*z)/d,h=canvas.height*.5-k*(y*front-up*f)/d,sz=min(rim?42:13,max(rim?13:3,k*r/d))
  if(l<0||l>canvas.width||h<0||h>canvas.height)return
  let m=marks[q++]??=spawn({style:'display:none'})
  m.style=`position:absolute;left:${round(l)}px;top:${round(h)}px;width:${sz}px;height:${sz}px;transform:translate(-50%,-50%) rotate(45deg);opacity:${w*bright};pointer-events:none;z-index:2;`+(rim?`border:2px solid #ffc452;border-right-color:transparent;border-bottom-color:transparent;background:radial-gradient(#ff812432,transparent 57%);filter:drop-shadow(0 0 5px #ff3702);`:`border-radius:50%;background:radial-gradient(#ffe7a6 3%,#ff730473 25%,transparent 70%);`)
 }
 let sample=t-last>.13;if(sample)last=t
 function mark(o){let u=o?.at;if(!u||u.space!==b.space||hypot(u.x-b.x,u.y-b.y,u.z-b.z)>36)return
 spot(u.x,u.y+.44,u.z,.86,1,true)
 if(sample){let prev=trail.findLast(r=>r.o===o);if(!prev||hypot(u.x-prev.x,u.z-prev.z)>.21)trail.push({o,t,x:u.x,y:u.y-.23,z:u.z})}}
 for(let o of foes())mark(o)
 for(let o of near(p,36,'white'))mark(o)
 for(let o of near(p,22,'tackle'))if(o.tackle===2)mark(o)
 trail=trail.filter(r=>t-r.t<2.3).slice(-64)
 for(let u of trail){let age=t-u.t;spot(u.x+.05*sin(6*age),u.y+.19*age,u.z,.38,1-age/2.3,false)}
 while(marks.length>q)destroy(marks.pop())
}
