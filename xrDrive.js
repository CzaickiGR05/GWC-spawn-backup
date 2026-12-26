import {sound} from './heroMix'
const hide='display:none',boxes=Array.from({length:5},(_,i)=>spawn({style:hide,text:'',...(i<2?{press:{}}:{})}))
let snow
export function step(dt){let p;for(let o of having('player','voyage'))if(o.player===me)p=o
 let t=p?.voyage.mode===3?p.voyage.seat:null,q=t?.xrState
 for(let b of boxes)b.style=hide
 if(!q){snow?.stop(.2);snow=null;return}
 let [l,k,h,d,n]=boxes,keys=p.xrKeys,pad=p.voyage.padCheck.label,touch=pointer.touch
 if(l.press.pressed||keys.lamp.pressed){q.lights=!q.lights;sound('cdn/sfx-short-motorized-headlight-door-servo-click.mp3',t)}
 if(!q.large&&(k.press.pressed||keys.top.pressed)){q.down=!q.down;sound('cdn/sfx-convertible-car-roof-latch-hydraulic-whirr-fold-clunk.mp3',t)}
 q.open=Math.min(1,Math.max(0,q.open+(q.lights?3:-3)*dt));q.fold=Math.min(1,Math.max(0,q.fold+(q.down||q.large?1:-1)*dt*(q.large?3:.67)))
 if(!snow)snow=sound('cdn/sfx-car-tires-crunching-packed-snow-loop.mp3',t,{loop:true,gain:0});snow.gain=t.snowXR?Math.min(.5,Math.abs(t.roadV||0)*.04):0
 let dialOffset=Math.round(Math.min(1.32,Math.max(.58,canvas.height/820,0),canvas.width/540)*213);let css='position:absolute;z-index:22;border-radius:11px;border:1px solid #a7c7de88;background:#091422eb;color:#ebfcff;font:bold 11px Arial;text-align:center;',right='right:calc(env(safe-area-inset-right) + '
 for(let [i,b] of boxes.slice(0,3).entries()){b.text=(touch?'':(pad?['▲','◀','L3']:['L','K','H'])[i]+'  ')+[q.lights?'LAMPS ON':'LAMPS',q.large?'TOP AUTO':q.down?'TOP ↓':'TOP ↑','HORN'][i];if(i<2||!touch)b.style=css+right+(10+i*82)+'px);top:calc(env(safe-area-inset-top) + 56px);width:79px;line-height:40px;'}
 d.style=css+right+dialOffset+`px);bottom:${touch&&canvas.height<461?87:14}px;width:72px;height:72px;border-radius:50%;border:4px ridge #ad9071;background:radial-gradient(#151515 56%,transparent 57%),repeating-conic-gradient(#ffd 0deg 2deg,#15181a 3deg 15deg);line-height:85px;font-size:9px;pointer-events:none`;d.text='RPM';n.style=css+right+`${dialOffset+35}px);bottom:${touch&&canvas.height<461?123:50}px;width:2px;height:25px;background:coral;transform-origin:bottom;transform:rotate(${Math.min(125,-100+((t.rpm||.83)-.83)*192)}deg);pointer-events:none;`
}
