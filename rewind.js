import {cast,worlds} from './catalog'
import {duration} from './lastShot'
import {smokedPanel} from './colliderUI'
import {sound} from './heroMix'
const quips=['That timeline was a rough draft.','Good news. Nobody saw that.','Let’s pretend that was a stunt double.','Somewhere, another you nailed it.','The universe would like a do-over.','That part’s getting cut from the trailer.','Plot armor needs a recharge.','We’ll edit that out.']
const box=(style,text='',children=[])=>spawn({style,text,children})
const abs='position:absolute;',hide='display:none;',cyan='#87ebff'
const id=box('white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#c7e6fa;letter-spacing:.12em;font:700 1em Arial;'),reason=box('color:#ff998e;font-weight:bold;letter-spacing:.12em;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;max-width:68%;'),quip=box('color:#f0f6ff;font:500 1.57em Arial;letter-spacing:0;'),count=box('font:700 1.15em monospace;color:'+cyan),meter=box(hide)
const title=box('','OUT OF SYNC')
const card=box('position:relative;width:43em;display:flex;flex-direction:column;align-items:center;text-align:center;gap:.67em;text-shadow:0 2px 10px #020812;','',[id,title,reason,box('position:relative;height:2px;width:17em;background:#97aecd40;','',[meter]),count])
const root=box(hide,'',[card])
quip.style=hide;quip.text="";let run=null,n=0
const clamp=x=>Math.max(0,Math.min(1,x))
export function step(dt){for(let p of having('player','voyage'))if(p.player===me){let v=p.voyage
 if(!v.inGame||v.hp>0||v.mode!==3||p.crossing){if(run){root.style=hide;run=null}return}
 if(!run){let mission=!!p.inquiry
 run={elapsed:0,total:mission?2.2:p.finalShot?.seconds??duration(),mission}
 id.text=((cast[v.hero]?.name||me.name)+'   /   '+(worlds[v.destination-1]?.name||'GWC')).toUpperCase()
 reason.text=(p.reason||'KNOCKED OUT').toUpperCase()
 quip.style=hide
 sound('cdn/sfx-mechanical-powered-armor-dying-power-down-single.mp3',null,{gain:.23,rate:1.34})}
 if(!run.mission&&!p.finalShot&&mainCamera?.at?.space===p.at.space){
  let c=mainCamera,drift=Math.min(1,run.elapsed/run.total);drift=drift*drift*(3-2*drift)
  if(!run.view)run.view=[c.at.x,c.at.y,c.at.z,c.rotation.x,c.rotation.y,c.camera]
  let [x,y,z,k,a,lens]=run.view
  c.at=[p.at.space,x,y+.55*drift,z];c.rotation=[k-.15*drift,a,.018*Math.sin(Math.PI*drift)];c.camera=lens-.076*drift
 }
 let r=run,t=r.elapsed+=dt,u=clamp(t/r.total),left=Math.max(0,r.total-t)
 if(u===1&&r.mission){root.style=hide;return}
 if(!r.ping&&left<.54&&!r.mission){r.ping=true;sound('cdn/sfx-brief-crystalline-reversed-cymbal-silver-warning-ping.mp3',null,{gain:.41})}
 const [x,y,w,h]=canvas.safeArea,px=Math.min(w/44,h/29,17),enter=1-(1-clamp((t-.04)/.4))**3,exit=clamp(1-left/.32)**2
 root.style=abs+`inset:0;pointer-events:none;z-index:510;display:flex;align-items:flex-start;justify-content:center;font:${px}px Arial;padding-top:${y+h*.74-px*5+(1-enter)*19+exit*10}px;opacity:${enter*(1-exit)};background:radial-gradient(ellipse at 50% 36%,transparent 21%,#02091aab 94%),linear-gradient(transparent 40%,#040a19ed 93%);`
 title.style=`font:900 3.55em/1 Arial;letter-spacing:${.02+.12*(1-enter)+.038*u}em;color:#f4fbff;transform:scale(${.97+.03*enter});`
 count.text=r.mission?'CASE FAILED':'RESYNCING'
 meter.style=abs+`bottom:0;left:${50*u}%;height:2px;width:${100*(1-u)}%;background:linear-gradient(90deg,#7ab9ff,#fff,#7ab9ff);box-shadow:0 0 1em #83cdff;`
}}
