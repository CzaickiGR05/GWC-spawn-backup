import {cueGlass} from './interactGlass'
import {sound} from 'lib/sound'
import {submit} from './principal'
import {cast} from './catalog'
export const schema={gap:'f32',split:'bool',bar:'f32',foot:'f32',mount:'f32'}
const tag=spawn({style:'display:none',press:{}}),icon=spawn({}),note=spawn({});tag.children=[icon,note]
export function unfold(p,t,dt){let v=p.voyage,j=t?.modular,ok=j&&v.hero===25&&v.mode===3&&!p.exiting&&p.climb>=1
 tag.style=ok?cueGlass+'bottom:14%;display:flex;align-items:center;gap:9px;':'display:none';if(!j)return
 let pad=v.padCheck.label;icon.style=pointer.touch?'display:none':pad?'width:16px;height:16px;border-radius:50%;border:2px solid #ff8890':'padding:3px;border:1px solid;border-radius:4px';icon.text=pad?'':'SHIFT';note.text=j.split?'LOCK CHASSIS':'SPLIT CHASSIS'
 if(ok&&(v.spDodge.pressed||tag.press.pressed)){j.split=!j.split;sound('cdn/sfx-pneumatic-pressure-release-hiss.mp3',t);submit(p,25,'ride',80,cast[25].dialogue.vuReactions[j.split?'uncouple':'recouple'])}
 if(v.hero!==25||p.exiting)j.split=false
 let g=j.gap;j.gap=Math.min(1,Math.max(0,g+(j.split?1:-1)*dt*1.48));if(g&&!j.gap)sound('cdn/sfx-heavy-mechanical-gear-shift-thunk.mp3',t)
 j.mount=p.climb??1;j.foot+=(Math.max(0,1-Math.abs(t.roadV||0)*.72)-j.foot)*Math.min(1,dt*8);j.bar=-(t.turnInput||0)*.43/(1+.005*(t.roadV||0)**2)
}
export function gap(t){let q=t.modular?.gap||0;return .37*q*q*(3-2*q)}
export function cycleSeat(p,t){let f=p.climb??1;p.rotation.y=0;return [t,-.66*(1-f),1.01+.26*Math.sin(f*Math.PI),.228+gap(t)*.52]}
export function assemble(t,h){for(let part of t.rims)if(part.passable!==t.passable)part.passable=t.passable;let g=gap(t),r=t.rims,a=t.modular?.bar||0;t.barYaw=a
 for(let i of [0,1]){let s=i?1:-1,z=s*(.77+g),dy=Math.max(-.13,Math.min(.13,(h[i*2]+h[i*2+1])/2-t.at.y+z*Math.sin(t.rotation.x))),w=r[4+i];r[i].at=[t,0,0,s*g];r[i+2].at=[t,0,i?dy:0,s*g];w.at=[t,0,.397+dy,z];w.rotation=[t.spin*1.048,i?0:a,0];if(!i){r[2].rotation.y=a;r[2].at=[t,.77*Math.sin(a),dy*.47,-g-.77*(1-Math.cos(a))]}}
}
