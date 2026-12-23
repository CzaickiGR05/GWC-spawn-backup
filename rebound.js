import {sweepVU,contactVU} from './rideContact'
import {finish} from './pulseHit'
import {strikeAt} from './impacts'
import {hitRide} from './damage'
import {smash} from './fracture'
import {shockWind} from './breeze'
import {crater} from './sandbank'
import {level} from 'lib/water'
import {raycast} from 'lib/ray'
export function castRim(p,o,d,l){let h=raycast([o.space,o.x,o.y,o.z],d,l,p)
 if((o.space===1||o.space===7)&&d[1]<-.001&&o.y<2&&o.y> -2.5){let y=level(o.space,o.x,o.z),k=(y-o.y)/d[1];if(y> -2.5&&y<0&&k>0&&k<(h?.distance??l))return {x:o.x+k*d[0],y,z:o.z+k*d[2],nx:0,ny:1,nz:0,distance:k,wet:true}}
 return h}
export function rebound(p,h,d,heavy=false){if(!h)return
 if(h.thing?.motorArt!==undefined&&h.distance===undefined){let scale=[.4,.6,.9,1.3,1.6,1.5,.9,1.3,.85,.9,1.1,2.6,3.4,2.5,1.25,1.3,2,1.25][p.voyage.hero]||1;contactVU(p,h.thing,(heavy?33:17)*scale);return}
 let {x,y,z,nx,ny,nz,thing}=h,space=p.at.space,mat=finish(h),size=heavy?2:1.12,now=time.now
 let car=thing&&hitRide(thing,h,heavy?33:17);if(car)mat='metal'
 if(thing&&!car)smash(thing,heavy?132:66,d[0],d[2]);let wet=mat==='water',hard=mat==='glass'||mat==='metal'
 strikeAt(mat,{x,y,z,nx,ny,nz,thing,space,forceScale:size*4},false)
 if(space===1&&x>-1500){shockWind(x,y,z);if(mat==='sand'&&ny>.64)crater(x,y,z)}
 let at=[space,x+nx*.014,y+ny*.014,z+nz*.014]
 if(!wet&&!car&&!thing?.broken&&mat!=='grass'&&mat!=='sand'&&!thing?.velocity){spawn({rimCut:mat==='glass'?1:mat==='wood'?2:3,at,passable:true,rotation:[-Math.atan2(ny,Math.hypot(nx,nz)),Math.atan2(nx,nz),Math.random()*3.14],size:[size,size,.09],ends:now+32})}
 spawn({at,passable:true,portraitVoice:true,paneWave:true,color:wet||mat==='glass'?[.88,.07,216]:hard?[.88,.16,69]:[.65,.038,72],'fx/emit':{dust:wet||hard?0:11*size,mist:wet?21:0,out:4*size,push:[nx*4,ny*4+2,nz*4],lasts:.48},ends:now+.12})
}
