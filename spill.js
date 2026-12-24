import {byId as vuSpec} from './fleet'
// Small moving emitters are below the bounce grid. Attach lights in joint space.
export const schema='bool',local=true
const mint=[.85,.185,155],ice=[.9,.092,219],ruby=[.69,.235,23],amber=[.88,.155,79],heat=[.78,.16,46]
const pool=[]
let n=0
function shine(t,x,y,z,c,power,radius){
 if(n>=60||(typeof t!=="number"&&!t.at)||power<.002)return
 let o=pool[n]
 if(!o?.at)pool[n]=o=spawn({spill:true,at:[t,x,y,z],color:c,passable:true,'light/lamp':{intensity:power,range:radius,castShadow:false}})
 else {o.at=[t,x,y,z];o.color=c;o.light.lamp.intensity=power;o.light.lamp.range=radius}
 n++
}
// Sample the live lightning paths in world space. Merge repeated forks by peak
// energy, so a sustained column does not multiply its brightness at high fps.
function lightning(a){
 let spots=[]
 for(let b of having('forkBolt','at')){
  if(b.at.space!==a.space)continue
  let gold=b.forkBolt%2,w=b.size.x,d=b.size.z,r=b.rotation
  let life=Math.min(1,(b.ends-time.now)/.105);if(life<=0)continue
  let p=(gold?1.18:1)*Math.min(44,3+w*w*48)*Math.min(1,life*1.75)**2
  let dx=-Math.sin(r.y)*Math.cos(r.x),dy=Math.sin(r.x),dz=-Math.cos(r.y)*Math.cos(r.x)
  let count=Math.min(14,Math.ceil(d/4.2))
  for(let i=0;i<count;i++){
   let l=count===1?d*.5:.5+(d-1)*i/(count-1)
   let x=b.at.x+l*dx,y=b.at.y+l*dy,z=b.at.z+l*dz
   let dist=(a.x-x)**2+(a.y-y)**2+(a.z-z)**2
   if(dist>3600)continue
   let near=spots.find(o=>o.gold===gold&&(x-o.x)**2+(y-o.y)**2+(z-o.z)**2<5)
   if(near&&near.p>=p)continue
   let o={x,y,z,gold,p,score:p/(28+dist)}
   if(near)Object.assign(near,o);else spots.push(o)
  }
 }
 spots.sort((l,r)=>r.score-l.score)
 for(let o of spots.slice(0,14))shine(a.space,o.x,o.y,o.z,o.gold?[.9,.17,87]:[.84,.092,248],o.p,3.3+Math.sqrt(o.p)*1.18)
}
export function step(dt){
 if(!dt)return
 n=0
 let a=mainCamera?.at
 if(a&&[1,4,6,7,9,10,11].includes(a.space)){
 lightning(a)
 // Small warm sources at the actual flash, with a fast decay and no persistent fill.
 const powder=[.934,.095,72]
 for(let t of having('poolFX','at'))if(t.poolFX===1&&t.at.space===a.space){let k=Math.min(1,Math.max(0,(t.ends-time.now)/.054));shine(t,0,0,0,powder,2.4*k*k,2.65)}
 for(let t of having('muzzle','at'))if(t.muzzle.strength>0)shine(t,0,.018,-.159,powder,2.8*t.muzzle.strength**2,2.8)
 for(let t of having('castSteel','at'))if(t.boreUntil>time.now){let k=(t.boreUntil-time.now)/.04;shine(t,0,0,0,powder,3.7*k*k,3.2)}
 for(let t of having('transfer','hologram','at')){
  if(t.at.space!==a.space)continue
  let u=t.transfer.phase,h=t.transfer.height,f=vuSpec.get(t.hologram),w=f?.w||1,l=f?.l||2.2
  let power=(3+5*w)*Math.min(1,u*8)*(1+.48*Math.sin(u*Math.PI)+.7*u**9)
  for(let side of [-1,1]){
   shine(t,side*w,.48+u*h*.27,-side*l*.5,[.84,.145,212],power,4+2*w)
   shine(t,-side*w,.75+u*h*.65,-side*l*.55,[.68,.22,299],power*.8,4+2*w)
  }
 }
 for(let t of having('strikeFX','at'))if(t.vuFlash&&t.at.space===a.space){let k=Math.max(0,(t.ends-time.now)/.58);shine(t,0,0,0,t.vuFlash,7*k*k,5)}
 for(let t of having('alloy','at')){
 let id=t.alloy,k=id%10,m=Math.floor(id/10),doom=m>=140&&m<180,cl=[108,115,119,153,158,166,168,180].includes(m)?ruby:doom||m===112?mint:m===135?amber:ice
 if(k===0&&!doom&&m!==180)shine(t,0,.41,-.263,cl,.24,1.85)
 if(k===1)shine(t,0,.037,-.179,cl,m===180?.14:.015,m===180?1.1:.58)
 if((k===7||k===8)&&t.ends>time.now){let big=k===8;shine(t,0,big?-.34:-.12,0,cl,big?6.4:2.15,big?6:4.1)}
 }
 for(let t of having('castSteel','at'))if(t.castSteel%16===1)shine(t,0,.77,-.65,ice,.91,3.3)
 for(let t of having('hockey','at'))if(t.hockey===192||t.hockey===193){let face=t.hockey===193;shine(t,0,face?.04:.32,face?-.17:-.23,heat,(face?.1:.31)*(1+.15*Math.sin(time.now*6)),face?1.2:2.1)}
 for(let t of having('uru','at'))if([9,10,19,20,28,29].includes(t.uru))shine(t,0,.07,-.16,[10,20,29].includes(t.uru)?amber:ice,.035,.74)
 for(let t of having('sigil','at'))if(t.sigil!==1){let r=Math.min(4,t.size?.x||1);shine(t,0,.15,0,mint,.5*r*r,1+r*1.7)}
 for(let t of near(a,21,'fx/emit','color')){if(t.light?.lamp||t.lakeWorld)continue;let e=t.fx.emit,s=Math.min(2,Math.max(.1,t.size?.y||1)),f=Math.min(3,(e.glow*.7+e.fire)*s);if(f>.02)shine(t,0,.2*s,0,e.fire>e.glow?heat:[t.color.l,t.color.c,t.color.h],f*f*1.25,.65+f*2)}
 for(let t of near(a,15,'gannoid')){let r=Math.min(1,t.size?.x||.48);shine(t,0,0,0,amber,.44*r*r,1+1.1*r);if(n>=(a.space===9?44:38))break}
 }
 while(pool.length>n){let t=pool.pop();if(t?.at)destroy(t)}
}
