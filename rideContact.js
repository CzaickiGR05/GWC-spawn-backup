import {raycast} from 'lib/ray'
import {hitRide} from './damage'
import {sound} from './heroMix'
import {byId} from './fleet'
export function contactVU(p,t,n,origin=p.at){if(!t?.at||t.ruined)return
 let a=t.at,f=byId.get(t.motorArt),x=a.x-origin.x,z=a.z-origin.z,y=a.y+Math.min(f.sea?2.6:1,Math.max(.43,origin.y-a.y))-origin.y,l=Math.hypot(x,y,z)||1
 let h=raycast([a.space,origin.x,origin.y,origin.z],[x/l,y/l,z/l],l+.3,p)
 if(h?.thing!==t&&h?.thing?.at?.parent!==t){if(h&&h.distance<l-f.l)return;h={thing:t,x:a.x-x/l*f.w,y:a.y+.78,z:a.z-z/l*f.w,nx:-x/l,ny:.1,nz:-z/l}}
 hitRide(h.thing,h,n);if(!(t.impactVU>time.now)){t.impactVU=time.now+.14;sound('cdn/sfx-heavy-dull-vehicle-body-collision.mp3',t,{gain:Math.min(1,n*.018),rate:n>50?.74:1.24})}
}
export function sweepVU(p,o,r,n){for(let t of near([p.at.space,o.x,o.y,o.z],r+6,'motorArt')){let a=t.at,f=byId.get(t.motorArt),c=Math.cos(t.rotation.y),s=Math.sin(t.rotation.y),x=o.x-a.x,z=o.z-a.z
 let d=Math.hypot(Math.max(0,Math.abs(x*c-z*s)-f.w),Math.max(0,Math.abs(x*s+z*c)-f.l),Math.max(0,Math.abs(o.y-a.y-1)-(f.sea?3:1)))
 if(d<r)contactVU(p,t,n*(1-.55*d/r),o)}}
