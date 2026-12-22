import {bust,portraitSession} from './fitting'
import {openSkins} from './skins'
import {equipped} from './outfits'
import {collider} from './wiki'
import {backdrop,coastUI,glass,pill} from './wiki'
import {LevelManager,worlds,cast,ENABLE_GANNOIDS_ECONOMY,unlocked,buy} from './catalog'
import {sound} from 'lib/sound'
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
let root,last='',idx=0,mode=0,search=false,details=false,buttons=[],message=''
function button(key,style,text='',children=[]){const b=spawn({style:'cursor:pointer;'+style+';&:hover{filter:brightness(1.3);transform:translateY(-2px)}',text,children,press:{}});buttons.push([key,b]);return b}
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
 if((s==='position:absolute;inset:0;pointer-events:none;'&&b.children.length===2&&b.children[0]?.style?.includes('height:1.15vmin;'))||(s.startsWith('position:absolute;left:')&&s.endsWith('background:#102634;'))||s.startsWith('height:11%;background:#0d171d;border-bottom:2px solid #f5da99;')||(s.startsWith('position:absolute;left:')&&s.includes(';top:')&&b.children.length===5&&b.children[0]?.style?.includes('height:11%;justify-content:space-between;')))destroy(b)
 }
}
let reclaimed=null
on('frame',()=>{for(const p of having('player','voyage'))if(p.player===me){let m=p.voyage.mode;portraitSession(m===1&&!p.fittingRoom&&!p.showOwl?(!bust(15,cast[15].skins[0])?cast[15].skins[0]:!bust(14,cast[14].skins[0])?cast[14].skins[0]:!bust(9,equipped(p,cast[9]))?equipped(p,cast[9]):!bust(8,equipped(p,cast[8]))?equipped(p,cast[8]):!bust(7,cast[7].skins[0])?cast[7].skins[0]:!bust(6,cast[6].skins[0])?cast[6].skins[0]:bust(4,cast[4].skins[0])?equipped(p,cast[3]):cast[4].skins[0]):null);if(m===1||m===2){reclaimed=false;return}if(!reclaimed||root){clearSelection();reclaimed=true}}})
export function select(p,nav,photos=[]){
 if(!swept){
   hide()
   for(const b of having('style'))if(typeof b.style==='string'&&b.style.startsWith('position:absolute;left:')&&b.style.endsWith('background:#102634;'))destroy(b)
   swept=true
 }
 const v=p.voyage
 if(v.mode!==1&&v.mode!==2){p.showOwl=false;mode=0;hide();return null}
 if(mode!==v.mode){directory=false;filter='';mode=v.mode;idx=mode===1?v.hero:Math.max(0,v.destination-1);buttons=[];search=details=false;message='';input.text=''}
 let key=buttons.find(pair=>pair[1].press.pressed)?.[0]
 if(key===undefined)for(const n of (search?['pause','ok']:['pause','back','search','info','ok','world','left','right','up','down']))if(nav[n]){key=n;break}
 const world=mode===2,items=world?worlds:cast
 const [x,y,w,h]=canvas.safeArea,portrait=w<h*.95,small=w<600
 if(search&&filter!==input.text.trim().toLowerCase()){filter=input.text.trim().toLowerCase();cursor=0}
 const query=filter,{names,pages,groups,hits}=indexFor(items,query)
 const dirCols=small?1:w>1350?4:3,dirRows=Math.max(2,Math.min(7,Math.floor(h*.48/51))),batch=dirCols*dirRows
 if(key==='search'||search&&(key==='back'||key==='pause')){filter='';search=!search;input.text='';input.textInput.focused=search;key=null}
 else if(key==='clear'){search=false;filter='';input.text='';input.textInput.focused=false;cursor=0;key=null}
 else if(search&&key==='ok'){search=false;input.textInput.focused=false;key=null}
 if(!world&&!details){let tab=pages.indexOf(cast[idx]?.universe)
 if(!search&&nav.list||key==='directory'){directory=!directory;cursor=Math.max(0,tab);key=null}
 else if(directory){if(!pages.length&&key!=='back'&&key!=='pause')key=null;
 if(key==='pause'||key==='back'){directory=false;key=null}
 else if(pages.length){let jump=nav.prev?-batch:nav.next?batch:{left:-1,right:1,up:-dirCols,down:dirCols,prev:-batch,next:batch}[key]||0
 cursor=Math.max(0,Math.min(pages.length-1,cursor+jump))
 if(typeof key==='string'&&key.startsWith('letter:'))cursor=pages.findIndex(k=>k.toUpperCase().startsWith(key.slice(7)))
 if(key==='ok')key='page:'+cursor;else if(!String(key).startsWith('page:'))key=null}}
 let to=String(key).startsWith('page:')?Number(key.slice(5)):!directory&&(key==='up'||key==='down')?(tab+pages.length+(key==='up'?-1:1))%pages.length:-1
 if(pages[to]){idx=groups.get(pages[to])[0];key='preview';directory=false;search=false;input.textInput.focused=false}}
 if(!world&&hits.length&&!groups.has(cast[idx]?.universe))idx=hits[0]
 const all=world?hits:groups.get(cast[idx]?.universe)||[],row=all
 if(all.length&&!all.includes(idx))idx=all[0]
 const cols=Math.min(Math.max(2,hits.length),Math.max(2,Math.floor(w*.9/Math.min(320,Math.max(150,h*.32))))),gutter=Math.min(16,h*.019),cw=Math.min(h*.95,(w*.9-gutter*(cols-1))/cols),ch=cw*.59,cap=world?cols*Math.max(1,Math.floor(h*.637/(ch+gutter))):Math.max(1,all.length)
 if(world&&!details&&!directory&&(key==='prev'||key==='next'||nav.prev||nav.next)&&all.length){let n=Math.ceil(all.length/cap);idx=all[((Math.floor(all.indexOf(idx)/cap)+(key==='prev'||nav.prev?-1:1)+n)%n)*cap];key=null}
 if(typeof key==='string'&&key.startsWith('bio')){idx=Number(key.slice(3));key='info'}
 if(typeof key==='number'){idx=key;key=world?'ok':'preview'}
 if(!world&&!directory&&!details&&!search&&all.length&&(key==='skins'||v.skins.pressed)){hide();openSkins(p,idx);return null}
 if(key!=null){message='';sound('cdn/sfx-short-soft-mechanical-menu-tick.mp3',undefined,{gain:.32,rate:key==='ok'?1.35:1})
 if(details){if(key==='up'||key==='down'){if(profileScroll)profileScroll.scroll.y+=key==='up'?-80:80}else details=false}
 else if(key==='pause'&&v.inGame)return 'resume'
 else if(key==='search'||(search&&(key==='back'||key==='pause'))){search=!search;input.text='';input.textInput.focused=search}
 else if(key==='back'||key==='pause'){if(!world)v.mode=2;else return v.inGame?'resume':'title';return null}
 else if(key==='switch'||key==='world'){if(!world)v.mode=2;return null}
 else if(key==='info'&&mode===1&&all.length&&!directory)details=true
 else if(typeof key==='number'){idx=key}
 else if(key==='ok'&&all.length){if(search){search=false;input.textInput.focused=false}
 else if(world){v.destination=idx+1;v.mode=1;return null}
 else if(!world){if(!unlocked(p,idx)){buy(p,idx);if(!unlocked(p,idx))message='Insufficient Gannoids'}else{v.hero=idx;mode=0;hide();return 'deploy'}}}

 else if(world&&row.length&&(key==='up'||key==='down'))idx=row[Math.max(0,Math.min(row.length-1,row.indexOf(idx)+(key==='up'?-cols:cols)))]
 else if(row.length&&(key==='left'||key==='right'))idx=row[(row.indexOf(idx)+(key==='left'?-1:1)+row.length)%row.length]
 }
 const offset=Math.floor(Math.max(0,all.indexOf(idx))/cap)*cap,visible=all.slice(offset,offset+cap)
 const landmark=idx>=2?null:idx===1?'cdn/value.d21ee2494b15106421b031aaea70770ac7bde001e10bc4a8641c6d9a4edb4012.webp':photos[idx]
 p.showOwl=details&&!world&&idx===0;const sig=[!world&&!!bust(9,equipped(p,cast[9])),!world&&!!bust(8,equipped(p,cast[8])),!world&&bust(idx,equipped(p,cast[idx])),photos.length,landmark,!!bust(14,cast[14].skins[0]),!!bust(15,cast[15].skins[0]),"lineup5",!!bust(12,equipped(p,cast[12])),cursor,directory,items.length,pointer.touch,v.ok.label,v.back.label,v.search.label,x,y,w,h,mode,idx,query,details,search,v.gannoidsBalance,v.inGame,message,!world&&unlocked(p,idx)].join('|');if(last===sig&&root?.style)return null
 hide();last=sig
 const hero=!world?cast[idx]:null,locked=hero&&!unlocked(p,idx)
 const tall=portrait,u=Math.min(w/(tall?390:1080),h/(tall?770:620)),f=n=>`font-size:${Math.max(10,n*u)}px;`,rowStyle='display:flex;align-items:center;',green='color:'+(world?'#f5ba60':'#ecc885')+';font-weight:700;letter-spacing:.2em;',soft=pill+'background:#ffffff18;border:1px solid #ffffff26;',hot=pill+'background: #ce3624;border:2px solid #ffc382;',gap=16*u
 const navBar=box(rowStyle+`height:11%;justify-content:space-between;`,'',[
 box(rowStyle+f(tall?18:25)+'letter-spacing:1px;gap:.36em;','',[box('font-weight:1000;font-style:italic;letter-spacing:-.05em;color:'+(world?'#ffb657':'#ff594d')+';','GWC'),box('font-weight:700;letter-spacing:.08em;',world?' / WORLDS':' / CHARACTERS')]),
 box(rowStyle+'gap:.6em;'+f(tall?13:16),'',[...(filter&&!search?[button('clear',soft,'Clear ×')]:[]),...(!world&&!tall?[button('switch',soft,'‹  Worlds')]:[]),button('search',soft+center+'gap:.75em;','',[box('width:.93em;height:.93em;position:relative;border-radius:50%;border:2px solid white;','',[box('background:white;height:2px;width:.55em;transform:rotate(45deg);position:absolute;right:-.48em;bottom:-.22em;')]),box('',search?'Close':'Search')])])])
 let content,windows=[]
 const pageBtn=soft+center+f(tall?12:16)+'padding:.55em .9em;'
 const pagesUI=all.length>cap?[button('prev',pageBtn,'‹'),box('font-weight:bold;color:#ffe4ad;',`${offset/cap+1} / ${Math.ceil(all.length/cap)}`),button('next',pageBtn,'›')]:[]
 if(directory){
 const from=Math.floor(cursor/batch)*batch,letters=[...new Set(pages.map(k=>k[0].toUpperCase()))].filter(k=>/[A-Z]/.test(k))
 content=box('height:75%;','',[box(rowStyle+'height:12%;justify-content:space-between;'+f(17),'',[box(green,'FRANCHISES   /   '+pages.length),button('directory',pageBtn,'‹  Cast')]),
 box(center+'height:65%;align-content:flex-start;flex-wrap:wrap;gap:6px;',pages.length?'':'No matches',pages.slice(from,from+batch).map((k,j)=>button('page:'+(from+j),rowStyle+f(tall?15:17)+`width:${w*.9/dirCols-7}px;height:${h*.48/dirRows-6}px;padding:0 1em;justify-content:space-between;border-left:4px solid #da4233;font-weight:bold;`+(cursor===from+j?'background:#ffd089;color:#142336;':'background:#18374b;color:white;'),'', [box('overflow:hidden;white-space:nowrap;text-overflow:ellipsis;',k),box('margin-left:6px;',String(groups.get(k).length))]))),
 box(center+'height:11%;flex-wrap:wrap;', '',pages.length>batch?letters.map(k=>button('letter:'+k,'font:bold 14px Arial;padding:4px 6px;color:#ffcf83;',k)):[]),
 box(center+'height:12%;gap:1em;', '',pages.length>batch?[button('prev',pageBtn,'‹'),box('',`${from/batch+1} / ${Math.ceil(pages.length/batch)}`),button('next',pageBtn,'›')]:[])])
 }else if(world){
 const start=offset,single=all.length===1&&all[0]===0
 const tiles=single?[]:all.slice(start,start+cap).map(i=>button(i,center+`width:${cw}px;height:${ch}px;background:#fff4da;border:4px solid ${idx===i?'#ff492d':'#171e23'};`,'',[box(items[i].logo?image(items[i].logo,'center','contain')+'width:80%;height:75%;':'color:#192b34;font:bold 20px Arial;',items[i].logo?'':items[i].franchise)]))
 const filmWorld=worlds[all[0]], narrow=w/h<.86
 const print=narrow?'cdn/value.606f7b607ffc41913cd0cedfeae8451942271e6dc5396ee6cd3f7ea979ee662e.webp':w/h>1.8?'cdn/value.6a586a49ad69ab4d2b4d71eb0b250c3bea9f0beaf732ff9108fe79c97a41dd39.webp':'cdn/value.f2af19a156dac7c8a0c8426f7f3c01772f5f1af4867d6606d7ec77fdd10ca38e.webp'
 content=single?button(all[0],'height:75%;position:relative;overflow:hidden;'+image(print,'center','100% 100%'),'',[box(image(filmWorld.logo,'center','contain')+'position:absolute;'+(narrow?'top:4%;left:9%;width:82%;height:24%;':'top:6%;left:3%;width:36%;height:33%;')),box('position:absolute;left:4%;bottom:6%;color:#fff0cf;','',[box('font:bold 2.3vmin monospace;letter-spacing:.14em;color:#ffc066;','JAWS    /    1975'),box('font:1000 min(10vw,11vh)/1 Arial;letter-spacing:-.035em;','AMITY ISLAND'),box('font:bold 2.6vmin Arial;margin-top:1.3em;border-left:1em solid #ed492d;padding-left:.65em;','CHARACTERS    →')])]):box('height:75%;','',[box(`height:86%;display:flex;justify-content:center;align-content:center;flex-wrap:wrap;gap:${gutter}px;`,all.length?'':'No matches',tiles),box(center+'height:14%;gap:1em;','',[...pagesUI,box('font:bold 22px Arial;',names[idx]&&all.length?names[idx]:'')])])
 }else{
 const span=w*.9-Math.max(0,58-w*.05),count=visible.length,across=Math.max(1,Math.min(count,tall?3:Math.max(5,Math.floor(w/h*3)))),rows=Math.max(1,Math.ceil(count/across)),gap=Math.min(w*.038,h*.034),width=Math.floor(Math.min((span-gap*(across-1))/across,(h*.477-gap*(rows-1))/rows/1.18)),height=Math.floor(width*1.18),gridH=rows*height+(rows-1)*gap,top=Math.floor(h*.47-gridH*.5),start=(span-width*across-gap*(across-1))/2
 const masks=[box(fill+'background:#102634;')]
 const tiles=visible.map((i,j)=>{
 const line=Math.floor(j/across),n=Math.min(across,count-line*across),left=start+((across-n)*.5+j%across)*(width+gap),cardY=top+line*(height+gap)
 const worn=bust(i,equipped(p,items[i]))
 const badge=width<155?[]:items[i].logo?[box(`position:absolute;bottom:18%;left:6%;color:#f7ce8d;font-weight:800;letter-spacing:.16em;font-size:${Math.max(10,width*.039)}px;`,items[i].subcategory.toUpperCase())]:i>=5?[box('position:absolute;bottom:19%;left:6%;font:bold 11px Arial;color:#ffd897;', i===17?items[i].subcategory.toUpperCase():i>=15?"MARVEL • SPIDEY'S ROGUES":i>=12?'MARVEL • AVENGERS':i===11?'MARVEL • VILLAINS':i===10?'MARVEL • STANDALONE':i===9?'MARVEL • MIDNIGHT SONS':i===8?'MARVEL • X-FORCE':i===7?'MARVEL • AVENGERS':i===6?'MARVEL • X-MEN':'MARVEL • AVENGERS LEVEL THREAT')]:[]
 const hit=button(i,fill+'box-shadow:inset 0 0 0 4px #041327,inset 0 0 0 5px #ecc68299,inset 0 -9px 0 #bd342d;background:linear-gradient(transparent 58%,#06131b88 76%,#081620 89%);','',[...badge,box(`position:absolute;bottom:8%;left:6%;width:92%;text-align:left;color:#fff1cd;text-shadow:0 3px #0d111a;font-weight:900;letter-spacing:-.03em;font-size:${width*.089}px;`,(names[i]||items[i].name).toUpperCase())])
 const icon=button('bio'+i,center+'position:absolute;right:6%;top:6%;width:2em;height:2em;border-radius:50%;border:1px solid #ffffffac;background:#102029cc;font:italic bold '+Math.max(13,width*.068)+'px Georgia;','i')
 return box(`position:absolute;left:${left}px;top:${cardY-h*.125}px;width:${width}px;height:${height}px;overflow:hidden;border-radius:0;border:3px solid ${idx===i?'#ed463c':'#ffffff60'};box-shadow:0 0 0 2px #061427,0 0 0 4px ${idx===i?"#ffd88f":"#928568"},0 9px 20px #0006;`+(worn?image(worn):(items[i].portrait||portraits[i]?image(items[i].portrait||portraits[i]):'background:#19374b;')),'',[hit,icon])})
 content=box('height:75%;position:relative;','',[box(center+'position:absolute;top:1%;width:100%;height:12%;gap:1em;','',[button('directory',pageBtn+'background:#a7322c;',tall?'Browse': '☷   FRANCHISES   /   F · L3'),...(pages.length<=3&&!tall?pages.map((name,j)=>button('page:'+j,pill+f(16)+(cast[idx]?.universe===name?'background:#f1c178;color:#142331;':'background:#263f50;color:#fff;'),name.toUpperCase())):[button('directory',pageBtn+'max-width:53%;overflow:hidden;',cast[idx]?.universe||'')]),...(tall?[]:[box(green+f(12),'↑ ↓  FRANCHISE')])]),...(!all.length?[box(center+'height:85%;','NO MATCHES')]:[]),...tiles,...((tall||count>2)&&all.length?[box(`position:absolute;top:${top+gridH-h*.125+10}px;width:100%;text-align:center;font:bold 1.85vh/1.4 Arial;color:#ffdb99;`,count>2?cast[idx].name.toUpperCase():cast[idx].title||cast[idx].primary+'   /   '+cast[idx].vehicle)]:[]),...(!tall&&count<=2&&start>w*.154&&all.length?[box(`position:absolute;left:0;top:30%;width:${Math.max(0,start-22)}px;`,'',[box('font:bold 1.9vh monospace;color:#ffbc69;border-top:3px solid #ee4b32;padding-top:1em;','SELECTED'),box('font:900 3.6vh/1.02 Arial;color:#ffedca;margin:.45em 0;',cast[idx].name.toUpperCase()),box('font:italic 2.3vh/1.35 Georgia;color:#f1dbb5;',`“${cast[idx].quote}”`)]),box(`position:absolute;right:0;top:30%;width:${Math.max(0,start-22)}px;`,'',[box('font:bold 1.9vh monospace;color:#ffbc69;border-top:3px solid #ee4b32;padding-top:1em;','EQUIPMENT'),...[cast[idx].primary,idx===9||cast[idx].vu?cast[idx].ultimate:cast[idx].vehicle].map(t=>box('font:bold 2.35vh/1.25 Arial;color:#ffedca;padding:.7em 0;border-bottom:1px solid #749197;',t))])]:[]),box(center+'position:absolute;bottom:4%;width:100%;gap:1em;'+f(16),'',all.length?[...pagesUI,button('ok',hot+(tall?'padding:.65em;':''),locked?'UNLOCK    ›':'DEPLOY    ›')]:[])])
 if(all.length&&!details)windows=masks
 }
 const foot=box(rowStyle+`height:11%;gap:${tall?.3:1.35}em;justify-content:${tall?'space-between':'flex-end'};`+f(tall?12:16),'',[["ok","✕",directory||world?'Select':'Deploy','#82c3ff'],['back','○','Back','#ff6572'],['search','△','Search','#2ed573'],...(!directory&&!world&&!search?[['skins','R2','Skins','#ffce78']]:[]),...(!directory&&!world&&!pointer.touch?[['info','i','Profile','#bddbea']]:[]),...(v.inGame?[['pause','☰','Resume','white']]:[])].map(([k,g,t,c])=>button(k,rowStyle+'height:100%;gap:.4em;','',[...(pointer.touch||!v[k].label?[]:[box('font-size:.85em;font-weight:bold;padding:.24em .5em;background:#0003;border:1px solid #ffffff40;border-radius:.45em;color:'+c,v[k].label)]),box('',t)])))
 const panel=box(`position:absolute;left:${x+w*.05}px;top:${y}px;width:${w*.90}px;height:${h}px;`,'',[navBar,box('height:1.5%;'),content,box('height:1.5%;'),foot])
 const modal=[]
 if(details&&hero){
 const section=(title,lines)=>box(glass+'padding:1em;margin-bottom:1em;line-height:1.5;','',[box(green+'font-size:.85em;margin-bottom:.6em;',title),...lines.map(([k,value])=>box('display:flex;gap:4%;padding:.33em 0;border-top:1px solid #ffffff18;','',[box('width:32%;color:#b8c8d6;',k),box('width:64%;font-weight:600;',value)]))])
 const missions=LevelManager.missions.filter(m=>m.character===idx)
 const intro=hero.logo?[box(rowStyle+'gap:1em;margin-bottom:1em;','',[box('width:5em;height:2.1em;'+image(hero.logo,'center','contain')),box(green,hero.subcategory.toUpperCase())]),box('font-weight:800;font-size:1.35em;margin-bottom:.6em;',hero.title)]:idx>=5?[box(green,idx===17?hero.subcategory.toUpperCase():idx>=15?"MARVEL • SPIDEY'S ROGUES":idx>=12?'MARVEL • AVENGERS':idx===11?'MARVEL • VILLAINS':idx===10?'MARVEL • STANDALONE':idx===9?'MARVEL • MIDNIGHT SONS':idx===8?'MARVEL • X-FORCE':idx===7?'MARVEL • AVENGERS':idx===6?'MARVEL • X-MEN':'MARVEL  •  AVENGERS LEVEL THREAT'),box('',hero.title)]:[]
 const bio=box(glass+'padding:1.1em;line-height:1.55;margin-bottom:1em;','',[...intro,box('font-style:italic;color:#f0cd8c;margin-bottom:.8em;',`“${hero.quote}”`),box('',hero.bio)])
 const facts=section('IDENTITY',[...(hero.realName?[['Real name',hero.realName],['Category',hero.categoryRow]]:[]),['Franchise',hero.universe],['First appearance',hero.firstAppearance],['Location',hero.owl?.status?.startsWith('stubbed')?hero.owl.name+' · Unavailable':hero.owl?.name||hero.owl],['Vehicle',idx>=15||idx===9||idx===2||idx>=5&&idx<7?'None':hero.vehicle+(hero.vu&&hero.vu.status!=='active'?' · Unavailable':'')],['Equipped skin',equipped(p,hero).name],['Status',unlocked(p,idx)?'Playable':'Locked']])
 const kit=section('ABILITIES',[['Primary',hero.primary],['Melee',hero.melee],['Special',hero.gimmick],['Ultimate',hero.ultimate],...(hero.coOpUltimateMove?[["Partner",hero.coOpUltimateMove.name+(idx===8?" · Wolverine · Unavailable":"")]]:[])])
 const looks=section('SKINS  ·  '+hero.skins.length,hero.skins.map((s,j)=>[String(j+1).padStart(2,'0'),s.name]))
 const levels=idx>=3?box(glass+'padding:1.1em;line-height:1.45;','',[box(green+'font-size:.85em;','LEVELS BASED ON  /  '+(idx===17?40:idx===16?15:idx>=14?5:idx===13?25:idx===12?20:idx===11||idx===9?5:idx===8?15:idx===7?25:idx>=5?0:idx===4?25:55)),box('margin:.35em 0;color:#b8c8d6;',hero.lbo.length+(hero.lbo.length===1?' chapter':' chapters')+'  ·  Not playable yet'),...hero.lbo.map((c,j)=>box('border-top:1px solid #ffffff22;padding:.7em 0;','',[box('font-weight:800;color:#ffdfaa;margin-bottom:.25em;',String(j+1).padStart(2,'0')+'   /   '+c.mediaTitle),box('white-space:pre-line;font-size:.92em;color:#e6edf3;',c.levels.map(t=>String(t.number).padStart(2,'0')+'    '+t.name).join('\n'))]))]):section(idx===0?'LEVELS BASED ON · FIRST LIGHT AVAILABLE':missions.length?'LEVELS BASED ON · COMING SOON':'MODE',(idx===2?[hero.lbo.mediaTitle]:hero.lbo).map(film=>[film,missions.filter(m=>m.film===film).map(m=>m.name).join('  ·  ')||'Free Roam']))
 const column=children=>box(`width:${tall?'100%':'49%'};`,'',children)
 profileScroll=spawn({style:`height:84%;overflow-y:auto;font-size:${Math.max(14,Math.min(21,w/81))}px;`,scroll:{},children:[box(`display:flex;justify-content:space-between;flex-direction:${tall?'column':'row'};`,'',[column([...(landmark?[box(image(landmark)+'width:100%;aspect-ratio:1.78;border-radius:0;margin-bottom:12px;display:flex;align-items:flex-end;padding:14px;text-shadow:0 1px 3px black;',hero.owl)]:[]),bio,facts]),column([kit,looks,levels])])]})
 modal.push(box(fill+coastUI+center,'',[box('width:88%;height:91%;','',[box(rowStyle+'height:16%;justify-content:space-between;','',[box(f(tall?21:34)+'font-weight:700;',hero.name),button('info',hot+f(16),'Close  ×')]),profileScroll])]))
 }
 const layers=[...windows,collider(),box('height:11%;background:#0d171d;border-bottom:2px solid #f5da99;'),panel,...modal]
 for(const b of layers)b.select=true
 root=spawn({select:true,style:fill+(windows.length?'font-family:Segoe UI,Arial,sans-serif;color:white;':backdrop)+'z-index:100;',press:{},children:layers})
 if(search){input.style=`position:absolute;z-index:102;left:${x+w*.04}px;top:${y+h*.02}px;width:${w*.56}px;height:${h*.07}px;background:#10212b;border:1px solid #ed463c;border-radius:10px;color:white;font:16px Arial;padding:6px`;input.textInput.focused=true}else input.style='display:none'
 return null
}
input.style='display:none'
