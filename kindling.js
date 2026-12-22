import {surface} from './impacts'
import {raycast} from 'lib/ray'
import {sound} from './heroMix'
export const schema='bool',local=true
// Seconds of fuel per patch. Only two hops; spent patches cannot back-light.
const fuel={wood:13,canvas:7,grass:4,brush:6}
const fronts=[]
function material(t,x,y,z){
 if(y< -1.27||t?.fallen)return
 if(!t)return surface(null,x,y,z)
 if(t.tackle===2)return 'wood'
 if(t.strand!==undefined)return t.strand<3?'brush':t.strand>=6?'wood':null
 if(t.cape!==undefined){let k=t.cape;if(k===17||k===24)return;if(k>=2&&k<=5||k>=18&&k<=20)return 'canvas'}
 else if(t.waterfront===undefined)return
 return surface(t,x,y,z)
}
export function kindle(h,depth=0){
 if(fronts.length>=28)return false
 let {thing:t,x,y,z,nx,ny,nz}=h,m=material(t,x,y,z),life=fuel[m];if(!life)return false
 for(let b of fronts)if(Math.hypot(x-b.x,y-b.y,z-b.z)<.79)return false
 let at=[x >950?4:1,x+nx*.09,y+ny*.09,z+nz*.09],r=m==='wood'?1:.77
 let o=spawn({kindling:true,passable:true,at,color:[.76,.19,51],size:[.47,.21,.47],'light/lamp':{range:3.6,intensity:2,castShadow:false},'fx/emit':{fire:.7,smoke:.35,push:[.23,2.1,0],out:.28,lasts:.81},ends:time.now+life+1})
 let loop=fronts.length<5?sound('cdn/sfx-close-flickering-crackling-flames-loop.mp3',at,{loop:true,gain:.15,rate:.9+Math.random()*.2}):null
 fronts.push({o,t,x,y,z,r,life,loop,start:time.now,hop:depth<2?1.1:Infinity,depth,lick:0,nx,ny,nz})
 return true
}
function ignore(t){return !!(t.player||t.locals||t.portraitBody)}
function probe(a,r,depth){
 for(let d of [[0,-1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0]]){
 let h=raycast(a,d,r,ignore);if(h&&kindle(h,depth))return true
 }
 for(let key of ['strand','cape'])for(let t of near(a,r+4,key)){
 let k=t.cape,tree=t.strand>=6||k>=21&&k<=23,grass=t.strand<3,cloth=k>=18&&k<=20
 if(!tree&&!grass&&!cloth)continue
 let x=t.at.x,z=t.at.z,y=t.at.y+Math.min(tree?4:grass?.24:0,Math.max(0,a.y-t.at.y))
 let dir=[x-a.x,y-a.y,z-a.z],l=Math.hypot(...dir)
 if(l<r&&!raycast(a,dir,Math.max(.01,l-.14),ignore)&&kindle({thing:t,x,y,z,nx:0,ny:1,nz:0},depth))return true
 }
 return false
}
export function spread(dt){
 let now=time.now,active=[1,4].includes(mainCamera?.at?.space)
 for(let i=fronts.length-1;i>=0;i--){let b=fronts[i],{o,t,life,loop}=b,u=now-b.start
 if(!active||!o.at||t&&(!t.at||t.fallen)||u>life+.95){if(o.at)destroy(o);if(loop)loop.stop(.25);fronts.splice(i,1);continue}
 let k=b.r*Math.max(0,Math.min(1,.46+u*2,(life-u)*.74)),f=k*(1+.23*Math.sin(19*u+b.z)+.14*Math.sin(35*u))
 o.fx.emit.fire=1.38*f;o.fx.emit.smoke=.51*k+.27*Math.min(1,life+1-u);o.light.lamp.intensity=4.2*f;if(loop)loop.gain=.17*k
 if(k>.08&&u>b.lick){b.lick=u+.083;let a=o.at;spawn({burning:true,passable:true,at:[a.x >950?4:1,a.x+.45*(Math.random()-.5),a.y+.16,a.z+.45*(Math.random()-.5)],size:[.39*k,.77*k,.32],billow:{seed:now+i},ends:now+.24})}
 if(u>b.hop){b.hop=Infinity;let a=o.at
 // Probe back onto the same surface one patch away, then for adjacent fuels.
 let s=Math.random()<.5?-1:1,dx=Math.abs(b.ny)>.7?s:0,dy=dx?0:.94
 let from=[a.x >950?4:1,a.x+dx,a.y+dy,a.z],h=raycast(from,[-b.nx,-b.ny,-b.nz],.32,ignore)
 if(!h||!kindle(h,b.depth+1))probe(a,1.16,b.depth+1)
 }
 }
 if(!active||fronts.length>=28)return
 for(let o of having('fx/emit','at')){if(o.at.space!==mainCamera.at.space||o.kindling||o.burning||o.tackle===15||o.fx.emit.fire<.55||o.nextHeat>now)continue
 let shot=o.drake===10;o.nextHeat=now+(shot?.035:.34)
 probe(o.at,shot?.61:Math.min(2,.72+.29*o.fx.emit.fire),0)
 }
}
