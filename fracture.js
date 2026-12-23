import {earnUM,objectHit} from './umRate'
import {raycast} from 'lib/ray'
import {drop} from './gannoid'
import {shockWind} from './breeze'
import {alarm} from './reactions'
import {sound} from './heroMix'
import {crater} from './sandbank'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=material()
export function mesh(m){build(m,g=>{let a=[[-.5,-.48,-.46],[.49,-.43,-.46],[.4,-.5,.5],[-.5,-.4,.45]],b=a.map(([x,y,z])=>[x*.83,.5-.16*x,z*.92]);g.quad(...a);g.quad(...b);for(let i=0;i<4;i++)g.quad(a[i],a[(i+1)%4],b[(i+1)%4],b[i])})}
const strength={1:120,2:37,3:15,4:15,5:15,6:145,10:96,13:28,14:75,15:33,16:25,18:10,19:10,20:10,21:116,22:116,23:116,27:24,28:105,29:21,30:32,31:32,32:32,33:36}
export function breakable(t){return t?.fallen?0:strength[t?.cape]|| (t?.strand>=6?92:t?.strand>=3?148:0)}
export function smash(t,n,x,z,credit=true){let hp=breakable(t);if(!hp||t.broken||!(n>0))return false;if(credit)objectHit(t,n);t.stress=(t.stress||0)+n;if(t.stress<hp)return false
 let b=t.at,k=t.cape,metal=k===14||k>=29&&k<=32,tree=k>=21&&k<=23||t.strand>=6||k===28||k===10,rock=t.strand>=3&&!tree,cloth=k>=2&&k<=5,wood=[.53,.078,61],h=tree?6:cloth?2.1:k===6?3.6:1.1,d=Math.hypot(x,z)||1;t.broken=true;drop([1,b.x,b.y+.65,b.z],hp>90?5:2)
 sound(metal?'cdn/sfx-heavy-dull-vehicle-body-collision.mp3':'cdn/sfx-dry-wood-cracking-splintering-break.mp3',[1,b.x,b.y+.6,b.z],{gain:.55})
 let energy=Math.min(13,Math.sqrt(n)*.85),u=x/d,v=z/d
 if(!rock&&k!==16&&k!==33){let pole=k===28||k===10,heavy=tree||k===6||k===1,mass=pole?165:heavy?94:cloth?9:metal?16:24,impulse=energy*Math.min(1.45,Math.sqrt(15/mass)),q=t.size.x
 let o=spawn({harbor:true,[k===undefined?'strand':'cape']:k===undefined?t.strand:k,passable:false,at:[1,b.x,b.y+(pole?1.04:tree?.86*q:cloth?.4:.18),b.z],rotation:[.065*v,t.rotation.y,-.065*u],size:[q,t.size.y,t.size.z],ends:time.now+11});o.fallen=true;launch(o,u*impulse,.26*impulse,v*impulse,v*(heavy?1.8:3.1),.3,-u*(heavy?1.8:3.1),.06,metal,heavy?1:.6,true)}
 scatter(b.x,b.y,b.z,u,v,energy,rock,k===16||k===33?13:heavyCount(tree,cloth),t.rotation.y,k===16||k===33)
 destroy(t);return true}
export function demolition(x,y,z){shockWind(x,y,z);alarm(x,z,true);crater(x,y,z);let count=0;for(let type of ['cape','strand'])for(let t of near([1,x,y,z],6,type)){let dx=t.at.x-x,dz=t.at.z-z;if(smash(t,180-28*Math.hypot(dx,dz),dx,dz,false)&&++count>=14)return}}
export function plow(t,v){if(Math.abs(v)<2.5)return;let a=t.rotation.y,s=Math.sin(a),c=Math.cos(a);for(let type of ['cape','strand'])for(let o of near(t,5,type)){if(!breakable(o))continue;let x=o.at.x-t.at.x,z=o.at.z-t.at.z;if(Math.abs(x*c-z*s)>(o.cape===16||o.cape===33?2.5:1.35)||Math.abs(x*s+z*c)>2.68||Math.abs(o.at.y-t.at.y)>2)continue;if(time.now<(o.struck||0))continue;o.struck=time.now+.6;if(smash(o,v*v*1.06,x,z,false)){t.shock=.6;t.sink=.71}}}

