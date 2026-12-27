import {present,approach,leaveGlass} from './handoff'
import {glyph} from './menuGlyph'
import {commands} from './commandLine'
import {cast,worlds} from './catalog'
import {spin,cleanup} from './fitting'
import {equipped} from './outfits'
import {counts} from './chart'
import {preferences} from './speechSettings'
import {cue} from './menuTone'
let root,owner,keys=[],idx=0,signature,sub=false,clock,session=time.now
export function dismiss(){if(root)leaveGlass(root);root=null;if(owner?.pausedPose){cleanup(owner.pausedPose);owner.pausedPose=null}owner=null;signature=null;sub=false;idx=0}
const glass='border:1px solid #95bbd75e;background:linear-gradient(110deg,#203244dc,#0b1421ee);border-radius:4px;',box=(style,text='',children=[])=>spawn({style,text,children})
export function rest(p,n){let v=p.voyage,[x,y,w,h]=canvas.safeArea,t=w<h,hero=cast[v.hero],skin=equipped(p,hero),pad=!!v.padCheck.label,m=pointer.touch
 if(!owner){owner=p;p.pausedPose={i:v.hero,skin,hero,actor:{},queue:[],zoom:0,angle:Math.PI,prismatic:true}}
 let s=p.pausedPose;s.angle=Math.PI-.22+.12*Math.sin(time.now);s.layout={cx:x+w*(t?.49:.66),cy:y+h*(t?.256:.418),sw:w*(t?.6:.4),sh:h*(t?.315:.67)};spin(s,.016)
 if(preferences(v,n,v.settings.pressed))return -1
 let story=v.story,first=story===1,chapter=story===25?'05   /   SUBMARINE SHOWDOWN':story===24?'04   /   SOME DAYS YOU JUST CAN’T GET RID OF A BOMB':story===23?"03   /   A FIENDISH DISGUISE":story===22?'02   /   HOLY HOLOGRAM!':story>=21?'01   /   SHARK ATTACK!':story===20?"05   /   THE BREAK":story===19?"04   /   MAGNETO UNLEASHED":story===18?'03   /   UNLIKELY ALLIES':story===17?'02   /   A NEW WEAPON':story===16?'01   /   REVENGE IS MAGNETIC':story===15?'05   /   FINAL CHOICE ON THE BRIDGE':story===14?"04   /   THE GOBLIN’S ULTIMATUM":story===13?'03   /   PANIC AT THE FESTIVAL':story===12?'02   /   NEIGHBORHOOD WATCH':story>=11?'01   /   THE WRESTLER AND THE THIEF':story===5?"05   /   ONE SHOT":story===4?"04   /   BREAK THE RADIO":first?"01   /   FIRST LIGHT":story===3?"03   /   TEETH IN THE HULL":"02   /   THE BOY AND THE BLOOD";let sig=["glyph",story,w,h,sub,pad,m,skin.id].join();if(signature!==sig){if(root)destroy(root);signature=sig;keys=[];let nodes=[],add=(k,text,style)=>{let b=spawn({style,children:[glyph(text),box("color:inherit;pointer-events:none;",text)],press:{}});keys.push([k,b,style]);nodes.push(b)}
 let opts=story?['RESUME',...(story?['CHANGE SKIN']:[]),'RESTART LEVEL','RETURN TO LBO MENU','QUIT TO FREE ROAM','CONTROLS','SETTINGS']:sub?['CONTROLS','SETTINGS','BACK']:['RESUME','CHANGE SKIN','WORLD MAP','CHARACTER SELECT','SWITCH WORLD','STORY / LBO','CONTROLS & SETTINGS','QUIT TO TITLE']
 nodes.push(box('position:absolute;inset:0;background:linear-gradient(95deg,#040c18df,transparent 62%,#050e1b66);'),box('position:absolute;top:3%;left:5%;font-size:1.38em;',story>=21?'PAUSED  //  BATMAN (1966)':story>=16?'PAUSED  //  FIRST CLASS':story>=11?'PAUSED  //  SPIDER-MAN':story?'PAUSED  //  STORY • JAWS':'PAUSED  //  WORLD COLLIDER'),clock=box('position:absolute;top:9%;left:5%;font-size:.8em;color:#9ecfe3;'))
 opts.forEach((a,i)=>add(i,a,`position:absolute;left:5%;width:${t?90:34}%;top:${(t?(story?53:48):17)+i*(t?5.47:9)}%;height:${t?5:7.8}%;padding-left:1em;gap:1em;display:flex;align-items:center;cursor:pointer;color:#b0c1d0;font-weight:500;.pauseIcon{color:#97b6ce;}&:hover{color:white}&:hover .pauseIcon{color:#93edff;}`))
 nodes.push(box(`position:absolute;right:${t?14:5}%;bottom:${t?(story?48:53):12}%;width:${t?81:25}%;padding:${t?.42:.75}em;${glass}border-left:2px solid #9dfcff;font-size:.94em;line-height:1.45;white-space:pre-line;`,hero.name.toUpperCase()+'   //   '+skin.name+'\n'+(story?(story>=11?p.inquiry.task:first?['Dawn sweep','Word spreads','Rising tide'][p.inquiry?.beat||0]+'   •   '+(p.inquiry?.photos?.filter(Boolean).length||0)+' / 5 photos':story===5?'Orca   •   '+['Sinking cabin','Mast ascent','One shot'][p.inquiry?.beat||0]:story===4?'Orca   •   '+['Redlining','Break the radio','Chaos in the spray'][p.inquiry?.beat||0]:story===3?'Aurora   •   Midnight dive':'Amity Island   •   Beach rescue'):worlds[v.destination-1]?.name+'    •    OWLs  '+counts(p))))
 nodes.push(commands(v,[[11,'Resume','Esc','Options'],!story&&[12,'Map','M','Touchpad'],[10,'Select','Enter','✕',true]],(k,b)=>keys.push([k,b,b.style]),'left:0;right:0;bottom:0;height:8%;'))
 root=box(`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;color:#ecf6ff;font:800 ${Math.max(11,Math.min(21,w/31,h/43))}px Arial;letter-spacing:.04em;@keyframes restIn{from{opacity:0}}`,'',nodes);present(sub?'pause/options':'pause',root,sub)}
 clock.text=story?chapter:'SESSION  '+Math.floor((time.now-session)/60)+':'+String(Math.floor(time.now-session)%60).padStart(2,'0')+'    /    GWC'
 let len=keys.length-(story?2:3);if(n.up||n.down)idx=(idx+len+(n.up?-1:1))%len
 let k=keys.find(q=>q[1].press.pressed)?.[0];for(let [i,b,css] of keys)b.style=css+(i===idx?'box-shadow:inset 2px 0 #a9efff;color:white;background:linear-gradient(90deg,#589bb62e,transparent);.pauseIcon{color:#93edff;}':'')
 if(n.ok||k===10)k=idx;if(v.map.pressed||k===12)k=12;else if(n.pause||k===11||n.back&&!sub)k=11;else if(n.back)k=len-1
 if(k==null)return -1;cue(1)
 if(story){
 if(k===len-1){preferences(v,n,true);return -1}
 dismiss();if(k===len-2){p.controlGuide=true;return -1}
 return k>=10?0:(story?[0,8,1,2,3]:[0,1,2,3])[k]??-1
 }
 if(k===12||!sub&&k===2){dismiss();v.mode=5;return -1}
 if(k===11){dismiss();return 0}
 if(sub){if(k===len-1){sub=false;idx=0;return -1}if(k===1){preferences(v,n,true);return -1}dismiss();if(k===0){p.controlGuide=true;return -1}return 4}
 if(k===6){sub=true;idx=0;return -1}dismiss();return [0,7,-1,1,2,4,-1,3][k]
}

