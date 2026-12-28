// The World Select tab line, with the visited stages as the way back.
import {cast} from './catalog'
const box=(style,text='',children=[])=>spawn({style,text,children}),pos=(x,y,w,h)=>`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;`,mid='display:flex;align-items:center;justify-content:center;',row='display:flex;align-items:center;',thin='white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'
export function storyHeader({w,h,nodes,add,f,c,group,ps,search,q,picking=false,count,compact=false}){
 const multi=f&&new Set(f.campaigns.map(g=>g.leadCharacterId)).size>1,active=!f?0:picking?1:c?3:2
 const tall=w<h*.92,small=w<680,u=Math.max(10,Math.min(29,w/84,h/50)),x=w*.04,bar=tall?35:Math.max(29,h*.06),y=tall?3:Math.min(h*.02,10*u/6),fs=small?11:u*.88,tabY=tall?y+bar:y,tabH=tall?31:bar
 const start=tall?x:w*.214,end=w*(tall?.96:.795),tabs=['FRANCHISES','CHARACTER','CAMPAIGNS','LEVELS'],keys=['home','leads','parent',''],gap=(end-start)/4
 const text=`font:800 ${fs}px Arial;letter-spacing:${small?.065:.135}em;`,button='color:#a8bfd3;&:hover{color:white;}'
 add('home',pos(x,y,w*(tall?.43:.164),bar)+row+`font:800 ${fs*1.12}px Arial;letter-spacing:.18em;color:#f5faff;white-space:nowrap;`,'STORY / LBO')
 nodes.push(box(pos(start,tabY+tabH-1,end-start,1)+'background:#bddeff34;'))
 for(let j=0;j<4;j++){
  let on=j===active,done=j<active&&(j!==1||multi),style=pos(start+gap*j,tabY,gap,tabH)+mid+text+`font-size:${Math.min(fs,gap/(small?7.45:8.5))}px;`+(on?'color:#fff;box-shadow:inset 0 -2px #9feaff;background:linear-gradient(transparent,#a4ddff1a);':done?button:'color:#8197aa;')
  if(done)add(keys[j],style,tabs[j]);else nodes.push(box(style,tabs[j]))
 }
 let rt=tall?w*.53:w*.81,rw=w-x-rt
 if(picking)nodes.push(box(pos(rt,y,rw,bar)+row+text+'justify-content:flex-end;color:#9feaff;','',[count]))
 else add('search',pos(rt,y,rw,bar)+row+text+button+'justify-content:flex-end;gap:.72em;','',[box(thin,search?'DONE':q||'SEARCH'),...(pointer.touch?[]:[box('padding:.24em .4em;border:1px solid #afdafa78;border-radius:.16em;',ps?'△':'T')])])
 if(!compact){
  let by=y+bar+Math.min(.42*u,h*.013),bh=Math.min(h*.061,Math.min(h/48,w/84)*7.88-by),off=0
  if(f?.logo){let a=Math.min(w*.116,bh*2.45);nodes.push(box(pos(x,by,a,bh)+`background:url("${f.logo}") left center/contain no-repeat;`));off=a+1.34*u}
  let sub=c?c.title+(c.releaseYear&&!c.title.includes(c.releaseYear)?' ('+c.releaseYear+')':''):picking?'SELECT CHARACTER':f?(group?cast[f.campaigns.find(g=>g.leadCharacterId===[...new Set(f.campaigns.map(g=>g.leadCharacterId))][group-1]).leadCharacterId].name:f.title):'SELECT FRANCHISE'
  nodes.push(box(pos(x+off,by,w*.84-off,bh)+row+`font:700 ${u*1.05}px Arial;letter-spacing:.105em;gap:1.35em;`,'',[box(thin,sub.toUpperCase()),...picking?[]:[box('font:600 .89em monospace;color:#9aecff;',String(count).padStart(2,'0'))]]))
 }
 return tabY+tabH
}
