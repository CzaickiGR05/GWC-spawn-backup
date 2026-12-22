import {raycast} from 'lib/ray'
import {level} from 'lib/water'
import {strikeAt,surface} from './impacts'
import {smash} from './fracture'
import {shockWind} from './breeze'
import {crater} from './sandbank'
import {wound} from './damage'
import {hitRide} from './damage'
export function finish(h){let {thing:t,x,y,z,nx,ny,nz}=h
 if(h.wet||t?.water?.body)return 'water'
 if(t?.motorArt!==undefined||t?.coach!==undefined||t?.rolling!==undefined||t?.taxi!==undefined)return 'metal'
 if(x< -1500){
 if(t?.highrise===1||t?.highrise===2){let pane=t.highrise===2,u=(Math.abs(nx)>.6?z:x)/2.7,v=y/3.5
 if(Math.abs(ny)<.2&&Math.abs(u-Math.floor(u)-.5)<(pane?.48:.26)&&Math.abs(v-Math.floor(v)-.5)<(pane?.45:.32))return 'glass'
 return pane?'metal':'stone'}
 if(t?.stark)return Math.abs(ny)<.2?'glass':'metal'
 if(t?.highrise===3||t?.stoop!==undefined)return 'metal'
 if(z>426&&x>-2735)return 'sand'
 return !t&&y<.23?'road':'stone'}
 return x>950?'stone':surface(t,x,y,z)
}
export function pulseHit(p,eye,dir,palm,end,lock,beam=null){
 const space=p.at.space,aim=raycast(eye,dir,90,p)
 let target=lock?.o
 if(aim&&target&&aim.thing!==target&&aim.distance<lock.l-.55)target=null
 let goal=target?.at||aim||end,dx=goal.x-palm.x,dy=goal.y-palm.y,dz=goal.z-palm.z,d=Math.hypot(dx,dy,dz)||.001,u=[dx/d,dy/d,dz/d]
 let r=raycast([space,palm.x,palm.y,palm.z],u,d+.06,p)
 let h=r?{x:r.x,y:r.y,z:r.z,nx:r.nx,ny:r.ny,nz:r.nz,thing:r.thing,distance:r.distance}:null
 if((space===1||space===7)&&u[1]<-.001){let l=(-1.35-palm.y)/u[1];if(l>0&&l<d+3){for(let i=0;i<3;i++){let top=level(space,palm.x+l*u[0],palm.z+l*u[2]);if(!(top>-2.5&&top<0))break;l=(top-palm.y)/u[1]}
 if(l>0&&l<(h?.distance??d))h={x:palm.x+l*u[0],y:palm.y+l*u[1],z:palm.z+l*u[2],nx:0,ny:1,nz:0,wet:true,distance:l}}}
 if(!h)return {target,point:goal}
 let t=h.thing;if(t!==target&&h.distance<d-.12)target=null
 if(t?.motorArt!==undefined)target=t
 h.space=space;h.forceScale=4.2
 let mat=finish(h),at=[space,h.x+h.nx*.16,h.y+h.ny*.16,h.z+h.nz*.16]
 if(beam){
 let now=time.now,last=beam.contact,dist=last?Math.hypot(h.x-last.x,h.y-last.y,h.z-last.z):100
 if(beam.puff>now)return {point:h}
 beam.puff=now+.068
 let wet=mat==='water',fresh=dist>.56||!last||now>last.until
 let car=t?.motorArt!==undefined?t:t?.at?.parent
 if(car?.motorArt!==undefined){mat='metal';car.roadV=0
 if(!car.ruined){hitRide(t,h,54);if(!car.fuse)wound(car,105,-1.4,0,.7)}}
 if(t)smash(t,170,u[0],u[2])
 if(fresh){beam.contact={x:h.x,y:h.y,z:h.z,until:now+.52}
 if(space===1&&h.x>-1500){shockWind(h.x,h.y,h.z);if(mat==='sand'&&h.ny>.7)crater(h.x,h.y,h.z)}
 if(!wet&&car?.motorArt===undefined&&!t?.broken){
 spawn({sear:1,passable:true,at:[space,h.x+h.nx*.023,h.y+h.ny*.023,h.z+h.nz*.023],rotation:[-Math.atan2(h.ny,Math.hypot(h.nx,h.nz)),Math.atan2(h.nx,h.nz),Math.random()*6.28],size:[1.68,1.68,.03],ends:now+24})}}
 h.forceScale=9;h.quiet=beam.ring>now;if(!h.quiet)beam.ring=now+.3
 strikeAt(mat,h,fresh&&mat!=='metal'&&!wet)
 spawn({at,passable:true,portraitVoice:true,color:[.87,.12,210],'light/lamp':{intensity:58,range:6,castShadow:false},ends:now+.105})
 spawn({at,passable:true,portraitVoice:true,color:wet?[.95,.03,220]:[.51,.03,58],'fx/emit':{mist:wet?21:0,dust:wet?0:8,fire:wet?0:4,smoke:wet?0:6,out:4,push:[h.nx*5,h.ny*5+3,h.nz*5],lasts:.72},ends:now+.14})
 return {point:h}
 }
 if(t){if(hitRide(t,h,28))mat='metal';else smash(t,56,u[0],u[2])}
 strikeAt(mat,h,mat!=='water'&&mat!=='metal')
 let wet=mat==='water',hot=mat==='metal'||mat==='glass'
 spawn({at,passable:true,repulse:true,size:[.32,.32,.32],color:[.87,.105,214],'light/lamp':{intensity:46,range:4,castShadow:false},ends:time.now+.075})
 spawn({at,passable:true,portraitVoice:true,color:wet?[.93,.04,215]:[.58,.022,65],'fx/emit':{mist:wet?9:0,dust:wet||hot?0:6,smoke:wet?0:2,out:2.7,push:[h.nx*3,h.ny*3+1,h.nz*3],lasts:.44},ends:time.now+.16})
 return {point:h,target}
}
