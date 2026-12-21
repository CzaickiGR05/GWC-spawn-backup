import {backdrop,glass,pill} from './wiki'
import {LevelManager,worlds,cast,ENABLE_GANNOIDS_ECONOMY,unlocked,buy} from './catalog'
import {sound} from 'lib/sound'
const beach=worlds[0].image, logo='cdn/img-1985-u6o7m0jgz.webp'
const portraits=['cdn/img-1986-u4mqquedm.webp','cdn/img-1987-u84balvbn.webp']
const box=(style,text='',children=[])=>spawn({style,text,children})
const input=spawn({text:'',textInput:{},style:'width:100%;padding:10px;background:#29292f;color:white;border:1px solid white;font:18px Arial;'})
let root,last='',idx=0,mode=0,search=false,details=false,buttons=[],message=''
function button(key,style,text='',children=[]){const b=spawn({style:'cursor:pointer;'+style+';&:hover{filter:brightness(1.3);transform:translateY(-2px)}',text,children,press:{}});buttons.push([key,b]);return b}
const center='display:flex;align-items:center;justify-content:center;',stack=center+'flex-direction:column;',fill='position:absolute;inset:0;',red='#ee3529'
function image(src,pos='center',size='cover'){return `background-image:url("${src}");background-size:${size};background-position:${pos};background-repeat:no-repeat;`}
function hide(){if(!search||!mode)input.style="display:none";if(root)destroy(root);root=null;last='';buttons=[]}
export function select(p,nav,photos=[]){
 const v=p.voyage
 if(v.mode!==1&&v.mode!==2){mode=0;hide();return null}
 if(mode!==v.mode){mode=v.mode;idx=mode===1?v.hero:Math.max(0,v.destination-1);buttons=[];search=details=false;message='';input.text=''}
 let key=buttons.find(pair=>pair[1].press.pressed)?.[0]
 if(key===undefined)for(const n of (search?['pause','ok']:['pause','back','search','info','ok','world','left','right','up','down']))if(nav[n]){key=n;break}
 const world=mode===2,query=search?input.text.trim().toLowerCase():''
 const items=world?worlds:cast, names=items.map(t=>t.name), photoset=world?worlds.map(t=>t.image):portraits
 const rows=[items.map((t,i)=>i).filter(i=>(names[i]+' '+(items[i].franchise||items[i].universe)).toLowerCase().includes(query))]
 const all=rows.flat();if(all.length&&!all.includes(idx))idx=all[0]
 const cols=Math.max(2,Math.floor(canvas.safeArea[2]*.94/Math.min(320,Math.max(150,canvas.safeArea[3]*.32))))
 const row=rows.find(r=>r.includes(idx))||[]
 if(world&&typeof key==='number'){idx=key;key='ok'}
 if(key!==undefined){message='';sound('cdn/sfx-short-soft-mechanical-menu-tick.mp3',undefined,{gain:.32,rate:key==='ok'?1.35:1})
 if(key==='pause'&&v.inGame)return 'resume'
 if(details){details=false}
 else if(key==='search'||(search&&(key==='back'||key==='pause'))){search=!search;input.text='';input.textInput.focused=search}
 else if(key==='back'||key==='pause'){if(!world)v.mode=2;else return v.inGame?'resume':'title';return null}
 else if(key==='switch'||key==='world'){if(!world)v.mode=2;return null}
 else if(key==='info'&&mode===1)details=true
 else if(typeof key==='number'){idx=key}
 else if(key==='ok'&&all.length){if(search){search=false;input.textInput.focused=false}
 else if(world){v.destination=idx+1;v.mode=1;return null}
 else if(!world){if(!unlocked(p,idx)){buy(p,idx);if(!unlocked(p,idx))message='Insufficient Gannoids'}else{v.hero=idx;return 'deploy'}}}

 else if(world&&row.length&&(key==='up'||key==='down'))idx=row[Math.max(0,Math.min(row.length-1,row.indexOf(idx)+(key==='up'?-cols:cols)))]
 else if(row.length&&(key==='left'||key==='right'))idx=row[(row.indexOf(idx)+(key==='left'?-1:1)+row.length)%row.length]
 }
 const [x,y,w,h]=canvas.safeArea,portrait=w<h*.95,small=w<600
 const sig=["bubble",pointer.touch,v.ok.label,v.back.label,v.search.label,x,y,w,h,mode,idx,query,details,search,v.gannoidsBalance,v.inGame,message,!world&&unlocked(p,idx)].join('|');if(last===sig)return null
 hide();last=sig
 const hero=!world?cast[idx]:null,locked=hero&&!unlocked(p,idx),src=photoset[idx]||beach
 const tall=portrait,u=Math.min(w/(tall?390:1080),h/(tall?770:620)),f=n=>`font-size:${Math.max(10,n*u)}px;`,rowStyle='display:flex;align-items:center;',green='color:#2ed573;font-weight:700;letter-spacing:.1em;',soft=pill+'background:#ffffff18;border:1px solid #ffffff26;',hot=pill+'background:#ff4757;',gap=16*u
 const navBar=box(rowStyle+`height:11%;justify-content:space-between;`,'',[
 box(rowStyle+f(tall?18:25)+'letter-spacing:1px;gap:.36em;','',[box('font-weight:800;color:#ff4757;','GWC'),box('font-weight:300;',world?'Worlds':'Characters')]),
 box(rowStyle+'gap:.6em;'+f(tall?13:16),'',[...(!world&&!tall?[button('switch',soft,'‹  Worlds')]:[]),button('search',soft+center+'gap:.75em;','',[box('width:.93em;height:.93em;position:relative;border-radius:50%;border:2px solid white;','',[box('background:white;height:2px;width:.55em;transform:rotate(45deg);position:absolute;right:-.48em;bottom:-.22em;')]),box('',search?'Close':'Search')])])])
 let content
 if(world){
 const gutter=Math.max(8,12*u),cw=(w*.90-gutter*(cols-1))/cols,ch=cw*.59, nr=Math.max(1,Math.floor(h*.68/(ch+gutter))), cap=cols*nr, start=Math.floor(Math.max(0,all.indexOf(idx))/cap)*cap
 const tiles=all.slice(start,start+cap).map(i=>button(i,center+`width:${cw}px;height:${ch}px;border-radius:999px;overflow:hidden;background:#fff;border:2px solid ${idx===i?'#ff4757':'#ffffff33'};box-shadow:0 5px 20px #0004;`,'',[box('width:73%;height:75%;'+image(items[i].logo,'center','contain'))]))
 content=box('height:75%;','',[box(rowStyle+'justify-content:space-between;height:9%;'+f(15),'',[box(green,'FRANCHISES'),box('color:#ccdbe4;',all.length+' / '+items.length)]),box(`display:flex;flex-wrap:wrap;align-content:flex-start;gap:${gutter}px;height:91%;`,all.length?'':'No matches',tiles)])
 }else{
 const cardWidth=tall?'48%':world?'100%':'48%'
 const cards=all.map(i=>button(i,glass+`position:relative;width:${cardWidth};height:100%;overflow:hidden;${i===idx?'border:2px solid #ff4757;box-shadow:0 4px 18px #ff475728;':''}`,'',[
 box('height:72%;'+image(photoset[i],world?'center':i?'47% 14%':'65% 10%',world?'cover':i?'140%':'250%')),
 box(stack+'height:28%;gap:.16em;','',[box(f(tall?14:17)+'font-weight:600;',world?items[i].franchise:names[i]),box(f(tall?11:13)+'color:#2ed573;font-style:italic;',world?'Amity Island':items[i].universe)]),...(i===idx?[box(center+'position:absolute;right:8px;top:8px;background:#ff4757;border-radius:50%;width:1.6em;height:1.6em;font-weight:bold;'+f(15),'✓')]:[]) ]))
 const group=box(`width:${tall?'100%':'42%'};height:${tall?'38%':'100%'};display:flex;flex-direction:column;`,'',[
 box(rowStyle+`justify-content:space-between;height:${tall?18:14}%;`+f(15),'',[box(green,world?'FRANCHISES':'ALL CHARACTERS'),box('color:#b4c4cd;',`${all.length} / ${items.length}`)]),
 box(`height:${tall?82:world?68:59}%;display:flex;gap:4%;`,all.length?'':'No matches',cards),
 ...(!tall?[box(rowStyle+'gap:.85em;color:#c1cbd7;margin-top:1.2em;'+f(15),'',[box('width:2.7em;height:1.2em;'+image(logo,'center','contain')+'filter:invert(1) hue-rotate(180deg);'),box('','Free Roam')])]:[])
 ])
 const action=message||(locked?'Unlock':world?'Select Character  ›':'Deploy  ›')
 const preview=box(glass+`position:relative;overflow:hidden;width:${tall?'100%':'54%'};height:${tall?'58%':'100%'};`,'',[
 box(fill+image(src,world?'center':idx?'50% 9%':'58% 8%')),
 box(fill+'background:linear-gradient(transparent 8%,#08162130 34%,#081621ed 71%,#081621);'),
 box('position:absolute;left:6%;right:6%;bottom:7%;','',[
 box(green+f(tall?12:14),world?'JAWS   /   FREE ROAM':hero.universe.toUpperCase()+'   /   '+hero.owl.toUpperCase()),
 box('font-weight:750;letter-spacing:-.025em;line-height:1.08;margin:.22em 0;'+f(tall?26:36),names[idx]),
 box('color:#e0e5e9;line-height:1.35;'+f(tall?14:17),world?'Explore the beach, harbor and timber docks.':`“${hero.quote}”`),
 box(rowStyle+'gap:.75em;margin-top:1.2em;'+f(tall?15:17),'',[button('ok',hot,action),...(world?[box('color:#ced9e1;'+f(14),cast.length+' characters')]:[button('info',soft,'Details')])])])])
 content=box(rowStyle+`height:75%;justify-content:space-between;${tall?'flex-direction:column;':''}`,'',[group,preview])
 }
 const foot=box(rowStyle+`height:11%;gap:${tall?1:2}em;justify-content:${tall?'space-between':'flex-end'};`+f(tall?14:16),'',[["ok","✕",world?'Select':'Deploy','#82c3ff'],['back','○','Back','#ff6572'],['search','△','Search','#2ed573'],...(v.inGame?[['pause','☰','Resume','white']]:[])].map(([k,g,t,c])=>button(k,rowStyle+'height:100%;gap:.4em;','',[...(pointer.touch||!v[k].label?[]:[box('font-size:.85em;font-weight:bold;padding:.24em .5em;background:#0003;border:1px solid #ffffff40;border-radius:.45em;color:'+c,v[k].label)]),box('',t)])))
 const panel=box(`position:absolute;left:${x+w*.05}px;top:${y}px;width:${w*.90}px;height:${h}px;`,'',[navBar,box('height:1.5%;'),content,box('height:1.5%;'),foot])
 const modal=details&&hero?[button('info',fill+stack+'background:#091923fa;padding:6%;','',[box(glass+`padding:4%;width:${tall?100:76}%;line-height:1.4;`+f(16),'',[box(green,'JAWS   /   '+hero.skins.length+' SKINS'),box(f(27)+'font-weight:700;margin:.35em 0;',hero.name),box('color:#dbe4ea;',hero.bio),box('margin:1em 0;color:#2ed573;',hero.primary+'   •   '+hero.gimmick),box('',hero.lbo.join('  /  ')+'   ·   '+hero.ultimate),box(hot+'margin-top:1.3em;width:max-content;','Close  ×')])])]:[]
 root=spawn({style:fill+backdrop+'z-index:100;',press:{},children:[box('height:11%;background:#ffffff12;border-bottom:1px solid #ffffff26;box-shadow:0 4px 16px #0003;'),panel,...modal]})
 if(search){input.style=`position:absolute;z-index:102;left:${x+w*.04}px;top:${y+h*.02}px;width:${w*.56}px;height:${h*.07}px;background:#10212b;border:1px solid #ff4757;border-radius:10px;color:white;font:16px Arial;padding:6px`;input.textInput.focused=true}else input.style='display:none'
 return null
}
input.style='display:none'
