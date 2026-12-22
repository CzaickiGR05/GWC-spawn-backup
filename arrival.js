import {sound} from './heroMix'
export const schema='bool'
export const local=true
export let surge=0
export function ignite(){surge=.001;sound('cdn/sfx-sci-fi-orchestral-metallic-portal-bass-impact-shimmering-glass-chime.mp3')}
let age=0,active=false,boom=false
export function step(dt){let show=false;for(let p of having('voyage','player'))if(p.player===me)show=p.voyage.mode===0||p.voyage.mode===7
 if(!show){active=false;age=surge=0;boom=false;return}
 age+=dt;if(surge>0)surge+=dt
 if(!active){active=true;spawn({arrival:true,voidwall:true,passable:true,at:[2,0,1000,0],size:[150,150,150],ends:time.now+2});for(let i=0;i<5;i++)spawn({arrival:true,passable:true,ends:time.now+2,at:[2,0,1000,0],rotation:[0,0,0],size:[12,12,12],armillary:{index:i}})}
 let blast=Math.max(0,age-4.3);if(blast>0&&!boom){boom=true;sound('cdn/sfx-glassy-sparkle-ethereal-sci-fi-surge-whoosh.mp3',null,{gain:.25})}
 for(let t of having('arrival','voidwall'))t.ends=time.now+.17;
 for(let t of having('arrival','armillary')){t.ends=time.now+.15;let a=t.armillary,i=a.index;a.age=age;a.warp=surge;a.burst=blast;if(i===4)continue;let f=age*.23+surge*3+Math.min(1,blast)*.56;t.rotation=[.3+Math.sin(f+i*1.71)*.88,Math.cos(f*.7+i*1.5)*1.06,i*1.06+f*(i%2?-1:1)]}
}
