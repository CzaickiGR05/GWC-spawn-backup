import {cast} from './catalog'
import {displayRig,drop} from './fitting'
import {commands} from './commandLine'
import {cue} from './menuTone'
const box=(style,text='',children=[])=>spawn({style,text,children}),pos=(x,y,w,h)=>`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;`,mid='display:flex;align-items:center;justify-content:center;',row='display:flex;align-items:center;',ice='#a3efff',coral='#ff7468',pad=i=>String(i).padStart(2,'0'),limit=(x,a,b)=>Math.min(b,Math.max(a,x))
let stage
function remove(t){if(!t.slot)return;drop(t.slot);destroy(t.base);t.slot=null;t.base=null;t.label.style='display:none;'}
export function stopLeads(){if(!stage)return;for(let t of stage.tiles)remove(t);stage.p.leadLens=false;destroy(stage.root);stage=null}
function select(m,i){
 m.target=i
 const t=m.tiles[i],n=t.stories.length,l=t.stories.reduce((s,c)=>s+c.levels.length,0)
 m.name.text=cast[t.id].name.toUpperCase();m.count.text=pad(i+1)+'   /   '+pad(m.tiles.length)
 m.stat.text=n+(n===1?' CAMPAIGN':' CAMPAIGNS')+'    ·    '+l+(l===1?' LEVEL':' LEVELS')
 for(const a of m.arrows)a.b.style=a.css+(m.tiles[i+a.dir]?'':'opacity:.16;cursor:default;')
}
function create(p,f,groups,i,key){
 const [x,y,w,h]=canvas.safeArea,tall=h>w*1.12,ps=!!p.voyage.padCheck.label,u=limit(Math.min(w/79,h/47),10,30),foot=limit(h*.085,40,94),head=limit(h*.115,49,150),panel=h-foot-limit(h*.144,60,185),space=panel-head,cx=w*.5,cy=head+space*.483,sz=Math.min(space*.80,w*(tall?.89:.526)),gap=Math.min(w*.342,sz*.812),buttons=[],nodes=[],arrows=[],register=(id,b)=>buttons.push({id,b})
 const add=(id,style,text='',children=[])=>{let b=spawn({style:style+'cursor:pointer;',text,children,press:{}});register(id,b);nodes.push(b);return b}
 // Transparent instrument glass around the wardrobe stage; keep the actors unobstructed.
 let tx=tall?14:w*.051,r=w-2*tx,logoW=Math.min(w*.25,head*1.98),a=Math.min(sz*1.28,w*.94)
 nodes.push(box('position:absolute;inset:0;overflow:hidden;background:linear-gradient(180deg,#020a17dc,transparent 31%,transparent 65%,#020912ed),radial-gradient(ellipse 48% 79% at 50% 50%,transparent 27%,#030c1b88 72%,#010615d9);','',[
  ...[1,.974,.825].map((k,j)=>box(pos(cx-a*k/2,cy-a*k/2,a*k,a*k)+`border:1px ${j===1?'dashed':'solid'} #9edaff24;border-radius:50%;border-top-color:${j===2?'#ff79696b':'#9eeaff47'};transform:rotate(${j===1?20:-16}deg) scaleY(.94);`)),
  box('position:absolute;left:0;right:0;top:0;height:2px;background:linear-gradient(90deg,#ff7468 0 11%,#acefff 29%,#9486ea 64%,transparent);')]))
 let count=box('color:'+ice+';font:600 .86em monospace;white-space:pre;')
 nodes.push(box(pos(tx,0,r,head)+row+'border-bottom:1px solid #aeceef38;gap:1em;','',[
  box(`height:63%;width:${logoW}px;`+(f.logo?`background:url("${f.logo}") left center/contain no-repeat;`:''),f.logo?'':f.title),box('height:42%;border-left:1px solid #acd5ee58;'),box('flex:1;display:flex;flex-direction:column;gap:.38em;','',[box('color:'+coral+';font:800 .75em Arial;letter-spacing:.16em;','STORY  /  LBO'),box('font:800 1.16em Arial;letter-spacing:.064em;','SELECT CHARACTER')]),count]))
 let tiles=groups.map(id=>{let label=box('display:none;',cast[id].name);nodes.push(label);return {id,label,stories:f.campaigns.filter(g=>g.leadCharacterId===id)}})
 let track=add('track',pos(0,head,w,space)+'touch-action:none;')
 let name=box(`font:900 ${Math.min(u*1.85,w/Math.max(18,...groups.map(k=>cast[k].name.length)))}px/1 Arial;letter-spacing:-.018em;`),stat=box('color:'+ice+';font:700 .82em monospace;letter-spacing:.11em;white-space:pre;')
 nodes.push(box(pos(0,panel,w,h-foot-panel)+mid+'flex-direction:column;gap:.63em;background:linear-gradient(90deg,transparent,#12283c9e 50%,transparent);border-top:1px solid #a2e2ff2b;','',[name,stat]))
 let arrow=limit(u*3.5,42,86),off=Math.min(w*.5-arrow*.69,Math.max(w*.24,u*15))
 for(let dir of [-1,1]){let b=add(dir<0?'prev':'next',pos(cx+dir*off-arrow/2,(panel+h-foot-arrow)/2,arrow,arrow)+mid+'color:#b1edff;&:hover{background:#94e2ff17;color:white;}','',[box(`width:28%;height:28%;border-right:2px solid currentColor;border-top:2px solid currentColor;transform:rotate(${dir<0?-135:45}deg);`)]);arrows.push({b,dir,css:b.style})}
 let rail=Math.min(w*.55,sz,groups.length*u*3.6),step=rail/groups.length,base=pos(cx-rail*.5,panel-2,step,3)+'background:linear-gradient(90deg,transparent 4%,#a5efff 4% 96%,transparent 96%);pointer-events:none;',cursor=box(base)
 for(let j=0;j<groups.length;j++)add(j,pos(cx-rail*.5+j*step,panel-12,step,24)+mid,'',[box('width:92%;height:2px;background:#8fc6eb54;')]);nodes.push(cursor)
 nodes.push(commands(p.voyage,[['back','Back','Esc','○'],[null,pointer.touch?'Swipe':'Browse','← →','D-pad'],['go','View campaigns','Enter','✕',true]],register,`left:0;bottom:0;width:100%;height:${foot}px;`,w))
 let root=box(pos(x,y,w,h)+`z-index:500;color:#f2faff;font:700 ${u}px Arial;overflow:hidden;`,'',nodes)
 p.leadLens=true
 let m={p,root,key,tiles,buttons,track,arrows,count,name,stat,base,cursor,x,y,w,h,cx,cy,sz,gap,panel,u,at:i,v:0,target:i,wheel:0};select(m,i);return m
}
function draw(m,dt){
 let k=6.4/(m.p.walk.titleGlide.value||.34),h=Math.min(dt,.05),e=Math.exp(-k*h),err=m.at-m.target,b=m.v+k*err
 m.at=m.target+(err+h*b)*e;m.v=(m.v-k*b*h)*e
 if(Math.abs(m.target-m.at)<.00035&&Math.abs(m.v)<.009){m.at=m.target;m.v=0}
 m.cursor.style=m.base+`transform:translateX(${100*m.at}%);`
 for(let j=0;j<m.tiles.length;j++){
  let t=m.tiles[j],d=j-m.at,a=Math.abs(d),curve=1-Math.exp(-1.55*a*a),offset=m.gap*(.625*d+.485*Math.tanh(d)),cx=m.cx+offset
  if(Math.abs(offset)>m.w*.5+m.sz*.32||a>3.5){remove(t);continue}
  const id=t.id,skin=cast[id].skins[0],height=({11:3.25,12:2.73,16:2.32,20:1.75,24:2.18,25:1.76,26:1.99})[id]||1.9
  const size=m.sz/(1+.33*curve+.153*d*d),baseY=m.cy+size*.487,meters=height/size,D=canvas.height*meters/(2*Math.tan(.155)),dy=(baseY+m.y-canvas.height*.5)*meters
  let x=(m.x+cx-canvas.width*.5)*meters,y=62-Math.sin(.112)*D-Math.cos(.112)*dy,z=-Math.cos(.112)*D+Math.sin(.112)*dy
  let turn=Math.PI+Math.atan2(x,-z)+.55*Math.tanh(d*1.6)+.062*Math.sin(time.now*.9+j)
  if(!t.slot){t.slot={};let r=height*.379;t.base=spawn({leadDisc:true,passable:true,at:[5,x,y,z],size:[r,r,r]})}
  t.base.at=[5,x,y,z];displayRig(t.slot,id,skin,[x,y+1,z],1,turn,5)
  let lw=Math.min(m.w*.27,m.gap*.96),opacity=limit((a-.55)*2,0,.92)*limit(2.4-a,0,1)
  t.label.style=pos(cx-lw*.5,baseY+size*.117,lw,Math.min(m.u*2.6,32))+mid+`text-align:center;opacity:${opacity};font:700 ${Math.min(m.u*.95,lw/11)}px/1.16 Arial;text-shadow:0 2px 5px #02091a;color:#c4deed;`
 }
}
on('frame',(_,dt)=>{if(stage){if(stage.p.voyage?.mode!==6)stopLeads();else draw(stage,dt)}})
export function chooseLead(p,f,groups,i,n){
 let key=[...canvas.safeArea,pointer.touch,p.voyage.padCheck.label,f.franchiseId,...groups].join('|')
 if(stage?.key!==key){i=stage?.target??i;stopLeads();stage=create(p,f,groups,limit(i,0,groups.length-1),key)}
 let m=stage,id=m.buttons.find(t=>t.id!=='track'&&t.b.press.pressed)?.id,track=m.track.press
 if(n.back||n.pause||id==='back')return {back:true}
 let step=n.right||n.down||id==='next'?1:n.left||n.up||id==='prev'?-1:0,to=typeof id==='number'?id:m.target
 if(pointer.wheel){if(time.now>m.wheel){step=Math.sign(pointer.wheel);m.wheel=time.now+.065}pointer.wheel=0}
 if(track.pressed)m.start=pointer.x
 if(track.released&&m.start!=null){let dx=pointer.x-m.start;m.start=null
  if(Math.abs(dx)>Math.max(20,m.w*.037))step=-Math.sign(dx)
  else {let off=pointer.x-m.x-m.cx;if(Math.abs(off)<m.gap*.49)id='go';else to=Math.round(m.at+Math.sign(off)*Math.max(1,(Math.abs(off)/m.gap-.47)/.625))}
 }
 to=limit(to+step,0,groups.length-1)
 if(to!==m.target){select(m,to);cue(0)}else if(n.ok||id==='go')return {pick:m.target}
}
