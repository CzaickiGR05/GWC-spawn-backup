import {worlds,LevelManager,ENABLE_GANNOIDS_ECONOMY} from './catalog'
import {light,stops} from './falls'
import {sites} from './cunningham'
import {owls} from './marvel'
import {profiles} from './profiles'
import {cue} from './menuTone'
import {sound} from './heroMix'
const tracks=['cdn/value.551eaba38102cdf7b8b33bb1c1118018ee864c4a4d97deb022b62bc5da7558af.mp3','cdn/music-artisans-home-whimsical-marimba-kmg2kr7w.mp3','cdn/hub-base-track-quiet-npbk0hzg.mp3','cdn/music-friday-the-thirteenth-waiting-lobby-v5isn8s1.mp3','cdn/music-haggstrom-peaceful-piano-lgwc09h2.mp3','cdn/music-winter-holiday-bells-celesta-mischievous-strings-loop.mp3']
const rings=['ALL WORLDS','CINEMA','COMICS','ANIMATION','GAMING','TV','FAVORITES','RECENT'],types=[1,4,2,1,4,1],abc='ABCDEFGHIJKLMNOPQRSTUVWXYZ',fav=new Set(),recent=[]
let ui,sky,keys=[],tab=0,chosen=0,row=[],shards=[],sig='',music,playing=-1,zoom=0,modal=false,lbo=false,openOnly=false,drag=null,offset=0,until=0,previous='',slot=0
const field=spawn({text:'',textInput:{},style:'display:none'})
const missions=i=>LevelManager.missions.filter(m=>!m.locked&&(i===0?m.character<2:i===2&&m.character>=3))
function clear(){if(ui)destroy(ui);if(sky)destroy(sky);for(let o of shards)destroy(o);shards=[];music?.stop(.32);playing=-1;music=null;ui=sky=null;keys=[];field.style='display:none';field.textInput.focused=false;modal=false;zoom=0;sig=previous='';drag=null;offset=0}
export function orbitCamera(c){if(!sky)return false;let u=Math.min(1,zoom/.47)**2,d=8-u*6.8;c.camera=.91;c.at=[12,0,1000+d*.29+(canvas.width<canvas.height?-.45:0),d];c.rotation=[-.23,0,0];return true}
on('frame',(_,dt)=>{if(!sky)return;if(mainCamera?.eye?.own?.voyage?.mode!==2){clear();return}offset*=Math.exp(-Math.min(dt,.05)*9);if(Math.abs(offset)<.001)offset=0
 layout()
 let tint=[profiles.amity.skyHaze,[.55,.28,1],[.32,.55,.91],[.12,.44,.55],[.27,.73,.95],[.32,.59,.84]][chosen]||[.3,.55,.8],f=1-Math.exp(-dt*6),a=sky.astral,b=a.ink;a.ink=tint.map((v,i)=>[b.x,b.y,b.z][i]*(1-f)+v*f);a.strength=[profiles.amity.intensity,profiles.artisans.intensity,profiles.marvel.intensity,.43,3.15,light().intensity][chosen]*.46+.25;a.grain=chosen===0?profiles.amity.grain:.008
})
// Recycle only at the invisible back of the orbit. Keep the fractional
// travel from the last swipe, including when crossing the index seam.
function layout(){
 let n=row.length,tall=canvas.width<canvas.height,center=row.indexOf(chosen),base=Math.round(-offset)
 for(let j=0;j<shards.length;j++){
  let o=shards[j],k=n===1?0:base+j-3,a=k+offset,b=Math.abs(a),i=row[((center+k)%n+n)%n]
  if(o.miniature!==i)o.miniature=i
  o.slot=k
  // Match the ellipse in the sky in camera coordinates, then unproject the plinth.
  let radius=Math.min(.84,canvas.width/canvas.height*.377),phase=a*.676
  let px=radius*Math.sin(phase),py=.078-.11*px-.135*Math.cos(phase)
  let depth=8.23+.34*b*b,u=Math.min(1,Math.max(0,3-b)),s=Math.min(1,radius/.65)*(1-.29*Math.min(2,b))*u*u*(3-2*u)
  let c=Math.cos(.23),sn=Math.sin(.23)
  o.at=[12,px*depth,1002.32-(tall?.45:0)+depth*(py*c-sn),8-depth*(c+py*sn)];o.rotation.y=.24*Math.sin(time.now*.53)+a*.71;o.size=[s,s,s]
 }
}
function choose(i,step){if(i==null||chosen===i)return;let d=row.indexOf(i)-row.indexOf(chosen);if(Math.abs(d)>row.length/2)d-=Math.sign(d)*row.length;offset+=step??d;chosen=i;cue(0)}
function scrub(n){if(!row.length)return;let a=abc.indexOf(worlds[chosen].franchise[0].toUpperCase());for(let j=1;j<=26;j++){let i=row.find(k=>worlds[k].franchise[0].toUpperCase()===abc[(a+j*n+26)%26]);if(i!=null)return choose(i)}}
export function orrery(p,n){let v=p.voyage;if(ui&&!ui.thinMenu){destroy(ui);ui=null;previous=""}if(!sky){sky=spawn({astral:{ink:[.3,.5,.8]},at:[12,0,1000,0],passable:true});chosen=Math.max(0,v.destination-1);tab=0;lbo=openOnly=false;field.text='';previous=''}
 if(zoom){if(time.now-zoomStart>.47){recent.splice(0,recent.length,chosen,...recent.filter(i=>i!==chosen).slice(0,29));v.destination=chosen+1;v.mode=1;clear()}else zoom=time.now-zoomStart+.001;return}
 let key=keys.find(([k,b])=>b.press.pressed)?.[0];if(!key)key=n.pause||n.back?'back':n.search?'search':n.ok?'go':n.info||v.reload.pressed?'random':n.prev||v.ultimate.pressed?'prev':n.next||v.use.pressed?'next':n.left?'left':n.right?'right':n.up?'up':n.down?'down':''
 if(modal&&['random','prev','next'].includes(key))key='';if(modal){if(key==='lbo')lbo=!lbo;if(key==='open')openOnly=!openOnly;if(key==='back'||key==='go'||key==='search'){modal=false;field.textInput.focused=false;field.style='display:none';if(key==='back'){field.text='';lbo=openOnly=false}}}
 else if(key==='back'){clear();return v.inGame?'resume':'title'}else if(key==='search'){modal=true;field.textInput.focused=true}
 else if(key==='prev'||key==='next'){tab=(tab+(key==='prev'?7:1))%8;offset=1.4;cue(1)}else if(key==='favorite'&&row.length){if(fav.has(chosen))fav.delete(chosen);else fav.add(chosen);cue(1)}
 let id=[tab,field.text,lbo,openOnly,fav.size].join(':');if(id!==previous){previous=id;offset=0;row=(tab===7?recent:worlds.map((w,i)=>i)).filter(i=>{let w=worlds[i];return (!tab||tab===7||tab===6&&fav.has(i)||types[i]===tab)&&(!openOnly||w.spawn)&&(!lbo||missions(i).length)&&(w.name+' '+w.franchise).toLowerCase().includes(field.text.toLowerCase())});if(row.length&&!row.includes(chosen))chosen=row[0]}
 if(!modal&&row.length){let move=d=>choose(row[(row.indexOf(chosen)+d+row.length)%row.length],Math.abs(d)===1?d:undefined);if(key==='left'||key==='right')move(key==='left'?-1:1);if(key==='random')move(1+Math.floor(Math.random()*Math.max(1,row.length-1)));if(key==='go'){zoom=.001;zoomStart=time.now;cue(3)}
 if(pointer.wheel||time.now>until&&(v.lt.held||v.rt.held||key==='up'||key==='down')){scrub(pointer.wheel<0||v.lt.held||key==='up'?-1:1);until=time.now+.18;pointer.wheel=0}
 if(pointer.down){if(!drag)drag={x:pointer.x,y:pointer.y};let dx=pointer.x-drag.x;if(pointer.x<canvas.safeArea[0]+46){let a=Math.floor((pointer.y/canvas.height-.2)*46);let i=row.find(k=>worlds[k].franchise[0].toUpperCase()===abc[a]);if(i!=null&&chosen!==i)choose(i)}else if(Math.abs(dx)>62){move(dx<0?1:-1);drag.x=pointer.x}}else drag=null}
 let active=row.length?chosen:-1;if(playing!==active){music?.stop(.4);playing=active;music=active<0?null:sound(tracks[active]||'cdn/music-majestic-dimensional-odyssey-slow-orchestral-synth-strings-brass-arpeggios-sweeping-title-theme-loop.mp3',null,{loop:true,gain:.32,group:'music'})}
 let token=[active,id,modal,canvas.width,canvas.height,pointer.touch].join('|');if(ui&&sig===token)return;sig=token
 let count=row.length>1?7:row.length
 while(shards.length>count)destroy(shards.pop())
 while(shards.length<count)shards.push(spawn({at:[12,0,1000,0],rotation:[0,0,0],size:[.01,.01,.01],passable:true,miniature:chosen}))
 layout()
 renderRing(p)}
