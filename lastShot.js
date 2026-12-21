export const schema={deathSeconds:'range'}
const timing=spawn({lastShot:{deathSeconds:{value:4,min:1,max:9}}})
export function duration(){return timing.lastShot.deathSeconds.value}
import {sound} from 'lib/sound'
import {worlds} from './catalog'
import {raycast} from 'lib/ray'
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
const caption=spawn({style:'display:none'})
let foam
// Each world directs the final shot, independently of the selected performer.
const endings={Jaws:{
 start(p,f){
  f.yaw=mainCamera.rotation.y;f.pitch=Math.max(-1.25,Math.min(-.03,mainCamera.rotation.x));f.lens=mainCamera.camera
  foam=sound('cdn/sfx-small-waves-folding-onto-sand-surf-foam-hiss-loop.mp3',null,{gain:.58,rate:.74})
  sound('cdn/sfx-huge-ocean-splash.mp3',null,{gain:.43,rate:.54})
  caption.text=(p.reason||'OVERBOARD')+'    /    AMITY ISLAND'
 },
 frame(p,c,f){
  let t=time.now-f.start,u=ease(t/(f.seconds*.89)),a=f.yaw+.25*u,k=f.pitch+(-1.39-f.pitch)*u,d=3.55+2.7*u
  let origin=[p.at.space,p.at.x,p.at.y-.28*u,p.at.z],dir=[Math.sin(a)*Math.cos(k),-Math.sin(k),Math.cos(a)*Math.cos(k)],hit=raycast(origin,dir,d,p)
  if(hit&&hit.distance>.95)d=Math.min(d,hit.distance-.18)
  c.at=[p.at.space,origin[1]+dir[0]*d,origin[2]+dir[1]*d,origin[3]+dir[2]*d];c.rotation=[k,a,.065*Math.sin(u*3.14)];c.camera=f.lens+(.86-f.lens)*u
  const rise=ease((t-.11)/.24),wash=ease((t-f.seconds*.26)/(f.seconds*.68))
  caption.style=`position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding-top:42vh;pointer-events:none;font:900 clamp(13px,1.5vw,28px) Arial;letter-spacing:.13em;color:#fff2db;text-shadow:0 2px 6px #001221;opacity:${rise};background:radial-gradient(ellipse 80% ${94-wash*59}% at 50% 47%,#00253815,rgba(0,43,58,${.38+wash*.57}) 68%,#020e1b),linear-gradient(0deg,rgba(117,8,9,.62),transparent 33%);`
 },
 end(){foam?.stop(.37);foam=null;caption.style='display:none'}
}}
export function finalTake(p){if(p.finalShot)return;let director=endings[worlds[p.voyage.destination-1]?.franchise];if(!director)return;let f={start:time.now,seconds:duration(),director};p.finalShot=f;director.start(p,f)}
export function cut(p){if(p.finalShot){p.finalShot.director.end();p.finalShot=null}}
