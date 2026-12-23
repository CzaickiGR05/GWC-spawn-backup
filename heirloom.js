import {build,material} from 'lib/mesh'
import {sound} from 'lib/sound'
export {attributes} from 'lib/mesh'
export const schema='bool',local=true
export const shader=material({}, {},0,{fragment:`s.emissive+=.09*s.color;`})
export function mesh(m){build(m,g=>{
 const brass=[.78,.126,76],steel=[.84,.025,249]
 function rod(a,b,r,c,t=r){g.color(...c);g.cylinder(a,b,r,t,12)}
 g.metalness(.67);g.roughness(.26)
 g.color(...steel);g.hull([[-.34,-.037,0],[-.34,.037,0],[-.34,0,.014],[-.34,0,-.014],[.55,.022,0],[.55,-.022,0],[.55,0,.011],[.55,0,-.011],[.71,0,0]])
 rod([-.65,0,0],[-.33,0,0],.034,[.27,.042,49]);for(let i=0;i<10;i++)rod([-.64+i*.03,0,0],[-.634+i*.03,0,0],.035,brass)
 rod([-.35,-.155,0],[-.35,.155,0],.026,brass);for(let s of [-1,1])g.sphere([-.35,s*.155,0],.038,12);g.sphere([-.665,0,0],.057,12)
 g.tube([[-.37,-.12,0],[-.53,-.136,0],[-.64,-.085,0],[-.66,0,0]],.014,10)
})}
let blade,phase=0,t=0,inside=false,entered=false,delay=0,latch=false
export function mount(place){place(-1.62,2.34,-.31,{heirloom:true,rotation:[0,0,2.42]});blade=place(-1.62,2.34,-.41,{heirloom:true,rotation:[0,0,.72]});phase=t=delay=0;inside=entered=latch=false}
export function doorStep(a,door,dt){
 const x=Math.abs(a.x+840),z=a.z+16,here=x<5.8&&z> -8.9&&z<-.24&&a.y<7.85
 if(!inside&&here&&x<1&&z> -1.5){entered=true;delay=.66}
 inside=here
 if(!here){entered=false;latch=false}
 delay-=dt
 if(entered&&delay<=0&&z<-.88)latch=true
 if(latch&&!entered&&(z< -1.65||x>1.1||z>-.72))latch=false
 let open=x<2.6&&Math.abs(z)<3.4&&(!here||(!latch&&(entered||x<.9&&z> -1.65)))
 let angle=door.rotation.y+=(open?1.57-door.rotation.y:-door.rotation.y)*Math.min(1,dt*12)
 door.at.x=-840.61+.61*Math.cos(angle);door.at.z=-15.88-.61*Math.sin(angle)
 if(entered&&!open&&angle<.045){entered=false;sound('cdn/sfx-wood-front-door-shut-thump.mp3',door,{gain:.65});if(!phase){phase=1;t=0}}
 if(phase===1||phase===3){t+=dt
 let up=phase===3,u=Math.min(1,t/(up?.57:.54)),k=up?1-u*u*(3-2*u):u
 let b=up?0:Math.max(0,t-.54),bounce=.105*Math.abs(Math.sin(b*16))*Math.exp(-b*6)
 blade.at=[11,-841.62-.21*k,6.34-1.487*(up?k:k*k)+bounce,-16.41-.91*k-(up?.42*Math.sin(k*Math.PI):0)]
 blade.rotation=[1.57*k,.33*k,.72*(1-k)+bounce]
 if(!up&&t>=.54&&t-dt<.54)sound('cdn/sfx-sword-drops-metallic-clatter-on-wood.mp3',blade,{gain:.76})
 if(t>(up?.57:1.13)){phase=up?0:2;if(up)sound('cdn/sfx-metal-latch-click.mp3',blade,{gain:.6})}
 }
}
export function down(){return phase===2}
export function hang(){phase=3;t=0}
