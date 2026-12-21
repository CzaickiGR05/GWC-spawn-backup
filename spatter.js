import {profiles} from "./profiles"
import {worlds} from "./catalog"
function allowsBlood(x){if(x>950)return false;for(let p of having("voyage","player"))if(p.player===me)return p.voyage.inGame&&profiles[worlds[p.voyage.destination-1]?.profile]?.gore===true;return false}
import {build,material} from 'lib/mesh'
import {raycast} from 'lib/ray'
export {attributes} from 'lib/mesh'
export const schema={v:'vec3f',radius:'f32',start:'time',pool:'bool'},local=true,shader=material()
export function mesh(m){build(m,g=>{g.roughness(.36);let row
for(let j=0;j<=5;j++){let a=Math.PI*j/5,next=[];for(let i=0;i<16;i++){let u=i*Math.PI/8,r=Math.sin(a)*(.42+.066*Math.sin(7*u)+.03*Math.cos(3*u));next.push([r*Math.sin(u),.48*Math.cos(a),r*Math.cos(u)])}if(row)for(let i=0;i<16;i++){let n=(i+1)%16;g.quad(row[i],row[n],next[n],next[i])}row=next}})}
const stains=[]
// Body rays starting inside the victim give a zero-distance hit at chest height.
function transient(t){return !!(t.player||t.voyage||t.portraitBody||t.avatar||t.locals||t.spatter||t.fracture||t.fallen||t.motorArt!==undefined||t.coach!==undefined||t.tackle!==undefined||t.rolling!==undefined||t.physics?.body||t.water?.body)}
function mark(h,r,pool){if(!h||h.distance<.001||h.y< -1.35||h.ny<.75||h.thing&&transient(h.thing))return
 let n=h.ny,a=Math.atan2(h.nx,h.nz),q=Math.acos(Math.max(-1,Math.min(1,n)))
 let stain=spawn({spatter:{radius:r,start:time.now,pool},passable:true,at:[1,h.x+.009*h.nx,h.y+.009*n,h.z+.009*h.nz],rotation:[q,a,0],color:[.305,.122,22],size:[r*.72,.011,r],ends:time.now+38});stain.groundPin={support:h.thing,check:time.now+.37};stains.push(stain)
 if(stains.length>230){let old=stains.shift();if(old.at)destroy(old)}}
export function bleed(x,y,z,v,big=true){if(!allowsBlood(x))return;let R=Math.random
 if(big)mark(raycast([1,x,y,z],[0,-1,0],3,transient),.095,true)
 for(let i=0;i<(big?27:12);i++){let f=i%4?R()*3.3:-R()*1.85,r=.016+R()**3*.066
 spawn({spatter:{v:[v[0]*f+(R()-.5)*3,v[1]*f+R()*3-.83,v[2]*f+(R()-.5)*3]},passable:true,at:[1,x,y,z],rotation:[R()*3,0,R()*3],color:[.34+R()*.13,.16,23],size:[r,r*1.65,r],ends:time.now+1.24})}}
export function step(t,dt){if(!allowsBlood(t.at.x)){destroy(t);return}let b=t.spatter;if(b.radius){let pin=t.groundPin;if(!pin){destroy(t);return}
 if(time.now>=pin.check){pin.check=time.now+.4;let a=t.at,h=raycast([1,a.x,a.y+.072,a.z],[0,-1,0],.115,transient);if(!h||h.ny<.75||Math.abs(h.y-a.y)>.023){destroy(t);return}}
 if(b.pool){let r=.095+.61*(1-Math.exp(-.79*(time.now-b.start)));t.size=[r,.017,r*.77]}return}
 let a=t.at,v=b.v;v.y-=dt*10;let d=Math.hypot(v.x,v.y,v.z)||1,h=raycast(a,[v.x/d,v.y/d,v.z/d],d*dt+.003,transient)
 if(h){mark(h,t.size.x*1.73,false);destroy(t);return}a.x+=v.x*dt;a.y+=v.y*dt;a.z+=v.z*dt}
