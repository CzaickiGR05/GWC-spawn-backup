import {commands} from './commandLine'
import {cast,worlds} from './catalog'
import {spin,cleanup} from './fitting'
import {equipped} from './outfits'
import {counts} from './chart'
import {preferences} from './speechSettings'
import {cue} from './menuTone'
let root,owner,keys=[],idx=0,signature,sub=false,clock,session=time.now
export function dismiss(){if(root)destroy(root);root=null;if(owner?.pausedPose){cleanup(owner.pausedPose);owner.pausedPose=null}owner=null;signature=null;sub=false;idx=0}
const glass='border:1px solid #95bbd75e;background:linear-gradient(110deg,#203244dc,#0b1421ee);border-radius:4px;',box=(style,text='',children=[])=>spawn({style,text,children})
export function rest(p,n){let v=p.voyage,[x,y,w,h]=canvas.safeArea,t=w<h,hero=cast[v.hero],skin=equipped(p,hero),pad=!!v.padCheck.label,m=pointer.touch
 if(!owner){owner=p;p.pausedPose={i:v.hero,skin,hero,actor:{},queue:[],zoom:0,angle:Math.PI,prismatic:true}}
 let s=p.pausedPose;s.angle=Math.PI-.22+.12*Math.sin(time.now);s.layout={cx:x+w*(t?.49:.66),cy:y+h*(t?.256:.418),sw:w*(t?.6:.4),sh:h*(t?.315:.67)};spin(s,.016)
 if(preferences(v,n,v.settings.pressed))return -1
 let sig=["glyph",w,h,sub,pad,m,skin.id].join();if(signature!==sig){if(root)destroy(root);signature=sig;keys=[];let nodes=[],add=(k,text,style)=>{let b=spawn({style,children:[glyph(text),box("color:inherit;pointer-events:none;",text)],press:{}});keys.push([k,b,style]);nodes.push(b)}
 let opts=sub?['CONTROLS','SETTINGS',...(v.destination===1?['MISSION BOARD']:[]),'BACK']:['RESUME','CHANGE SKIN','WORLD MAP','CHARACTER SELECT','SWITCH WORLD','CONTROLS & SETTINGS','QUIT TO TITLE']
 nodes.push(box('position:absolute;inset:0;background:linear-gradient(95deg,#040c18df,transparent 62%,#050e1b66);'),box('position:absolute;top:3%;left:5%;font-size:1.38em;','PAUSED  //  WORLD COLLIDER'),clock=box('position:absolute;top:9%;left:5%;font-size:.8em;color:#9ecfe3;'))
 opts.forEach((a,i)=>add(i,a,`position:absolute;left:5%;width:${t?90:34}%;top:${(t?53:21)+i*(t?5.65:9)}%;height:${t?5:7.8}%;padding-left:1em;gap:1em;display:flex;align-items:center;cursor:pointer;color:#b0c1d0;font-weight:500;.pauseIcon{color:#97b6ce;}&:hover{color:white}&:hover .pauseIcon{color:#93edff;}`))
 nodes.push(box(`position:absolute;right:${t?14:5}%;bottom:${t?48:12}%;width:${t?81:25}%;padding:.75em;${glass}border-left:2px solid #9dfcff;font-size:.94em;line-height:1.45;white-space:pre-line;`,hero.name.toUpperCase()+'   //   '+skin.name+'\n'+worlds[v.destination-1]?.name+'    •    OWLs  '+counts(p)))
 nodes.push(commands(v,[[11,'Resume','Esc','Options'],[12,'Map','M','Touchpad'],[10,'Select','Enter','✕',true]],(k,b)=>keys.push([k,b,b.style]),'left:0;right:0;bottom:0;height:8%;'))
 root=box(`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;color:#ecf6ff;font:800 ${Math.max(11,Math.min(21,w/31,h/43))}px Arial;letter-spacing:.04em;animation:restIn .2s;@keyframes restIn{from{opacity:0}}`,'',nodes)}
 clock.text='SESSION  '+Math.floor((time.now-session)/60)+':'+String(Math.floor(time.now-session)%60).padStart(2,'0')+'    /    GWC'
 let len=keys.length-3;if(n.up||n.down)idx=(idx+len+(n.up?-1:1))%len
 let k=keys.find(q=>q[1].press.pressed)?.[0];for(let [i,b,css] of keys)b.style=css+(i===idx?'box-shadow:inset 2px 0 #a9efff;color:white;background:linear-gradient(90deg,#589bb62e,transparent);.pauseIcon{color:#93edff;}':'')
 if(n.ok||k===10)k=idx;if(v.map.pressed||k===12)k=12;else if(n.pause||k===11||n.back&&!sub)k=11;else if(n.back)k=len-1
 if(k==null)return -1;cue(1)
 if(k===12||!sub&&k===2){dismiss();v.mode=5;return -1}
 if(k===11){dismiss();return 0}
 if(sub){if(k===len-1){sub=false;idx=0;return -1}if(k===1){preferences(v,n,true);return -1}dismiss();if(k===0){p.controlGuide=true;return -1}return 4}
 if(k===5){sub=true;idx=0;return -1}dismiss();return [0,7,-1,1,2,-1,3][k]
}

