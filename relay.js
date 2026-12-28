import {menuLevel} from "./menuTone"
import {smokedPanel} from './colliderUI'
import {surfaceSwap} from './waterEntry'
import {reveal} from "./colliderShift"
import {touchFX,focusFX,enter,wheelFX} from './kinetic'
import {cast,unlocked,LevelManager} from './catalog'
import {equipped} from './outfits'
import {bust} from './fitting'
import {sound} from './heroMix'
import {dress} from './actors'
import {leaveKit} from './combat'

const tau=Math.PI*2,cream='#fff2d2',gold='#ffcb77',ink='#061623',glass='#0b2433'
const mid='display:flex;align-items:center;justify-content:center;',abs='position:absolute;',font='font-family:Segoe UI,Arial,sans-serif;font-weight:800;'
function box(style,text='',children=[],press=false){return spawn({style,text,children,...(press?{press:{}}:{})})}
const hot=box('display:none','',[],true)
function name(i){return i===0?'Brody':i===1?'Quint':cast[i].name}
function remember(v){
 const first=v.hero+1,r=v.recentCast
 if(r[0]===first)return
 let n=0;while(n<5&&r[n]&&r[n]!==first)n++
 for(;n>0;n--)r[n]=r[n-1]
 r[0]=first
}
function can(p){const v=p.voyage;return v.inGame&&v.mode===3&&v.hp>0&&LevelManager.canChange(p)&&!p.inquiry&&!p.crossing&&!p.showroom&&!p.fittingRoom&&!p.fallState&&!p.taken&&!p.finalShot&&!p.exiting}
function playable(p,i){if(i===36&&(p.voyage.seat||p.deck))return false;return unlocked(p,i)&&(!p.voyage.seat&&!p.deck||p.voyage.seat?.motorArt===80||p.voyage.seat?.motorArt===40||p.voyage.seat?.motorArt===26||cast[i]?.humanoid===true&&cast[i].canDrive!==false)}
function listFor(p){const list=[],r=p.voyage.recentCast
 for(let j=1;j<6;j++){let i=r[j]-1;if(i>=0&&i!==p.voyage.hero&&!list.includes(i)&&playable(p,i))list.push(i)}
 // New players can build their history without going through a second menu.
 const recent=list.length
 for(let i=0;i<cast.length&&list.length<5;i++)if(i!==p.voyage.hero&&!list.includes(i)&&playable(p,i))list.push(i)
 list.push(p.voyage.hero);return {list,recent}
}
const arcs=new Map()
function sector(n,lit){const key=2*n+Number(lit);if(arcs.has(key))return arcs.get(key)
 const c=new OffscreenCanvas(640,640),g=c.getContext('2d');g.translate(320,320);g.rotate(-Math.PI/2)
 const h=Math.PI/n-.018;let fill=g.createRadialGradient(0,0,126,0,0,310);fill.addColorStop(0,lit?'#754030':'#0b1e2cf7');fill.addColorStop(1,lit?'#b9402a':'#12394cf7');g.fillStyle=fill;g.beginPath();g.arc(0,0,302,-h,h);g.arc(0,0,127,h,-h,true);g.closePath();g.fill();g.strokeStyle=lit?gold:'#6c92a5';g.lineWidth=2;g.stroke();g.lineWidth=lit?8:2;g.beginPath();g.arc(0,0,312,-h,h);g.stroke();g.strokeStyle=lit?'#ffdf96':'#8eb4c6';g.lineWidth=1.6;for(let i=-12;i<=12;i++){let a=h*i/13;g.beginPath();g.moveTo(294*Math.cos(a),294*Math.sin(a));g.lineTo((i%4?290:284)*Math.cos(a),(i%4?290:284)*Math.sin(a));g.stroke()}
 const entry={url:null};arcs.set(key,entry);c.convertToBlob().then(b=>entry.url=URL.createObjectURL(b));return entry}
