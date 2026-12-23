import {pit} from "./sandbank"
import {kickVU} from './loadVU'
import {raycast} from 'lib/ray'
import {level} from 'lib/water'
import {inverse} from './puncture'
import {smash} from './fracture'
import {surface,strikeAt} from './impacts'
import {flick} from './breeze'
import {strikes} from './treads'
import {sound} from './heroMix'
const {sin,cos,hypot,abs,min,max,atan2}=Math
// Stop on the water skin, plaza inlays and otherwise passable tree trunks too.
export function catchSilk(p,a,d,far,burst=false){
 let space=p.at.space,vale=space===4,h=raycast(a,d,far,p),l=h?.distance??far
 if(h)h={thing:h.thing,x:h.x,y:h.y,z:h.z,nx:h.nx,ny:h.ny,nz:h.nz}
 const [u,v,w]=d
 if(v<-.002){let t=((vale?.1:-1.35)-a.y)/v
 if(t>0&&t<l+4){for(let i=0;i<3;i++){let y=level(space,a.x+t*u,a.z+t*w);if(!Number.isFinite(y)||abs(y)>3)break;t=(y-a.y)/v}
 if(t>0&&t<l){l=t;h={x:a.x+t*u,y:a.y+t*v,z:a.z+t*w,nx:0,ny:1,nz:0,wet:true}}}
 if(vale)for(let [x,z,r,y] of [[1200,0,13,2.128],[1268,60,6.37,.128]]){let t=(y-a.y)/v;if(t>0&&t<l&&hypot(a.x+t*u-x,a.z+t*w-z)<r){l=t;h={x:a.x+t*u,y,z:a.z+t*w,nx:0,ny:1,nz:0,marble:true}}}}
 if(!burst&&u*u+w*w>.001)for(let o of near([space,a.x,a.y,a.z],l+12,vale?'jewel':'strand')){
 if(vale?o.jewel!==7:o.strand<6)continue
 let s=o.size.x,r=s*(vale?.29:.19),x=a.x-o.at.x,z=a.z-o.at.z,b=x*u+z*w,m=u*u+w*w,q=b*b-m*(x*x+z*z-r*r);if(q<=0)continue
 let t=(-b-Math.sqrt(q))/m,y=a.y+t*v;if(t<=0||t>=l||y<o.at.y||y>o.at.y+5.6*s)continue
 l=t;h={x:a.x+t*u,y,z:a.z+t*w,nx:(x+t*u)/r,ny:0,nz:(z+t*w)/r,thing:o,trunk:true}}
 return h
}
let lastWet=-1,lastSound=-1
export function stick(space,h,d,burst=false){
 let {x,y,z,nx,ny,nz,thing:o}=h,at=[space,x,y,z],now=time.now
 if(h.wet){if(now>lastWet+.106){strikeAt('water',h,false);lastWet=now}return}
 pit(h,.23,space)
 if(o?.player||o?.pedestrian||o?.locals||o?.portraitBody)return
 let body=o?.motorArt!==undefined?o:o?.at?.parent?.motorArt!==undefined?o.at.parent:null
 if(body){let c=Math.cos(body.rotation.y),s=Math.sin(body.rotation.y),u=x-body.at.x,v=z-body.at.z;kickVU(body,u*c-v*s,u*s+v*c,burst?8:4);body.silkBrake=now+1.65}
 let car=!!body,k=o?.jewel,vale=space===4,leaf=k===6||k===13,mat=car?'metal':h.trunk||o?.tackle===2?'wood':vale?h.marble?'marble':leaf?'leaves':k!==undefined||hypot(x-1200,z)<13.3||abs(x-1200)<2.3?'stone':'turf':surface(o,x,y,z)
 if(now-lastSound>.085){sound(strikes[mat]||strikes.stone,at,{gain:.56,rate:1.18+Math.random()*.22});sound('cdn/sfx-wet-sticky-splat-short.mp3',at,{gain:.35,rate:1.2});lastSound=now}
 flick(space,x,y,z)
 let leafy=leaf||h.trunk||mat==='grass'||mat==='turf'
 if(!burst||Math.random()<.32){for(let i=0;i<(leafy?13:6);i++){
 let a=i*2.4,b=.6+Math.random()*2.4,r=leafy?.054:.019
 spawn({at,passable:true,strikeFX:{shape:0,life:.46,speed:[nx*1.4+cos(a)*b,ny*1.3+Math.random()*2.5,nz*1.4+sin(a)*b]},size:[r,r*.53,r*1.45],color:leafy?[.64,.16,115+i*2]:[.98,.014,225],ends:now+.46})}}
 if(car&&o.driver&&!o.stolen)o.silkBrake=now+1.65
 if(!vale&&o&&smash(o,burst?17:8,d[0],d[2]))return
 let host=space
 if(o?.rotation&&o.at&&!o.at.parent){host=o;[x,y,z]=inverse(o.rotation,x-o.at.x,y-o.at.y,z-o.at.z);[nx,ny,nz]=inverse(o.rotation,nx,ny,nz)}
 let w=h.trunk?.45:burst?.86:1.18+Math.random()*.37
 spawn({silkFX:{kind:3,life:w},at:[host,x+.018*nx,y+.018*ny,z+.018*nz],rotation:[-atan2(ny,hypot(nx,nz)),atan2(nx,nz),Math.random()*6.28],size:[w*.2,w*.2,.18],passable:true,ends:now+(burst?5:12)})
}
