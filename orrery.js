import {present,approach,leaveGlass} from './handoff'
import * as sg from './searchGlass'
import {commands} from './commandLine'
import {worlds,LevelManager,ENABLE_GANNOIDS_ECONOMY} from './catalog'
import {light,stops} from './falls'
import {sites} from './cunningham'
import {owls} from './marvel'
import {profiles} from './profiles'
import {cue} from './menuTone'
import {sound} from './heroMix'
const tracks=['cdn/value.551eaba38102cdf7b8b33bb1c1118018ee864c4a4d97deb022b62bc5da7558af.mp3','cdn/music-artisans-home-whimsical-marimba-kmg2kr7w.mp3','cdn/hub-base-track-quiet-npbk0hzg.mp3','cdn/music-friday-the-thirteenth-waiting-lobby-v5isn8s1.mp3','cdn/music-haggstrom-peaceful-piano-lgwc09h2.mp3','cdn/music-late-for-work-jerry-goldsmith-fsojviqo.mp3','cdn/can-u-sleep-with-me-ambient-knt009nx.mp3']
import {theme} from './midScore'
import {hoverSpy,watchLoop} from './spyScore'
import {previewOax,serenade} from './oaxScore'
tracks[10]=serenade;tracks[7]=theme;tracks[9]="cdn/music-credits-epic-orchestral-5fzvs19l.mp3"
const rings=['ALL WORLDS','CINEMA','COMICS','ANIMATION','GAMING','TV','FAVORITES','RECENT'],types=[1,4,2,1,4,1,1,3,1,2,1],abc='ABCDEFGHIJKLMNOPQRSTUVWXYZ',fav=new Set(),recent=[]
const orders=['Franchise A–Z','Franchise Z–A','World name A–Z','Recently visited','Original order']
let order=0,sortCursor=-1
function sorted(list){
 const rank=i=>recent.includes(i)?recent.indexOf(i):1e6
 const cmp=(a,b)=>a.toLowerCase()<b.toLowerCase()?-1:a.toLowerCase()>b.toLowerCase()?1:0
 return list.sort((i,j)=>{const a=worlds[i],b=worlds[j];return (order===4?i-j:order===3?rank(i)-rank(j):0)||(order===2?0:cmp(a.franchise,b.franchise)*(order===1?-1:1))||cmp(a.name,b.name)||i-j})
}
let ui,sky,keys=[],tab=0,chosen=0,row=[],shards=[],sig='',music,playing=-1,zoom=0,modal=false,lbo=false,openOnly=false,drag=null,offset=0,until=0,previous='',slot=0
const field=spawn({text:'',textInput:{},style:'display:none'})
const archive=i=>LevelManager.franchises.find(f=>f.franchiseId===(worlds[i]?.id==='gotham_city'?'dc':worlds[i]?.profile))
const centered=()=>!modal&&sortCursor<0&&row.includes(chosen)&&Math.abs(offset)<.035&&!drag?.moved&&archive(chosen)
let ringHome
function clear(carry=false){previewOax(false);if(!carry)hoverSpy(false);sortCursor=-1;if(ui)destroy(ui);if(sky)destroy(sky);for(let o of shards)destroy(o);shards=[];if(!carry){music?.stop(.32);playing=-1;music=null;}ui=sky=null;keys=[];field.style='display:none';field.textInput.focused=false;modal=false;zoom=0;sig=previous='';drag=null;offset=0}
export function orbitCamera(c){if(!sky)return false;let u=Math.min(1,zoom/.47)**2,d=8-u*6.8;c.camera=.91;c.at=[12,0,1000+d*.29+(canvas.width<canvas.height?-.45:0),d];c.rotation=[-.23,0,0];return true}
on('frame',(_,dt)=>{if(!sky)return;if(mainCamera?.eye?.own?.voyage?.mode!==2){clear();return}offset*=Math.exp(-Math.min(dt,.05)*9);if(Math.abs(offset)<.001)offset=0
 layout()
 let a=sky.astral,f=1-Math.exp(-dt*7),b=a.ink
 // Mouse previews never navigate or change search results.
 let over=!modal&&sortCursor<0&&!drag&&!pointer.touch&&Math.abs(offset)<.035&&shards.find(o=>o.pickSize>1&&Math.hypot((pointer.x-o.pickX)/o.pickSize,(pointer.y-o.pickY+o.pickSize*.25)/(o.pickSize*1.2))<.86)
 let idx=over?over.miniature%1000:chosen
 let ox=idx===10&&row.length>0;previewOax(ox,chosen===10);let spy=!ox&&(idx===8||chosen===8)&&row.length>0;hoverSpy(spy);if(music)music.gain=spy||ox&&chosen!==10?0:.32
 let source=profiles[worlds[idx]?.profile]?.hoverVisualProfileBleed
 let softness=mainCamera?.eye?.shardGlow?.value??.28
 let target=source&&row.length?softness:0,match=a.bleed===idx
 if(!match&&a.power<.055){a.bleed=idx;a.power=0;match=true}
 a.power+=(target*(match?1:0)-a.power)*(1-Math.exp(-dt*16))
 let active=shards.find(o=>o.miniature%1000===a.bleed&&o.pickSize>1)
 if(active){let x=(active.pickX-canvas.width*.5)*.978/canvas.height,y=.057+(.5-active.pickY/canvas.height)*.978;a.center=[x,y]}
 let tint=source?.ink||[.08,.43,.44];a.ink=tint.map((v,i)=>[b.x,b.y,b.z][i]*(1-f)+v*f)
 a.strength=source?.intensity!=null?.22+.46*source.intensity*softness:.79*.46+.25;a.grain=source?source.grain*softness:.0004

})
// Recycle only at the invisible back of the orbit. Keep the fractional
// travel from the last swipe, including when crossing the index seam.
function layout(){
 if(!row.length)return
 let n=row.length,tall=canvas.width<canvas.height,center=row.indexOf(chosen)
 for(let j=0;j<shards.length;j++){
  let o=shards[j],k=row.indexOf(o.miniature%1000)-center
  let a=k+offset;if(n>1)a-=n*Math.floor((a+n/2)/n);else a=0
  let b=Math.abs(a),edge=n===2?2:Math.min(3,n/2)
  if(b>=edge){if(o.pickSize!==0){o.at=[12,0,1000,30];o.pickSize=0}continue}
  if(o.miniature%1000===10)o.miniature=b>1.25?1010:10; o.slot=a-offset
  // Match the ellipse in the sky in camera coordinates, then unproject the plinth.
  let radius=Math.min(.84,canvas.width/canvas.height*.377),phase=a*.676
  let px=radius*Math.sin(phase),py=.078-.11*px-.135*Math.cos(phase)
  let depth=8.23+.34*b*b,u=Math.min(1,Math.max(0,(edge-b)/Math.min(1,edge))),s=Math.min(1,radius/.65)*(1-.29*Math.min(2,b))*u*u*(3-2*u)
  o.pickX=canvas.width*.5+px*canvas.height/.978;o.pickY=canvas.height*(.5-py/.978);o.pickSize=s*canvas.height*1.6/depth
  let c=Math.cos(.23),sn=Math.sin(.23)
  o.at=[12,px*depth,1002.32-(tall?.45:0)+depth*(py*c-sn),8-depth*(c+py*sn)];o.rotation.y=.24*Math.sin(time.now*.53)+a*.71;o.size=[s,s,s]
 }
}
function choose(i,step){if(i==null||chosen===i)return;let d=row.indexOf(i)-row.indexOf(chosen);if(Math.abs(d)>row.length/2)d-=Math.sign(d)*row.length;offset+=step??d;chosen=i;cue(0)}
function scrub(n){if(!row.length)return;let a=abc.indexOf(worlds[chosen].franchise[0].toUpperCase());for(let j=1;j<=26;j++){let i=row.find(k=>worlds[k].franchise[0].toUpperCase()===abc[(a+j*n+26)%26]);if(i!=null)return choose(i)}}
export function orrery(p,n){let v=p.voyage;if(ui&&!ui.cleanCount){destroy(ui);ui=null;previous=""}if(!sky){sky=spawn({astral:{ink:[.3,.5,.8]},at:[12,0,1000,0],passable:true});chosen=ringHome?.chosen??(v.destination?v.destination-1:-1);tab=ringHome?.tab??0;lbo=ringHome?.lbo??false;openOnly=ringHome?.openOnly??false;field.text=ringHome?.text||'';ringHome=null;previous=''}
 if(zoom){approach((time.now-zoomStart-.21)/.25);if(time.now-zoomStart>.47){recent.splice(0,recent.length,chosen,...recent.filter(i=>i!==chosen).slice(0,29));v.destination=chosen+1;v.mode=1;clear()}else zoom=time.now-zoomStart+.001;return}
 let key=keys.find(([k,b])=>b.press.pressed)?.[0];if(!key)key=n.pause||n.back?'back':n.search?'search':n.ok?'go':n.info||v.reload.pressed?'random':n.prev||v.ultimate.pressed?'prev':n.next||v.use.pressed?'next':n.left?'left':n.right?'right':n.up?'up':n.down?'down':''
 if(!modal){
 if((key==='localLBO'||v.storyLink.pressed)&&centered()){
   let id=archive(chosen).franchiseId;ringHome={chosen,tab,lbo,openOnly,text:field.text};clear(true);cue(1);return {storyArchive:id}
 }
 if(sortCursor<0&&(key==='story'||v.quick.pressed)){ringHome={chosen,tab,lbo,openOnly,text:field.text};clear();return 'story'}
 if(v.settings.pressed||v.open.pressed)key='sort'
 if(sortCursor<0&&!row.length&&(key==='go'||key==='allRings')){key='tab0';field.text='';lbo=openOnly=false}
 if(sortCursor<0&&v.favKey.pressed)key='favorite'
 if(sortCursor>=0){
 if(key==='back'||key==='sort'||key==='cancelSort'){sortCursor=-1;cue(2)}
 else if(key==='go'||key.startsWith('order')){order=key==='go'?sortCursor:Number(key.slice(5));sortCursor=-1;chosen=-1;previous='';cue(1)}
 else if(key==='up'||key==='down'||pointer.wheel){sortCursor=(sortCursor+orders.length+(key==='up'||pointer.wheel<0?-1:1))%orders.length;pointer.wheel=0;cue(0)}
 key='';drag=null
 }else if(key==='sort'){sortCursor=order;drag=null;key='';cue(1)}
 }
 if(modal){let click=keys.find(([k,b])=>b.press.pressed)?.[0];key=click||(n.pause||n.back&&!field.textInput.focused?'back':n.ok?'go':n.up?'up':n.down?'down':'')
 if(key==='focus'||key==='wipe'){if(key==='wipe'){field.text='';lbo=openOnly=false;tab=0}field.textInput.focused=true}
 if(key.startsWith('result')){choose(+key.slice(6));key='go'}
 if(row.length&&(key==='up'||key==='down'||pointer.wheel)){choose(row[(row.indexOf(chosen)+(key==='up'||pointer.wheel<0?-1:1)+row.length)%row.length]);pointer.wheel=0}
 }
 if(!modal&&row.length){if(key.startsWith('jump'))choose(Number(key.slice(4)))
 if(!pointer.down&&drag&&!drag.moved&&drag.target!=null&&row.includes(drag.target)){if(chosen===drag.target)key='go';else choose(drag.target)} }
 if(modal){if(key==='lbo')lbo=!lbo;if(key==='open')openOnly=!openOnly;if(key==='back'||key==='go'||key==='search'){modal=false;drag=null;field.textInput.focused=false;field.style='display:none';if(key==='back'){field.text='';lbo=openOnly=false}}}
 else if(key==='back'){clear();return v.inGame?'resume':'title'}else if(key==='search'){modal=true;drag=null;field.textInput.focused=true}
 else if(key.startsWith('tab')){tab=Number(key.slice(3));cue(1)}else if(key==='prev'||key==='next'){tab=(tab+(key==='prev'?7:1))%8;cue(1)}else if(key==='favorite'&&row.length){if(fav.has(chosen))fav.delete(chosen);else fav.add(chosen);cue(1)}
 let id=[worlds.length,order,tab,field.text,lbo,openOnly,fav.size].join(':');if(id!==previous){previous=id;offset=0;drag=null;row=(tab===7?recent:worlds.map((w,i)=>i)).filter(i=>{let w=worlds[i];return (!tab||tab===7||tab===6&&fav.has(i)||types[i]===tab)&&(!openOnly||w.spawn)&&(!lbo||archive(i))&&(w.name+' '+w.franchise).toLowerCase().includes(field.text.toLowerCase())});sorted(row);if(row.length&&!row.includes(chosen))chosen=row[0];if(chosen<0)chosen=0}
 if(!modal&&sortCursor<0&&row.length){let move=d=>choose(row[(row.indexOf(chosen)+d+row.length)%row.length],Math.abs(d)===1?d:undefined);if(key==='left'||key==='right')move(key==='left'?-1:1);if(key==='random')move(1+Math.floor(Math.random()*Math.max(1,row.length-1)));if(key==='go'){zoom=.001;zoomStart=time.now;cue(3)}
 if(pointer.wheel||time.now>until&&(v.lt.held||v.rt.held||key==='up'||key==='down')){scrub(pointer.wheel<0||v.lt.held||key==='up'?-1:1);until=time.now+.18;pointer.wheel=0}
 if(pointer.down){if(!drag)drag={x:pointer.x,y:pointer.y,target:shards.find(o=>o.pickSize>1&&Math.hypot((pointer.x-o.pickX)/o.pickSize,(pointer.y-o.pickY+o.pickSize*.25)/(o.pickSize*1.2))<1)?.miniature};if(drag.target>=1000)drag.target%=1000;let dx=pointer.x-drag.x;if(Math.abs(dx)+Math.abs(pointer.y-drag.y)>10)drag.moved=true;if(row.length>20&&canvas.width>canvas.height&&pointer.x<canvas.safeArea[0]+canvas.width*.04){let a=Math.floor((pointer.y/canvas.height-.2)*46);let i=row.find(k=>worlds[k].franchise[0].toUpperCase()===abc[a]);if(i!=null&&chosen!==i)choose(i)}else if(Math.abs(dx)>62){move(dx<0?1:-1);drag.x=pointer.x}}else drag=null}
 let active=row.length?chosen:-1
 menuTrack(active)
 let token=['storyInline',!!centered(),worlds[7].name,worlds[3].name,sortCursor,active,id,v.padCheck.label,modal,canvas.width,canvas.height,pointer.touch].join('|');if(ui&&sig===token&&shards.every(o=>o.boundWorld))return;sig=token
 // Never reassign the mesh key of a live shard, even on a filter change.
 shards=shards.filter(o=>{if(row.includes(o.miniature%1000)&&o.boundWorld)return true;destroy(o);return false})
 for(let i of row)if(!shards.some(o=>o.miniature%1000===i)){
  let o=spawn({at:[12,0,1000,30],rotation:[0,0,0],size:[.01,.01,.01],passable:true,miniature:i});o.boundWorld=true;shards.push(o)
 }
 layout()
 renderRing(p)}
