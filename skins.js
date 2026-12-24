import {wardrobeLine} from './principal'
import {reveal} from "./colliderShift"
import {touchFX,focusFX,enter,wheelFX} from './kinetic'
import {cue,pickTone} from './menuTone'
import {capKey,hint,heading} from './chrome'
import {cast,ENABLE_GANNOIDS_ECONOMY as economy} from './catalog'
import {equipped,equip} from './outfits'
import {spin,cleanup,tileBust as bust,backupBust} from './fitting'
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
function padlock(){return box(abs+center+'inset:0;background:#08192c88;','',[box('position:relative;width:1.3em;height:1em;border-radius:3px;background:#fff1ce;','',[box(abs+'left:15%;width:70%;height:.9em;top:-.66em;border:2px solid #fff1ce;border-radius:50% 50% 0 0;')])])}
function filter(s){s.clickedSkin=null;let tab=s.tabs[s.tab];s.list=tab.id===null?s.tabs.length===1?s.hero.skins:s.tabs.slice(1).flatMap(c=>s.hero.skins.filter(o=>o.categoryId===c.id)):s.hero.skins.filter(a=>a.categoryId===tab.id);if(!s.list.includes(s.skin))s.skin=s.list[0];s.first=0;s.slide=null;s.refresh=true;s.reveal=true}
export function openSkins(p,i){let hero=cast[i],cat=hero.skinCategories.map(c=>typeof c==="string"?{id:c,label:c,sortOrder:0}:c).filter(c=>hero.skins.some(o=>o.categoryId===c.id)).sort((a,b)=>a.sortOrder-b.sortOrder),skin=equipped(p,hero)
 const s=p.fittingRoom={hero,i,skin,tabs:i===21?cat:cat.length>1?[{id:null,label:'All'},...cat]:[{id:null,label:cat[0]?.label||'All'}],tab:i===21&&skin.slot===5?1:0,queue:[skin,...hero.skins.filter(o=>o!==skin)],actor:p.prismActor||{},failed:new Set(),angle:Math.PI,speed:0,zoom:0,target:0,wait:true,px:pointer.x,py:pointer.y}
 for(let c of having('eye'))s.look=[c.eye.look.turn,c.eye.look.tilt]
 p.prismActor=null;filter(s);tick();layout(p,s);spin(s,0)
}
function layout(p,s){
 s.reality=true;const first=!s.root;if(s.root)destroy(s.root);s.keys=[];s.tiles=[];s.refresh=false
 const [x,y,w,h]=canvas.safeArea,portrait=w<h*.99,touch=pointer.touch||portrait,mini=h<490||w<760,u=Math.min(w/(portrait?390:1250),h/(portrait?780:740)),f=n=>`font-size:${Math.max(mini?10:11,n*u)}px;`,inset=w*.038,gap=9*u
 const hero=s.hero,skin=s.skin,own=equipped(p,hero),on=own===skin,available=enabled(skin,p),tabs=s.tabs.length>1,category=hero.skinCategories.find(c=>c.id===skin.categoryId),pad=!!p.voyage.padCheck.label
 const top=y+h*.12,bottom=y+h*.899,side=portrait?Math.round(w*.377):Math.min(w*.244,h*.535),gridW=portrait?w-2*inset:Math.min(w*.347,h*.73),gx=x+inset,gy=portrait?y+h*.577:top,gh=bottom-gy,rx=x+w-side-Math.max(inset,Math.min(w*.14,54)),ih=portrait?gy-top-gap:bottom-top,stageL=portrait?gx:gx+gridW,stageR=rx,stageB=top+ih,sw=stageR-stageL,sh=stageB-top
 const cx=(stageL+stageR)*.5,cy=top+sh*.47
 s.layout={cx,cy,sw:sw*.98,sh:sh*.88,bx:gx+gridW*.49,by:gy+gh*.34,bw:Math.min(gridW*.55,gh*.54,h*.32),stageL,stageR,stageB,top,gx,gy,gridW,gh}
 const nodes=[]
 function button(key,style,text='',kids=[]){let b=spawn({style:touchFX+';'+style+'cursor:pointer;&:hover{filter:brightness(1.3)}&:active{transform:scale(.96)}',text,children:kids,press:{}});s.keys.push([key,b]);return b}
 const label=(str,n=13,c=gold)=>box(cap+f(n)+`color:${c};`,str)
 const count=hero.skins.filter(enabled).length+' / '+hero.skins.length
 nodes.push(box(abs+'inset:0;pointer-events:none;background:linear-gradient(#03121bba,transparent 36%,transparent 68%,#05111adc);'))
 nodes.push(box(rect(gx,y,w-inset*2,h*.098)+row+`justify-content:space-between;border-bottom:1px solid #a5e2ff4a;`,'',[
 box('display:flex;flex-direction:column;gap:.32em;','',[box(row+f(portrait?15:25)+'gap:.4em;font-weight:900;letter-spacing:.03em;','',[box('color:white','THE REALITY PRISM'),box('color:#90aabc',portrait?'// SKINS':'// SKIN SELECTION')]),box(f(portrait?12:16)+cap+'color:#97eaff;',hero.name.toUpperCase())]),box(f(portrait?12:18)+cap+'color:#aec1d8;',count)]))
 // Keep row boundaries aligned with real categories. A short row is not padded with fake skins.
 const padX=gridW*.035,cols=4,cell=(gridW-2*padX-gap*(cols-1)-8*u)/cols;let header=!tabs?gap:portrait?Math.max(33,gh*.16):Math.max(35,gh*.108),viewport=gh-header-gap,index=s.list.indexOf(skin)
 let grouped=tabs&&s.tabs[s.tab].id===null,sections=grouped?s.tabs.slice(1):[s.tabs[s.tab]],lines=[]
 for(let group of sections){let ids=[];s.list.forEach((item,j)=>{if(group.id===null||item.categoryId===group.id)ids.push(j)})
 for(let k=0;k<ids.length;k+=cols)lines.push({ids:ids.slice(k,k+cols),name:group.label,start:k===0})}
 const labelH=grouped?Math.max(16,20*u):0,nameH=tabs&&!portrait?Math.max(21,30*u):0
 let rh=cell*.88+gap*1.15+labelH+nameH,rows=Math.max(1,Math.floor(viewport/rh)),max=Math.max(0,lines.length-rows),lineOf=lines.findIndex(g=>g.ids.includes(index))
 if(s.reveal){s.first=clamp(s.first,lineOf-rows+1,lineOf);s.reveal=false}s.first=clamp(s.first,0,max);s.max=max;s.rows=rows;s.cols=cols;s.lines=lines;s.lineOf=lineOf
 s.layout.header=header;s.rh=rh;s.slide=clamp(s.slide??s.first,0,max);let bar=[]
 s.strip=null
 let H=header-gap*.45,W=gridW-2,L=Math.max(32,42*u)
 if(tabs){let left=0,mid=0,fs=Math.max(11,13*u),items=s.tabs.map((t,j)=>{let width=Math.max(52,t.label.length*fs*.69+22),active=j===s.tab,start=left;left+=width;if(active)mid=start+width/2;return button('tab'+j,rect(start,0,width,H)+center+`font-size:${fs}px;font-weight:800;color:${active?'white':'#92a9bf'};${active?'border-bottom:2px solid #90edff;background:linear-gradient(transparent,#538ca556);':''}`,t.label.toUpperCase())})
 let view=W-2*L;s.limit=Math.max(0,left-view);s.tabGoal=clamp(mid-view/2,0,s.limit);s.shift=clamp(s.shift??s.tabGoal,0,s.limit);s.track=q=>rect(-q,0,left,H);s.strip=box(s.track(s.shift),'',items)
 bar=[button('prev',rect(0,0,L,H)+center+f(13),touch?'◀':pad?'L1':'Q'),box(rect(L,0,view,H)+'overflow:hidden;','',[s.strip]),button('next',rect(W-L,0,L,H)+center+f(13),touch?'▶':pad?'R1':'E')]}
 let grid=[box(rect(0,0,W,H)+'overflow:hidden;background:#111f30;','',bar)]
 let fixed=grid;grid=[];for(let r=0;r<lines.length;r++){
 const line=lines[r],py=r*rh+gap*.45
 if(grouped&&(line.start))grid.push(box(rect(padX,py,gridW-2*padX,labelH)+row+'gap:.8em;','',[label(line.name.toUpperCase(),12),box('height:1px;flex:1;background:#d5ae6b55;')]))
 for(let c=0;c<line.ids.length;c++){
 let j=line.ids[c],t=s.list[j],focused=skin===t,dx=gx+padX+c*(cell+gap),dy=gy+py+labelH+gap*.26
 if(nameH)grid.push(box(rect(dx-gx-gap*.42,dy-gy+cell*.88+3,cell+gap*.84,nameH)+center+f(t.id==="spiderman_fanfilms_goblins_last_stand"?10:12)+`${t.id==='dp_standalone_usm_series'?`font-size:${Math.min(10.8*u,cell*.12,nameH*.318)}px;line-height:1.02;`:s.i>=4?`font-size:${Math.min(13*u,cell/(Math.max(...t.name.split(" ").map(a=>a.length))*.61))}px;`:""}color:${focused?ivory:steel};text-align:center;font-weight:700;`,t.id==="spiderman_fanfilms_goblins_last_stand"?"Goblin’s Last Stand":t.name))
 s.tiles.push({dx,dy,w:cell,h:cell*.88,t});grid.push(button('pick'+j,(first?enter(j):focused?focusFX:'')+';'+rect(dx-gx,dy-gy,cell,cell*.88)+`overflow:hidden;border-radius:5px;border:1px solid ${focused?'#ddfbff':'#91b4cd80'};box-shadow:${focused?'0 0 0 2px #74dafc,0 0 12px #ad83ff':'0 1px 4px #010813'};`+f(16),'',[box(abs+'inset:-2%;pointer-events:none;'+picture(s.i,t)+(focused?`transform:perspective(240px) rotateY(${c<2?10:-10}deg) scale(1.11);animation:lean .32s ease-out;@keyframes lean{from{transform:scale(1)}}`:'')),box(abs+'pointer-events:none;inset:0;'+(focused?'box-shadow:inset 3px 0 8px #83faffaa,inset -3px -2px 9px #d28affaa;border-bottom:3px solid #a6edff;':'background:linear-gradient(transparent 72%,#05101c70);')),...(!bust(s.i,t)&&!backupBust(t)?[box(abs+center+'inset:0;color:#f1cc82;font-weight:900;','◇')]:[]),...(!enabled(t,p)?[padlock()]:[]),...(own===t?[badge()]:[])]))}
 }
 s.moveGrid=q=>rect(0,-q*rh,gridW,lines.length*rh)
 s.sheet=box(s.moveGrid(s.slide),'',grid)
 fixed.push(box(rect(0,header,gridW,gh-header)+'overflow:hidden;','',[s.sheet]));grid=fixed
 let rail=viewport-gap,handle=rail*rows/(max+rows)
 s.moveThumb=q=>rect(0,max?(rail-handle)*q/max:0,Math.max(2,3*u),handle)+`background:${max?gold:'#668293'};`
 s.thumb=box(s.moveThumb(s.slide))
 grid.push(box(rect(gridW-12*u,header,Math.max(2,3*u),rail)+'background:#68809638;','',[s.thumb]))
 if(max){s.rail={x:gx+gridW-18*u,y:gy+header,len:rail};grid.push(button('rail',rect(gridW-18*u,header,18*u,rail)))}else s.rail=null
 if(!tabs&&!portrait&&s.list.length<=cols&&!max&&gh>header+rh+40*u){grid.push(box(rect(padX,header+rh+gap,gridW-2*padX,1)+'background:#bdd5e225;'),box(rect(padX,header+rh+2*gap,gridW-2*padX,25*u)+cap+f(12)+'color:#aac1cf;',skin.name.toUpperCase()))}
 if(!portrait&&s.list.length<=cols&&gh>rh+header+140*u){
 let size=Math.min(gridW*.72,gh-rh-header-52*u)
 grid.push(box(abs+`right:0;bottom:0;width:100%;height:${size}px;overflow:hidden;pointer-events:none;`,'',[
 box(abs+`right:-12%;bottom:-30%;width:${size}px;height:${size}px;transform:rotate(-24deg);border-radius:50%;border:${10*u}px solid #b6dfef0a;box-shadow:0 0 0 2px #87d2f414,inset 0 0 0 2px #87d2f414;`+center,'',[box(`font:italic 1000 ${size*.24}px Arial;letter-spacing:-.09em;color:#b7d8ef0c;`,'GWC')]),
 box(abs+`bottom:${padX}px;left:${padX}px;`+cap+f(12)+'color:#7e9faf;',hero.universe.toUpperCase()+'    /    '+String(index+1).padStart(2,'0'))]))
 }
 nodes.push(box(rect(gx,gy,gridW,gh)+edge+'background:#091421;box-shadow:0 6px 24px #0004;','',grid))
 const field=(name,value)=>box('margin-top:1em;','',[label(name,portrait?10:12),box(f(portrait?12:16)+'line-height:1.35;color:#dfebf8;margin-top:.32em;',value||'—')])
 const details=[box(`padding:${portrait?11*u:21*u}px;overflow-wrap:anywhere;`,'',[box(f(portrait?17:27)+'font-weight:850;letter-spacing:-.02em;padding-bottom:.52em;border-bottom:1px solid #b0ceff44;',skin.name),field('DESCRIPTION',skin.description),field('FIRST APPEARANCE',skin.firstAppearance),field('PBR SHADER',skin.shaderProfile||'pbr_realistic')])]
 nodes.push(spawn({style:rect(rx,top+ih*.04,side,ih*.92)+edge+'height:max-content;max-height:'+ih*.9+'px;overflow-y:auto;border-left:2px solid #a3efff;background:linear-gradient(130deg,#1a2a3bea,#0a1421e8);border-radius:2px 10px 2px 2px;box-shadow:0 8px 26px #0004;',children:details,scroll:{}}))
 const reset=button('reset',center+edge+f(13)+'padding:.56em .9em;background:#0a1c28cc;letter-spacing:.06em;font-weight:900;',touch?'↺ RESET':pad?'R3   RESET':'R   RESET')
 nodes.push(box(rect(stageL,stageB-Math.max(32,33*u),sw,Math.max(32,36*u))+center+'gap:.4em;','',[...(touch?[button('less',center+edge+'width:32px;height:32px;','−')]:[]),reset,...(touch?[button('more',center+edge+'width:32px;height:32px;','+')]:[])]))
 function guide(key,glyph,name,c=ivory){let bits=[hint(glyph,name)];let css=row+'gap:.48em;height:100%;white-space:nowrap;';return key?button(key,css,'',bits):box(css,'',bits)}
 let groups=[guide('equip',touch?'':pad?'✕':'Enter',portrait?'Equip':'Equip Skin','#82c3ff'),guide('back',touch?'':pad?'○':'Esc','Back','#ff7e6e'),guide(null,touch?'':pad?'R':'Drag',touch?'Drag to turn':'Rotate'),...(!touch?[guide(null,pad?'L2 / R2':'Scroll','Zoom')]:[]),...(!portrait&&tabs?[guide('next',touch?'':pad?'L1 / R1':'Q / E',portrait?'Tabs':'Category')]:[])]
 nodes.push(box(rect(x,y+h*.898,w,h*.102)+row+`padding:0 ${inset}px;justify-content:space-between;background:#08101c;border-top:1px solid #acccd547;`+f(portrait?13:16),'',groups))
 s.root=box((first?enter(0,1):'')+';'+abs+'inset:0;font-family:Segoe UI,Arial,sans-serif;color:#edf8ff;z-index:110;','',nodes);s.signature=[x,y,w,h,pad,pointer.touch].join('/')
}
function focus(s,t){if(!t||s.skin===t)return;s.skin=t;if(!bust(s.i,t)&&s.queue[0]!==t){s.queue=[t,...s.queue.filter(a=>a!==t)];s.age=0}s.refresh=true;s.reveal=true;tick()}
import {thorPhotos} from './odinson'
let wardrobeTime=0,wardrobeFrame=0
on("frame",(_,elapsed)=>{wardrobeTime+=Math.min(.065,elapsed)})
export function skinStep(p,dt,n){
 if(p.fittingRoom.i===20&&p.fittingRoom.printsReady!==31){p.fittingRoom.refresh=true;p.fittingRoom.printsReady=31;filter(p.fittingRoom)}
 if(p.player===me&&p.fittingRoom.i===20&&(p.fittingRoom.hero.skins.length!==cast[20].skins.length||p.fittingRoom.hero!==cast[20]||p.fittingRoom.tabs.length!==4)){let old=p.fittingRoom;cleanup(old);destroy(old.root);openSkins(p,20)}
 if(p.player===me&&p.fittingRoom.i===3&&!p.fittingRoom.refitFive){let s=p.fittingRoom;if(s.hero!==cast[3]){cleanup(s);destroy(s.root);openSkins(p,3);s=p.fittingRoom}s.refitFive=true;s.queue.sort((a,b)=>Number(!!b.parkerRefit)-Number(!!a.parkerRefit));s.refresh=true}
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
 const s=p.fittingRoom,priorSkin=s.skin,v=p.voyage,l=s.layout,key=s.keys.find(([k,b])=>b.press.pressed)?.[0],x=pointer.x,y=pointer.y,dx=x-s.px,dy=y-s.py;s.px=x;s.py=y
 if(s.deploy){spin(s,dt);if(s.inspect<=0){cleanup(s);destroy(s.root);p.fittingRoom=null;for(let c of having('eye'))if(s.look){c.eye.look.turn=s.look[0];c.eye.look.tilt=s.look[1]}p.outfitDeploy=s.i}return}
 if(key==='back'||n.back||n.pause){if(s.swapped)reveal();cue(2);cleanup(s);destroy(s.root);p.fittingRoom=null;for(let c of having('eye'))if(s.look){c.eye.look.turn=s.look[0];c.eye.look.tilt=s.look[1]}return}
 const overGrid=x>=l.gx&&x<=l.gx+l.gridW&&y>=l.gy&&y<=l.gy+l.gh,stage=x>=l.stageL&&x<=l.stageR&&y>=l.top&&y<=l.stageB
 if(s.tabs.length>1){let change=v.pageRight.pressed||v.use.pressed||key==='next'?1:v.pageLeft.pressed||v.ultimate.pressed||key==='prev'?-1:0
 if(change||key?.startsWith('tab')){s.tab=change?(s.tab+change+s.tabs.length)%s.tabs.length:Number(key.slice(3));filter(s);tick()}}
 let delta=n.up?-s.cols:n.down?s.cols:n.left?-1:n.right?1:0
 if(delta){let i=s.list.indexOf(s.skin),j=i+delta
 if(n.up||n.down){let r=s.lines.findIndex(g=>g.ids.includes(i)),next=s.lines[r+(n.up?-1:1)];j=next?next.ids[Math.min(next.ids.length-1,s.lines[r].ids.indexOf(i))]:i}
 focus(s,s.list[clamp(j,0,s.list.length-1)])}
 if(pointer.wheel&&overGrid&&s.strip&&y<l.gy+l.header){s.tabGoal=clamp(s.tabGoal+pointer.wheel,0,s.limit)}else if(pointer.wheel&&overGrid&&s.max){s.first=clamp(s.first+pointer.wheel*.0065,0,s.max)}
 else if(pointer.wheel&&(stage||overGrid||x<=l.stageR))s.target-=pointer.wheel*.0018
 if(s.rail&&(key==='rail'||s.keys.some(([k,b])=>k==='rail'&&b.press.held))){s.first=clamp((y-s.rail.y)/s.rail.len*(s.max+s.rows)-s.rows*.5,0,s.max)}
 if((dx||dy)&&!pointer.touch&&!s.drag&&!delta&&overGrid&&!pointer.wheel&&Math.abs(s.slide-s.first)<.01&&y>l.gy+l.header)for(let b of s.tiles)if(x>=b.dx&&x<=b.dx+b.w&&y>=b.dy+l.header-s.slide*s.rh&&y<=b.dy+l.header-s.slide*s.rh+b.h)focus(s,b.t)
 let twice=false
 if(key?.startsWith('pick')){
  const chosen=s.list[Number(key.slice(4))]
  focus(s,chosen)
  twice=!!chosen&&s.clickedSkin===chosen&&wardrobeTime-s.clickedAt<=.45
  s.clickedSkin=twice?null:chosen;s.clickedAt=wardrobeTime
 }else if(key||delta||pointer.wheel||pointer.down)s.clickedSkin=null
 if(priorSkin!==s.skin){s.oldLook=s.actor.previewSkin||priorSkin;s.sweep=0;s.reply=.32}
 if(s.reply!=null&&(s.reply-=dt)<=0){wardrobeLine(p,s.i,s.skin);s.spoken=s.skin;s.spokeAt=wardrobeTime;s.reply=null}
 if(twice||key==='equip'||n.ok){s.clickedSkin=null;if(enabled(s.skin,p)){const prior=equipped(p,s.hero);s.swapped=true;s.reply=null;if(s.spoken!==s.skin||wardrobeTime-s.spokeAt>2)wardrobeLine(p,s.i,s.skin);s.inspect=.62;equip(p,s.hero,s.skin);
 if(v.mode===1&&prior!==equipped(p,s.hero)){
  s.deploy=true
 }
 reveal(true);s.refresh=true;tick(true);}else tick()}
 if(pointer.touch&&s.max&&overGrid){
 if(s.touchY==null||(!pointer.down&&!s.keys.some(([k,b])=>k.startsWith('pick')&&b.press.held)))s.touchY=y
 s.first=clamp(s.first+(s.touchY-y)/s.rh,0,s.max);s.touchY=y
 }else s.touchY=null
 let starting=!s.down&&pointer.down;if(!pointer.down)s.drag=false;else if(starting&&stage)s.drag=true;s.down=pointer.down
 let axis=0;for(let g of navigator.getGamepads?.()||[])if(g?.axes&&Math.abs(g.axes[2])>.14){axis=g.axes[2];break}
 if(s.drag){let a=clamp(starting?0:dx,-120,120)*.012;s.angle+=a;s.speed=clamp(.42*s.speed+.58*a/Math.max(.004,dt),-7,7)}else{s.speed+=(axis*3.7-s.speed)*(1-Math.exp(-7.5*dt));s.angle+=s.speed*dt}
 if(!v.rt.held)s.wait=false
 s.target=clamp(s.target+((v.rt.held&&!s.wait?1:0)-(v.lt.held?1:0))*dt*.85+(key==='more'?.25:key==='less'?-.25:0),0,1);s.zoom+=(s.target-s.zoom)*(1-Math.exp(-12*dt))
 if(key==='reset'||v.open.pressed||(v.reload.pressed&&!v.pageLeft.pressed)){s.zoom=s.target=s.speed=0;s.angle=Math.PI;tick()}
 if(!s.reality||!s.sheet||s.refresh||s.signature!==[...canvas.safeArea,!!v.padCheck.label,pointer.touch].join('/'))layout(p,s)
 if(Math.abs(s.first-s.slide)>0){s.slide+=(s.first-s.slide)*(1-Math.exp(-dt*(pointer.touch?26:15)));if(Math.abs(s.slide-s.first)<.001)s.slide=s.first;s.sheet.style=s.moveGrid(s.slide);s.thumb.style=s.moveThumb(s.slide)}
 if(s.strip&&pointer.touch&&overGrid&&y<l.gy+l.header){if(s.keys.some(([k,b])=>k.startsWith('tab')&&b.press.held)){if(s.swipeX!=null)s.tabGoal=clamp(s.tabGoal+s.swipeX-x,0,s.limit);s.swipeX=x}else s.swipeX=null}else s.swipeX=null
 if(s.strip){s.shift+=(s.tabGoal-s.shift)*(1-Math.exp(-18*dt));s.strip.style=s.track(s.shift);}
 spin(s,dt)
}


// Retire floating equip notices from open sessions. Status stays on the skin card.
let retired=false
on('frame',()=>{if(retired)return;retired=true;for(const b of having('text','style'))if(b.text==='EQUIPPED'&&b.style.includes('translateX(-50%)'))destroy(b)})