let zoomStart=0
function renderRing(p){if(ui)destroy(ui);keys=[];let kids=[],w=worlds[chosen],t=canvas.width<canvas.height,btn=(key,text,css)=>{let b=spawn({style:'position:absolute;display:flex;align-items:center;justify-content:center;white-space:pre;'+(key?'cursor:pointer;letter-spacing:.12em;color:#bbcede;text-shadow:0 1px 5px #000;&:hover{color:white;text-shadow:0 0 9px #70caff}':'')+css,text,...(key?{press:{}}:{})});kids.push(b);if(key)keys.push([key,b])},h='height:10%;',bottom='bottom:2%;'+h
 btn('','DIMENSIONAL ORRERY   /   SELECT WORLD','top:4%;left:4%;font-size:1.24em;letter-spacing:.06em');btn('prev','‹','left:4%;top:10%;width:10%;'+h);btn('',rings[tab]+'    /    '+row.length,'left:15%;top:10%;width:42%;'+h);btn('next','›','left:58%;top:10%;width:10%;'+h);btn('favorite',fav.has(chosen)?'★':'☆','right:4%;top:10%;width:12%;font-size:1.6em;'+h)
 btn('',abc.split('').join(t?'':'\n'),t?'left:0;width:100%;height:5%;top:21%;font-size:2.4vw;letter-spacing:.17em;color:#91acbf':'left:0;width:4%;height:56%;top:20%;font-size:1.32vh;line-height:2.14vh;color:#7797af')
 if(row.length){btn('left','‹',(t?'left:3%;top:55%;':'left:3%;top:48%;')+'width:10%;font-size:2em;'+h);btn('right','›',(t?'right:3%;top:55%;':'right:3%;top:48%;')+'width:10%;font-size:2em;'+h);let count=[10,7,owls.length,sites.length,w.owls?.length,stops.length][chosen],m=missions(chosen);btn('',w.logo?'':w.franchise,`left:10%;top:69%;width:27%;height:14%;background:url("${w.logo}") center/contain no-repeat;`);btn('',w.name.toUpperCase()+'\n'+count+' OWLs     /     LBO  '+(m.map(o=>p.voyage.cleared&(1<<(o.id-1))?'◆':'◇').join(' ')||'—')+(ENABLE_GANNOIDS_ECONOMY?'   '+p.voyage.gannoidsBalance:''),'left:42%;top:68%;height:16%;line-height:1.9;white-space:pre-wrap;text-shadow:0 2px 4px black;');btn('go','SELECT   →','right:2%;width:25%;color:#a5edff;font-weight:700;'+bottom)}else btn('','NO WORLDS IN THIS RING','left:10%;width:80%;top:48%;')
 ;['back','search','random'].forEach((k,i)=>btn(k,k.toUpperCase(),`left:${2+i*23}%;width:22%;`+bottom));if(modal){btn('','SEARCH BY NAME','inset:0;background:#031120ed;padding-bottom:33vh');field.style='position:absolute;left:18%;width:64%;top:35%;height:10%;background:#143349;color:white;font:18px Arial;z-index:301;';btn('open',(openOnly?'✓ ':'')+'OPEN WORLD','left:13%;top:50%;width:36%;'+h);btn('lbo',(lbo?'✓ ':'')+'HAS LBO','right:13%;top:50%;width:36%;'+h);btn('go','APPLY  /  '+row.length,'left:30%;width:40%;top:66%;'+h)}
 ui=spawn({style:'position:absolute;inset:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);font:600 clamp(10px,1.8vmin,18px) Arial;color:white;z-index:200;',children:kids});ui.thinMenu=true}
