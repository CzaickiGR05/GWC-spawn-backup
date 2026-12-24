import {cast,worlds} from './catalog'
import {duration} from './lastShot'
import {smokedPanel} from './colliderUI'
import {sound} from './heroMix'
const quips=['That timeline was a rough draft.','Good news. Nobody saw that.','Let’s pretend that was a stunt double.','Somewhere, another you nailed it.','The universe would like a do-over.','That part’s getting cut from the trailer.','Plot armor needs a recharge.','We’ll edit that out.']
const box=(style,text='',children=[])=>spawn({style,text,children})
const abs='position:absolute;',hide='display:none;',cyan='#87ebff'
const id=box('white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#c7e6fa;letter-spacing:.12em;font:700 1em Arial;'),reason=box('color:#ff998e;font-weight:bold;letter-spacing:.12em;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;max-width:68%;'),quip=box('color:#f0f6ff;font:500 1.57em Arial;letter-spacing:0;'),count=box('font:700 1.15em monospace;color:'+cyan),meter=box(hide)
const orbit=box(hide),eyes=[-1,1].map(s=>box(abs+`top:39%;left:${s<0?30:54}%;width:16%;height:16%;background:linear-gradient(45deg,transparent 40%,#061129 40% 60%,transparent 60%),linear-gradient(-45deg,transparent 40%,#061129 40% 60%,transparent 60%);`))
const skull=box(abs+'left:25%;top:23%;width:50%;height:52%;background:linear-gradient(145deg,white,#8edcff 66%,#9e90ed);border-radius:46% 46% 33% 33%;clip-path:polygon(0 0,100% 0,100% 70%,80% 77%,80% 100%,64% 100%,64% 86%,57% 86%,57% 100%,43% 100%,43% 86%,36% 86%,36% 100%,20% 100%,20% 77%,0 70%);')
const badge=box('position:relative;width:9em;height:9em;flex:none;border:1px solid #a0dcff4f;border-radius:50%;background:radial-gradient(#31578c88,transparent 70%);','',[orbit,box(abs+'inset:4%;border-radius:50%;background:#101d32;'),skull,...eyes])
const card=box(smokedPanel+'position:relative;width:46em;display:flex;align-items:center;gap:1.75em;padding:1.8em 2em 2.2em;overflow:hidden;','',[badge,box('min-width:0;flex:1;display:flex;flex-direction:column;gap:.6em;','',[id,box('font:italic 1000 4.05em/.99 Arial;letter-spacing:-.045em;white-space:nowrap;color:#effaff;text-shadow:0 .045em #568caf,0 0 .5em #93dcff44;','OUT OF SYNC'),quip,box('display:flex;justify-content:space-between;align-items:center;margin-top:.65em;','',[reason,count])]),meter])
const root=box(hide,'',[card])
let run=null,n=0
const clamp=x=>Math.max(0,Math.min(1,x))
export function step(dt){for(let p of having('player','voyage'))if(p.player===me){let v=p.voyage
 if(!v.inGame||v.hp>0||v.mode!==3||p.crossing){if(run){root.style=hide;run=null}return}
 if(!run){let mission=!!p.inquiry
 run={elapsed:0,total:mission?2.2:p.finalShot?.seconds??duration(),mission}
 id.text=((cast[v.hero]?.name||me.name)+'   /   '+(worlds[v.destination-1]?.name||'GWC')).toUpperCase()
 reason.text=(p.reason||'KNOCKED OUT').toUpperCase()
 quip.text=quips[n++%quips.length]
 sound('cdn/sfx-mechanical-powered-armor-dying-power-down-single.mp3',null,{gain:.23,rate:1.34})}
 let r=run,t=r.elapsed+=dt,u=clamp(t/r.total),left=Math.max(0,r.total-t)
 if(u===1&&r.mission){root.style=hide;return}
 if(!r.ping&&left<.54&&!r.mission){r.ping=true;sound('cdn/sfx-brief-crystalline-reversed-cymbal-silver-warning-ping.mp3',null,{gain:.41})}
 const [x,y,w,h]=canvas.safeArea,px=Math.min(w/49,h/33,17),enter=1-(1-clamp(t/.32))**3,exit=clamp(1-left/.21)**2
 root.style=abs+`inset:0;pointer-events:none;z-index:510;display:flex;align-items:flex-start;justify-content:center;font:${px}px Arial;padding-top:${y+h*.69-px*7+(1-enter-exit)*30}px;opacity:${enter*(1-exit)};background:radial-gradient(ellipse at 50% 38%,transparent 12%,#02091a99 86%),linear-gradient(transparent 38%,#070e22bf);`
 count.text=r.mission?'CASE FAILED':'◀◀  '+left.toFixed(1)+' s'
 orbit.style=abs+`inset:-2%;border-radius:50%;background:conic-gradient(#ad99ff,${cyan} ${360*(1-u)}deg,transparent 0);transform:rotate(${-360*u}deg);`
 meter.style=abs+`bottom:0;left:0;height:.27em;width:${100*(1-u)}%;background:linear-gradient(90deg,#ac86ff,#82efff);box-shadow:0 0 1em #83cdff;`
}}
