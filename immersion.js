import {level} from 'lib/water'
import {sound} from 'lib/sound'
import {pavement} from './chassis'
export function surf(t,dt,speed){let b=t.at,a=t.rotation.y,s=Math.sin(a),c=Math.cos(a),y=level(1,b.x,b.z);if(!(y<0&&y>-2))y=-1.35
if(b.y>12&&b.x< -1500){t.depth=0;t.flood=0;return 0}let depth=y-pavement(b.x,b.z),wet=Math.min(1,Math.max(0,depth/.95));t.depth=depth
if(depth>.62)t.flood=Math.min(1,(t.flood||0)+dt*Math.min(.65,depth-.48));else t.flood=Math.max(0,(t.flood||0)-dt*.28)
let v=Math.abs(speed),sign=speed<0?-1:1,X=b.x-s*1.68*sign,Z=b.z-c*1.68*sign,entry=y-pavement(X,Z)
if(entry>.025&&entry<1.8&&v>.3&&time.now>(t.nextWake||0)){let fresh=time.now>(t.nextWake||0)+.38;t.nextWake=time.now+.066;if(fresh)sound('cdn/sfx-large-splash-car-plunging-into-water.mp3',t,{gain:Math.min(1,v*.14)})
for(let side of [-1,1]){let x=X+side*c,z=Z-side*s;spawn({passable:true,at:[1,x,y+.38,z],size:[1.3,1.3,1.3],strikeFX:{shape:2,life:.23,speed:[0,-4,0]},'water/wake':{wide:1.45},ends:time.now+.23});for(let i=0;i<Math.min(23,v*2);i++){let u=side*(.5+Math.random()*v*.42),f=speed*.25;spawn({at:[1,x,y,z],passable:true,rotation:[0,a,0],color:[.94,.03,204],size:[.045,.14,.05],strikeFX:{shape:4,life:.91,speed:[c*u-s*f,1+Math.random()*v*.61,-s*u-c*f]},ends:time.now+.91})}}}
return wet}
