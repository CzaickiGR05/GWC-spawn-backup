import {drop} from './gannoid'
import {shockWind} from './breeze'
import {alarm} from './reactions'
import {sound} from 'lib/sound'
import {crater} from './sandbank'
import {build,material} from 'lib/mesh'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true,shader=material()
export function mesh(m){build(m,g=>{let a=[[-.5,-.48,-.46],[.49,-.43,-.46],[.4,-.5,.5],[-.5,-.4,.45]],b=a.map(([x,y,z])=>[x*.83,.5-.16*x,z*.92]);g.quad(...a);g.quad(...b);for(let i=0;i<4;i++)g.quad(a[i],a[(i+1)%4],b[(i+1)%4],b[i])})}
const strength={1:120,2:37,3:15,4:15,5:15,6:145,10:96,13:28,14:75,15:33,16:25,18:10,19:10,20:10,21:116,22:116,23:116,27:24,28:105,29:21,30:32,31:32,32:32,33:36}
export function breakable(t){return t?.fallen?0:strength[t?.cape]|| (t?.strand>=6?92:t?.strand>=3?148:0)}
export function smash(t,n,x,z){let hp=breakable(t);if(!hp||t.broken)return false;t.stress=(t.stress||0)+n;if(t.stress<hp)return false
 let b=t.at,k=t.cape,metal=k===14||k>=29&&k<=32,tree=k>=21&&k<=23||t.strand>=6||k===28||k===10,rock=t.strand>=3&&!tree,cloth=k>=2&&k<=5,wood=[.53,.078,61],h=tree?6:cloth?2.1:k===6?3.6:1.1,d=Math.hypot(x,z)||1;t.broken=true;drop([1,b.x,b.y+.65,b.z],hp>90?5:2)
 sound(metal?'cdn/sfx-heavy-dull-vehicle-body-collision.mp3':'cdn/sfx-dry-wood-cracking-splintering-break.mp3',[1,b.x,b.y+.6,b.z],{gain:.55})
 let energy=Math.min(13,Math.sqrt(n)*.85),u=x/d,v=z/d
 if(!rock&&k!==16&&k!==33){let pole=k===28||k===10,heavy=tree||k===6||k===1,mass=pole?165:heavy?94:cloth?9:metal?16:24,impulse=energy*Math.min(1.45,Math.sqrt(15/mass)),q=t.size.x
 let o=spawn({harbor:true,[k===undefined?'strand':'cape']:k===undefined?t.strand:k,passable:false,at:[1,b.x,b.y+(pole?1.04:tree?.86*q:cloth?.4:.18),b.z],rotation:[.065*v,t.rotation.y,-.065*u],size:[q,t.size.y,t.size.z],velocity:[u*impulse,.18*impulse,v*impulse],'physics/body':{mass,parts:heavy?10:6,friction:metal?.47:.75,restitution:metal?.18:.074,angularDamping:cloth?.88:.26,layer:23,mask:2147483647,afloat:!metal},'physics/awake':{angularVelocity:[v*(heavy?1.15:2.6),.23,-u*(heavy?1.15:2.6)]},ends:time.now+24});o.fallen=true}
 scatter(b.x,b.y,b.z,u,v,energy,rock,k===16||k===33?13:heavyCount(tree,cloth),t.rotation.y,k===16||k===33)
 destroy(t);return true}
export function demolition(x,y,z){shockWind(x,y,z);alarm(x,z,true);crater(x,y,z);let count=0;for(let type of ['cape','strand'])for(let t of near([1,x,y,z],6,type)){let dx=t.at.x-x,dz=t.at.z-z;if(smash(t,180-28*Math.hypot(dx,dz),dx,dz)&&++count>=14)return}}
export function plow(t,v){if(Math.abs(v)<2.5)return;let a=t.rotation.y,s=Math.sin(a),c=Math.cos(a);for(let type of ['cape','strand'])for(let o of near(t,5,type)){if(!breakable(o))continue;let x=o.at.x-t.at.x,z=o.at.z-t.at.z;if(Math.abs(x*c-z*s)>(o.cape===16||o.cape===33?2.5:1.35)||Math.abs(x*s+z*c)>2.68||Math.abs(o.at.y-t.at.y)>2)continue;if(time.now<(o.struck||0))continue;o.struck=time.now+.6;if(smash(o,v*v*1.06,x,z)){t.shock=.6;t.sink=.71}}}

function heavyCount(tree,cloth){return tree?6:cloth?2:4}
export function scatter(x,y,z,u,v,e,stone=false,count=8,yaw=0,fence=false){for(let i=0;i<count;i++){
 let r=Math.random(),a=i*2.4,w=stone?.21+r*.26:fence?.13:.056+r*.08,h=stone?w*1.19:fence?1.06:.22+.42*r,d=stone?w*.89:fence?.069:.059,mass=w*h*d*(stone?2350:490),f=e*Math.min(.66,.64/Math.sqrt(mass)),o=fence?(i-6)*.31:0
 spawn({harbor:true,fracture:true,passable:false,at:[1,x+o*Math.cos(yaw)+.2*Math.sin(a),y+.61+(fence?0:r*.64),z-o*Math.sin(yaw)+.2*Math.cos(a)],size:[w,h,d],rotation:[r*.2,yaw,fence?0:a],velocity:[f*(u+Math.sin(a)*.51),f*(.22+r*.52),f*(v+Math.cos(a)*.51)],color:stone?[.42+.21*r,.017,253]:[.48+.17*r,.073,61],'physics/body':{shape:'box',mass,friction:stone?.86:.61,restitution:stone?.095:.21,angularDamping:.41,layer:24,mask:2130706431,afloat:!stone},'physics/awake':{angularVelocity:[f*v,2*r,-f*u]},ends:time.now+10+r*6})}}
