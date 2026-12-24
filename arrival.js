import {sound} from './heroMix'
export const schema='bool',local=true
export let surge=0
export function ignite(){surge=.001;sound('cdn/sfx-sci-fi-orchestral-metallic-portal-bass-impact-shimmering-glass-chime.mp3')}
let age=0,x=0,y=0
const ease=u=>{u=Math.min(1,Math.max(0,u));return u*u*(3-2*u)}
export function passage(c){let a=1-ease(surge/.42),d=11.4*Math.max(1,1.52*canvas.height/canvas.width),pan=x*.115*a,tilt=y*.085*a
 c.camera=.95;c.at=[2,d*Math.sin(pan),1000+d*Math.sin(tilt),d*Math.cos(pan)-(d+12)*ease((surge-.34)/.99)];c.rotation=[-tilt,pan,0]}
export function step(dt){let p;for(let o of having('voyage','player'))if(o.player===me)p=o
 if(!p||!(p.voyage.mode===0||p.voyage.mode===7||surge>0&&surge<1.95&&p.voyage.mode===2)){age=surge=0;return}
 const m=p.walk.move,k=1-Math.exp(-dt*5),mouse=!pointer.touch||pointer.down
 x+=k*((m.right||(mouse?pointer.x*2/canvas.width-1:0))-x);y+=k*((m.forward||(mouse?1-pointer.y*2/canvas.height:0))-y)
 let present=false;for(let o of having('arrival','singularity')){present=true;break}
 if(!age||!present){let base={arrival:true,passable:true,at:[2,0,1000,0],size:[12,12,12],ends:time.now+.3};spawn({...base,voidwall:true});spawn({...base,singularity:true});for(let i=0;i<4;i++)spawn({...base,rotation:[0,0,0],armillary:{index:i}})}
 age+=dt;if(surge)surge+=dt
 let seen=new Set();for(let t of having('arrival')){let key=t.armillary?.index??(t.voidwall?'void':'logo');if(seen.has(key)||key===4){destroy(t);continue}seen.add(key);t.ends=time.now+.16;let a=t.armillary;if(!a)continue;let i=a.index;a.age=age;a.warp=surge;a.burst=age%8;if(i>=3)continue
 let f=age*(i===1?-.33:.24),u=1-ease(surge/.44);t.rotation=[u*(.4*Math.sin(f+i)+[.46,-.68,.74][i]),u*(.48*Math.cos(f+i)+[.18,-.47,.55][i]),i*1.16+f+surge*surge*2]}
}
