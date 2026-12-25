import {promptKey,cueGlass as actionGlass} from './interactGlass'
import {hamlets,plots,lot} from './hamlets'
import {sound} from 'lib/sound'
const lane=[[0,0],[16,0],[16,16],[0,16],[0,0],[-16,0],[-16,-16],[0,-16],[0,0],[0,16],[-16,16],[-16,0],[0,0],[0,-16],[16,-16],[16,0]]
export function resident(o){let i=o.route-1,t=time.now*.093+i*2.58,j=Math.floor(t),[x,z]=hamlets[i>=6?1:0],[a,b]=lane[j%16],[u,v]=lane[(j+1)%16],r=Math.min(1,(t-j)*1.14)
 let x0=a+(u-a)*r,z0=b+(v-b)*r
 if(Math.abs(z0+3)<4&&x0===0)x0=2.02*Math.min(1,(4-Math.abs(z0+3))*.7)
 let c=mainCamera.at
 let obscured=c?.space===10&&Math.hypot(c.x-x-.5-x0,c.z-z-.5-z0)<1.52&&c.y<9
 if(o.trader===obscured)o.trader=!obscured
 o.at=[10,x+.5+x0,6+.052*Math.abs(Math.sin(t*26))*(r<1?1:0),z+.5+z0];o.rotation.y=Math.atan2(a-u,b-v)
}
export function populate(add){for(let i=0;i<3;i++){
 let [x,z]=hamlets[i];add([10,x,0,z],{fieldwork:i,passable:true})
 for(let p of plots[i]){let [, ,r,k]=p,at=lot(i,p)
 if(i===2||k==='field'||k==='smith')continue
 let d=k==='chapel'?5:k==='cabin'?3:4
 for(let s of [-1,1]){let [X,Z]=at(s,d+.39),[A,C]=at(0,d+.39),angle=-Math.PI*.5*r
 let o=add([10,(X+A)/2,7,(Z+C)/2],{rotation:[0,angle,0],oakLeaf:1+2*i+(s===1?1:0),passable:true});o.hinge={X,Z,A,C,angle,s,f:0}
 }
 }
}}
export function market(o,x,z,y,dt){let h=o.hinge;if(!h)return
 let {X,Z,A,C,angle,s}=h,r=Math.hypot(x-A,z-C),open=r<2.35&&y<10
 let f=Math.min(1,Math.max(0,h.f+(open?1:-1)*dt*5.7));if(h.f===f&&h.seated)return
 h.seated=true
 if(s===1&&f!==h.f&&(f===0||h.f===0))sound('cdn/sfx-metal-latch-click.mp3',[10,A,8,C],{gain:.33,rate:f===0?.82:1.24})
 h.f=f;let a=angle-s*1.55*f;o.rotation.y=a;o.at.x=X-.5*s*Math.cos(a);o.at.z=Z+.5*s*Math.sin(a)
}
export function useStation(x,y,z,v,tap){if(v.mode!==3||v.seat||y>9.7)return ''
 for(let i=0;i<3;i++){let [X,Z]=hamlets[i],bell=Math.hypot(x-X-.5,z-Z+2.5)<2.8,forge=i!==2&&Math.hypot(x-X-.5-(i===0?6:-12),z-Z+6.5)<2.8
 if(!bell&&!forge)continue
 if(v.use.pressed||tap){sound(bell?'cdn/sfx-loud-brass-ship-bell.mp3':'cdn/sfx-metallic-impact-snap.mp3',null,{gain:.52,rate:bell?1.32:.76});if(forge){for(let j=0;j<9;j++){let a=j*2.4,o=spawn({voxelTrip:true,at:[10,X+.5+(i===0?6:-12),7.99,Z-6.5],size:[.069,.069,.069],passable:true,'shape/box':true,color:[.93,.17,72],ends:time.now+.46});o.spark=[Math.sin(a)*1.49,1.6+(j%4)*.56,Math.cos(a)*1.49]}}}
 return promptKey(v)+'   /   '+(bell?'Ring bell':'Strike anvil')
 }return ''}

export function hearths(add){for(let i=0;i<2;i++)for(let p of plots[i]){
 let k=p[3];if(k==='field'||k==='smith')continue
 let [x,z]=lot(i,p)(0,k==='chapel'?-3:k==='hall'?-2.5:-1.5)
 let lamp=add([10,x,9.15,z],{passable:true,color:[.9,.133,68],'light/lamp':{range:5,intensity:6,castShadow:false}});lamp.cottage=true
}}
