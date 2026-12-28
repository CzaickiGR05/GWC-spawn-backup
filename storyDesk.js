import {view} from './chapterView'
import {storyHeader} from './storyHeader'
import {stopLeads,chooseLead} from './leadStage'
import {reel,stopReel,focusReel} from './storyReel'
import {LevelManager as M,cast} from './catalog'
import {backupBust,card} from './fitting'
import {cue} from './menuTone'
import {layout,renderDesk} from './storyPC'
let letter=0,buttonsPad="ABCDEFGHIJKLMNOPQRSTUVWXYZ ⌫✓",root,buttons=[],sig='',grid,focus=0,f,c,filter=0,group=0,q='',search=false,scroll=0,mouse='',input,origin
const box=(style,text='',children=[])=>spawn({style,text,children}),pos=(x,y,w,h)=>`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;`,glass='background:linear-gradient(128deg,#23364bbd,#081421ed 80%);border:1px solid #98bfdf50;border-radius:7px;',center='display:flex;align-items:center;justify-content:center;text-align:center;',hot='border-color:#8eefff;box-shadow:inset 0 0 24px #65dfff21,0 0 9px #6aefff2b;',coral='#ff7969',ice='#96ebff',pad=i=>String(i).padStart(2,'0'),count=a=>a.filter(l=>l.status!=='coming_soon').length
let swipe=null,wheelAt=-1
function clear(){stopLeads();stopReel();swipe=null;if(root)destroy(root);if(input)destroy(input);input=root=grid=null;buttons=[];sig=''}
function reset(){focus=filter=group=scroll=0;q='';search=false;clear()}
// Menu order only: the chapter shortcuts still use the original registry indices.
function byCampaigns(){return M.franchises.slice().sort((a,b)=>listSize(b)-listSize(a))}
function rankedLeads(franchise){
 const counts=new Map()
 for(const a of franchise?.campaigns||[]){const id=a.leadCharacterId;counts.set(id,(counts.get(id)||0)+1)}
 return [...counts.keys()].sort((a,b)=>counts.get(b)-counts.get(a))
}
let direct=false
export function openStory(p,chapter,archive){origin=p.voyage.mode;reset();if(chapter>=21){direct=false;f=M.franchises.find(g=>g.franchiseId==='dc');group=rankedLeads(f).indexOf(32)+1;c=f.campaigns.find(x=>x.leadCharacterId===32);focus=chapter-21;p.voyage.mode=6;return}f=chapter?M.franchises[chapter>=11?1:0]:M.franchises.find(g=>g.franchiseId===archive);direct=!!archive&&!!f;c=chapter>=16?f.campaigns.find(x=>x.leadCharacterId===30):chapter?f?.campaigns[0]:null;if(c&&rankedLeads(f).length>1)group=rankedLeads(f).indexOf(c.leadCharacterId)+1;focus=chapter>=16?chapter-16:chapter>=11?chapter-11:chapter?chapter-1:0;p.voyage.mode=6}
function listSize(f){return f.campaigns.length}
function portrait(i,l){if(i===31)return 'background:url("cdn/value.f7821a5d1edc8966a0e2ffbbd61e613be0e38421d27fc388617b8f65829ef88f.webp") center 15%/cover no-repeat;';let suits=cast[i]?.skins,title=l?.title?.toLowerCase(),skin=(l&&suits?.find(s=>[s.category,s.subcategoryLabel,s.firstAppearance?.split?.(',')[0]].some(z=>z&&z.toLowerCase()===title)||i===17&&l.releaseYear&&s.firstAppearance?.endsWith?.(String(l.releaseYear))))||suits?.[0],url=skin&&(card(i,skin)||backupBust(skin)||card(i,suits[0])||backupBust(suits[0])||cast[i].skins.slice(1,6).map(s=>card(i,s)).find(Boolean));return url?`background:url("${url}") center 29%/cover no-repeat;`:'background:radial-gradient(ellipse at 45% 40%,#254567,#081324);'}
export function desk(p,n){if(f&&!M.franchises.includes(f)){f=M.franchises.find(a=>a.franchiseId===f.franchiseId);c=f?.campaigns.find(a=>a.campaignId===c?.campaignId);reset()}let v=p.voyage,[x,y,w,h]=canvas.safeArea,tall=w<h*.92,touch=pointer.touch,ps=!!v.padCheck.label,fs=Math.max(10,Math.min(19,h/44,w/37)),bar=Math.max(38,h*.073),top=(tall?69:Math.max(29,h*.06)+h*.02)+bar*(f&&!c?1.16:.18),bottom=h-40,split=f&&!tall?Math.floor(w*.61):w-(tall?Math.min(55,w*.14):0),end=f&&tall?Math.floor(h*.61):bottom,cols=c?1:f?Math.max(2,Math.min(Math.max(2,listSize(f)),Math.floor(split/Math.min(238,fs*14)))):tall?2:w>=1220&&M.franchises.length===8?4:3,cw=f&&!c?Math.min((split-24)/cols,(end-top-10)/1.5+10):(split-24)/cols,rh=c?Math.max(51,fs*4.2):f?(cw-10)*1.5+10:Math.max(100,(end-top)/Math.ceil(M.franchises.length/cols)),groups=rankedLeads(f),names=['',...groups.map(i=>cast[i].name)],filters=['All','Canonical','GWCOG Originals','Playable Only'],list=(c?c.levels:f?f.campaigns:byCampaigns()).filter(a=>(!f||c||(!group||a.leadCharacterId===groups[group-1])&&[true,!a.isGwcogOriginal,a.isGwcogOriginal,count(a.levels)>0][filter])&&(!q||[a.title,cast[a.leadCharacterId]?.name,...(a.campaigns||a.levels||[]).map(l=>l.title)].join(' ').toLowerCase().includes(q.toLowerCase())))
 if(f&&!c&&!group&&groups.length>1){
  let result=chooseLead(p,f,groups,focus,n)
  if(!result)return
  if(result.pick!=null){reset();group=result.pick+1;cue(1);return}
  const old=f;reset();f=null;cue(2)
  if(direct&&!result.home){v.mode=origin??(v.inGame?3:1)}else focus=byCampaigns().indexOf(old)
  direct=false;return
 }
 const pc=!tall&&w>=840&&h>=450&&!touch,L=pc?layout(w,h,f,c):null
 if(pc){cols=L.cols;cw=L.cw;rh=L.rh;top=L.top;end=L.end}
 let k=buttons.find(([id,b])=>touch&&id.startsWith("item")?b.press.released:b.press.pressed)?.[0];if(grid)scroll=grid.scroll.y
 if(search){if(ps){letter=(letter+29+(n.left?-1:n.right?1:n.down?6:n.up?-6:0))%29;if(n.ok){if(letter===28){search=false;clear();return}input.text=letter===27?q.slice(0,-1):q+buttonsPad[letter]}if(n.back||n.pause||n.search){search=false;clear();return}if(q!==input.text){q=input.text;focus=scroll=0;if(grid)grid.scroll.y=0}}else{if(input&&q!==input.text){q=input.text;focus=scroll=0;if(grid)grid.scroll.y=0;sig=''}if(n.ok||n.pause||ps&&n.back||k==='search'||k==='back'){search=false;if(n.pause||n.back||k==='back')q='';clear();return}}n={}} 
 let back=n.back||n.pause||k==='back';if(back||k==='home'||k==='parent'||k==='leads'||f&&!c&&groups.length>1&&(k==='group'||n.info)){
  let before=f,prev=c,chosen=group;reset();cue(2)
  if(k==='leads'){c=null;focus=Math.max(0,chosen-1);return}
  if(k!=='home'&&prev){c=null;group=chosen;focus=f.campaigns.filter(a=>!chosen||a.leadCharacterId===groups[chosen-1]).indexOf(prev);return}
  if(k!=='home'&&chosen&&groups.length>1){focus=chosen-1;return}
  if((!f||direct)&&back){v.mode=origin??(v.inGame?3:1);direct=false;f=c=null;return}
  direct=false;focus=Math.max(0,byCampaigns().indexOf(before));f=c=null;return
 }
 if(!search&&(n.search||k==='search')){search=true;input=spawn({text:q,textInput:{focused:!ps},style:(pc?pos(x+L.x+L.r-28*L.u,y+1.06*L.u,22*L.u,2.62*L.u):pos(x+w*.18,y+bar*1.3,w*.64,50))+'z-index:550;background:#13283b;color:white;border:1px solid cyan;padding:10px;font:18px Arial;'})}
 if(f&&!c){if(k?.startsWith('filter')||v.pageLeft.pressed||v.pageRight.pressed){filter=k?.startsWith('filter')?+k.slice(6):(filter+(v.pageLeft.pressed?3:1))%4;focus=scroll=0;clear();return}}
 const shelf=f&&!c,prior=focus
 if(shelf&&touch&&!search){
  let held=buttons.some(([id,b])=>id.startsWith('item')&&b.press.held)
  if(held&&!swipe)swipe=pointer.x
  if(swipe!=null&&!held){let dx=pointer.x-swipe;swipe=null;if(Math.abs(dx)>Math.max(22,w*.042))k=dx>0?'prev':'next'}
 }
 let step=n.left?-1:n.right?1:n.up?-cols:n.down?cols:0,pt=[pointer.x,pointer.y].join(),localY=pointer.y-y-top,localX=pointer.x-x-(pc?L.x:12)
 if(shelf&&!search){
  if(k==='prev'||n.left||n.up)step=-1
  if(k==='next'||n.right||n.down)step=1
  if(pointer.wheel&&localY>=0&&localY<end-top){if(time.now>wheelAt){step=Math.sign(pointer.wheel);wheelAt=time.now+.065}pointer.wheel=0}
  if(k?.startsWith('seek'))focus=+k.slice(4)
  if(step&&list.length)focus=Math.max(0,Math.min(list.length-1,focus+step))
  step=0
 }
 if(!shelf&&!touch&&!search&&pt!==mouse&&localX>=0&&localX<cw*cols&&localY>=0&&localY<end-top){let j=Math.floor((localY+scroll)/rh)*cols+Math.floor(localX/cw);if(list[j])focus=j}mouse=pt
 if(k?.startsWith('item'))focus=+k.slice(4);focus=Math.max(0,Math.min(list.length-1,focus+step));if(shelf&&prior!==focus)cue(0);let a=list[focus],row=Math.floor(focus/cols)*rh;if(step){scroll=Math.max(0,Math.min(row,Math.max(scroll,row+rh-end+top)));if(grid)grid.scroll.y=scroll;cue(0)}
 let lock=l=>l.status==='coming_soon'?'COMING SOON':M.done(p,l)?'✓ COMPLETED':l.prerequisiteLevelId&&!M.done(p,M.levelsById.get(l.prerequisiteLevelId))?'LOCKED':'PLAYABLE'
 if(a&&!search&&(n.ok||k==='go'||k?.startsWith('item')&&(!c||!touch)&&(!shelf||prior===focus))){if(c){if(M.launchLevel(a.levelId,p)){clear();cue(1);return}}else{let chosen=group;reset();if(f){c=a;group=chosen}else f=a;cue(1);return}}
 let start=Math.max(0,Math.floor(scroll/rh)-1),key=['campaign-rank-8',M.franchises.length,f?.title,c?.title,w,h,shelf?0:focus,start,q,filter,group,search,letter,touch,ps,v.cleared].join();if(sig===key){if(shelf)focusReel(focus);return}sig=key;buttons=[];let nodes=[],cells=[],add=(id,css,text='',kids=[],arr=nodes)=>{let b=spawn({style:css+';cursor:pointer;&:hover{border-color:#8fefff;color:white}',text,children:kids,press:{}});buttons.push([id,b]);arr.push(b)},btn=(id,x,y,w,h,text,on=false)=>add(id,pos(x,y,w,h)+glass+center+(on?hot:'')+'font-size:.85em;overflow:hidden;',text)
 if(pc){if(root)destroy(root);let ui=renderDesk({x,y,w,h,L,nodes,register:(id,b)=>buttons.push([id,b]),add,list,f,c,a,focus,start,scroll,filters,filter,names,group,ps,search,letter,buttonsPad,q,lock,portrait,p});root=ui.root;grid=ui.grid;return}
 let edge=storyHeader({w,h,nodes,add,f,c,group,ps,search,q,count:list.length,compact:true})
 if(f&&!c){filters.forEach((s,i)=>add('filter'+i,pos(6+i*w*.181,edge+4,w*.176,bar*.86)+center+'font-size:.82em;'+(i===filter?'box-shadow:inset 0 -2px #8ae5ff;background:linear-gradient(transparent,#7fdaff28);':'border-bottom:1px solid #8fc9ff36;color:#bdd4e7;'),s));if(group)add('group',pos(w*.74,edge+4,w*.25,bar*.86)+center+'font-size:.82em;color:#96ebff;','‹ LEAD')}
 
 if(shelf){grid=null;let sx=tall?9:12,sy=top;reel({nodes,add,list,f,focus,portrait,p,ps,touch,area:[sx,sy,w-sx-(tall?55:53),bottom-sy],small:true})}
 else {
 let total=Math.ceil(list.length/cols)*rh;cells.push(box(pos(0,0,1,total)));if(!list.length)cells.push(box('padding:24px;color:#aad6ec;',q?'No results • clear search to reset':c?'Chapters coming soon':'No matching campaigns'))
 for(let j=start*cols;j<Math.min(list.length,(start+Math.ceil((end-top)/rh)+2)*cols);j++){
 let l=list[j],kids=[],og=l.isGwcogOriginal,css=pos(j%cols*cw+5,Math.floor(j/cols)*rh+5,cw-10,rh-10)+glass+'overflow:hidden;'+(og?'border-color:#ff786c;':'')+(j===focus?hot:'')
 if(c){let status=lock(l);kids.push(...view(l,j===focus,Math.round(Math.min(rh*1.18,cw*.18))),box('color:#85dff9;',pad(l.chapterNumber)),box('flex:1;',l.title),box('font-size:.73em;color:'+(status==='PLAYABLE'?ice:'#a6bbcc'),status));css+='display:flex;align-items:center;padding:0 2%;gap:.6em;'+(tall?'padding-right:calc(4% + env(safe-area-inset-right));':'')}else{
 kids.push(box('position:absolute;inset:0;background:repeating-linear-gradient(131deg,transparent 0 28px,#90cff411 29px,transparent 30px),radial-gradient(ellipse at 70% 110%,#4383b752,transparent 75%);'))
 if(!f){let num=count(l.campaigns.flatMap(g=>g.levels));kids.push(box('position:absolute;inset:12% 14% 34%;'+center+'font-size:1.35em;'+(l.logo?`background:url("${l.logo}") center/contain no-repeat;`:''),l.logo?'':l.title),box('position:absolute;left:5%;top:7%;color:#b5c6dd;font-size:.73em;',pad(j+1)+'    /    '+l.title+'   ·   '+l.campaigns.flatMap(g=>g.levels).length+' levels'),box('position:absolute;inset:auto 4% 7%;'+center+'gap:.8em;font-size:.74em;color:#bcd0df;','',[box('',l.campaigns.length+(l.campaigns.length===1?' campaign':' campaigns')),box(`padding:.5em;background:#071526ba;border-radius:8px;color:${num?ice:'#a7bbce'}`,num?num+' PLAYABLE':'COMING SOON'),...(l.campaigns.some(g=>g.isGwcogOriginal)?[box('color:'+coral,'◆')]:[])]))}
 }add('item'+j,css,'',kids,cells)}
 grid=spawn({style:pos(12,top,split-24,end-top)+'overflow-y:auto;',children:cells,scroll:{y:scroll}});nodes.push(grid)
 if(f&&a){let i=c?a.lockedCharacterId:a.leadCharacterId,state=c?lock(a):'',off=['COMING SOON','LOCKED'].includes(state),ix=tall?15:split,iy=tall?end+4:top,iw=w-ix-(tall?15:55),ih=bottom-iy,who=cast[i],body=[...view(a,true,Math.min(iw-24,ih*.76),true),box('font-size:.8em;color:'+ice,c?c.title+'    /    '+pad(a.chapterNumber)+'   ·   '+({world_slice:'WORLD SLICE',custom_variant:'CUSTOM MAP VARIANT',standalone_instance:'DEDICATED ARENA'})[a.environmentMode]:a.isGwcogOriginal?'GWCOG ORIGINAL':a.mediaType.toUpperCase()+'   '+(a.releaseYear||'')),box('font-size:1.52em;',a.title),box('display:flex;align-items:center;gap:1em;','',[box(`width:${tall?4:6}em;aspect-ratio:1;border-radius:5px;`+portrait(i)),box('white-space:pre-line;',who.name+'\nSINGLE-PERSPECTIVE LOCK')]),box('font-weight:400;color:#c0d4e6;',c?a.summary:a.synopsis),box('color:'+ice,c?state==='LOCKED'?`Complete Chapter ${pad(M.levelsById.get(a.prerequisiteLevelId).chapterNumber)}: ${M.levelsById.get(a.prerequisiteLevelId).title} to unlock`:state:`${a.levels.filter(l=>M.done(p,l)).length} / ${a.levels.length} COMPLETE   ·   ${count(a.levels)}${a.leadCharacterId===30?' / 5':''} PLAYABLE`)]
 nodes.push(spawn({style:pos(ix,iy,iw,ih-45)+glass+'padding:5%;padding:1.2em;overflow-y:auto;line-height:1.4;display:flex;flex-direction:column;gap:.8em;>*{flex-shrink:0}',scroll:{},children:body}));add(off?'disabled':'go',pos(ix,bottom-42,iw,41)+center+`background:${off?'#293849;color:#9db0be':'#95e7fc;color:#09121f'};border-radius:5px;`,off?state:(touch?'':ps?'✕   ':'ENTER   ')+(c?'LAUNCH LEVEL':'VIEW LEVELS'))}
 }
 add('back',pos(3,bottom,Math.min(95,w*.24),40)+center+'font-size:.9em;color:#c8e2f4;',touch?'‹  BACK':ps?'○ BACK':'ESC  ‹')
 nodes.push(box(pos(w*.24,bottom,w*.75,40)+center+'font-size:.8em;color:#9db6ca;',touch?shelf?'SWIPE TO BROWSE   /   TAP CENTER TO OPEN':'TAP TO SELECT   /   SWIPE TO SCROLL':(ps?'✕ SELECT':'ENTER SELECT')+(f&&!c?(ps?'    L1 / R1 FILTER':'    PGUP / PGDN FILTER'):'')))
 if(search&&ps){let board=[];for(let i=0;i<29;i++)board.push(box(glass+center+'height:100%;'+(i===letter?hot+'background:#22688a;':''),i===26?'SPACE':buttonsPad[i]));nodes.push(box(pos(w*.18,bar*1.3+51,w*.64,Math.min(h*.56,345))+'background:#061322;display:grid;grid-template-columns:repeat(6,1fr);padding:8px;gap:5px;','',board))}
 if(root)destroy(root);root=box(pos(x,y,w,h)+`z-index:500;background:radial-gradient(ellipse at 20% 0%,#17314bfa,#030913fc 80%);color:#f2f8ff;font:700 ${fs}px Arial;@keyframes rift{from{left:-70%}to{left:100%}}`,'',nodes)
}

// Earlier poster rows created a loose ordinal before replacing their children.
let repairedOrdinals=false
on('frame',()=>{
 if(repairedOrdinals)return
 repairedOrdinals=true
 if(Array.from(having('voyage')).some(p=>p.player===me&&p.voyage.mode===6))clear()
 for(const b of having('style','text'))if(/^font:600 \.84em monospace;letter-spacing:\.06em;color:#(9cefff|69819b)$/.test(b.style)&&/^\d{2}$/.test(b.text))destroy(b)
})

export function currentArchive(){return f}
