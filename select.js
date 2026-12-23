import {orrery} from "./orrery"
import {reveal} from "./colliderShift"
import {touchFX,focusFX,enter,wheelFX} from './kinetic'
import {cue,pickTone} from './menuTone'
import {capKey,hint,heading} from './chrome'
import {card as bust,cardRevision,portraitSession} from './fitting'
import {openSkins} from './skins'
import {equipped} from './outfits'
import {collider} from './wiki'
import {backdrop,coastUI,glass,pill} from './wiki'
import {LevelManager,worlds,cast,ENABLE_GANNOIDS_ECONOMY,unlocked,buy} from './catalog'
import {sound} from './heroMix'
const portraits=['cdn/value.fedda4375c94c03efda084e567954b6acdba051b7a444132f547b4605793ce01.webp','cdn/value.5140b201d7dc5bf455ff32b56f536396de7b9b62d45ffcf7e708ba417da850f4.webp']
export const schema='bool'
export const local=true
let directory=false,cursor=0,cache=null,filter='',profileScroll
function indexFor(items,q){
 if(cache?.items!==items||cache.count!==items.length){
 let names=items.map(t=>t.name),keys=items.map(t=>[t.name,t.realName,t.title,t.categoryRow,t.subcategory,t.universe,t.franchise,t.owl?.name||t.owl,t.firstAppearance,t.id,t.tags?.join?.(' '),Array.isArray(t.lbo)?t.lbo.map(c=>c.mediaTitle||c).join(' '):t.lbo?.mediaTitle].join(' ').toLowerCase())
 let order=names.map((_,i)=>i).sort((a,b)=>names[a].localeCompare(names[b]))
 cache={items,names,keys,order,count:items.length}
 }
 if(cache.q!==q){let words=q.split(/ +/),groups=new Map(),hits=cache.order.filter(i=>words.every(w=>cache.keys[i].includes(w)))
 for(let i of hits){let k=items[i].universe||items[i].franchise;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(i)}
 Object.assign(cache,{q,groups,hits,pages:[...groups.keys()].sort((a,b)=>a.localeCompare(b))})}
 return cache
}
const box=(style,text='',children=[])=>spawn({style,text,children})
const input=spawn({text:'',textInput:{},style:'width:100%;padding:10px;background:#29292f;color:white;border:1px solid white;font:18px Arial;'})
import {islandCard,renderIsland} from './blockMap'
const scenery=['cdn/value.779104475b64123fd44c61e200ed89d68eda9c029d1b9459adc21d06d7bad590.webp', 'cdn/value.784d2cc0d10e8d4325d31d12ce5b16064fb4a97e698aa466eb10fbf1feb58ec5.webp', 'cdn/value.e9b92c5136d939d3a1f800ac0b6cc68dddd4ca117d18ffc2b24798831ad5241e.webp', 'cdn/value.6709a9e68c85d238f1674de68e66d4f8b3fc92e4b0d955c274913175ff039a7d.webp']
let flyIn=false,sceneKey='',root,last='',idx=0,mode=0,search=false,details=false,buttons=[],message=''
function button(key,style,text='',children=[]){const b=spawn({style:touchFX+';cursor:pointer;'+(typeof key==='number'?(flyIn?enter(buttons.length%7,1):idx===key?focusFX:''):'')+';'+style+';&:hover{filter:brightness(1.3);transform:translateY(-2px)}',text,children,press:{}});buttons.push([key,b]);return b}
const center='display:flex;align-items:center;justify-content:center;',stack=center+'flex-direction:column;',fill='position:absolute;inset:0;',red='#ee3529'
function image(src,pos='center',size='cover'){return `background-image:url("${src}");background-size:${size};background-position:${pos};background-repeat:no-repeat;`}
function hide(){if(root)for(const t of having("select"))if(t!==root)destroy(t);profileScroll=null;if(!search||!mode)input.style="display:none";if(root)destroy(root);root=null;last='';buttons=[]}
let swept=false
export function clearSelection(){
 hide();mode=0;search=false;details=false;input.style='display:none'
 for(const b of having('style','children','press')){
 const css=b.style
 if(css.startsWith(fill)&&css.endsWith('z-index:100;')&&(css.includes('font-family:Segoe UI,Arial,sans-serif;color:white;')||css.includes(backdrop)))destroy(b)
 }
 for(const t of having('select'))destroy(t)
 // Old live edits could leave the individual screen layers detached from the menu.
 for(const b of having('style','children')){
 const s=b.style
 if(s===fill+'background:#102634;'||(s==='position:absolute;inset:0;pointer-events:none;'&&b.children.length===2&&b.children[0]?.style?.includes('height:1.15vmin;'))||(s.startsWith('position:absolute;left:')&&s.endsWith('background:#102634;'))||s.startsWith('height:11%;background:#0d171d;border-bottom:2px solid #f5da99;')||(s.startsWith('position:absolute;left:')&&s.includes(';top:')&&b.children.length===5&&b.children[0]?.style?.includes('height:11%;justify-content:space-between;')))destroy(b)
 }
}
// Sweep old detached world pagination on hot saves, after leaving selection.
let stalePager=true
function clearWorldPager(){
 for(const b of having('style','text')){
  const s=b.style
  if((b.text==='‹'||b.text==='›')&&s.includes('padding:.55em .9em;')&&s.includes('background:#ffffff18;')||b.text==='1 / 2'&&s==='font-weight:bold;color:#ffe4ad;')destroy(b)
 }
 stalePager=false
}
let reclaimed=false
on('frame',()=>{for(const p of having('player','voyage'))if(p.player===me){let m=p.voyage.mode;portraitSession(m===1&&!p.fittingRoom&&!p.showOwl?[21,20,3,13,12,7,19,14,15,9,8,6,0,1,4,5,10,11,16,17,18].map(i=>[i,equipped(p,cast[i])]):null);if(m===1||m===2){reclaimed=false;return}if(stalePager)clearWorldPager();if(!reclaimed||root){clearSelection();reclaimed=true}}})
export function select(p,nav,photos=[]){
 if(p.voyage.mode===2){if(root)hide();mode=0;return orrery(p,nav)}
 if(!swept){
   hide()
   for(const b of having('style'))if(typeof b.style==='string'&&b.style.startsWith('position:absolute;left:')&&b.style.endsWith('background:#102634;'))destroy(b)
   swept=true
 }
 const v=p.voyage
 if(v.mode!==1&&v.mode!==2){p.showOwl=false;mode=0;hide();return null}
 if(mode!==v.mode){directory=false;filter='';mode=v.mode;idx=mode===1?v.hero:Math.max(0,v.destination-1);buttons=[];search=details=false;message='';input.text=''}
 if(p.outfitDeploy!=null){
  const target=p.outfitDeploy;p.outfitDeploy=null
  if(v.mode===1&&unlocked(p,target)){reveal();v.hero=target;mode=0;hide();return 'deploy'}
 }
 let key=buttons.find(pair=>pair[1].press.pressed)?.[0]
 if(key===undefined)for(const n of (search?['pause','ok']:['pause','back','search','info','ok','world','left','right','up','down']))if(nav[n]){key=n;break}
 pickTone(key,nav)
 const world=mode===2,items=world?worlds:cast
 const [x,y,w,h]=canvas.safeArea,portrait=w<h*.95,small=w<600
 if(search||key==='search'||key==='clear'){
  const pad=!!v.lt.label || v.search.label==='Y'
  if(!search&&key==='search'){search=true;keyRow=1;keyCol=0;input.text=filter;key=null}
  else if(search&&pad)key=typePad(nav,nav.back?'back':key)
  if(['pause','back','clear','ok'].includes(key)){search=false;if(key!=='ok')input.text=''}
  padMode=search&&pad
  input.textInput.focused=search&&!padMode
  filter=input.text.trim().toLowerCase();cursor=0;key=null
  nav={}
 }
 const query=filter,{names,pages,groups,hits}=indexFor(items,query)
 const dirCols=small?1:w>1350?4:3,dirRows=Math.max(2,Math.min(7,Math.floor(h*.48/51))),batch=dirCols*dirRows
 if(!world&&!details){let tab=pages.indexOf(cast[idx]?.universe)
 if(!search&&nav.list||key==='directory'){directory=!directory;cursor=Math.max(0,tab);key=null}
 else if(directory){if(!pages.length&&key!=='back'&&key!=='pause')key=null;
 if(key==='pause'||key==='back'){directory=false;key=null}
 else if(pages.length){let jump=nav.prev?-batch:nav.next?batch:{left:-1,right:1,up:-dirCols,down:dirCols,prev:-batch,next:batch}[key]||0
 cursor=Math.max(0,Math.min(pages.length-1,cursor+jump))
 if(typeof key==='string'&&key.startsWith('letter:'))cursor=pages.findIndex(k=>k.toUpperCase().startsWith(key.slice(7)))
 if(key==='ok')key='page:'+cursor;else if(!String(key).startsWith('page:'))key=null}}
 if(!directory&&!search&&nav.prev!==nav.next&&(nav.prev||nav.next))key=nav.prev?'frPrev':'frNext'
 let to=String(key).startsWith('page:')?Number(key.slice(5)):!directory&&(key==='frPrev'||key==='frNext')?(tab+pages.length+(key==='frPrev'?-1:1))%pages.length:-1
 if(pages[to]){idx=groups.get(pages[to])[0];key='preview';directory=false;search=false;input.textInput.focused=false}}
 if(!world&&hits.length&&!groups.has(cast[idx]?.universe))idx=hits[0]
 const all=world?items.map((o,i)=>i).filter(i=>hits.includes(i)||i===4&&("minecraft overworld").includes(query)).sort((a,b)=>[0,1,3,2,4,5].indexOf(a)-[0,1,3,2,4,5].indexOf(b)):groups.get(cast[idx]?.universe)||[],row=all
 if(all.length&&!all.includes(idx))idx=all[0]
 const cols=world?(portrait?1:6):Math.min(Math.max(2,hits.length),Math.max(2,Math.floor(w*.9/Math.min(320,Math.max(150,h*.32))))),gutter=Math.min(16,h*.019),cw=Math.min(h*.95,(w*.9-gutter*(cols-1))/cols),ch=world?Math.min(h*(portrait?.111:.43),cw*.95):cw*.59,cap=world?all.length:Math.max(1,all.length)
 if(world&&!details&&!directory&&(key==='prev'||key==='next'||nav.prev||nav.next)&&all.length){let n=Math.ceil(all.length/cap);idx=all[((Math.floor(all.indexOf(idx)/cap)+(key==='prev'||nav.prev?-1:1)+n)%n)*cap];key=null}
 if(typeof key==='string'&&key.startsWith('bio')){idx=Number(key.slice(3));key='info'}
 if(typeof key==='number'){idx=key;key=world?'ok':'preview'}
 if(!world&&!directory&&!details&&!search&&all.length&&(key==='skins'||v.skins.pressed)){hide();openSkins(p,idx);return null}
 if(key!=null){message='';pickTone(key)
 if(details){if(key==='up'||key==='down'){if(profileScroll)profileScroll.scroll.y+=key==='up'?-80:80}else details=false}
 else if(key==='pause'&&v.inGame)return 'resume'
 else if(key==='search'||(search&&(key==='back'||key==='pause'))){search=!search;input.text='';input.textInput.focused=search}
 else if(key==='back'||key==='pause'){if(!world&&v.inGame){hide();v.destination=p.castReturn?.world??v.destination;v.mode=4;return null}if(!world)v.mode=2;else return v.inGame?'resume':'title';return null}
 else if(key==='switch'||key==='world'){if(!world)v.mode=2;return null}
 else if(key==='info'&&mode===1&&all.length&&!directory)details=true
 else if(typeof key==='number'){idx=key}
 else if(key==='ok'&&all.length){if(search){search=false;input.textInput.focused=false}
 else if(world){v.destination=idx+1;v.mode=1;return null}
 else if(!world){if(!unlocked(p,idx)){buy(p,idx);if(!unlocked(p,idx))message='Insufficient Gannoids'}else{reveal();v.hero=idx;mode=0;hide();return 'deploy'}}}

 else if(!world&&row.length&&(key==='up'||key==='down')){let n=select.across||row.length,i=row.indexOf(idx),r=Math.floor(i/n)+(key==='up'?-1:1);if(r>=0&&r*n<row.length)idx=row[Math.min(row.length-1,r*n+i%n)]}
 else if(world&&row.length&&(key==='up'||key==='down'))idx=row[Math.max(0,Math.min(row.length-1,row.indexOf(idx)+(key==='up'?-cols:cols)))]
 else if(row.length&&(key==='left'||key==='right'))idx=row[(row.indexOf(idx)+(key==='left'?-1:1)+row.length)%row.length]
 }
 const offset=Math.floor(Math.max(0,all.indexOf(idx))/cap)*cap,visible=all.slice(offset,offset+cap)
 const landmark=idx>=2?null:idx===1?'cdn/value.d21ee2494b15106421b031aaea70770ac7bde001e10bc4a8641c6d9a4edb4012.webp':photos[idx]
 p.showOwl=details&&!world&&idx===0;if(world)renderIsland();const sig=['fiveWorlds',cap,islandCard,cardRevision(),search&&padMode,search&&keyRow,search&&keyCol,search&&input.text,!world&&!!bust(9,equipped(p,cast[9])),!world&&!!bust(8,equipped(p,cast[8])),!world&&bust(idx,equipped(p,cast[idx])),photos.length,landmark,!!bust(14,cast[14].skins[0]),!!bust(15,cast[15].skins[0]),"scenic9",!!bust(12,equipped(p,cast[12])),cursor,directory,items.length,pointer.touch,v.ok.label,v.back.label,v.search.label,x,y,w,h,mode,idx,query,details,search,v.gannoidsBalance,v.inGame,message,!world&&unlocked(p,idx)].join('|');if(last===sig&&root?.style)return null
 let nextScene=[world,directory,details,search,offset].join(':');flyIn=!root||sceneKey!==nextScene;sceneKey=nextScene;hide();last=sig
 const hero=!world?cast[idx]:null,locked=hero&&!unlocked(p,idx)
 const tall=portrait,u=Math.min(w/(tall?390:1080),h/(tall?770:620)),f=n=>`font-size:${Math.max(10,n*u)}px;`,rowStyle='display:flex;align-items:center;',green='color:'+(world?'#f5ba60':'#ecc885')+';font-weight:700;letter-spacing:.2em;',soft=pill+'background:#ffffff18;border:1px solid #ffffff26;',hot=pill+'background: #ce3624;border:2px solid #ffc382;',gap=16*u
 const navBar=box(rowStyle+`height:11%;justify-content:space-between;`,'',[
 box(rowStyle+f(tall?18:25)+'letter-spacing:1px;gap:.36em;','',[box('font-weight:1000;font-style:italic;letter-spacing:-.05em;color:'+(world?'#ff594d':'#ff594d')+';','GWC'),box('font-weight:700;letter-spacing:.08em;',world?' / WORLDS':' / CHARACTERS')]),
 box(rowStyle+'gap:.6em;'+f(tall?13:16),'',[...(filter&&!search?[button('clear',soft,'Clear ×')]:[]),...(!world&&!tall?[button('switch',soft,'‹  Worlds')]:[]),button('search',soft+center+'gap:.75em;','',[box('width:.93em;height:.93em;position:relative;border-radius:50%;border:2px solid white;','',[box('background:white;height:2px;width:.55em;transform:rotate(45deg);position:absolute;right:-.48em;bottom:-.22em;')]),box('',search?'Close':'Search')])])])
 let content,windows=[]
 const pageBtn=soft+center+f(tall?12:16)+'padding:.55em .9em;'
 if(directory){
 const from=Math.floor(cursor/batch)*batch,letters=[...new Set(pages.map(k=>k[0].toUpperCase()))].filter(k=>/[A-Z]/.test(k))
 content=box('height:75%;','',[box(rowStyle+'height:12%;justify-content:space-between;'+f(17),'',[box(green,'FRANCHISES   /   '+pages.length),button('directory',pageBtn,'‹  Cast')]),
 box(center+'height:65%;align-content:flex-start;flex-wrap:wrap;gap:6px;',pages.length?'':'No matches',pages.slice(from,from+batch).map((k,j)=>button('page:'+(from+j),rowStyle+f(tall?15:17)+`width:${w*.9/dirCols-7}px;height:${h*.48/dirRows-6}px;padding:0 1em;justify-content:space-between;border-left:4px solid #da4233;font-weight:bold;`+(cursor===from+j?'background:#ffd089;color:#142336;':'background:#18374b;color:white;'),'', [box('overflow:hidden;white-space:nowrap;text-overflow:ellipsis;',k),box('margin-left:6px;',String(groups.get(k).length))]))),
 box(center+'height:11%;flex-wrap:wrap;', '',pages.length>batch?letters.map(k=>button('letter:'+k,'font:bold 14px Arial;padding:4px 6px;color:#ffcf83;',k)):[]),
 box(center+'height:10%;gap:1em;', '',pages.length>batch?[button('prev',pageBtn,'‹'),box('',`${from/batch+1} / ${Math.ceil(pages.length/batch)}`),button('next',pageBtn,'›')]:[])])
 }else if(world){
 const tiles=visible.map(i=>button(i,center+`position:relative;width:${cw}px;height:${ch}px;${i===5?"background:radial-gradient(ellipse at 50% 85%,#ffc47d,#345468 36%,#0b1829 80%)":i===4?islandCard?image(islandCard):"background:#32658c":image(scenery[i])};border:3px solid ${idx===i?'#ff5739':'#63737b'};${idx===i?'transform:scale(1.035);box-shadow:0 0 26px #fe48275c;':''}`,'',[box(fill+'background:linear-gradient(#06142522,#07101b80,#07101bce);'),box(image(items[i].logo,'center','contain')+'position:relative;width:72%;height:45%;top:15%;filter:drop-shadow(0 4px 6px #0009);')]))
 const a=items[idx],qty=cast.filter(c=>c.universe===a?.franchise).length
 content=box(center+'height:75%;flex-direction:column;gap:4vh;','',[box(center+`gap:${gutter}px;flex-direction:${portrait?'column':'row'};`,tiles.length?'':'No matches',tiles),box(center+'gap:1em;background:#192935;border-bottom:2px solid #ff593e;padding:.75em;'+f(tall?13:19),'',tiles.length?[button('left',center+'padding:.3em;','‹'),box('font-weight:900;color:#fff1ce;',a.franchise.toUpperCase()),box('color:#c7d8df;',a.name.replace('Marvel — ','')),box('color:#ffba76;',qty+' playable'),button('right',center+'padding:.3em;','›')]:[])])
 }else{
 const span=w*.9-Math.max(0,58-w*.05),count=visible.length,across=Math.max(1,Math.min(count,tall?4:Math.max(7,Math.floor(w/h*3)))),rows=Math.max(1,Math.ceil(count/across)),gap=Math.min(w*.038,h*.019),width=Math.floor(Math.min((span-gap*(across-1))/across,(h*.431-gap*(rows-1))/rows/1.18)),height=Math.floor(width*1.18),gridH=rows*height+(rows-1)*gap,top=Math.floor(h*.453-gridH*.5),start=(span-width*across-gap*(across-1))/2
 const masks=[]
 select.across=across
 const tiles=visible.map((i,j)=>{
 const line=Math.floor(j/across),n=Math.min(across,count-line*across),left=start+((across-n)*.5+j%across)*(width+gap),cardY=top+line*(height+gap)
 const worn=bust(i,equipped(p,items[i]))
 const badge=[]
 const hit=button(i,fill+'background:linear-gradient(transparent 58%,#06131b88 76%,#081620 89%);','',[...badge,box(`position:absolute;bottom:8%;left:6%;width:92%;text-align:left;color:#fff1cd;text-shadow:0 3px #0d111a;font-weight:900;letter-spacing:-.03em;font-size:${Math.max(8,width*.084)}px;`,(names[i]||items[i].name).toUpperCase())])
 const icon=button('bio'+i,center+'position:absolute;right:6%;top:6%;width:2em;height:2em;border-radius:50%;border:1px solid #ffffffac;background:#102029cc;font:italic bold '+Math.max(9,width*.068)+'px Georgia;','i')
 return box(`position:absolute;left:${left}px;top:${cardY-h*.125}px;width:${width}px;height:${height}px;overflow:hidden;border:3px solid ${idx===i?'#ff5234':'#7a878e'};${idx===i?'transform:scale(1.045);box-shadow:0 0 22px #ff432d8c;':''}`+(worn?image(worn,'center top','100% auto')+'background-color:#112332;box-shadow:inset 0 0 12px #8fd4fd36;':(items[i].portrait||portraits[i]?image(items[i].portrait||portraits[i]):'background:#19374b;')),'',[hit,icon])})
 content=box('height:75%;position:relative;','',[box(center+'position:absolute;top:1%;width:100%;height:10%;gap:1em;','',[button('frPrev',center,'',[capKey(pointer.touch?'‹':v.lt.label?'L1':'PgUp')]),button('directory',pageBtn+'border-radius:3em;gap:.8em;','',[...(pointer.touch?[]:[capKey(v.lt.label?'L3':'F')]),box('',(cast[idx]?.universe||'Franchise')+'   ▾')]),button('frNext',center,'',[capKey(pointer.touch?'›':v.lt.label?'R1':'PgDn')])]),...(!all.length?[box(center+'height:85%;','NO MATCHES')]:[]),...tiles,...(all.length?[box(center+`position:absolute;bottom:13%;width:100%;height:13%;flex-wrap:wrap;gap:.6em;text-align:center;`+f(tall?12:17),'',[box('font-weight:900;color:#ffcc87;',hero.name),box('color:#d3e2ea;',[...new Set([hero.universe,hero.subcategory].filter(Boolean))].join(" • ")),box('font-weight:700;',' / '+equipped(p,hero).name)]),box(center+'position:absolute;bottom:1%;width:100%;gap:1em;'+f(16),'',[button('ok',hot+'padding:.42em 2em;',locked?'UNLOCK    ›':'DEPLOY    ›')])]:[])])
 if(all.length&&!details)windows=[box(fill+'background:#102634;')]
 }
 const foot=box(center+'height:11%;gap:1em;flex-wrap:wrap;'+f(tall?11:16),'',[['ok','Enter','✕',directory||world?'Select':'Deploy'],['back','Backspace','○','Back'],['search','T','△','Search'],...(!directory&&!world&&!search?[['skins','C','R2','Skins'],['info','I','□','Profile']]:[]),...(v.inGame?[['pause','Esc','Options','Resume']]:[])].map(([k,b,d,t])=>button(k,center,'',[hint(v.lt.label?d:b,t)])))
 const panel=box(`position:absolute;left:${x+w*.05}px;top:${y}px;width:${w*.90}px;height:${h}px;`,'',[navBar,box('height:1.5%;'),content,box('height:1.5%;'),foot])
 const modal=[]
 if(details&&hero){
 const section=(title,lines)=>box(glass+'padding:1em;margin-bottom:1em;line-height:1.5;','',[box(green+'font-size:.85em;margin-bottom:.6em;',title),...lines.map(([k,value])=>box('display:flex;gap:4%;padding:.33em 0;border-top:1px solid #ffffff18;','',[box('width:32%;color:#b8c8d6;',k),box('width:64%;font-weight:600;',value)]))])
 const missions=LevelManager.missions.filter(m=>m.character===idx)
 const intro=hero.logo?[box(rowStyle+'gap:1em;margin-bottom:1em;','',[box('width:5em;height:2.1em;'+image(hero.logo,'center','contain')),box(green,hero.subcategory.toUpperCase())]),box('font-weight:800;font-size:1.35em;margin-bottom:.6em;',hero.title)]:idx>=5?[box(green,idx===20?'MARVEL • X-MEN':idx===17?hero.subcategory.toUpperCase():idx>=15?"MARVEL • SPIDEY'S ROGUES":idx>=12?'MARVEL • AVENGERS':idx===11?'MARVEL • VILLAINS':idx===10?'MARVEL • STANDALONE':idx===9?'MARVEL • MIDNIGHT SONS':idx===8?'MARVEL • X-FORCE':idx===7?'MARVEL • AVENGERS':idx===6?'MARVEL • X-MEN':'MARVEL  •  AVENGERS LEVEL THREAT'),box('',hero.title)]:[]
 const bio=box(glass+'padding:1.1em;line-height:1.55;margin-bottom:1em;','',[...intro,box('font-style:italic;color:#f0cd8c;margin-bottom:.8em;',`“${hero.quote}”`),box('',hero.bio)])
 const facts=section('IDENTITY',[...(hero.realName?[['Real name',hero.realName],['Category',hero.categoryRow]]:[]),['Franchise',hero.universe],['First appearance',hero.firstAppearance],['Location',hero.owl?.status?.startsWith('stubbed')?hero.owl.name+' · Unavailable':hero.owl?.name||hero.owl],['Vehicle',idx===20||idx>=15&&idx<18||idx===9||idx===2||idx>=5&&idx<7?'None':hero.vehicle+(hero.vu&&hero.vu.status!=='active'?' · Unavailable':'')],['Equipped skin',equipped(p,hero).name],['Status',unlocked(p,idx)?'Playable':'Locked']])
 const kit=section('ABILITIES',[['Primary',hero.primary],['Melee',hero.melee],['Special',hero.gimmick],['Ultimate',hero.ultimate],...(hero.coOpUltimateMove?[["Partner",hero.coOpUltimateMove.name+(idx===8?" · Wolverine · Unavailable":idx===20?" · Deadpool · Unavailable":"")]]:[])])
 const looks=section('SKINS  ·  '+hero.skins.length,hero.skins.map((s,j)=>[String(j+1).padStart(2,'0'),s.name]))
 const levels=idx>=3?box(glass+'padding:1.1em;line-height:1.45;','',[box(green+'font-size:.85em;','LEVELS BASED ON  /  '+(idx===21?10:idx===20?35:idx===17?40:idx===16?15:idx>=14?5:idx===13?25:idx===12?20:idx===11||idx===9?5:idx===8?15:idx===7?25:idx>=5?0:idx===4?25:55)),box('margin:.35em 0;color:#b8c8d6;',hero.lbo.length+(hero.lbo.length===1?' chapter':' chapters')+'  ·  Not playable yet'),...hero.lbo.map((c,j)=>box('border-top:1px solid #ffffff22;padding:.7em 0;','',[box('font-weight:800;color:#ffdfaa;margin-bottom:.25em;',String(j+1).padStart(2,'0')+'   /   '+c.mediaTitle),box('white-space:pre-line;font-size:.92em;color:#e6edf3;',c.levels.map(t=>String(t.number).padStart(2,'0')+'    '+t.name).join('\n'))]))]):section(idx===0?'LEVELS BASED ON · FIRST LIGHT AVAILABLE':missions.length?'LEVELS BASED ON · COMING SOON':'MODE',(idx===2?[hero.lbo.mediaTitle]:hero.lbo).map(film=>[film,missions.filter(m=>m.film===film).map(m=>m.name).join('  ·  ')||'Free Roam']))
 const column=children=>box(`width:${tall?'100%':'49%'};`,'',children)
 profileScroll=spawn({style:`height:84%;overflow-y:auto;font-size:${Math.max(14,Math.min(21,w/81))}px;`,scroll:{},children:[box(`display:flex;justify-content:space-between;flex-direction:${tall?'column':'row'};`,'',[column([...(landmark?[box(image(landmark)+'width:100%;aspect-ratio:1.78;border-radius:0;margin-bottom:12px;display:flex;align-items:flex-end;padding:14px;text-shadow:0 1px 3px black;',hero.owl)]:[]),bio,facts]),column([kit,looks,levels])])]})
 modal.push(box(fill+coastUI+center,'',[box('width:88%;height:91%;','',[box(rowStyle+'height:16%;justify-content:space-between;','',[box(f(tall?21:34)+'font-weight:700;',hero.name),button('info',hot+f(16),'Close  ×')]),profileScroll])]))
 }
 if(search){buttons=[];modal.push(finder(w,h,x,y,world,hits,names))}
 const layers=[...windows,collider(),box('height:11%;background:#0d171d;border-bottom:2px solid #f5da99;'),panel,...modal]
 for(const b of layers)b.select=true
 root=spawn({select:true,style:(flyIn?enter():'')+';'+fill+(windows.length?'font-family:Segoe UI,Arial,sans-serif;color:white;':backdrop)+'z-index:100;',press:{},children:layers})
 if(!search)input.style='display:none'
 return null
}
input.style='display:none'
let keyRow=1,keyCol=0,padMode=false
const rows=['1234567890','QWERTYUIOP','ASDFGHJKL-','ZXCVBNM\'./'].map(s=>[...s]).concat([['CLEAR','SPACE','DELETE','DONE']])
function typePad(nav,k){
 let row=rows[keyRow],d=nav.right?1:nav.left?-1:0,vertical=nav.down?1:nav.up?-1:0
 if(d)keyCol=(keyCol+d+row.length)%row.length
 if(vertical){keyRow=(keyRow+vertical+5)%5;keyCol=Math.floor((keyCol+.5)*rows[keyRow].length/row.length)}
 let act=k?.startsWith?.('type:')?k.slice(5):nav.info?'DELETE':nav.search?'DONE':nav.next?'SPACE':nav.ok?rows[keyRow][keyCol]:null
 if(act==='DONE')return 'ok'
 if(act)input.text=act==='CLEAR'?'':act==='DELETE'?input.text.slice(0,-1):(input.text+(act==='SPACE'?' ':act)).slice(0,60)
 return act?null:k
}
function finder(w,h,x,y,world,hits,names){
 const tall=w<h*.95,W=Math.min(w*.91,h*1.56),L=(w-W)/2,H=Math.min(h*.14,W*.155),Y=padMode?h*.115:Math.max(h*.18,h*.43-H),F=Math.min(H*.56,W*.058),s=Math.min(H*.24,W*.031),count=hits.length
 const at=(a,b,c,d)=>`position:absolute;left:${a}px;top:${b}px;width:${c}px;height:${d}px;`,label=`font-size:${s}px;letter-spacing:.12em;font-weight:900;`,bar='display:flex;align-items:center;justify-content:space-between;',gold='color:#ffcd89;',coral='color:#ff6048;',body=[]
 body.push(box(at(L,Y-s*2.1,W,s*1.6)+bar+label,'',[box(coral+'font-weight:1000;font-style:italic;',world?'GWC   /   WORLD SEARCH':'GWC   /   CAST SEARCH'),button('back',gold+'padding:.3em;',padMode?'○  BACK':'CLOSE  ×')]))
 body.push(box(at(L,Y,W,H)+bar+'background:linear-gradient(110deg,#24465a,#112533 75%);border-bottom:3px solid #ff634f;box-shadow:0 10px 32px #0006;overflow:hidden;','',[
 box(center+'width:10%;height:100%;background:#fa5037;clip-path:polygon(0 0,100% 0,78% 100%,0 100%);','',[box(`width:${F*.48}px;height:${F*.48}px;border:solid ${F*.08}px ivory;border-radius:100%;position:relative;margin-right:15%;`,'',[box('position:absolute;background:ivory;bottom:-32%;right:-60%;width:75%;height:22%;transform:rotate(45deg);')])]),
 box(`width:67%;white-space:nowrap;overflow:hidden;font:italic 1000 ${F}px Arial;color:${input.text?'#fff7df':'#afc5cf'};text-transform:uppercase;`,(!input.text?(tall?'SEARCH':world?'FIND A WORLD':'FIND A CHARACTER'):padMode?input.text.slice(-15):'')+(padMode?'▏':'')),
 button('ok',center+`width:20%;height:100%;font:italic 1000 ${s*1.45}px Arial;background:#ffcf8a;color:#122432;clip-path:polygon(10% 0,100% 0,100% 100%,0 100%);`,padMode?'△ GO':'GO  ›')]))
 if(!padMode){input.style=`position:absolute;z-index:102;left:${x+L+W*.116}px;top:${y+Y}px;width:${W*.66}px;height:${H}px;background:transparent;border:none;color:#fff8e3;caret-color:#ff6444;font:italic 1000 ${F}px Arial;text-transform:uppercase;padding:0;`;input.textInput.focused=true}else input.style='display:none'
 body.push(box(at(L,Y+H+s*.6,W,s*2)+bar+label,'',[box(gold,count?String(count).padStart(2,'0')+(count===1?' MATCH':' MATCHES'):'NO MATCHES'),box('color:#cee4eb;max-width:68%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;',hits.slice(0,tall?1:3).map(i=>names[i]).join('   /   ').toUpperCase())]))
 if(padMode){const top=Y+H+s*3.5,rh=Math.min((h*.92-top)/5,W*.128),gap=Math.min(W*.007,rh*.09)
 rows.forEach((r,i)=>{let cw=(W+gap)/r.length;r.forEach((ch,j)=>{let hot=i===keyRow&&j===keyCol;body.push(button('type:'+ch,at(L+j*cw,top+i*rh,cw-gap,rh-gap)+center+`border-radius:5px;font:900 ${Math.min(rh*.48,W*(i===4?.026:.045))}px Arial;`+(hot?'background:#ff5136;box-shadow:0 0 18px #ff573670;border:2px solid #ffdfac;transform:scale(1.04);':'background:linear-gradient(#234356,#152c3e);border-bottom:3px solid #355365;'+(i===4?gold:'')),ch))})})
 body.push(box(at(L,top+rh*5,W,s*2.2)+center+label+gold,'✕  TYPE     •     □  DELETE     •     R1  SPACE'))
 }else body.push(box(at(L,Y+H+s*4,W,s*2.5)+center+label+'color:#b5ced7;',pointer.touch?'TAP GO TO SEE RESULTS':'ENTER   /   RESULTS      •      ESC   /   BACK'))
 return spawn({press:{},style:fill+'background:radial-gradient(ellipse at 50% 10%,#153849f7,#050f18fa 80%);',children:body})
}
// Retire backdrops left by an empty search in a live session.
let retireDetached=true
on('frame',()=>{if(retireDetached){retireDetached=false;for(const b of having('style'))if(b.style===fill+'background:#102634;'&&!b.select)destroy(b)}})
