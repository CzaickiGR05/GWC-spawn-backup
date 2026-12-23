import {raycast} from 'lib/ray'
import {byId} from './fleet'
import {sound} from './heroMix'
// Gameplay mass estimates by cast slot. Road springs and displacement are separate from tire travel.
const mass=[82,94,34,76,202,179,88,109,94,87,121,1320,635,290,58,132,265,132]
const sat=x=>Math.max(-1,Math.min(1,x))
function spring(t){return t.suspensionVU??={y:0,x:0,z:0,vy:0,vx:0,vz:0,kg:0}}
export function kickVU(t,u,v,n){if(!t?.at||t.ruined)return
 let f=byId.get(t.motorArt);if(!f)return
 let b=spring(t),k=Math.min(2.8,n*.018)*(f.sea?.22:f.w<.6?1.6:t.motorArt===30?.67:1)
 b.vy-=k*.42;b.vx-=k*sat(v/f.l)*.82;b.vz+=k*sat(u/f.w)
}
// Strip the previous additive offsets before normal handling, buoyancy or wreck recoil.
export function step(dt){if(!dt)return
 for(let t of having('motorArt','at')){let b=t.suspensionVU;if(!b?.applied||!t.coast&&!t.traffic&&!t.wreck&&!t.fuse&&!t.visit&&!(time.now-(t.recent??-1)<.12)&&![...having("voyage")].some(p=>p.voyage.seat===t))continue
 t.at.y-=b.y;t.rotation.x-=b.x;t.rotation.z-=b.z;b.applied=false}
}
export function suspension(t,dt){if(!dt||t.kick)return
 let f=byId.get(t.motorArt);if(!f)return
 let kg=0,x=0,z=0,c=Math.cos(t.rotation.y),s=Math.sin(t.rotation.y)
 for(let p of having('player','voyage','at')){
 let a=p.at,m=p.motion?.move;if(p.voyage.seat||!m)continue
 let u,v
 if(p.deck?.boat===t){u=p.deck.x;v=p.deck.z}
 else{if(a.space!==t.at.space||a.parent||m.swims||m.vy>.2||m.vy< -2)continue
 let dx=a.x-t.at.x,dz=a.z-t.at.z;u=dx*c-dz*s;v=dz*c+dx*s
 if(Math.abs(u)>f.w+.28||Math.abs(v)>f.l+.28)continue
 let foot=a.y-p.size.y*.5;if(foot<t.at.y+.12)continue
 let h=raycast([a.space,a.x,foot+.26,a.z],[0,-1,0],.48,p)?.thing
 if(h!==t&&h?.at?.parent!==t)continue}
 let w=mass[p.voyage.hero]||80;kg+=w;x+=w*sat(u/f.w);z+=w*sat(v/f.l)
 }
 if(!kg&&!t.suspensionVU)return
 let b=spring(t);if(b.applied){t.at.y-=b.y;t.rotation.x-=b.x;t.rotation.z-=b.z;b.applied=false}
 let bike=f.w<.6,limit=f.sea?.29:bike?.088:.165,rate=f.sea?.00012:bike?.00061:t.motorArt===30?.00021:.00032
 if(kg&&!b.kg){b.vy-=Math.min(2,kg*.006)*(f.sea?.35:1);if(!f.sea)sound('cdn/sfx-heavy-dull-vehicle-body-collision.mp3',t,{gain:Math.min(.65,kg*.0014),rate:kg>250?.72:1.22})}
 b.kg=kg;let depth=limit*Math.tanh(kg*rate/limit),omega=f.sea?5:13
 function axis(key,v,target,max){let q=b[key],w=b[v];for(let l=dt;l>0;l-=.009){let d=Math.min(l,.009);w+=d*((target-q)*omega*omega-omega*1.15*w);q+=w*d;if(Math.abs(q)>max){q=sat(q/max)*max;w*=.2}}b[key]=q;b[v]=w}
 axis('y','vy',-depth,limit*1.28);axis('x','vx',depth*z/Math.max(1,kg)/f.l,.135);axis('z','vz',-depth*x/Math.max(1,kg)/f.w,.19)
 if(!kg&&Math.abs(b.y)+Math.abs(b.x)+Math.abs(b.z)+Math.abs(b.vy)+Math.abs(b.vx)+Math.abs(b.vz)<.0005){t.suspensionVU=null;return}
 t.at.y+=b.y;t.rotation.x+=b.x;t.rotation.z+=b.z;b.applied=true
}
