import {sound} from './heroMix'
export const schema='bool', local=true, pointerEvents='none'
export function mesh(m){
 let last
 for(let [y,w,d] of [[-.5,0,0],[-.31,.27,.04],[-.08,.48,.09],[.13,.42,.08],[.34,.22,.02],[.5,0,-.05]]){
 let row=[[-w,y,d-.14*w],[0,y,d],[w,y,d-.21*w]]
 if(last)for(let j=0;j<2;j++)for(let v of [last[j],row[j],row[j+1],last[j],row[j+1],last[j+1]])m.vertex(...v)
 last=row
 }}
export const shader=`fn fragment(c:VertexOutput)->Lit{let dye=tint(c.thing);return Lit(dye,c.at,c.normal,.84,0.,dye*.46);}`
const {sin,cos,hypot,min,max,abs}=Math
function contact(p){let a=p.at
 for(let key of a.space===9?['lakePart']:a.space===7?['borough','coppice']:a.space===1?['strand']:a.space===4?['jewel']:[]){
 for(let t of near(p,36,key)){
 let k=t[key];if(key==='lakePart'&&k!==4&&k!==5||key==='jewel'&&k!==6&&k!==7||key==='strand'&&k>=3&&k<6)continue
 let x=a.x-t.at.x,z=a.z-t.at.z,r=hypot(x,z),h=(a.y-t.at.y)/t.size.y,d=(r-.31)/t.size.x
 if(key==='lakePart'){
 if(k===4?h>3.6&&h<18.3&&d<min(3.05,4.4-.22*h,(18.5-h)*.32):h>2.6&&h<10.3&&d<min(4,(10.4-h)*1.24))return [.36,.087,144,.34]
 }else if(key==='borough'){
 if(h>1.8&&h<8.9&&d<3.4&&((h-5.4+max(0,d-1)*.56)/3.42)**2+(d/3.62)**4<1)return k===6?[.429,.13,17,.82]:[.49,.115,134,.76]
 }else if(key==='strand'){
 if(k>=6&&h>2&&h<7.6&&d<4.84-.47*h)return [.435,.081,126,.7]
 if(k<3&&h>0&&h<.85&&d<.73)return [.54,.095,105,.27]
 }else if(key==='coppice'&&k<4){if(h>2.2&&h<13.8&&d<4.65-h*.32)return [.35+h*.013,.062+k*.007,136+k*5,.38]}
 else if(key==='jewel'&&k===7){if(h>.7&&h<9.8&&d<2.65-h*.226)return [.46+h*.021,.13,152-h*3,.39]}
 else {let u=t.rotation?.y||0,X=abs(x*cos(u)-z*sin(u)),Z=abs(z*cos(u)+x*sin(u)),hedge=key==='jewel';if(h>0&&h<(hedge?3.6:k<8?1.89:1.1)&&X<3*t.size.x+.22&&Z<(hedge?.8:1.7)*t.size.z+.22)return hedge?[.62,.17,133,.64]:k<8?[.49,.093,108+k*4,.64]:[.55,.089,104,.25]}
 }} }
let seed=528
function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
function peel(p,w){let [l,c,h,width]=w.tint,a=p.at,u=rnd()*6.28,v=.27+rnd()*.26,length=.125+rnd()*.114
 let o=spawn({leafFall:true,passable:true,at:[a.space,a.x+v*sin(u),a.y+rnd()*1.23-.48,a.z+v*cos(u)],rotation:[u,u,u],size:[length*width,length,length],color:[l+rnd()*.102-.026,c,h+rnd()*12-6],ends:time.now+.65+rnd()*.46})
 o.loose={u,x:sin(u)*1.4+w.dx*.32,z:cos(u)*1.4+w.dz*.32,y:rnd()*1.3+.24,age:0,length,width}
}
export function step(dt){if(!dt)return
 for(let o of having('leafFall','at')){let f=o.loose;if(!f)continue;let t=f.age+=dt,u=f.u+t*8,b=Math.exp(-3*t),s=f.length*min(1,max(0,o.ends-time.now)*4)
 o.at.x+=dt*(f.x*b+.57*sin(u));o.at.z+=dt*(f.z*b+.57*cos(u));o.at.y+=dt*(f.y*b-3*(1-b)+.36*sin(u));o.rotation=[u*.76,2*f.u+sin(u),u*.51];o.size=[s*f.width,s,s]}
 for(let p of having('voyage','at')){let a=p.at,v=p.voyage,m=p.motion?.move
 if(!m||v.mode!==3||v.seat||m.swims||v.hp<=0||mainCamera?.at.space!==a.space||hypot(a.x-mainCamera.at.x,a.z-mainCamera.at.z)>80){p.foliageWake=null;continue}
 let w=p.foliageWake;if(!w||w.space!==a.space||hypot(a.x-w.x,a.y-w.y,a.z-w.z)>8){p.foliageWake={x:a.x,y:a.y,z:a.z,space:a.space,next:0,end:0};continue}
 let speed=hypot(a.x-w.x,a.y-w.y,a.z-w.z)/dt;w.dx=(a.x-w.x)/dt;w.dz=(a.z-w.z)/dt;w.x=a.x;w.y=a.y;w.z=a.z
 if(speed>1&&(m.airborne||v.jet||v.hover||p.storm?.glide||p.gob?.glide||p.craft?.fly)){
 let tint=contact(p);if(tint){w.tint=tint;if(w.end<time.now-.02){for(let i=0;i<7;i++)peel(p,w);sound('cdn/sfx-reeds-rustling-mud-squelch.mp3',p,{gain:.13,rate:1.67})}w.end=time.now+1}}
 if(w.end>time.now&&time.now>=w.next){peel(p,w);w.next=time.now+.036+.056*(1-w.end+time.now)}
 }}
