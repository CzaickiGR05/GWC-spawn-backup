import {sound as suitRustle} from 'lib/sound'
import {present,approach,leaveGlass} from './handoff'
import {portraitGrid,portraitFace} from './portraitGrid'
import {commands} from './commandLine'
import {wardrobeLine} from './principal'
import {reveal} from "./colliderShift"
import {touchFX,focusFX,enter,wheelFX} from './kinetic'
import {cue,pickTone} from './menuTone'
import {capKey,hint,heading} from './chrome'
import {cast,ENABLE_GANNOIDS_ECONOMY as economy} from './catalog'
import {equipped,equip} from './outfits'
import {spin,cleanup,studioPrint as bust,bust as fallback,backupBust} from './fitting'
import {sound} from './heroMix'
import {collider,hudPlate} from './wiki'
const ivory='#eefaff',gold='#93edff',steel='#9fbaca',red='#81dcff',navy='#0a1b26'
const center='display:flex;align-items:center;justify-content:center;',abs='position:absolute;',row='display:flex;align-items:center;',cap='font-weight:900;letter-spacing:.12em;',edge='border:1px solid #b4d3e33d;'
const clamp=(a,b,c)=>Math.max(b,Math.min(c,a))
const box=(style,text='',children=[])=>spawn({style,text,children})
const rect=(x,y,w,h)=>`${abs}left:${x}px;top:${y}px;width:${w}px;height:${h}px;`
const enabled=(s,p)=>!economy||s.isUnlocked||s.eligible?.(p)
function tick(ok=false){cue(ok?1:0)}
function picture(i,skin){let src=bust(i,skin)||backupBust(skin);return src?`background:#172739 url("${src}") center 12%/cover no-repeat;`:'background:linear-gradient(120deg,#14384a,#244556);'}
function badge(){return box(abs+'bottom:4%;right:4%;height:1.55em;width:1.55em;border-radius:50%;border:1px solid #fff9;background:#88f4ff;','',[box(abs+'top:24%;left:18%;width:65%;height:37%;border-left:2px solid #19212a;border-bottom:2px solid #19212a;transform:rotate(-45deg);')])}
function padlock(){return box(abs+center+'inset:0;background:#08192c88;','',[box('position:relative;width:1.3em;height:1em;border-radius:3px;background:#c4edff;','',[box(abs+'left:15%;width:70%;height:.9em;top:-.66em;border:2px solid #c4edff;border-radius:50% 50% 0 0;')])])}
function filter(s){s.clickedSkin=null;let tab=s.tabs[s.tab];s.list=tab.id===null?s.tabs.length===1||s.i===40||s.i===30||s.i===32?s.hero.skins:s.tabs.slice(1).flatMap(c=>s.hero.skins.filter(o=>o.categoryId===c.id)):s.hero.skins.filter(a=>a.categoryId===tab.id);if(!s.list.includes(s.skin))s.skin=s.list[0];s.first=0;s.slide=null;s.refresh=true;s.reveal=true}
export function openSkins(p,i){let hero=cast[i],cat=hero.skinCategories.map(c=>typeof c==="string"?{id:c,label:c,sortOrder:0}:c).filter(c=>hero.skins.some(o=>o.categoryId===c.id)).sort((a,b)=>a.sortOrder-b.sortOrder),skin=equipped(p,hero)
 const s=p.fittingRoom={hero,i,skin,tabs:i===21?cat:cat.length>1?[{id:null,label:'All'},...cat]:[{id:null,label:cat[0]?.label||'All'}],tab:i===21?Math.max(0,cat.findIndex(c=>c.id===skin.categoryId)):0,queue:[skin,...hero.skins.filter(o=>o!==skin)],actor:p.prismActor||{},failed:new Set(),angle:Math.PI,speed:0,zoom:0,target:0,wait:true,px:pointer.x,py:pointer.y}
 for(let c of having('eye'))s.look=[c.eye.look.turn,c.eye.look.tilt]
 p.prismActor=null;filter(s);tick();layout(p,s);spin(s,0)
}
function originOf(s){
 const t=s.skin
 if(t.isGwcogOriginal)return 'Gannon’s World Collider'
 if(s.i===20){const sources={'Ruins':'Marvel Comics · Ruins (1995)','DP3':'Deadpool & Wolverine (2024)','Cavillrine':'Deadpool & Wolverine (2024)','Rivals':'Marvel Rivals (2024)','Logan':'Logan (2017)','House of M':'Marvel Comics · House of M (2005)','Zombie':'Marvel Zombies (2005)','Brown Suit':'The Uncanny X-Men #139 (1980)','Marville':'Marvel Comics · Marville (2002)','Werewolf':'Marvel Comics · Werewolf variant'};if(sources[t.name])return sources[t.name]}
 const source=String(t.firstAppearance||t.source||t.subcategoryLabel||s.hero.universe).trim()
 return source===t.name&&source!==s.hero.universe?s.hero.universe+' · '+source:source
}
function layout(p,s){
 const first=!s.root;if(s.root)destroy(s.root);s.keys=[];s.tiles=[];s.refresh=false;s.reality=s.sameFaces=s.runway=s.voiceKey=s.newStrip=s.spacing=s.originLine=s.sourceCaption=true;s.rail=null;s.strip=null
 const [x,y,w,h]=canvas.safeArea,tall=w<h,small=h<495,u=Math.min(w/(tall?400:1240),h/(tall?800:740)),touch=pointer.touch,pad=!!p.voyage.padCheck.label,hero=s.hero,skin=s.skin,own=equipped(p,hero),index=s.list.indexOf(skin),nodes=[]
 const f=n=>`font-size:${Math.max(10,n*u)}px;`,num=i=>String(i).padStart(2,'0'),ink='color:#98e5fa;',muted='color:#9db3c8;',left=x+w*.055,footer=Math.max(39,h*.078),width=w*(tall?.89:.45),{cell,height}=portraitGrid(w,h),gap=Math.max(5,9*u),step=cell+gap,header=Math.max(31,44*u),caption=Math.max(24,32*u),gy=y+h-footer-height-caption-header-h*.045,cols=Math.max(1,Math.floor((width+gap)/step)),gridW=step*cols-gap,max=Math.max(0,s.list.length-cols),top=y+h*.05,stageB=tall?y+h*.48:y+h-footer
 function button(id,style,text='',children=[]){let b=spawn({style:style+';cursor:pointer;&:hover{color:white;filter:brightness(1.25)}',text,children,press:{}});s.keys.push([id,b]);return b}
 s.layout={cx:x+w*(tall?.5:.725),cy:y+h*(tall?.265:.455),sw:w*(tall?.88:.445),sh:h*(tall?.455:.89),stageL:tall?x:x+w*.51,stageR:x+w,top,stageB,bx:left+w*.105,by:gy+header+height*.45,bw:Math.max(cell*.95,Math.min(w*.16,h*.18)),gx:left,gy,gridW,gh:header+height+caption,header}
 s.max=max;s.cols=cols;s.rh=step;s.rows=1
 if(s.reveal){s.first=clamp(s.first,index-cols+1,index);s.reveal=false}
 if(s.reelIndex!==index||s.reelTab!==s.tab){s.reelIndex=index;s.reelTab=s.tab;let visible=s.list.slice(Math.floor(s.first),Math.floor(s.first)+cols);s.queue=[...new Set([skin,...visible,...s.queue])].filter(t=>!bust(s.i,t));s.age=0}
 s.first=clamp(s.first,0,max);s.slide=clamp(s.slide??s.first,0,max)
 s.liveStep=step
 if((s.i===23||s.i===24||s.i===25||s.i===26||s.i>=27||s.i===3&&s.list.slice(Math.floor(s.first),Math.ceil(s.first)+cols).some(t=>t.visualOverride?.cut===96)||s.tiles?.some(t=>t.t.dusk)||s.skin.dusk||s.skin.winter||s.skin.id==="spiderman_infinite_responsibility")){let y0=gy+header,y1=y0+height
 nodes.push(box(rect(0,0,canvas.width,y0)+'background:linear-gradient('+(tall?s.i===3?'0deg,#04101d 37%,transparent 49%':'0deg,#04101d,transparent 35%':'90deg,#040d19,#071626 32%,transparent 59%')+');'),box(rect(0,y1,canvas.width,canvas.height-y1)+(s.i>=27||s.i===3?(tall?'background:#051424;':`background:linear-gradient(90deg,#051424 ${left+gridW+10}px,transparent ${left+gridW+48}px);`):'background:linear-gradient(90deg,#051424 47%,transparent 59%);')))
 }else nodes.push(box(abs+'inset:0;pointer-events:none;background:linear-gradient('+(tall?'0deg,#04101d 52%,transparent 65%':'90deg,#040d19,#071626 32%,transparent 59%')+');'))
 nodes.push(box(rect(left,y,w*.89,h*.105)+row+cap+f(14)+'gap:1.25em;','',[box(ink,'WARDROBE'),box('width:3em;height:1px;background:#95dfff66;'),box('color:#d3dfec;',hero.name.toUpperCase()),...(!tall?[box('margin-left:auto;'+muted,hero.universe.toUpperCase())]:[])]))
 const start=y+h*(tall?.475:.145),title=Math.min((tall?31:62)*u,width/Math.max(4,...skin.name.split(' ').map(a=>a.length*.71))),cat=hero.skinCategories.find(c=>(c.id||c)===skin.categoryId)
 const details=[box(row+cap+f(13)+ink+'gap:1em;','',[box('width:1.7em;height:.16em;background:#94ebff;'),box('',String(cat?.label||skin.categoryId||'Collection').toUpperCase()),...(own===skin?[box('color:#a9ffdb;',' /   EQUIPPED')]:[])]),box(`font-size:${title}px;letter-spacing:-.045em;line-height:1.03;font-weight:800;margin:.2em 0 .17em;`,skin.name),box(f(tall?14:17)+ink+'font-weight:600;line-height:1.3;margin-bottom:.8em;','Origin   /   '+originOf(s)),box(f(18)+'line-height:1.45;max-width:36em;color:#ccdaea;',skin.description),box(f(14)+muted+'line-height:1.5;margin-top:.95em;',(skin.shaderProfile||'pbr_realistic').replace(/_/g,' '))]
 nodes.push(spawn({style:rect(left,start,width,gy-start-gap)+'overflow-y:auto;',children:details,scroll:{}}))
 let tabW=gridW-Math.max(57,82*u),L=Math.max(22,27*u),fs=Math.max(10,13*u),off=0,mid=0
 if(s.tabs.length>1){let items=s.tabs.map((t,j)=>{let a=j===s.tab,len=Math.max(52,t.label.length*fs*.93+26*u),pos=off;off+=len;if(a)mid=pos+len/2;return button('tab'+j,rect(pos,0,len,header-gap)+center+f(13)+cap+(a?'color:white;border-bottom:2px solid #99ebff;':muted),t.label.toUpperCase())})
 let view=tabW-L*2;s.limit=Math.max(0,off-view);s.tabGoal=clamp(mid-view/2,0,s.limit);s.shift=clamp(s.shift??s.tabGoal,0,s.limit);s.track=q=>rect(-q,0,off,header);s.strip=box(s.track(s.shift),'',items)
 nodes.push(button('prev',rect(left,gy,L,header-gap)+center+muted+f(13),touch?'‹':pad?'L1':'Q'),box(rect(left+L,gy,view,header)+'overflow:hidden;','',[s.strip]),button('next',rect(left+tabW-L,gy,L,header-gap)+center+muted+f(13),touch?'›':pad?'R1':'E'))}
 nodes.push(box(rect(left+tabW,gy,gridW-tabW,header-gap)+row+'justify-content:flex-end;'+f(14)+muted,num(index+1)+' / '+num(s.list.length)))
 let items=s.list.map((t,j)=>{let a=t===skin,src=bust(s.i,t)||fallback(s.i,t)||backupBust(t);s.tiles.push({dx:left+j*step,liveY:gy+header,dy:gy,w:cell,h:height,t});return button('pick'+j,rect(j*step,0,cell,height+caption)+`opacity:${a?1:.76};transition:opacity .16s;&:hover{opacity:1;}`,'',[box(rect(0,0,cell,height)+'overflow:hidden;','',[(s.i===23||s.i===24||s.i===25||s.i===26||s.i>=27||s.i===3&&t.visualOverride?.cut===96||t.dusk||t.winter||t.id==="spiderman_infinite_responsibility"&&!src)?box(abs+'inset:0;border:1px solid #a9ddff55;'):src?box(portraitFace(src,a)):box(abs+center+cap+f(17)+'inset:0;background:linear-gradient(120deg,#153044,#0a192c);color:#789db6;',num(j+1)),...(!enabled(t,p)?[padlock()]:[]),...(own===t?[box(abs+'top:0;right:0;border-top:1em solid #94fada;border-left:1em solid transparent;')]:[]),...(a?[box(abs+'inset:0;border:2px solid #a7f1ff;')]:[])]),box(rect(0,height,cell,caption)+center+f(12)+'text-align:center;line-height:1.05;overflow:hidden;'+(a?ink:'color:#d6e3ed;'),t.name)])})
 s.moveGrid=q=>rect(-q*step,0,step*s.list.length,height+caption);s.sheet=box(s.moveGrid(s.slide),'',items)
 nodes.push(box(rect(left,gy+header,gridW,height+caption)+'overflow:hidden;','',[s.sheet]))
 s.moveThumb=q=>rect(q*gridW/s.list.length,0,gridW*cols/s.list.length,2)+'background:#8ddeff;';s.thumb=box(s.moveThumb(s.slide));if(max){nodes.push(box(rect(left,gy+header+height+caption+2,gridW,2)+'background:#8293aa55;','',[s.thumb]));for(let d of [-1,1])nodes.push(button(d<0?'earlier':'later',rect(d<0?left-L:left+gridW,gy+header,L,height)+center+f(27)+ink,d<0?'‹':'›'))}
 nodes.push(commands({padCheck:{label:pad}},[['back','Back','Esc','○'],!tall&&!touch&&!small&&[null,'Browse','← →','D-pad'],!tall&&!touch&&[null,'Rotate','Drag','R'],!tall&&!touch&&!small&&[null,'Zoom','Scroll','L2 / R2'],touch&&['less','−'],touch&&['more','+'],s.hero.isSpeaking&&['voice','Voice','I','□'],['reset','Reset','R','R3'],['equip',own===skin?'Equipped':'Equip','Enter','✕',true]].filter(Boolean),(k,b)=>s.keys.push([k,b]),rect(x,y+h-footer,w,footer),w))
 s.root=box(';'+abs+'inset:0;font-family:Segoe UI,Arial,sans-serif;color:#edf8ff;z-index:110;','',nodes);present('wardrobe',s.root);s.signature=[x,y,w,h,pad,pointer.touch].join('/')
}
function focus(s,t){if(!t||s.skin===t)return;s.skin=t;if(!bust(s.i,t)&&s.queue[0]!==t){s.queue=[t,...s.queue.filter(a=>a!==t)];s.age=0}s.refresh=true;s.reveal=true;tick()}
import {thorPhotos} from './odinson'
let wardrobeTime=0,wardrobeFrame=0
on("frame",(_,elapsed)=>{wardrobeTime+=Math.min(.065,elapsed)})
export function skinStep(p,dt,n){
 if(p.fittingRoom?.i===40&&p.fittingRoom.hero!==cast[40]){cleanup(p.fittingRoom);destroy(p.fittingRoom.root);openSkins(p,40)}
 let current=p.fittingRoom;if(current&&(!current.skin||current.i===41&&current.hero!==cast[41]||current.i===32&&(current.hero!==cast[32]||current.tabs.length!==cast[32].skinCategories.length+1)||current.i===31&&current.hero!==cast[31]||current.i===30&&current.hero!==cast[30]||current.i===27&&current.hero!==cast[27]||current.i===22&&current.hero!==cast[22]||current.i===5&&current.hero!==cast[5])){cleanup(current);if(current.root?.style!==undefined)destroy(current.root);openSkins(p,current.i);return}
 if(p.fittingRoom.i===20&&p.fittingRoom.printsReady!==31){p.fittingRoom.refresh=true;p.fittingRoom.printsReady=31;filter(p.fittingRoom)}
 if(p.player===me&&p.fittingRoom.i===20&&(p.fittingRoom.hero.skins.length!==cast[20].skins.length||p.fittingRoom.hero!==cast[20]||p.fittingRoom.hero!==cast[20])){let old=p.fittingRoom;cleanup(old);destroy(old.root);openSkins(p,20)}
 if(p.player===me&&p.fittingRoom.i===3&&!p.fittingRoom.refitFive){let s=p.fittingRoom;if(s.hero!==cast[3]){cleanup(s);destroy(s.root);openSkins(p,3);s=p.fittingRoom}s.refitFive=true;s.queue.sort((a,b)=>Number(!!b.parkerRefit)-Number(!!a.parkerRefit));s.refresh=true}
 if(p.player===me&&p.fittingRoom.i===29&&(p.fittingRoom.hero!==cast[29]||p.fittingRoom.tabs.length!==cast[29].skinCategories.length+1)){cleanup(p.fittingRoom);destroy(p.fittingRoom.root);openSkins(p,29)}
 if(p.player===me&&p.fittingRoom.i===19&&p.fittingRoom.hero!==cast[19]){cleanup(p.fittingRoom);destroy(p.fittingRoom.root);openSkins(p,19)}
 if(p.player===me&&p.fittingRoom.i===18&&p.fittingRoom.hero!==cast[18]){cleanup(p.fittingRoom);destroy(p.fittingRoom.root);openSkins(p,18)}
 if(!dt)dt=Math.min(.05,wardrobeTime-wardrobeFrame);wardrobeFrame=wardrobeTime
 if(p.player===me&&p.fittingRoom.i===3&&!p.fittingRoom.onePortrait){let s=p.fittingRoom;if(s.hero.skins.length!==cast[3].skins.length){cleanup(s);destroy(s.root);openSkins(p,3);s=p.fittingRoom}let t=s.hero.skins.find(a=>a.visualOverride?.cut===97);if(t&&!bust(3,t)){s.queue=[t,...s.queue.filter(a=>a!==t)];s.age=0;s.failed.delete(t)}s.onePortrait=true;s.refresh=true}
 if(p.player===me&&p.fittingRoom.i<2&&p.fittingRoom.hero!==cast[p.fittingRoom.i]){let old=p.fittingRoom;cleanup(old);destroy(old.root);openSkins(p,old.i)}
 if(p.player===me&&[0,1,6,7,13].includes(p.fittingRoom.i)&&p.fittingRoom.customRefit!==2){let s=p.fittingRoom;s.customRefit=2;s.centerRevision=null;s.queue=[s.skin,...s.hero.skins.filter(t=>t!==s.skin)];s.refresh=true}
 if(p.player===me&&p.fittingRoom.i===17&&p.fittingRoom.hero.skins.length!==cast[17].skins.length){cleanup(p.fittingRoom);destroy(p.fittingRoom.root);openSkins(p,17)}
 if(p.player===me&&p.fittingRoom.i===16&&p.fittingRoom.hero.skins[11]?.thumbnailAsset!==cast[16].skins[11]?.thumbnailAsset){cleanup(p.fittingRoom);destroy(p.fittingRoom.root);openSkins(p,16)}
 if(p.player===me&&p.fittingRoom.i===14&&p.fittingRoom.gwenBatch!==cast[14].skins){cleanup(p.fittingRoom);destroy(p.fittingRoom.root);openSkins(p,14);p.fittingRoom.gwenBatch=cast[14].skins}
 if(p.player===me&&p.fittingRoom.i===13&&p.fittingRoom.hero!==cast[13]){cleanup(p.fittingRoom);destroy(p.fittingRoom.root);openSkins(p,13)}
 if(p.player===me&&p.fittingRoom.i===13&&p.fittingRoom.bustBatch!==thorPhotos){if(p.fittingRoom.tabs.length!==cast[13].skinCategories.length+1){cleanup(p.fittingRoom);destroy(p.fittingRoom.root);openSkins(p,13)}p.fittingRoom.bustBatch=thorPhotos;p.fittingRoom.refresh=true}
 if(p.player===me&&p.fittingRoom.i===6&&p.fittingRoom.hero!==cast[6]){cleanup(p.fittingRoom);destroy(p.fittingRoom.root);openSkins(p,6)}
 if(p.player===me&&p.fittingRoom.i===7&&p.fittingRoom.hero!==cast[7]){cleanup(p.fittingRoom);destroy(p.fittingRoom.root);openSkins(p,7)}
 if(p.player===me&&p.fittingRoom.i===7&&!p.fittingRoom.reelRun){let s=p.fittingRoom;s.reelRun=true;s.refresh=true;s.queue=[...s.hero.skins.filter(t=>t.lehighRefit).sort((a,b)=>16*(+(b.name==="SSR Field")-+(a.name==="SSR Field"))+4*(!!b.terminal-!!a.terminal)+2*(!!b.vanguard-!!a.vanguard)+!!b.reel-!!a.reel),...s.queue.filter(t=>!t.lehighRefit)]}
 if(!p.fittingRoom.sourceCaption)layout(p,p.fittingRoom)
 const s=p.fittingRoom,priorSkin=s.skin,v=p.voyage,l=s.layout,key=s.keys.find(([k,b])=>b.press.pressed)?.[0],x=pointer.x,y=pointer.y,dx=x-s.px,dy=y-s.py;s.px=x;s.py=y
 if(s.deploy){spin(s,dt);if(s.inspect<=0){cleanup(s);destroy(s.root);p.fittingRoom=null;for(let c of having('eye'))if(s.look){c.eye.look.turn=s.look[0];c.eye.look.tilt=s.look[1]}p.outfitDeploy=s.i}return}
 if(key==='back'||n.back||n.pause){if(s.swapped)reveal();cue(2);cleanup(s);destroy(s.root);p.fittingRoom=null;for(let c of having('eye'))if(s.look){c.eye.look.turn=s.look[0];c.eye.look.tilt=s.look[1]}return}
 const overGrid=x>=l.gx&&x<=l.gx+l.gridW&&y>=l.gy&&y<=l.gy+l.gh,stage=x>=l.stageL&&x<=l.stageR&&y>=l.top&&y<=l.stageB
 if(s.tabs.length>1){let change=v.pageRight.pressed||v.use.pressed||key==='next'?1:v.pageLeft.pressed||v.ultimate.pressed||key==='prev'?-1:0
 if(change||key?.startsWith('tab')){s.tab=change?(s.tab+change+s.tabs.length)%s.tabs.length:Number(key.slice(3));filter(s);tick()}}
 let delta=n.up?-s.cols:n.down?s.cols:n.left?-1:n.right?1:0
 if(delta){let i=s.list.indexOf(s.skin),j=i+delta
 focus(s,s.list[clamp(j,0,s.list.length-1)])}
 if(key==='earlier'||key==='later')s.first=clamp(Math.round(s.first)+(key==='later'?1:-1)*s.cols,0,s.max)
 if(pointer.wheel&&overGrid&&s.strip&&y<l.gy+l.header){s.tabGoal=clamp(s.tabGoal+pointer.wheel,0,s.limit)}else if(pointer.wheel&&overGrid&&s.max){s.first=clamp(Math.round(s.first)+Math.sign(pointer.wheel),0,s.max)}
 else if(pointer.wheel&&(stage||overGrid||x<=l.stageR))s.target-=pointer.wheel*.0018
 if(s.rail&&(key==='rail'||s.keys.some(([k,b])=>k==='rail'&&b.press.held))){s.first=clamp((y-s.rail.y)/s.rail.len*(s.max+s.rows)-s.rows*.5,0,s.max)}
 if((dx||dy)&&!pointer.touch&&!s.drag&&!delta&&overGrid&&!pointer.wheel&&Math.abs(s.slide-s.first)<.01&&y>l.gy+l.header)for(let b of s.tiles)if(x>=b.dx-s.slide*s.rh&&x<=b.dx+b.w-s.slide*s.rh&&y>=b.dy+l.header&&y<=b.dy+l.header+b.h)focus(s,b.t)
 let twice=false
 if(key?.startsWith('pick')){
  const chosen=s.list[Number(key.slice(4))]
  focus(s,chosen)
  twice=!!chosen&&s.clickedSkin===chosen&&wardrobeTime-s.clickedAt<=.45
  s.clickedSkin=twice?null:chosen;s.clickedAt=wardrobeTime
 }else if(key||delta||pointer.wheel||pointer.down)s.clickedSkin=null
 if(priorSkin!==s.skin){s.oldLook=s.actor.previewSkin||priorSkin;s.sweep=0}
 if(key==='voice'||v.info.pressed)wardrobeLine(p,s.i,s.skin)
 if(twice||key==='equip'||n.ok){s.clickedSkin=null;if(enabled(s.skin,p)){const prior=equipped(p,s.hero);s.swapped=true;s.inspect=.62;equip(p,s.hero,s.skin);if(s.i===39&&s.skin.slot===4)suitRustle('cdn/sfx-eerie-hollow-breath-inhale-and-faint-fluorescent-hum.mp3',null,{gain:.4});if(s.i===38&&s.skin.slot>1)suitRustle(s.skin.slot===2?'cdn/sfx-wet-creeping-mycelium-crackle-low-static-hum.mp3':'cdn/sfx-retro-block-clack-eight-bit-static-buzz.mp3',null,{gain:.24});if(s.i===37&&s.skin.slot>1)suitRustle(s.skin.slot===2?'cdn/sfx-charcoal-scrape-airy-echo-no-words.mp3':'cdn/sfx-starched-shirt-rustle-soft-fluorescent-hum.mp3',null,{gain:.26});if(s.i===36&&s.skin.slot>1)suitRustle(s.skin.slot===2?'cdn/sfx-plastic-sheet-crinkle-hollow-bamboo-clack.mp3':'cdn/sfx-short-retro-disc-spin-and-grainy-wood-creak.mp3',null,{gain:.28});
 if(s.skin.winter||s.i>=22||s.skin.id==="spiderman_infinite_responsibility"||s.skin.regalia&&prior!==s.skin)wardrobeLine(p,s.i,s.skin)
 if(v.mode===1&&prior!==equipped(p,s.hero)){
  s.deploy=true
 }
 reveal(true);s.refresh=true;tick(true);}else tick()}
 if(pointer.touch&&s.max&&overGrid&&y>=l.gy+l.header){
 if(s.touchY==null||(!pointer.down&&!s.keys.some(([k,b])=>k.startsWith('pick')&&b.press.held)))s.touchY=x
 s.first=clamp(s.first+(s.touchY-x)/s.rh,0,s.max);s.touchY=x
 }else s.touchY=null
 let starting=!s.down&&pointer.down;if(!pointer.down)s.drag=false;else if(starting&&stage)s.drag=true;s.down=pointer.down
 let axis=0;for(let g of navigator.getGamepads?.()||[])if(g?.axes&&Math.abs(g.axes[2])>.14){axis=g.axes[2];break}
 if(s.drag){let a=clamp(starting?0:dx,-120,120)*.012;s.angle+=a;s.speed=clamp(.42*s.speed+.58*a/Math.max(.004,dt),-7,7)}else{s.speed+=(axis*3.7-s.speed)*(1-Math.exp(-7.5*dt));s.angle+=s.speed*dt}
 if(!v.rt.held)s.wait=false
 s.target=clamp(s.target+((v.rt.held&&!s.wait?1:0)-(v.lt.held?1:0))*dt*.85+(key==='more'?.25:key==='less'?-.25:0),0,1);s.zoom+=(s.target-s.zoom)*(1-Math.exp(-12*dt))
 if(key==='reset'||v.open.pressed||(v.reload.pressed&&!v.pageLeft.pressed)){s.zoom=s.target=s.speed=0;s.angle=Math.PI;tick()}
 if(!s.sameFaces||!s.sheet||s.refresh||s.signature!==[...canvas.safeArea,!!v.padCheck.label,pointer.touch].join('/'))layout(p,s)
 if(s.sheet?.style!==undefined&&s.thumb?.style!==undefined&&Math.abs(s.first-s.slide)>0){s.slide+=(s.first-s.slide)*(1-Math.exp(-dt*(pointer.touch?26:15)));if(Math.abs(s.slide-s.first)<.001)s.slide=s.first;s.sheet.style=s.moveGrid(s.slide);s.thumb.style=s.moveThumb(s.slide)}
 if(s.strip&&pointer.touch&&overGrid&&y<l.gy+l.header){if(s.keys.some(([k,b])=>k.startsWith('tab')&&b.press.held)){if(s.swipeX!=null)s.tabGoal=clamp(s.tabGoal+s.swipeX-x,0,s.limit);s.swipeX=x}else s.swipeX=null}else s.swipeX=null
 if(s.strip){s.shift+=(s.tabGoal-s.shift)*(1-Math.exp(-18*dt));s.strip.style=s.track(s.shift);}
 spin(s,dt)
}


// Retire floating equip notices from open sessions. Status stays on the skin card.
let retired=false
on('frame',()=>{if(retired)return;retired=true;for(const b of having('text','style'))if(b.text==='EQUIPPED'&&b.style.includes('translateX(-50%)'))destroy(b)})
