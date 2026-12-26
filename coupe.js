import {cueGlass} from './interactGlass'
import {layout,ease} from './coachwork'
import {sound} from 'lib/sound'
import {submit} from './principal'
import {cast} from './catalog'
export const schema={start:'time',hero:'bool',door:'f32',wheel:'f32'}
export function phase(t){let j=t.coupe;if(!j||!j.start)return 0;let q=Math.max(0,Math.min(1.8,time.now-j.start));return j.hero?q:1.8-q}
export function sport(t){return ease(phase(t)/.65)}
const toggle=spawn({press:{},style:'display:none'})
export function pilot(p,t){let j=t?.coupe;if(!j||p.voyage.mode!==3||p.exiting||p.climb<1){toggle.style='display:none';return}
 let age=j.start?time.now-j.start:99
 toggle.style='position:absolute;left:50%;bottom:16%;transform:translateX(-50%);background:#071527dc;border:1px solid #87deff77;border-radius:9px;padding:10px 15px;color:#caf5ff;font:700 12px Arial;letter-spacing:1.1px;white-space:pre;'
 toggle.style=cueGlass+(pointer.touch?'top:calc(env(safe-area-inset-top) + 72px);':'bottom:14%;')
 toggle.text=(pointer.touch?'':p.voyage.padCheck.label?'○   ':'SHIFT   ')+(age<1.8?(j.hero?'DEPLOYING':'RETRACTING'):j.hero?'CIVILIAN MODE':'HERO MODE')
 if(age>=2.2&&(p.voyage.spDodge.pressed||toggle.press.pressed)){j.start=time.now;j.hero=!j.hero;age=0;t.latch=0;haptic('soft');sound('cdn/sfx-pneumatic-pressure-release-hiss.mp3',t);sound('cdn/sfx-robotic-servo-hydraulic-car-roof-sliding-mechanism.mp3',t);if(p.voyage.hero===24)submit(p,24,'ride',50,cast[24].dialogue.vuReactions[j.hero?'heroMode':'civilianMode'])}
 if(age<2.2&&age>[.43,1.2,1.78][t.latch]){t.latch++;haptic(t.latch===3?'heavy':'soft');sound('cdn/sfx-heavy-old-car-door-latch-clunk.mp3',t,{rate:1.35-t.latch*.19});if(t.latch===3){spawn({at:[t,0,.3,2.4],'fx/emit':{mist:.6,out:1.5,lasts:.25},passable:true,ends:time.now+.19});if(j.hero)page.moment('The Incredibile goes undercover to hero',4,3)}}}
export function axles(t){let a=ease(phase(t)/.81),x=.85+.12*a,z=-1.34-.49*a;return [[-x,z],[x,z],[-x,1.47],[x,1.47]]}
export function panels(t,h){let j=t.coupe,q=phase(t),n=4,A=axles(t),r=t.rims
 for(let i=0;i<4;i++)if(!r[i]?.at)r[i]=spawn({rolling:69,at:[t,0,0,0],rotation:[0,0,0],passable:true})
 for(let i=0;i<4;i++){let [x,z]=A[i];r[i].at=[t,x,.37+Math.max(-.14,Math.min(.14,h[i]-t.at.y+z*Math.sin(t.rotation.x)-x*Math.sin(t.rotation.z))),z];r[i].rotation=[t.spin*1.12,i<2?-(j?.wheel||0)*.42:0,0]}
 layout(q,(k,x,y,z,w=1,l=1,d=1,a=0,b=0,c=0)=>{if(!r[n]?.at)r[n]=null;let o=r[n++]??=spawn({rolling:k,passable:true,at:[t,x,y,z],rotation:[a,b,c]});o.rolling=k;o.passable=!!(j?.door>.01)||k===58||k===66||k===73||k===68||k===74;o.at=[t,x,y,z];o.rotation=[a,b,c];o.size=[w,l,d];if((k===53||k===54)&&!o.pane)o.pane=spawn({coupeGlass:k,at:[o,0,0,0],passable:true});if(o.pane){o.pane.coupeGlass=k;o.pane.size=[w,l,d]}},j?.door||0,j?.wheel||0)}
