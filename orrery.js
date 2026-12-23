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
function clear(){if(ui)destroy(ui);if(sky)destroy(sky);for(let o of shards)destroy(o);shards=[];music?.stop(.32);playing=-1;music=null;ui=sky=null;keys=[];field.style='display:none';field.textInput.focused=false;modal=false;zoom=0;sig=previous='';drag=null}
export function orbitCamera(c){if(!sky)return false;let u=Math.min(1,zoom/.47)**2,d=8-u*6.8;c.camera=.91;c.at=[12,0,1000+d*.29+(canvas.width<canvas.height?-.45:0),d];c.rotation=[-.23,0,0];return true}
on('frame',(_,dt)=>{if(!sky)return;if(mainCamera?.eye?.own?.voyage?.mode!==2){clear();return}offset*=Math.exp(-dt*8);let tall=canvas.width<canvas.height
 shards.forEach(o=>{let a=o.slot+offset,b=Math.abs(a),x=3.43*Math.sin(a*.88),s=(tall?.6:1)*(1-.41*Math.min(1,b));o.at=[12,x*(tall?.69:1),1000-.29*x+.08*Math.sin(time.now*1.5+a),-b*b*.76];o.rotation.y=.24*Math.sin(time.now*.53)+a*.71;o.size=[s,s,s]})
 let tint=[profiles.amity.skyHaze,[.55,.28,1],[.32,.55,.91],[.12,.44,.55],[.27,.73,.95],[.32,.59,.84]][chosen]||[.3,.55,.8],f=1-Math.exp(-dt*6),a=sky.astral,b=a.ink;a.ink=tint.map((v,i)=>[b.x,b.y,b.z][i]*(1-f)+v*f);a.strength=[profiles.amity.intensity,profiles.artisans.intensity,profiles.marvel.intensity,.43,3.15,light().intensity][chosen]*.46+.25;a.grain=chosen===0?profiles.amity.grain:.008
})
function choose(i){if(i==null)return;let d=row.indexOf(i)-row.indexOf(chosen);offset=Math.sign(d)*Math.min(1,Math.abs(d));chosen=i;cue(0)}
function scrub(n){if(!row.length)return;let a=abc.indexOf(worlds[chosen].franchise[0].toUpperCase());for(let j=1;j<=26;j++){let i=row.find(k=>worlds[k].franchise[0].toUpperCase()===abc[(a+j*n+26)%26]);if(i!=null)return choose(i)}}
export function orrery(p,n){let v=p.voyage;if(!sky){sky=spawn({astral:{ink:[.3,.5,.8]},at:[12,0,1000,0],passable:true});chosen=Math.max(0,v.destination-1);tab=0;lbo=openOnly=false;field.text='';previous=''}
 if(zoom){if(time.now-zoomStart>.47){recent.splice(0,recent.length,chosen,...recent.filter(i=>i!==chosen).slice(0,29));v.destination=chosen+1;v.mode=1;clear()}else zoom=time.now-zoomStart+.001;return}
 let key=keys.find(([k,b])=>b.press.pressed)?.[0];if(!key)key=n.pause||n.back?'back':n.search?'search':n.ok?'go':n.info||v.reload.pressed?'random':n.prev||v.ultimate.pressed?'prev':n.next||v.use.pressed?'next':n.left?'left':n.right?'right':n.up?'up':n.down?'down':''
 if(modal){if(key==='lbo')lbo=!lbo;if(key==='open')openOnly=!openOnly;if(key==='back'||key==='go'||key==='search'){modal=false;field.textInput.focused=false;field.style='display:none';if(key==='back'){field.text='';lbo=openOnly=false}}}
 else if(key==='back'){clear();return v.inGame?'resume':'title'}else if(key==='search'){modal=true;field.textInput.focused=true}
 else if(key==='prev'||key==='next'){tab=(tab+(key==='prev'?7:1))%8;offset=1.4;cue(1)}else if(key==='favorite'&&row.length){if(fav.has(chosen))fav.delete(chosen);else fav.add(chosen);cue(1)}
 let id=[tab,field.text,lbo,openOnly,fav.size].join(':');if(id!==previous){previous=id;row=(tab===7?recent:worlds.map((w,i)=>i)).filter(i=>{let w=worlds[i];return (!tab||tab===7||tab===6&&fav.has(i)||types[i]===tab)&&(!openOnly||w.spawn)&&(!lbo||missions(i).length)&&(w.name+' '+w.franchise).toLowerCase().includes(field.text.toLowerCase())});if(row.length&&!row.includes(chosen))chosen=row[0]}
 if(!modal&&row.length){let move=d=>choose(row[(row.indexOf(chosen)+d+row.length)%row.length]);if(key==='left'||key==='right')move(key==='left'?-1:1);if(key==='random')move(1+Math.floor(Math.random()*Math.max(1,row.length-1)));if(key==='go'){zoom=.001;zoomStart=time.now;cue(3)}
 if(pointer.wheel||time.now>until&&(v.lt.held||v.rt.held||key==='up'||key==='down')){scrub(pointer.wheel<0||v.lt.held||key==='up'?-1:1);until=time.now+.18;pointer.wheel=0}
 if(pointer.down){if(!drag)drag={x:pointer.x,y:pointer.y};let dx=pointer.x-drag.x;if(pointer.x<canvas.safeArea[0]+46){let a=Math.floor((pointer.y/canvas.height-.2)*46);let i=row.find(k=>worlds[k].franchise[0].toUpperCase()===abc[a]);if(i!=null&&chosen!==i)choose(i)}else if(Math.abs(dx)>62){move(dx<0?1:-1);drag.x=pointer.x}}else drag=null}
 let active=row.length?chosen:-1;if(playing!==active){music?.stop(.4);playing=active;music=tracks[active]?sound(tracks[active],null,{loop:true,gain:.32,group:'music'}):null}
 let token=[active,id,modal,canvas.width,canvas.height,pointer.touch].join('|');if(sig===token)return;sig=token
 for(let o of shards)destroy(o);shards=[];for(let j=-2;j<=2;j++){if(j< -Math.floor(row.length/2)||j>=Math.ceil(row.length/2))continue;let i=row[(row.indexOf(chosen)+j+row.length)%row.length],o=spawn({at:[12,0,1000,0],rotation:[0,0,0],size:[.01,.01,.01],passable:true,miniature:i+(Math.abs(j)>1?1000:0)});o.slot=j;shards.push(o)}
 draw(p)}
let zoomStart=0