let zoomStart=0
function renderRing(p){if(ui)destroy(ui);keys=[];let kids=[],w=worlds[chosen],t=canvas.width<canvas.height,btn=(key,text,css)=>{let b=spawn({style:'position:absolute;display:flex;align-items:center;justify-content:center;white-space:pre;'+(key?'cursor:pointer;letter-spacing:.12em;color:#bbcede;text-shadow:0 1px 5px #000;&:hover{color:white;text-shadow:0 0 9px #70caff}':'')+css,text,...(key?{press:{}}:{})});kids.push(b);if(key)keys.push([key,b])},h='height:10%;',bottom='bottom:2%;'+h
 let compact=t||canvas.width<940,v=p.voyage,pad=v.padCheck.label,at=(x,y,a,b)=>`left:${x}%;top:${y}%;width:${a}%;height:${b}%;`,accent='color:#abecff;',muted='color:#92acc4;',track='border-bottom:1px solid #a0ccea35;'
 btn('','WORLD SELECT',at(4,2,compact?40:14,6)+'justify-content:flex-start;letter-spacing:.19em;font-weight:800;')
 let y=compact?9:2,x=compact?4:20,len=compact?92:76
 if(t){btn('prev','‹',at(4,y,14,6)+'font-size:2em;');btn('next','›',at(82,y,14,6)+'font-size:2em;');btn('',rings[tab],at(20,y,60,6)+accent+track)}else{
 btn('prev',pointer.touch?'‹':pad?'L1':'Q',at(x,y,4,6)+muted);btn('next',pointer.touch?'›':pad?'R1':'E',at(x+len-4,y,4,6)+muted)
 rings.forEach((name,i)=>btn('tab'+i,name,at(x+4+(len-8)*i/8,y,(len-8)/8,6)+'font-size:.86em;transition:color .2s;'+(tab===i?'color:white;box-shadow:inset 0 -2px #8ae5ff;background:linear-gradient(transparent,#7fdaff1a);':track+muted))) }
 if(row.length>20&&!t)btn('',abc.split('').join('\n'),'left:0;width:4%;height:56%;top:20%;font-size:1.32vh;line-height:2.14vh;color:#7797af')
 if(row.length){let count=[10,7,owls.length,sites.length,w.owls?.length,stops.length,1,10,15,67,3][chosen],local=archive(chosen)
 let line=t?69:74
 btn('go',w.logo?'':w.franchise,at(5,line,t?30:18,11)+`background:url("${w.logo}") center/contain no-repeat;`)
 let l=t?39:26
 btn('',w.name.toUpperCase(),at(l,line,t?59:36,6)+`justify-content:flex-start;letter-spacing:.08em;font-size:${t?1.02:1.37}em;text-shadow:0 2px 6px black;`)
 btn('',count+' OWLs'+(ENABLE_GANNOIDS_ECONOMY?'   '+v.gannoidsBalance:''),at(l,line+6,t?55:20,4)+'justify-content:flex-start;letter-spacing:.13em;font-size:.9em;'+muted)
 if(centered()){
  let label=spawn({text:'LBO',style:'font-weight:700;letter-spacing:.12em;'}),arrow=spawn({text:'⟶',style:'font-weight:400;font-size:1.4em;color:#9eedff;'}),link=spawn({style:'position:absolute;'+(t?at(69,74,29,6):at(Math.max(32,26+8300/canvas.width),line+5,14,6))+'cursor:pointer;display:flex;align-items:center;justify-content:flex-start;gap:.63em;color:#b4ecff;font-size:.94em;&:hover{color:white;text-shadow:0 0 8px #60cfff;}',press:{},children:[spawn({style:'width:1px;height:1.1em;background:#9cc8de66;margin-right:.4em;'}),...pointer.touch?[]:[spawn({text:pad?'CREATE':'L',style:'font:600 .88em Arial;padding:.14em .44em;border:1px solid #a5c7d780;border-bottom-width:2px;color:#c8e1ed;border-radius:3px;'})],label,arrow]});keys.push(['localLBO',link]);kids.push(link)
 }
 let a=t?8:65,b=t?81:76,W=t?84:31,index=row.indexOf(chosen),N=Math.min(10,row.length),start=Math.max(0,Math.min(row.length-N,index-4)),num=n=>String(n).padStart(2,'0')
 btn('left','←',at(a,b,W*.16,7)+'font-size:1.6em;');btn('right','→',at(a+W*.84,b,W*.16,7)+'font-size:1.6em;')
 btn('',num(index+1),at(a+W*.16,b,W*.1,7)+accent);btn('',num(row.length),at(a+W*.74,b,W*.1,7)+muted)
 for(let j=0;j<N;j++)btn('jump'+row[start+j],'',at(a+W*(.28+.44*j/N),b,W*.41/N,7)+`background:linear-gradient(${index===start+j?'#9ff3ff,#9ff3ff':'#748da6,#748da6'}) center/100% 2px no-repeat;&:hover{background-size:100% 4px}`)
 }else {
 let a=t?6:26,w=100-2*a
 btn('','',at(a,36,w,29)+'border:1px solid #96dbff68;border-radius:10px;background:linear-gradient(125deg,#172a3af5,#060c18f7);box-shadow:0 14px 50px #02071788;')
 btn('',rings[tab],at(a,38,w,6)+accent+'letter-spacing:.23em;font-size:.84em;')
 btn('',field.text||lbo||openOnly?'No worlds match these filters':'No worlds deployed in this ring yet',at(a,44,w,8)+'font-size:clamp(11px,2.9vw,1.16em);font-weight:600;')
 btn('allRings','←   All Worlds',at(a+w*.23,55,w*.54,6)+accent+'border:1px solid #87dbff77;border-radius:5px;background:#37617f40;&:hover{background:#37617f90}')
 }
 kids.push(commands(v,[['back','Back','Esc','○'],['story','Story / LBO','X','L3'],['search','Search','/','△'],row.length&&['random','Random','R','□'],row.length&&['favorite',fav.has(chosen)?'★ Saved':'☆ Favorite'],row.length&&['go','Select','Enter','✕',true]],(id,b)=>keys.push([id,b])))
 if(modal){
 for(let b of kids)destroy(b);kids=[];keys=[]
 let [sx,sy,W,H]=[0,0,canvas.width,canvas.height],A=Math.min(W*.92,850,H*1.55),B=Math.min(720,H*.88),X=(W-A)/2,Y=(H-B)/2,F=Math.max(10,Math.min(A/32,B/37,18)),rect=(x,y,w,h)=>`left:${X+A*x/100}px;top:${Y+B*y/100}px;width:${A*w/100}px;height:${B*h/100}px;font-size:${F}px;`,soft='color:#98b8cf;letter-spacing:.12em;',start=Math.max(0,Math.min(row.length-6,row.indexOf(chosen)-4))
 btn('back','','inset:0;background:#01091494;backdrop-filter:blur(7px);cursor:default;')
 btn('','',rect(0,0,100,100)+sg.frame)
 btn('','WORLD SEARCH',rect(5,1,56,9)+'justify-content:flex-start;letter-spacing:.2em;color:#b3edff;')
 btn('back',pointer.touch?'×':'Esc   ×',rect(78,1,20,9)+soft)
 btn('focus','',rect(5,11,90,11)+sg.well)
 btn('','',`left:${X+A*.091-F*.5}px;top:${Y+B*.165-F*.52}px;width:${F}px;height:${F}px;border:2px solid #aaeaff;border-radius:50%;pointer-events:none;`)
 btn('','',`left:${X+A*.091+F*.25}px;top:${Y+B*.165+F*.43}px;width:${F*.58}px;height:2px;background:#aaeaff;transform:rotate(45deg);pointer-events:none;`)
 if(!field.text)btn('','Find a world or franchise',rect(15,11,70,11)+'justify-content:flex-start;color:#7c9ab1;pointer-events:none;')
 else btn('wipe','×',rect(84,11,11,11)+`font-size:${F*1.6}px;`)
 field.style=`position:absolute;left:${sx+X+A*.15}px;top:${sy+Y+B*.165-F*.76}px;width:${A*.68}px;height:${F*1.6}px;font:500 ${F*1.22}px Arial;${sg.typeface}z-index:301;`
 for(let [k,s,on,x] of [['open','Open world',openOnly,5],['lbo','Has LBO',lbo,38]])btn(k,(on?'✓  ':'+  ')+s,rect(x,23,32,8)+'justify-content:flex-start;letter-spacing:.03em;'+(on?accent:muted))
 btn('',row.length+' / '+worlds.length,rect(73,23,22,8)+soft+'justify-content:flex-end;')
 row.slice(start,start+6).forEach((i,j)=>{let y=32+j*9.4,o=worlds[i],sel=chosen===i
 btn('result'+i,'',rect(5,y,90,9)+(sel?'background:linear-gradient(90deg,#3b7a9966,#5682b120);border-left:2px solid #9beaff;':'border-top:1px solid #ceeaff19;')+'&:hover{background:#77cfff2e;}')
 btn('','',rect(7,y+1.5,19,6)+`background:url("${o.logo}") center/contain no-repeat;pointer-events:none;`)
 btn('',o.name,rect(30,y,59,9)+'justify-content:flex-start;white-space:normal;pointer-events:none;'+(sel?'color:white;':muted))
 if(sel)btn('','→',rect(89,y,5,9)+accent+'pointer-events:none;')})
 if(!row.length)btn('wipe','No matches   /   Reset search',rect(8,46,84,18)+accent)
 btn('wipe','Reset',rect(5,89,24,10)+'justify-content:flex-start;'+muted)
 btn('go','Apply filters   →',rect(42,89,53,10)+'justify-content:flex-end;'+accent)
 }
 if(!modal){
 const X=compact?47:4,Y=compact?2:9,W=compact?49:Math.max(19,23000/canvas.width),H=Math.max(5,Math.min(9,3500/canvas.height))
 btn('sort',(pointer.touch?'SORT':pad?'R3  SORT':'O  SORT')+'   /   '+orders[order]+'   ▾',at(X,Y,W,6)+'justify-content:'+(compact?'flex-end':'flex-start')+';font-size:.86em;letter-spacing:.07em;'+accent)
 if(sortCursor>=0){
 keys=[];btn('cancelSort','','inset:0;background:#01091766;cursor:default;')
 const top=compact?9:15,L=t?27:X,A=t?69:W
 btn('','',at(L,top,A,H*orders.length)+'background:linear-gradient(125deg,#152a3cfb,#08111ffa);border:1px solid #8bd6fa55;box-shadow:0 1em 3em #02091499;animation:sortIn .18s;@keyframes sortIn{from{opacity:0;translate:0 -5px}}')
 orders.forEach((o,i)=>btn('order'+i,(order===i?'✓    ':'      ')+o,at(L,top+i*H,A,H)+'padding-left:1em;justify-content:flex-start;font-size:.95em;&:hover{background-color:#8cdcff25;}'+(i===sortCursor?'box-shadow:inset 2px 0 #92eeff;background:#7bbefa20;color:white;':'')))
 }
 }
 ui=spawn({style:'position:absolute;inset:0;font:600 clamp(10px,1.8vmin,18px) Arial;color:white;z-index:200;',children:kids});ui.cleanCount=true;ui.newTheme=true;ui.searchCentered=true;present(modal?'world/search':'world',ui,modal)}