function tick(rate){sound('cdn/sfx-short-soft-mechanical-menu-tick.mp3',null,{rate:rate*.9,gain:.23*menuLevel()})}
function show(p,latched){const {list,recent}=listFor(p),n=list.length,[x,y,w,h]=canvas.safeArea,side=Math.min(w*.92,h*.71,590),cx=x+w/2,cy=y+h*.49,z=side/460,ring=side*.329,photo=side*(n>4?.169:.183),pad=!!p.voyage.padCheck.label
 let e=mainCamera?.eye?.look
 const s=p.relay={list,recent,cx,cy,side,n,latched,index:0,angle:e?.turn,tilt:e?.tilt,slots:[],ox:pointer.x,oy:pointer.y,w,h,dx:0,dy:0,born:time.now}
 const center=(x,y)=>abs+`left:${x}px;top:${y}px;transform:translate(-50%,-50%);`
 const cover=box(abs+'inset:0;background:radial-gradient(circle,#001426b0,#00111e62);','',[],true),nodes=[cover];s.cover=cover
 let layers=[],faces=[]
 for(let j=0;j<n;j++){
  let i=list[j],skin=equipped(p,cast[i]),src=bust(i,skin),a=tau*j/n,X=cx+ring*Math.sin(a),Y=cy-ring*Math.cos(a),current=i===p.voyage.hero
  let panel=box('display:none'),face=box('display:none','',[],true),label=box(center(X,Y+photo*.45)+mid+font+`height:${Math.max(19,23*z)}px;min-width:${photo}px;padding:1px 9px;background:${ink};font-size:${Math.max(11,14*z)}px;color:${cream};border-radius:4px;white-space:nowrap;pointer-events:none;`,name(i).toUpperCase())
  let tag=box(center(X-photo*.405,Y-photo*.34)+mid+font+`width:${Math.max(17,21*z)}px;height:${Math.max(17,21*z)}px;font-size:${Math.max(10,12*z)}px;border-radius:50%;background:${current?'#72dbbd':gold};color:${ink};pointer-events:none;`,current?'✓':String(j+1))
  s.slots.push({panel,face,label,base:abs+`left:${cx-side/2}px;top:${cy-side/2}px;width:${side}px;height:${side}px;transform:rotate(${a}rad);pointer-events:none;`,image:center(X,Y-photo*.065)+`width:${photo}px;height:${photo}px;border-radius:50%;background:${glass} url("${src}") center 13%/cover no-repeat;cursor:pointer;`,off:sector(n,false),on:sector(n,true)})
  layers.push(panel);faces.push(face,label,tag)
 }
 s.title=box(font+`font-size:${Math.max(15,23*z)}px;color:${cream};`);s.note=box(font+`font-size:${Math.max(9,11*z)}px;letter-spacing:.11em;color:${gold};`)
 let centerButton=box(center(cx,cy)+mid+font+`width:${side*.385}px;height:${side*.385}px;border-radius:50%;background:${ink};border:1px solid #f5c980a1;flex-direction:column;gap:3px;`,'',[s.note,s.title,box(font+'font-size:10px;color:#98b8c6;letter-spacing:.09em;margin-top:4px;',pointer.touch?'CANCEL':pad?'○  BACK':'ESC  BACK')],true);s.cancel=centerButton
 let hint=pointer.touch?'Tap a portrait to swap':pad?'Steer and release ↓   •   ✕  Swap':'Point and release X    •    1–'+(n-1)+'  Swap    •    Esc  Back'
 nodes.push(...layers,...faces,centerButton,box(center(cx,cy-side*.55)+font+`color:${gold};font-size:${Math.max(12,15*z)}px;letter-spacing:.19em;text-shadow:0 2px 6px #000;white-space:nowrap;`,'GWC   /   QUICK SWAP'),box(center(cx,cy+side*.55)+font+`font-size:${Math.max(12,14*z)}px;color:${cream};background:${ink};border-radius:19px;padding:8px 15px;white-space:nowrap;`,hint))
 s.root=box(wheelFX+';'+abs+'inset:0;z-index:105;','',nodes);tick(1.22);paint(s)
}
function paint(s){s.slots.forEach((o,j)=>{let lit=j===s.index,url=(lit?o.on:o.off).url;o.panel.style=o.base+(url?`background:url("${url}") center/contain no-repeat;`:'');o.face.style=touchFX+(lit?focusFX:'')+';'+o.image+`border:${lit?3:2}px solid ${lit?gold:'#91b4c2'};box-shadow:0 3px 9px #0007;`})
 s.title.text=name(s.list[s.index]);s.note.text=s.index===s.n-1?'CURRENT':s.index<s.recent?'RECENT':'CAST'
}
function close(p,i){let s=p.relay,v=p.voyage;destroy(s.root);p.relay=null
 if(i==null||i===v.hero||!can(p)||!playable(p,i))return
 leaveKit(p);p.bark?.stop(.08);p.emTime=-99;p.shore=null;p.glide=p.flapped=p.rush=p.touchWing=p.touchDash=p.shoulder=p.touchAim=false
 p.shotAt=p.lastSwing=-10;p.weaponQuiet=6.5;p.restStart=time.now;p.nextCue=time.now+4
 p.spTouchDive=p.spTouchHold=p.spTouchPerch=false;p.spEmote=null;p.spActionUntil=0;v.spPose=0;surfaceSwap(p,v.hero,i);reveal();v.hero=i;v.panic=!i&&p.motion.move.swims;remember(v);dress(p,i);tick(.82)
}
export function wheel(p,n){let v=p.voyage,s=p.relay,[x,y,w,h]=canvas.safeArea,ready=can(p)
 const touch=pointer.touch,hold=v.wheelPad,key=v.spSwap
 p.wheelTap=false
 if(hold.pressed)p.swapPending=ready&&!s&&!v.seat&&!p.deck
 if(!ready||s||v.seat||p.deck)p.swapPending=false
 const trigger=p.swapPending&&hold.held&&hold.time>=.3
 if(hold.released){p.wheelTap=!!p.swapPending;p.swapPending=false}
 hot.style=ready&&!s?abs+mid+font+`${touch&&h<495?'left:15px;top:10px;':`right:calc(env(safe-area-inset-right) + 10px);bottom:${touch?286:64}px;`}z-index:38;${smokedPanel}border:1px solid #9ac7dc66;border-radius:3px;color:#dff5ff;font-size:12px;height:${touch?44:26}px;padding:0 12px;cursor:pointer;`:'display:none'
 hot.text=touch?'SWAP':v.padCheck.label&&!v.seat&&!p.deck?'HOLD ↓   SWAP':'X   SWAP'
 if(!ready){if(s)close(p);return false}
 remember(v)
 if(!s){if(!key.pressed&&!trigger&&!hot.press.pressed)return false;show(p,hot.press.pressed);if(p.relay)p.relay.byPad=trigger;p.swapPending=false;return true}
 if(w!==s.w||h!==s.h||n.pause||n.back||s.cancel.press.pressed){close(p);return true}
 let index=s.index,dx=pointer.x-s.cx,dy=pointer.y-s.cy
 const hover=pointer.x!==s.ox||pointer.y!==s.oy
 let vector=false
 if(hover&&!touch){s.ox=pointer.x;s.oy=pointer.y;vector=Math.hypot(dx,dy)>s.side*.158}
 // Keep the last intentional direction through the spring's return across center.
 const m=p.walk.move;let ax=m.right,ay=-m.forward
 for(let pad of navigator.getGamepads?.()||[])if(pad&&Math.hypot(pad.axes[2],pad.axes[3])>.56){ax=pad.axes[2];ay=pad.axes[3]}
 const mag=Math.hypot(ax,ay),now=time.now
 if(mag>.56){
   const ux=ax/mag,uy=ay/mag,reverse=s.stickAt!=null&&now-s.stickAt<.18&&ux*s.ux+uy*s.uy<-.45
   if(reverse)s.reverseAt??=now
   if(!reverse||now-s.reverseAt>=.095){
     dx=ax;dy=ay;vector=true;s.ux=ux;s.uy=uy;s.stickAt=now;s.reverseAt=null;s.aimed=true
   }else vector=false
 }else s.reverseAt=null
 if(vector)index=(Math.round(Math.atan2(dx,-dy)*s.n/tau)+s.n)%s.n
 if(n.left||n.up)index=(index+s.n-1)%s.n;if(n.right||n.down)index=(index+1)%s.n
 if(index!==s.index){s.index=index;tick(1.56)}paint(s)
 const j=[v.one,v.two,v.three,v.four,v.five].findIndex(b=>b.pressed),clicked=s.slots.findIndex(t=>t.face.press.pressed)
 if(clicked>=0||j>=0){close(p,s.list[clicked>=0?clicked:j]);return true}
 if(s.cover.press.pressed){let r=Math.hypot(pointer.x-s.cx,pointer.y-s.cy);close(p,r>s.side*.19&&r<s.side*.49?s.list[(Math.round(Math.atan2(pointer.x-s.cx,s.cy-pointer.y)*s.n/tau)+s.n)%s.n]:null);return true}
 if(n.ok||s.latched&&key.pressed){close(p,s.list[s.index]);return true}
 if(!s.latched&&(s.byPad?hold.released:key.released)){if(!s.byPad&&time.now-s.born<.19&&!vector&&!s.aimed)s.latched=true;else close(p,s.list[s.index])}
 return true
}
