import {build,material} from 'lib/mesh'
import {sound} from './heroMix'
export {attributes} from 'lib/mesh'
export const schema='i8',shader=material()
export function step(t,dt){
 let d=100
 for(let p of having('player','voyage','at'))if(p.at.space===6&&p.voyage.inGame)d=Math.min(d,Math.hypot(p.at.z-t.at.z,p.at.x+3000))
 let side=t.irisGate,f=t.slide||0,open=d<(t.unlock?6.6:5)
 if(open!==!!t.unlock){t.unlock=open
 if(side>0)sound('cdn/sfx-short-sliding-metal-glass-door.mp3',[6,-3000,27,t.at.z],{gain:.94,rate:open?.89:.74})}
 let next=Math.min(1,Math.max(0,f+dt*(open?1.66:-1.26)))
 if(f===next)return
 t.slide=next;t.at.x=-3000+side*2.53*next*next*(3-2*next)
 if(side>0&&(next===0||next===1))sound('cdn/sfx-heavy-metal-latch-clunks-shut.mp3',[6,-3000,27,t.at.z],{gain:next?.25:.55,rate:next?1.25:.81})
}
export function mesh(m){build(m,g=>{
 g.scale(.2,.2,.2)
 const pi=Math.PI,edge=[.74,.029,241],shadow=[.21,.029,255],blue=[.49,.042,251],nickel=[.64,.034,248],ice=[.85,.11,219]
 function finish(c){g.color(...c);g.roughness(.27);g.metalness(.66);g.emissive(...c,c===ice?1.35:.21)}
 function arc(r,a,b,n){let points=[];for(let i=0;i<=n;i++){let t=a+(b-a)*i/n;points.push([r*Math.cos(t),r*Math.sin(t)])}return points}
 function plate(points,c,h,base=.11,bevel=.012){
 let x=0,y=0;for(let p of points){x+=p[0];y+=p[1]}x/=points.length;y/=points.length
 for(let s of [-1,1]){
 let ring=(z,k)=>points.map(([a,b])=>[.004+a+(x-a)*k,b+(y-b)*k,z*s]);let a=ring(base,0),b=ring(h-bevel,0),d=ring(h,bevel*.9)
 for(let i=0;i<a.length;i++){let j=(i+1)%a.length;finish(shadow);g.quad(a[i],a[j],b[j],b[i]);finish(c===ice?ice:edge);g.quad(b[i],b[j],d[j],d[i]);finish(c);g.tri([x+.004,y,h*s],d[i],d[j])}
 }}
 plate(arc(2.45,-pi/2,pi/2,96),shadow,.128,0)
 // The X is solid raised steel, with the seam passing through its hub.
 let a=.61,b=pi/2-a
 plate([[0,-.578],...arc(2.415,-b,-a,18),[.578,0],...arc(2.415,a,b,18),[0,.578]],nickel,.193,.127,.017)
 plate([[.636,0],...arc(2.413,-.598,.598,36)],blue,.17,.127)
 for(let s of [-1,1]){
 let panel=[[.006,.634],...arc(2.413,.973,pi/2-.002,20)].map(([x,y])=>[x,y*s]);plate(panel,blue,.17,.127)
 for(let i=0;i<3;i++){let t=.718+.067*i;plate(arc(2.342,t-.021,t+.021,3).concat(arc(2.29,t+.021,t-.021,3)).map(([x,y])=>[x,y*s]),ice,.2,.192,.002)}
 }
})}
