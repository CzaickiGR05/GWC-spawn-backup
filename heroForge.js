import {bodies} from 'lib/bodies'
import {cast} from './catalog'
export const schema='u16',local=true
export function forgeBody(i,skin){return 1+i*100+Math.max(0,cast[i].skins.indexOf(skin))}
export function step(){for(let b of having("heroForge","avatar"))forgeOne(b)
 for(let o of having("ingot"))if(!o.host?.at)destroy(o)
}
export function forgeOne(b){
 let R=bodies.rest(b);if(!R)return
 if(b.frameID===b.heroForge&&b.frameRig===R.rig)return
 for(let o of b.shell||[])destroy(o)
 b.shell=[];b.frameID=b.heroForge;b.frameRig=R.rig
 let J=R.rig.bones,H=b.size.y
 function put(k,name,end,len){let i=J[name];if(i==null)return;let rot=[0,0,0],scale=H/1.86,L=scale
 if(end){let A=R.place(i),[x,y,z]=R.place(J[end]).map((q,j)=>(q-A[j])*H),d=Math.hypot(x,y,z);L=d/len;rot=[Math.atan2(-z,-y),0,Math.asin(x/d)]}
 let o=spawn({ingot:b.heroForge*16+k,passable:true,at:[b,0,0,0],bone:i,rotation:rot,size:[scale,L,scale]});b.shell.push(o);o.host=b}
 put(0,'head');put(1,'chest');put(2,'hips');for(let side of ['left','right']){let k=side==='left'?3:9;put(k,side+'UpperArm',side+'LowerArm',.32);put(k+1,side+'LowerArm',side+'Hand',.28);put(k+2,side+'Hand');put(k+3,side+'UpperLeg',side+'LowerLeg',.44);put(k+4,side+'LowerLeg',side+'Foot',.43);put(k+5,side+'Foot')}
 b.forged=true
}