// Pause glyphs, 24-unit drafting grid. Tint follows keyboard focus and hover.
function glyph(name){
 const strokes=[],unit=n=>n/24+'em',paint='background:currentColor;border-radius:.06em;'
 function line(x,y,X,Y){let d=Math.hypot(X-x,Y-y);strokes.push(box(`position:absolute;left:${unit(x-.8)};top:${unit(y-.85)};height:.071em;width:${unit(d+1.6)};transform-origin:.03333em 50%;transform:rotate(${Math.atan2(Y-y,X-x)}rad);`+paint))}
 function path(x,y,...ps){for(let i=0;i<ps.length;i+=2){line(x,y,ps[i],ps[i+1]);x=ps[i];y=ps[i+1]}}
 function oval(x,y,w,h=w,fill=false){strokes.push(box(`position:absolute;left:${unit(x-w/2)};top:${unit(y-h/2)};width:${unit(w)};height:${unit(h)};border-radius:50%;`+(fill?'background:currentColor;':'border:.07em solid currentColor;')))}
 switch(name){
 case 'RESUME':path(6,3,21,12,6,21,6,3);break
 case 'CHANGE SKIN':path(8,3,3,6,1,11,5,13,7,10,7,21,17,21,17,10,19,13,23,11,21,6,16,3,14,6,10,6,8,3);break
 case 'WORLD MAP':path(2,6,9,3,15,6,22,3,22,18,15,21,9,18,2,21,2,6);line(9,3,9,18);line(15,6,15,21);break
 case 'CHARACTER SELECT':oval(10,7,9);path(2,21,2,18,5,15,14,15,17,18,17,21,2,21);path(17,4,20,6,20,9,17,11);path(19,14,22,17,22,20);break
 case 'SWITCH WORLD':oval(12,12,21);oval(12,12,9,21);line(2,12,22,12);break
 case 'CONTROLS & SETTINGS':for(let [y,x] of [[5,8],[12,16],[19,10]]){line(2,y,x-3,y);oval(x,y,6);line(x+3,y,22,y)}break
 case 'QUIT TO TITLE':path(12,3,3,3,3,21,12,21);line(9,12,22,12);path(17,7,22,12,17,17);break
 case 'CONTROLS':path(7,5,17,5,20,7,23,18,21,20,16,15,8,15,3,20,1,18,4,7,7,5);line(6,10,10,10);line(8,8,8,12);oval(15,11,2.4,2.4,true);oval(18,9,2.4,2.4,true);break
 case 'SETTINGS':oval(12,12,9);oval(12,12,17);for(let i=0;i<8;i++){let a=i*Math.PI/4,x=Math.cos(a),y=Math.sin(a);line(12+x*8,12+y*8,12+x*11,12+y*11)}break
 case 'MISSION BOARD':path(8,4,4,4,4,22,20,22,20,4,16,4);path(8,2,16,2,16,6,8,6,8,2);path(8,14,11,17,16,11);break
 case 'BACK':line(3,12,21,12);path(11,4,3,12,11,20);break
 }
 return spawn({class:'pauseIcon',style:'position:relative;flex:none;font-size:1.35em;width:1em;height:1em;pointer-events:none;transition:color .14s;',children:strokes})
}