// Both surfaces select the same loop; prefer the actual attached sound to a cached index.
function menuTrack(index){
 const name=tracks[index]
 if(music?.of?.sound?.loop?.name!==name||playing!==index){
  music?.stop(.18);music=null;playing=index
 }
 if(name&&!music)music=sound(name,null,{loop:true,gain:.32,group:'music'})
}
export function archiveScore(p,franchise){
 const world=p.voyage.mode===2
 const active=p.voyage.mode===6&&franchise?worlds.findIndex(w=>w.profile===franchise.franchiseId):-1
 p.lboScore=active>=0
 if(!world){
  hoverSpy(active===8)
  menuTrack(active)
  if(music)music.gain=.32
 }else if(!sky&&ringHome){
  // One tick on the way back from a direct archive, before the ring is rebuilt.
  hoverSpy(ringHome.chosen===8);menuTrack(ringHome.chosen)
 }
 const menu=world||p.lboScore
 const keep=music?.of,spy=watchLoop()
 // Old local menu sounds can outlive the handle that started them after a live edit.
 // Never retire the world or mission score outside these menus.
 for(const t of having('sound/loop')){
  if(t===keep||t===spy)continue
  const l=t.sound.loop
  if(l.group!=='music')continue
  if(menu||(l.gain===Math.fround(.32)&&tracks.includes(l.name))){l.gain=0;destroy(t)}
 }
}
