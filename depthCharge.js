import {submerged,level} from 'lib/water'
import {bubbles} from './pearl'
import {sound} from './heroMix'
export function depthCharge(space,x,y,z,scale=1){
 const depth=submerged(space,x,y,z);if(!(depth>0)&&!(space===9&&y<level(space,x,z)))return false
 const top=level(space,x,z),d=Math.max(.1,top-y),power=Math.max(.48,Math.min(3.4,3.4*scale/(1+.12*d)))
 const at=[space,x,top,z],c=mainCamera.at,dist=Math.hypot(c.x-x,c.y-y,c.z-z)
 if(space===c.space)sound('cdn/sfx-massive-explosion-boom.mp3',null,{gain:1.65/(1+dist*.034+d*.06),rate:.53})
 bubbles({space,x,y,z},38)
 spawn({passable:true,at,waterEntry:{power},'water/wake':{wide:power*2},'fx/emit':{mist:8*power,out:3,push:[0,6,0],lasts:.36},ends:time.now+1.95})
 for(let i=0;i<6;i++){let a=i*Math.PI/3;spawn({passable:true,at:[space,x+Math.sin(a)*power*.62,top,z+Math.cos(a)*power*.62],waterEntry:{power:power*.52,quiet:true},'water/wake':{wide:power*.84},ends:time.now+1.95})}
 return true
}
