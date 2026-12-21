import {LevelManager,cast,ENABLE_GANNOIDS_ECONOMY,unlocked,buy} from './catalog'
import {sound} from 'lib/sound'
const beach='cdn/img-1988-u9u0f1kt5.webp', logo='cdn/img-1985-u6o7m0jgz.webp', photoset=['cdn/img-1986-u4mqquedm.webp','cdn/img-1987-u84balvbn.webp','', 'cdn/img-1989-u8k4d0vql.webp','',beach,'','']
const names=['Chief Martin Brody','Sam Quint','Matt Hooper','Bruce the Shark','Mayor Larry Vaughn','Amity Island Waterfront','Open Ocean','Offshore Waters']
const box=(style,text='',children=[])=>spawn({style,text,children})
const input=spawn({text:'',textInput:{},style:'width:100%;padding:10px;background:#29292f;color:white;border:1px solid white;font:18px Arial;'})
let root,last='',idx=0,mode=0,search=false,details=false,buttons=[],message=''
function button(key,style,text='',children=[]){const b=spawn({style:'cursor:pointer;'+style+';&:hover{filter:brightness(1.3);background-color:#ffffff22}',text,children,press:{}});buttons.push([key,b]);return b}
const center='display:flex;align-items:center;justify-content:center;',stack=center+'flex-direction:column;',fill='position:absolute;inset:0;',red='#ee3529'
function image(src,pos='center',size='cover'){return `background-image:url("${src}");background-size:${size};background-position:${pos};background-repeat:no-repeat;`}
function silhouette(){return box(fill+'background:radial-gradient(ellipse 20% 28% at 50% 38%,#111 97%,transparent),radial-gradient(ellipse 48% 43% at 50% 110%,#111 98%,transparent),linear-gradient(#444,#aaa)')}
function lock(){return box('position:absolute;top:3%;right:-3%;width:30%;height:26%;border-radius:12%;background:#ccc;box-shadow:0 2px 5px black;', '',[box('position:absolute;left:15%;width:70%;height:90%;bottom:90%;border:0.2em solid #ccc;border-bottom:none;border-radius:50% 50% 0 0;'),box('position:absolute;inset:33% 43% 20%;background:black')])}
function hide(){if(!search||!mode)input.style="display:none";if(root)destroy(root);root=null;last='';buttons=[]}
export function select(p,nav,photos=[]){
 const v=p.voyage
 if(v.mode!==1&&v.mode!==2){mode=0;hide();return null}
 if(mode!==v.mode){mode=v.mode;idx=mode===1?v.hero:5;search=details=false;message='';input.text=''}
 let key=buttons.find(pair=>pair[1].press.pressed)?.[0]
 if(key===undefined)for(const n of (search?['pause','ok']:['pause','back','search','info','ok','world','left','right','up','down']))if(nav[n]){key=n;break}
 const world=mode===2,query=search?input.text.trim().toLowerCase():''
 const rows=(world?[[5],[6,7]]:[[0,1,2],[3,4]]).map(row=>row.filter(i=>names[i].toLowerCase().includes(query)))
 const all=rows.flat();if(all.length&&!all.includes(idx))idx=all[0]
 const row=rows.find(r=>r.includes(idx))||[],other=rows[0]===row?rows[1]:rows[0]
 if(key!==undefined){message='';sound('cdn/sfx-short-soft-mechanical-menu-tick.mp3',undefined,{gain:.32,rate:key==='ok'?1.35:1})
 if(key==='pause'&&v.inGame)return 'resume'
 if(details){details=false}
 else if(key==='search'||(search&&(key==='back'||key==='pause'))){search=!search;input.text='';input.textInput.focused=search}
 else if(key==='back'||key==='pause'){if(world)v.mode=1;else return 'title';return null}
 else if(key==='switch'||key==='world'){v.mode=world?1:2;return null}
 else if(key==='info')details=true
 else if(typeof key==='number'){idx=key}
 else if(key==='ok'&&all.length){if(search){search=false;input.textInput.focused=false}
 else if(idx===5){v.mode=1;return null}
 else if(idx<2){if(!unlocked(p,idx)){buy(p,idx);if(!unlocked(p,idx))message='Insufficient Gannoids'}else{v.hero=idx;return 'deploy'}}else message='Locked for future build'}
 else if(key==='up'||key==='down'){if(other.length)idx=other[Math.min(other.length-1,Math.max(0,row.indexOf(idx)))]}
 else if(row.length&&(key==='left'||key==='right'))idx=row[(row.indexOf(idx)+(key==='left'?-1:1)+row.length)%row.length]
 }
 const [x,y,w,h]=canvas.safeArea,portrait=w<h*.95,small=w<600
 const sig=[x,y,w,h,mode,idx,query,details,search,v.gannoidsBalance,v.inGame,photos?.[idx],message,idx<2&&unlocked(p,idx)].join('|');if(last===sig)return null
 hide();last=sig
 const hero=idx<2?cast[idx]:null,locked=hero&&!unlocked(p,idx),src=photoset[idx]||beach
 const status=message||(locked?`Unlock: ${hero.gannoidsValue} Gannoids`:hero?'Playable / Deploy':idx===5?'Select Character':'Coming Soon')
 const u=Math.min(w/(portrait?390:1050),h/(portrait?760:610)),f=n=>`font-size:${Math.max(10,n*u)}px;`,gap=10*u
 const head=box(center+'height:10%;position:relative;', '',[
 box('position:absolute;left:0;width:34%;text-align:left;font-family:Arial;letter-spacing:-.05em;'+f(portrait?15:26),"Gannon’s World Collider"),
 box('width:22%;height:90%;mix-blend-mode:screen;filter:invert(1) hue-rotate(180deg);'+image(logo,'center','contain')),
 button('search',center+'position:absolute;right:0;height:100%;gap:8px;'+f(18),'',[box('color:#4fdabb',ENABLE_GANNOIDS_ECONOMY?String(v.gannoidsBalance):'△'),box('width:1.15em;height:1.15em;border:2px solid white;border-radius:50%;position:relative;', '',[box('position:absolute;width:65%;height:2px;background:white;right:-49%;bottom:-22%;transform:rotate(45deg)')])])])
 const feature=box(center+'width:96%;height:44%;gap:4%;','',[
 box(stack+'width:35%;height:100%;'+f(11),'',[box('width:90%;height:73%;border:2px solid #dfc48b;border-radius:6px;'+image(photos?.[idx]||beach)),box('',hero?hero.owl:'Amity Island')]),
 box(stack+'line-height:1;'+f(22),'',[box(f(60),hero?String(hero.skins.length):idx===5?'2':'—'),box('',hero?'SKINS':world?'HEROES':'SKINS')]),
 button('info',stack+'width:34%;'+f(11),'',[box('',hero?'LEVELS BASED OFF:':'MODE'),box('font-family:Impact,Arial;font-weight:1000;color:#ff5441;text-shadow:0 2px 3px black;'+f(portrait?18:25),idx===0?'JAWS':'FREE ROAM'),...(idx===0?[box('color:#ffad64;'+f(portrait?16:21),'JAWS 2')]:[]),box('color:#ccc;'+f(12),hero?'Details  ›':'')])])
 const info=box(stack+`width:${portrait?'100%':'43%'};height:${portrait?'48%':'100%'};background:linear-gradient(125deg,#232323,#484849);border-radius:10px;box-shadow:0 0 15px #ffffff1c;gap:2%;padding:1%;`,'',[box(f(portrait?24:39)+'line-height:1;',names[idx]),box('font-style:italic;width:94%;'+f(portrait?13:15),hero?'“'+hero.quote+'”':idx===5?'Explore the beach, harbor and timber docks.':'Coming Soon'),box(f(portrait?14:19),'Features:'),feature])
 const banner=button('ok',`position:relative;overflow:hidden;border-radius:10px;width:${portrait?'100%':'55%'};height:${portrait?'50%':'100%'};box-shadow:0 5px 16px black;`,'',[box(fill+image(src,idx===1?'50% 11%':idx===0?'50% 12%':'50% 41%')), ...(!photoset[idx]?[silhouette()]:[]),box(fill+'background:linear-gradient(transparent 60%,#000c);box-shadow:inset 0 0 28px #0008'),box('position:absolute;bottom:5%;right:4%;background:#080808bf;border-left:4px solid #ef3525;padding:.28em .7em;'+f(22),status)])
 const spot=box(center+`height:${portrait?49:41}%;gap:2%;${portrait?'flex-direction:column-reverse;':''}`,'',[info,banner])
 const rails=rows.map((r,j)=>box(`height:${portrait?16:20}%;padding-top:${gap*.6}px;`,'',[
 box('display:flex;align-items:center;justify-content:space-between;border-bottom:2px solid #eee;height:26%;'+f(portrait?15:20),'',[box('',world?(j?'Jaws (Beyond Amity)':'Jaws (Free Roam)'):(j?'Jaws (Villains & Threats)':'Jaws (Heroes)')), ...(j?[]:[button('switch','color:#ffc2ae;padding:.35em 0 .35em 1em;',world?'Characters  ›':'Worlds  ›')])]),
 box('display:flex;align-items:center;height:74%;gap:2em;padding-left:1em;'+f(15),r.length?'': 'No matches',r.map(i=>button(i,`height:${Math.min(w*.177,h*(portrait?.09:.106))}px;width:${Math.min(w*.177,h*(portrait?.09:.106))}px;flex-shrink:0;position:relative;border-radius:50%;border:2px solid white;${idx===i?'box-shadow:0 0 16px #fff8,0 0 0 3px #e94332;transform:scale(1.04);':''}`,'',[box(fill+'overflow:hidden;border-radius:50%;'+(idx===i?'':'filter:grayscale(1) brightness(.76);')+(photoset[i]?image(photoset[i],i===0?'65% 4%':i===1?'45% 13%':'center',i===0?'440%':i===1?'240%':'cover'):''),'',photoset[i]?[]:[silhouette()]),...((i<2?!unlocked(p,i):i!==5)?[lock()]:[])]))) ]))
 const foot=box(center+`height:9%;justify-content:${portrait?'space-between':'flex-end'};gap:${portrait?0:2}em;`+f(portrait?14:20),'',[['ok','×','#79bfff',locked?'Unlock':hero?'Deploy':'Select'],['back','○','#ff6666','Back'],['search','△','#56eaba','Search'],...(v.inGame?[['pause','☰','white',portrait?'Resume':'Return to Game']]:[])].map(([k,g,c,t])=>button(k,center+'height:100%;gap:.25em;', '',[box('color:'+c+';font:1.4em Arial',g),box('',t)])))
 const panel=box(`position:absolute;left:${x+w*.04}px;top:${y}px;width:calc(${w*.92}px - env(safe-area-inset-right));height:${h}px;text-align:center;font-family:Georgia,serif;font-weight:bold;font-variant:small-caps;color:white;text-shadow:0 2px 3px #000;`,'',[head,spot,...rails,foot,...(details?[button('info',fill+stack+'padding:6%;background:#07070afc;gap:14px;white-space:pre-line;font-variant:normal;'+f(17),'',[box(f(25),names[idx]),box('',hero?.bio||status),box('color:#ffc8b8;',idx===0?'JAWS / JAWS 2  ·  Coming Soon\n'+LevelManager.missions.map(t=>t.name).join(' · '):'Free Roam'),box('','Close ×')])]:[])])
 root=spawn({style:fill+'z-index:100;background:radial-gradient(ellipse,#282829,black 77%);',press:{},children:[panel]})
 if(search){input.style=`position:absolute;z-index:102;left:${x+w*.03}px;top:${y+h*.02}px;width:${w*.74}px;height:${h*.06}px;background:#202024;border:1px solid white;color:white;font:18px Arial;padding:6px`;input.textInput.focused=true}else input.style='display:none'
 return null
}
input.style='display:none'
