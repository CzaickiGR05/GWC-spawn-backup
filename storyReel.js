// One ribbon of physical covers. The chapter and franchise indexes stay independent.
import {cast,LevelManager as M} from './catalog'
const box=(style,text='',children=[])=>spawn({style,text,children}),pos=(x,y,w,h)=>`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;`,fill='position:absolute;inset:0;',row='display:flex;align-items:center;',mid=row+'justify-content:center;',ice='#a2f4ff',muted='#a5bed3',coral='#ff7468',pad=n=>String(n).padStart(2,'0')
const mono='font:700 .74em monospace;letter-spacing:.09em;',clip='white-space:nowrap;overflow:hidden;text-overflow:ellipsis;',clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
let last,anim
export function stopReel(){last=anim=null}
function mount(tile,d){
 const a=Math.abs(d),k=Math.min(1,a),s=Math.sign(d),shift=s*(.955*k+.62*clamp(a-1,0,1)+.5*Math.max(0,a-2)),size=1-.175*k-.105*clamp(a-1,0,1)-.072*Math.max(0,a-2),turn=s*(31*k+6*clamp(a-1,0,2))
 tile.b.style=tile.base+`z-index:${100-Math.round(10*a)};transform:translateX(${shift*100}%) perspective(${tile.w*2.25}px) rotateY(${turn}deg) scale(${size});opacity:${clamp(4-a,0,1)};filter:brightness(${Math.max(.28,1-.44*k-.135*Math.max(0,a-1))});` 
}
on('frame',(now,dt)=>{
 if(!anim)return
 const m=anim;m.elapsed+=Math.min(.05,dt);let t=clamp(m.elapsed/.335,0,1),off=m.delta*(1-t)**3
 for(const tile of m.tiles)mount(tile,tile.d+off)
 if(t>=1)anim=null
})
function cover(l,i,w,portrait){
 const tag=l.isGwcogOriginal?'GWCOG ORIGINAL':l.mediaType.toUpperCase(),title=l.title,art=l.posterAsset,accent=l.isGwcogOriginal?coral:ice
 const kids=[box(fill+(art?`background:url("${art}") center/cover no-repeat;`:portrait(l.leadCharacterId,l))),box(fill+'background:linear-gradient(118deg,#ffffff18,transparent 31%,transparent 81%,#97e4ff0a),linear-gradient(180deg,#000d2299,transparent 23%,transparent 54%,'+(art?'#02102433':'#030b17f7 91%')+');box-shadow:inset 0 0 0 1px #d5f7ff75,inset 0 0 0 4px #07121e5e;')]
 if(!art){kids.push(box('position:absolute;left:7%;right:6%;bottom:7%;display:flex;flex-direction:column;gap:.7em;text-shadow:0 2px 8px #020918;','',[box('width:15%;height:3px;background:'+coral),box(`font:900 ${w*(title.length>50?.079:title.length>29?.097:.116)}px/1.01 Arial;letter-spacing:-.042em;overflow-wrap:anywhere;`,title.toUpperCase())]))}
 if(!art)kids.push(box('position:absolute;left:6%;right:6%;top:4.6%;'+row+'justify-content:space-between;font:700 '+(w*.047)+'px monospace;letter-spacing:.12em;text-shadow:0 1px 5px #000;','',[box('background:#071525ed;color:'+accent+';padding:.42em .65em;',tag),box('color:white;background:#071525d9;padding:.42em .6em;',l.releaseYear?String(l.releaseYear):'Nº '+pad(i+1))]))
 return kids
}
export function reel({nodes,add,list,focus,portrait,p,ps,touch,area:[X,Y,W,H],small}){
 const a=list[focus],n=list.length,tall=H>W*.96,unit=Math.min(W/70,H/30),font=small?clamp(Math.min(H/30,W/35),11,16):unit,band=tall?Math.min(H*.35,230):Math.min(H*.255,unit*8.6),track=tall?42:Math.max(25,unit*2.4),space=H-band-track,hh=Math.min(space*.896,W*(tall?.72:.407)),ww=hh/1.5,cy=space*.495,tiles=[],children=[]
 const wrap=i=>((i%n)+n)%n,dist=i=>{let d=i-focus;if(n>2&&Math.abs(d)>n/2)d-=Math.sign(d)*n;return d}
 if(!a){stopReel();nodes.push(box(pos(X,Y,W,H)+mid+'color:'+muted,'No matching titles. Try another filter.'));return}
 const delta=last?.list===list[0]&&last.n===n?-dist(last.focus):0
 last={list:list[0],focus,n};anim=null
 children.push(box(pos(0,0,W,space)+`background:radial-gradient(ellipse 44% 78% at 50% 44%,#3876a647,transparent),radial-gradient(ellipse 35% 6% at 50% 94%,#64d9ff39,transparent);`),box(pos(0,cy+hh*.535,W,1)+'background:linear-gradient(90deg,transparent,#46718e38 20%,#b2ecff80 50%,#46718e38 80%,transparent);'))
 // Bound both the resident covers and their moving layer count on long shelves.
 for(let i=0;i<n;i++){
  let d=dist(i);if(Math.abs(d)>3)continue
  let base=pos((W-ww)/2,cy-hh/2,ww,hh)+'background:#0a192b;border-radius:2px;overflow:hidden;cursor:pointer;transform-origin:center;box-shadow:0 14px 32px #000b,0 0 0 1px #c6e5ff77;'+(d===0?'box-shadow:0 14px 29px #000b,0 0 0 1.5px #c6f5ff,0 0 24px #5ad5ff45;':'&:hover{border:1px solid #c8f5ff;}')
  add('item'+i,base,'',cover(list[i],i,ww,portrait),children)
  let tile={d,w:ww,base,b:children.at(-1)};mount(tile,d+(Math.abs(delta)<=2?delta:0));tiles.push(tile)
 }
 if(delta&&Math.abs(delta)<=2)anim={tiles,elapsed:0,delta}
 const edge=Math.min(44,track*.96),tw=Math.min(W-2*edge-106,W*.58,ww*1.45,n*Math.max(20,unit*3.2)),dx=tw/n
 if(n>1)for(const sign of [-1,1]){
  children.push(box(pos(sign<0?0:W-edge*1.85,0,edge*1.85,space)+'pointer-events:none;z-index:109;background:linear-gradient('+(sign<0?90:270)+'deg,#081524b5,transparent);'))
  add(sign<0?'prev':'next',pos(sign<0?(W-tw)/2-51-edge:(W+tw)/2+51,space+(track-edge)/2,edge,edge)+mid+'background:#06101c40;color:#dff6ff;z-index:110;&:hover{background:#163850;}','',[box(`width:${edge*.26}px;height:${edge*.26}px;border-right:2px solid currentColor;border-top:2px solid currentColor;transform:rotate(${sign<0?-135:45}deg);`)],children)
 }

 children.push(box(pos((W-tw)/2-56,space,45,track)+mid+mono+'color:'+ice,pad(focus+1)),box(pos((W+tw)/2+11,space,45,track)+mid+mono+'color:'+muted,pad(n)))
 for(let i=0;i<n;i++)add('seek'+i,pos((W-tw)/2+dx*i,space,dx,track)+mid+'opacity:1;&:hover{opacity:.7;}','',[box(`width:86%;height:${i===focus?4:2}px;background:${i===focus?coral:'#7cacc367'};`)],children)
 let ty=space+track,count=a.levels.length,done=a.levels.filter(l=>M.done(p,l)).length,live=a.levels.some(l=>l.status!=='coming_soon'),info=(a.posterAsset?a.mediaType.toUpperCase()+' '+a.releaseYear+'   ·   ':'')+(live?`${done} / ${count} COMPLETE`:`${count} LEVELS   ·   COMING SOON`),who=cast[a.leadCharacterId],bh=tall?41:Math.min(band,Math.max(33,unit*3.3)),bw=tall?W:Math.max(W*.192,12*unit),aw=tall?W:W*.546
 children.push(box(pos(0,ty,W,band)+'border-top:1px solid #8cd3ff44;background:linear-gradient(90deg,#234a692e,transparent 84%);'))
 const text=[box(mono+'color:'+ice,info),box(`font-size:${tall?1.37:1.56}em;letter-spacing:-.03em;line-height:1.08;`,a.title),box('font:400 .94em/1.34 Arial;color:#bed1e1;',a.synopsis)]
 const ht=tall?band-bh-4:band
 children.push(spawn({style:pos(0,ty,aw,ht)+`overflow-y:auto;display:flex;flex-direction:column;gap:.4em;padding:.68em .9em;>*{flex-shrink:0;}`,scroll:{},children:text}))
 if(!tall){let size=Math.min(band*.58,unit*4.2);children.push(box(pos(aw,ty,W-aw-bw,band)+row+'gap:.75em;padding:0 1em;','',[box(`width:${size}px;height:${size}px;flex-shrink:0;border:1px solid #c4e5ff50;`+portrait(a.leadCharacterId,a)),box('display:flex;flex-direction:column;gap:.4em;','',[box(mono+'color:'+muted,'LOCKED LEAD'),box('font-size:.97em;',who.name)])]))}else text[0].text=info+'    /    '+who.name.toUpperCase()
 add('go',pos(W-bw,ty+(tall?band-bh:(band-bh)/2),bw,bh)+mid+'gap:.8em;background:linear-gradient(110deg,#275474,#16375075);border:1px solid #8beaff90;color:'+ice+';font-size:.86em;letter-spacing:.06em;','',[...touch||small&&!tall?[]:[box('padding:.25em .45em;border:1px solid #bccfe38f;color:white;font-size:.92em;',ps?'✕':'ENTER')],box('white-space:nowrap;',small&&!tall?'LEVELS  ›':'VIEW LEVELS　›')],children)
 nodes.push(box(pos(X,Y,W,H)+`z-index:0;overflow:hidden;font:700 ${font}px Arial;`,'',children))
}