function heavyCount(tree,cloth){return tree?6:cloth?2:4}
export function scatter(x,y,z,u,v,e,stone=false,count=8,yaw=0,fence=false){for(let i=0;i<count;i++){
 let r=Math.random(),a=i*2.4,w=stone?.21+r*.26:fence?.13:.056+r*.08,h=stone?w*1.19:fence?1.06:.22+.42*r,d=stone?w*.89:fence?.069:.059,mass=w*h*d*(stone?2350:490),f=e*Math.min(.66,.64/Math.sqrt(mass)),o=fence?(i-6)*.31:0
 let spread=f*(.63+.61*Math.random()),spin=4+Math.random()*9,dx=Math.sin(a),dz=Math.cos(a)
 let chip=spawn({harbor:true,fracture:true,passable:true,at:[1,x+o*Math.cos(yaw)+.24*dx,y+.31+(fence?0:r*.49),z-o*Math.sin(yaw)+.24*dz],size:[w,h,d],rotation:[r*.2,yaw,fence?0:a],color:stone?[.42+.21*r,.017,253]:[.48+.17*r,.073,61],ends:time.now+6+r*3})
 launch(chip,f*.36*u+spread*dx,f*(.47+.91*Math.random()),f*.36*v+spread*dz,spin*(.5+dz),spin*dx,spin*(r-.5),d*.5,stone,h,false)
}}
function launch(t,x,y,z,i,j,k,pad,sinks,length,large){t.passable=true;t.shard={x,y,z,i,j,k,pad,sinks,length,large,age:0,hits:0,scale:[t.size.x,t.size.y,t.size.z]}}
function skip(t){return !!(t.player||t.fracture||t.fallen||t.portraitBody||t.locals||t.tackle===2)}
function fly(t,dt){let f=t.shard;if(!f)return
 let b=t.at,r=t.rotation,ttl=t.ends-time.now
 if(ttl<.56){let s=Math.max(.001,ttl/.56);t.size=[f.scale[0]*s,f.scale[1]*s,f.scale[2]*s]}
 if(f.rest)return
 f.age+=dt
 let x=f.x*dt,z=f.z*dt,d=Math.hypot(x,z)
 if(d>.001){let wall=raycast([1,b.x,b.y,b.z],[x,0,z],d+.04,skip);if(wall&&Math.abs(wall.ny)<.55){let dot=f.x*wall.nx+f.z*wall.nz;if(dot<0){f.x-=1.32*dot*wall.nx;f.z-=1.32*dot*wall.nz;x=z=0}}}
 b.x+=x;b.z+=z;f.y-=9.81*dt;b.y+=f.y*dt
 let m=raycast([1,b.x,b.y+.45+Math.abs(f.y*dt),b.z],[0,-1,0],2.5,skip),sea=!f.sinks&&(!m||m.y< -1.35),floor=sea?-1.35+.045*Math.sin(f.age*3+b.x):m?.y??-100
 let drag=Math.exp(-dt*.32);f.x*=drag;f.z*=drag
 if(f.large){let u=Math.min(1,f.age*(1.1+.3*f.length)),a=u*u*(3-2*u)*1.55,mag=Math.hypot(f.i,f.k)||1;r.x=f.i/mag*a;r.z=f.k/mag*a;r.y+=dt*f.j*(1-u)}else{r.x+=dt*f.i;r.y+=dt*f.j;r.z+=dt*f.k}
 let h=f.pad+(f.large?0:Math.abs(Math.cos(r.x)*Math.cos(r.z))*f.length*.42)
 if(b.y<=floor+h&&f.y<0){b.y=floor+h;let speed=-f.y;f.y=speed*(sea?.05:f.sinks?.16:.28);f.hits++
 if(speed>2.5&&f.hits===1&&(f.large||time.now-lastTap>.13)){lastTap=time.now;sound(sea?'cdn/sfx-huge-ocean-splash.mp3':f.sinks?'cdn/sfx-heavy-dull-vehicle-body-collision.mp3':'cdn/sfx-single-heavy-boot-on-hollow-dock-plank.mp3',[1,b.x,b.y,b.z],{gain:f.large?.32:.14,rate:1.1+.36*Math.random()})}
 let friction=speed>1?.65:Math.exp(-dt*7);f.x*=friction;f.z*=friction;f.i*=.57;f.k*=.57;f.j*=.68
 if(speed<1&&!f.large){r.x+=(Math.PI*(Math.round(r.x/Math.PI-.5)+.5)-r.x)*(1-Math.exp(-dt*19));r.z*=Math.exp(-dt*16);b.y=floor+f.pad}
 if(!sea&&f.age>1.3&&speed<.22&&Math.hypot(f.x,f.z)<.04)f.rest=true
 }}
let lastTap=-2
export function step(dt){for(let t of having('fracture')){if(!t.shard)destroy(t);else fly(t,dt)}for(let key of ['cape','strand'])for(let t of having(key))if(t.fallen){if(!t.shard)destroy(t);else fly(t,dt)}}
