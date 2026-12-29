import {film66,print66} from './cover66'
import {smokedPanel,activePanel} from './colliderUI'
// One ribbon of physical covers. The chapter and franchise indexes stay independent.
import {cast,LevelManager as M} from './catalog'
const box=(style,text='',children=[])=>spawn({style,text,children}),pos=(x,y,w,h)=>`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;`,fill='position:absolute;inset:0;',row='display:flex;align-items:center;',mid=row+'justify-content:center;',ice='#a2f4ff',muted='#a5bed3',coral='#ff7468',pad=n=>String(n).padStart(2,'0')
const mono='font:700 .74em monospace;letter-spacing:.09em;',clip='white-space:nowrap;overflow:hidden;text-overflow:ellipsis;',clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
// Maintain one continuous position and velocity even when the next input arrives mid-slide.
let ribbon
export function stopReel(){ribbon=null}
export function focusReel(i){if(ribbon&&ribbon.goal!==i&&ribbon.list[i]){ribbon.goal=i;ribbon.moving=true;ribbon.select(i)}}
function mount(t,d){
 const a=Math.abs(d),s=Math.sign(d),fade=clamp(4.2-a,0,1),curve=1-Math.exp(-1.62*a*a)
 const shift=.5*d+.6*Math.tanh(d),scale=1-.117*curve-.077*(Math.sqrt(1+a*a)-1),turn=39*Math.tanh(d*1.03)
 const light=1-.445*curve-.102*(Math.sqrt(1+a*a)-1),glow=Math.exp(-5*a*a)
 t.b.style=t.base+`z-index:${95-Math.round(18*a)};transform:translate3d(${shift*100}%,0,0) perspective(${t.w*2.38}px) rotateY(${turn}deg) scale(${scale});opacity:${fade};filter:brightness(${light});box-shadow:0 13px 28px #0009,0 0 0 1.5px rgba(167,236,255,${.38+glow*.62}),0 0 22px rgba(74,217,255,${glow*.33});`
}
function move(m){
 const lo=Math.max(0,Math.floor(m.x-4.2)),hi=Math.min(m.tiles.length-1,Math.ceil(m.x+4.2))
 for(let i=m.lo;i<=m.hi;i++)if(i<lo||i>hi)m.tiles[i].b.style='display:none;'
 for(let i=lo;i<=hi;i++){
  const t=m.tiles[i];if(!t.ready){t.ready=true;t.b.children=m.paint(i)}
  mount(t,i-m.x)
 }
 m.lo=lo;m.hi=hi
 m.cursor.style=m.rail+`transform:translateX(${m.x*100}%);`
}
on('frame',(now,dt)=>{
 const m=ribbon;if(!m?.moving)return
 let k=6.4/(m.p.walk.titleGlide.value||.34),h=Math.min(dt,.05),e=Math.exp(-k*h),err=m.x-m.goal,b=m.v+k*err
 m.x=m.goal+(err+h*b)*e;m.v=(m.v-k*b*h)*e
 if(Math.abs(m.x-m.goal)<.00035&&Math.abs(m.v)<.009){m.x=m.goal;m.v=0;m.moving=false}
 move(m)
})
function cover(l,i,w,portrait){
 if(film66(l)&&!l.posterAsset)return [print66(fill,0)]
 const tag=l.isGwcogOriginal?'GWCOG ORIGINAL':l.mediaType.toUpperCase(),title=l.title,art=l.posterAsset,accent=l.isGwcogOriginal?coral:ice
 const kids=[box(fill+(art?`background:url("${art}") center/${l.leadCharacterId===42||l.leadCharacterId===41||l.leadCharacterId===31||l.leadCharacterId===32?"contain":"cover"} no-repeat;`:portrait(l.leadCharacterId,l))),box(fill+'background:linear-gradient(118deg,#ffffff18,transparent 31%,transparent 81%,#97e4ff0a),linear-gradient(180deg,#000d2299,transparent 23%,transparent 54%,'+(art?'#02102433':'#030b17f7 91%')+');box-shadow:inset 0 0 0 1px #d5f7ff75,inset 0 0 0 4px #07121e5e;')]
 if(!art){kids.push(box('position:absolute;left:7%;right:6%;bottom:7%;display:flex;flex-direction:column;gap:.7em;text-shadow:0 2px 8px #020918;','',[box('width:15%;height:3px;background:'+coral),box(`font:900 ${w*(title.length>50?.079:title.length>29?.097:.116)}px/1.01 Arial;letter-spacing:-.042em;overflow-wrap:anywhere;`,title.toUpperCase())]))}
 if(art&&l.isGwcogOriginal)kids.push(box(`position:absolute;left:2%;top:1.1%;background:#071525ed;color:${accent};padding:.22em .48em;font:700 ${Math.max(9,w*.047)}px monospace;letter-spacing:.12em;text-shadow:0 1px 5px #000;`,tag))
 if(!art)kids.push(box('position:absolute;left:6%;right:6%;top:4.6%;'+row+'justify-content:space-between;font:700 '+(w*.047)+'px monospace;letter-spacing:.12em;text-shadow:0 1px 5px #000;','',[box('background:#071525ed;color:'+accent+';padding:.42em .65em;',tag),box('color:white;background:#071525d9;padding:.42em .6em;',l.releaseYear?String(l.releaseYear):'Nº '+pad(i+1))]))
 return kids
}
export function reel({nodes,add,list,f,focus,portrait,p,ps,touch,area:[X,Y,W,H],small}){
 const a=list[focus],n=list.length,tall=H>W*.96,unit=Math.min(W/70,H/30),font=small?clamp(Math.min(H/30,W/35),11,16):unit,band=tall?Math.min(H*.35,230):Math.min(H*.235,unit*7.5),track=tall?42:Math.max(25,unit*2.4),space=H-band-track,hh=Math.min(space*.896,W*(tall?.72:.407)),ww=hh/1.5,cy=space*.495,tiles=[],children=[]
 stopReel()
 if(!a){nodes.push(box(pos(X,Y,W,H)+mid+'color:'+muted,'No matching titles. Try another filter.'));return}
 const halo=hh*1.56,axis=(W-halo)/2
 children.push(box(pos(0,0,W,space)+'overflow:hidden;pointer-events:none;background:radial-gradient(ellipse 50% 73% at 50% 43%,#3889b437,transparent),radial-gradient(ellipse 38% 7% at 50% 96%,#65dcff33,transparent);','',[
  ...[1,.975,.82].map((s,i)=>box(pos(axis+halo*(1-s)/2,cy-halo*s/2,halo*s,halo*s)+`border-radius:50%;border:1px ${i===1?'dashed':'solid'} #98dbff1f;transform:scaleY(.72) rotate(-21deg);border-right-color:${i===2?'#ff736e56':'#91d7ff3f'};`)),
  box(pos(0,cy+hh*.523,W,1)+'background:linear-gradient(90deg,transparent,#46718e38 20%,#b2ecff80 50%,#46718e38 80%,transparent);')]))
 // Keep inexpensive press targets stable; fill their art only on approach.
 let base=pos((W-ww)/2,cy-hh/2,ww,hh)+'background:#071523;border-radius:3px;overflow:hidden;cursor:pointer;transform-origin:center;'
 for(let i=0;i<n;i++){
  add('item'+i,'display:none;','',[],children);tiles.push({w:ww,base,b:children.at(-1)})
 }
 const arrows=[]
 const edge=Math.min(44,track*.96),tw=Math.min(W-2*edge-106,W*.58,ww*1.45,n*Math.max(20,unit*3.2)),dx=tw/n
 if(n>1)for(const sign of [-1,1]){
  children.push(box(pos(sign<0?0:W-edge*1.85,0,edge*1.85,space)+'pointer-events:none;z-index:109;background:linear-gradient('+(sign<0?90:270)+'deg,#06101e99,transparent);'))
  add(sign<0?'prev':'next',pos(sign<0?(W-tw)/2-51-edge:(W+tw)/2+51,space+(track-edge)/2,edge,edge)+mid+'background:#06101c40;color:#dff6ff;z-index:110;&:hover{background:#163850;}','',[box(`width:${edge*.26}px;height:${edge*.26}px;border-right:2px solid currentColor;border-top:2px solid currentColor;transform:rotate(${sign<0?-135:45}deg);`)],children)
  const b=children.at(-1);arrows.push({b,style:b.style,sign})
 }
 const ordinal=box(pos((W-tw)/2-56,space,45,track)+mid+mono+'color:'+ice,'01')
 children.push(ordinal,box(pos((W+tw)/2+11,space,45,track)+mid+mono+'color:'+muted,pad(n)))
 for(let i=0;i<n;i++)add('seek'+i,pos((W-tw)/2+dx*i,space,dx,track)+mid+'opacity:.68;&:hover{opacity:1;}','',[box('width:88%;height:2px;background:#89aecf77;')],children)
 const rail=pos((W-tw)/2,space+track*.5-1.5,dx,3)+'pointer-events:none;background:linear-gradient(90deg,transparent 6%,#91efff 6% 94%,transparent 94%);',cursor=box(rail);children.push(cursor)
 const ty=space+track,bh=tall?41:Math.min(band,Math.max(33,unit*3.3)),bw=tall?W:Math.max(W*.192,12*unit),aw=tall?W:W*(small?.54:.62),ht=tall?band-bh-4:band
 children.push(box(pos(0,ty,W,band)+smokedPanel),box(pos(0,ty,W,1)+'background:linear-gradient(90deg,#ff7166 0 4%,#98ecff 15%,#8b95ec88 62%,transparent);'))
 const label=box(mono+'color:'+ice),title=box('font-size:1.38em;letter-spacing:-.025em;line-height:1.1;'),summary=box('font:400 .9em/1.34 Arial;color:#bed1e1;')
 const info=spawn({style:pos(0,ty,aw,ht)+'overflow-y:auto;display:flex;flex-direction:column;gap:.35em;padding:.62em 1.1em;>*{flex-shrink:0;}',scroll:{},children:[label,title,summary]});children.push(info)
 let lead,face,frame
 if(!tall){
  const size=Math.min(band*.62,unit*4.45);frame=`width:${size}px;height:${size}px;flex-shrink:0;border:1px solid #c4e5ff50;border-radius:3px;`;lead=box('font-size:.99em;');face=box(frame)
  children.push(box(pos(aw,ty+(band-size)*.5,W-aw-(small?bw:0),size)+row+'gap:.85em;padding:0 1em;border-left:1px solid #a2cfe440;','',[face,box('display:flex;flex-direction:column;gap:.4em;','',[box(mono+'color:'+muted,small?'LEAD':'LOCKED PERSPECTIVE'),lead])]))
 }
 if(small)add('go',pos(W-bw,ty+(tall?band-bh:(band-bh)/2),bw,bh)+mid+activePanel+'font-size:.88em;letter-spacing:.06em;',tall?'VIEW LEVELS   ⟶':'LEVELS  ›',[],children)
 const select=i=>{
  const a=list[i],count=a.levels.length,done=a.levels.filter(l=>M.done(p,l)).length,live=a.levels.some(l=>l.status!=='coming_soon'),who=cast[a.leadCharacterId]
  ordinal.text=pad(i+1);info.scroll.y=0
  label.text=a.leadCharacterId===46?"TV SERIES · 10 CHAPTERS · COMING SOON":a.leadCharacterId===45&&!count?'TV SERIES   ·   COMING SOON':a.isPlayable===false?`${a.leadCharacterId===42?"COMIC":a.leadCharacterId===41?"GAME":"FILM"}   ·   0/${count} PLAYABLE (STUBBED)`+(tall?'   /   '+who.name.toUpperCase():''): (a.posterAsset||film66(a)?(a.isGwcogOriginal?'GWCOG ORIGINAL':a.mediaType.toUpperCase())+'   ·   ':'')+(a.leadCharacterId===30?'5 / 5 PLAYABLE — CAMPAIGN COMPLETE':live?`${done} / ${count} COMPLETE`:`${count} LEVELS   ·   COMING SOON`)+(tall?'   /   '+who.name.toUpperCase():'')
  title.text=a.title;summary.text=a.synopsis
  if(lead){lead.text=who.name;face.style=frame+portrait(a.leadCharacterId,a)}
  for(let {b,style,sign} of arrows)b.style=style+(i+sign<0||i+sign>=n?';opacity:.18;cursor:default;':'')
 }
 ribbon={x:focus,goal:focus,v:0,lo:0,hi:-1,tiles,p,list,cursor,rail,select,paint:i=>cover(list[i],i,ww,portrait)};move(ribbon);select(focus)
 nodes.push(box(pos(X,Y,W,H)+`z-index:0;overflow:hidden;font:700 ${font}px Arial;`,'',children))
}
