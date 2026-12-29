import {dispatchPlot} from "./dispatchHud"
import {sites as dc} from "./dcAtlas"
import {sites as survey007,stage007,profileKey,playSpaceId} from './atlas007'
// Q Branch shares the Vauxhall Cross approach. One pin per entrance.
export const travel007={profileKey,playSpaceId,space:stage007,ring:'Cinema',entries:survey007.filter(([,x,z],i,a)=>a.findIndex(t=>t[1]===x&&t[2]===z)===i).map(([name,x,z,y])=>[x,z,name,0,y+1.15])}
import {present,approach,leaveGlass} from './handoff'
import {commands} from './commandLine'
import {holiday} from './holidayMap'
import {touchFX,focusFX,enter,wheelFX} from './kinetic'
import {lakeMap} from './lakeMap'
import {cue,pickTone} from './menuTone'
import {collider as frame} from './wiki'
import {capKey,hint,heading} from './chrome'
import {crest} from './crests'
import {worlds,LevelManager} from './catalog'
import {coast,spit,roads,paths,ponds} from './geography'
import {column} from './land/ground'
const islandStops=[[0,1,'Menemsha Harbor',0,'⚓'],[370,153,'Downtown Amity',0,'★'],[380,85,'The Pond & Bridge',0],[482,158,'Chappaquiddick',-.45],[-71,266,'Welcome sign',-2.5],[-167,235,'Gay Head Cliffs',1.22],[111,119,'State Forest',0],[310,-75,'North Bluff',0]]
let root,marks,arrow,selected,signature,go,exit,title,url
const X=x=>(x+280)/860,Y=z=>(z+200)/600
function print(){let c=new OffscreenCanvas(1720,1200),g=c.getContext('2d');g.scale(2,2);g.translate(280,200);g.fillStyle='#153b4b';g.fillRect(-280,-200,860,600);g.strokeStyle='#99dbed29';g.lineWidth=.55;for(let i=-300;i<=600;i+=40){g.beginPath();g.moveTo(i,-200);g.lineTo(i,400);g.moveTo(-280,i);g.lineTo(580,i);g.stroke()}function line(points,color,w,fill){g.beginPath();for(let [x,z] of points)g.lineTo(x,z);if(fill){g.closePath();g.fillStyle=fill;g.fill()}g.strokeStyle=color;g.lineWidth=w;g.lineJoin='round';g.stroke()}
for(let shape of [coast,spit]){line(shape,'#1d4e5c',32,'#819d84');line(shape,'#286378',19,'#879d74');line(shape,'#f1d598',5,'#829770')}for(let [x,z,a,b] of ponds){g.beginPath();g.ellipse(x,z,a,b,0,0,7);g.fillStyle='#246074';g.fill()}for(let r of roads)line(r,'#fff0cd',4);g.setLineDash([3,4]);for(let p of paths)line(p,'#d8cc96',2);g.fillStyle='#72b4ca';g.font='italic 19px serif';g.fillText('A T L A N T I C    O C E A N',90,370);g.fillText('↑ N',505,-130);c.convertToBlob().then(f=>url=URL.createObjectURL(f))}

function box(style,text='',children=[],press=false){return spawn({style:style+(press?touchFX:''),text,children,...(press?{press:{}}:{})})}
import {atlas} from './nyAtlas'
import {blockMap} from './blockMap'
function oldChart(p,n){let win=holiday(p,n);if(win!==undefined)return win;let mc=blockMap(p,n);if(mc!==undefined)return mc;let l=lakeMap(p,n);if(l!==undefined)return l;if(p.at.x< -1500&&p.voyage.mode===5)return atlas(p,n);let v=p.voyage;if(v.mode!==5){if(root)destroy(root);root=null;return}let realm=p.at.x>950,stops=realm?valleyStops:islandStops;let [x,y,w,h]=canvas.safeArea,W=Math.min(w*.96,(h-202)*1.433),H=W/1.433,sig=[realm,w,h,url,v.ok.label,stops[4][2]].join();if(!root||sig!==signature){if(root)destroy(root);else selected=v.mode===5&&!realm&&p.findCase?p.findCase:0;p.findCase=false;signature=sig;marks=stops.map(([x,z])=>{let w=worlds[realm?1:0],story=LevelManager.missions.some(m=>m.start&&m.start[0]===w.space&&m.start[1]===x&&m.start[2]===z),size=Math.max(20,Math.min(49,W*.059)),art=story&&crest(w,size,'top:96%;');return box('','',art?[art]:[],true)});arrow=box('','▲');let button='padding:11px 16px;box-shadow:inset 0 -4px #031c3066,0 2px #9e875a;background:#205060;border-left:6px solid #efb765;cursor:pointer;';go=box(button+'background:#b53120;','',[hint(v.padCheck.label?'✕':'Enter','Fast travel')],true);exit=box(button,'',[hint(v.padCheck.label?'○':'Esc','Close')],true);title=box('font:900 clamp(14px,2vw,26px) Arial;color:#dff5ff;border-left:.8em solid #dc482a;padding-left:.56em;');root=box(enter()+';position:absolute;inset:0;background:repeating-radial-gradient(circle at 88% 34%,transparent 0 32px,#7eeafa14 33px 34px),linear-gradient(145deg,#081528,#125464);display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px;font:bold 14px sans-serif;','',[frame(),heading('WORLD MAP'),box('position:absolute;top:8%;left:5%;font:bold 12px Arial;color:#ffc980;',realm?'ARTISANS':'AMITY ISLAND'),box(`position:relative;width:${W}px;height:${H}px;border-radius:5px;border:3px double #f7d497;box-shadow:0 0 0 4px #092133,0 0 0 6px #b79253,0 12px 40px #0006;background:${realm?'radial-gradient(ellipse at 66% 39%,#51bfd4 0 5%,transparent 6%),linear-gradient(transparent 37%,#58b9d8 38% 40%,transparent 41%),radial-gradient(circle at center,#c8ae72 0 9%,transparent 10%),radial-gradient(ellipse,#6d994f 38%,#366740 71%,#725284)':`url('${url}') center/cover`}`,'',[...marks,arrow]),box('display:flex;gap:10px;','',[exit,go]),title])}
if(n.right||n.down||n.left||n.up)selected=(selected+(n.left||n.up?stops.length-1:1))%stops.length
let pos=(a,b)=>`position:absolute;left:${realm?50+(a-1200)*.46:100*X(a)}%;top:${realm?50+b*.49:100*Y(b)}%;transform:translate(-50%,-50%);`
marks.forEach((m,i)=>{let [a,b,name,,icon]=stops[i];if(m.press.pressed){cue();selected=i};m.style=pos(a,b)+`background:${i===selected?'#b73a33':'#102535'};border:2px solid ${icon?'#ffd77b':'#fff9'};padding:6px;border-radius:4px;font:bold ${Math.max(9,Math.min(16,W/62))}px sans-serif;cursor:pointer;white-space:nowrap;`;if(!realm&&(i===4||i===5)){m.style+=`transform:translate(${i===4?'-17%':'-85%'},5px);padding:4px;white-space:pre;text-align:center;`;m.text='★ '+(i===4?'02':'01')+'  '+(i===4&&W<650?'The Boy and\nThe Blood':name)}else {if(!realm&&i===1)m.style+='transform:translate(-87%,-50%);';if(!realm&&i===7)m.style+='transform:translate(-50%,-78%);';m.text=(icon||'•')+' '+(W<520?i+1:name)}})
arrow.style=pos(p.at.x,p.at.z)+`color:#43ffce;font:bold 22px sans-serif;text-shadow:0 1px 4px black;pointer-events:none;rotate:${-p.rotation.y}rad;`
let [a,b,name,r]=stops[selected];title.text=(W>560?realm?'ARTISANS   /   ':'AMITY ISLAND     /     ':'')+(selected+1)+'/'+stops.length+'   /   '+name+(realm?'':!selected?' · Quint’s Shack':selected===1?' · Police':selected===4&&W>760?' · Amity Beach':'');pickTone(go.press.pressed?"ok":exit.press.pressed||v.map.pressed?"back":undefined,n);if(n.back||n.pause||v.map.pressed||exit.press.pressed)return 0;if(go.press.pressed||n.ok){p.at=[realm?4:1,a,column(a,b,realm?4:1)+1.15,b];p.rotation.y=r;for(let c of having('eye')){c.eye.look.turn=r;c.eye.look.tilt=0}p.motion.move.x=p.motion.move.z=p.motion.move.vy=0;return 0}return -1}

const valleyStops=[[1200,9,'Central Plaza',0],[1200,-47,'Artisans Castle',0],[1227,28,'Hedge Maze',-1.57],[1135,-10,'Portal Terrace',0],[1268,55,'Balloonist Overlook',2.35],[1238,-14,'Waterfall Brook',0],[1148,57,'Captain’s Ruins',3.14]]
import {owls as cityStops} from './marvel'
export function closestStop(p){
 let v=p.voyage,a=v.seat?.at||p.deck?.boat?.at||p.at,dist=Infinity,best
 if(v.destination===11){for(let [x,z,name,r,y] of oxPins){let d=Math.hypot(x-a.x,z-a.z);if(d<dist){dist=d;best={at:[22,x,y,z],name,r}}}return best}
 if(v.destination===10){for(let [x,z,name,r,y] of pins(21)){let d=Math.hypot(x-a.x,z-a.z);if(d<dist){dist=d;best={at:[21,x,y,z],name,r}}}return best}
 if(v.destination===9){for(let [x,z,name,r,y] of travel007.entries){let d=Math.hypot(x-a.x,z-a.z);if(d<dist){dist=d;best={at:[stage007,x,y,z],name,r}}}return best}
 if(v.destination===7){for(let [name,x,z] of la){let d=Math.hypot(x-a.x,z-a.z);if(d<dist){dist=d;best={at:[13,x,5,z],name,r:0}}}return best}if(v.destination===6||v.destination===5||v.destination===4)return null;if(v.destination===3){
 for(let o of cityStops){let d=Math.hypot(a.x-o.door[1],a.z-o.door[3]);if(d<dist){dist=d;best={at:o.door,name:o.name,r:0}}}
 return best
 }
 let realm=v.destination===2,space=realm?4:1
 for(let [x,z,name,r] of realm?valleyStops:islandStops){let d=Math.hypot(a.x-x,a.z-z);if(d<dist){dist=d;best={at:[space,x,column(x,z,space)+1.15,z],name,r}}}return best
}
import {sites as lakePins} from './cunningham'
import {sites as cubes} from './overworld'
import {stops as snow} from './falls'
import {unthread} from './aerial'
import {regions,relief,sample} from './relief'
let view,guide,way,seen=new Set()
import {stops as la} from './magnolia'
import {stops as metroPins} from './metro'
import {entries as oxPins} from './sierra'
function pins(s){if(s===22)return oxPins;if(s===21)return dc.map(o=>[o.x,o.z+(o.k==="bridge"?0:o.k==="lake"?60:o.k==="manor"?29:34),o.name,0,o.k==="manor"?39.25:7.25]).concat([[0,24,"Mogo (Orbital OWL)",0,2412.91]]);if(s===stage007)return travel007.entries;if(s===14)return metroPins.map(([n,x,z])=>[x,z,n,0]);return s===13?la.map(([name,x,z])=>[x,z,name,0]): s===7?cityStops.map(o=>[o.x,o.z,o.name,0]):s===1?islandStops:s===4?valleyStops:(s===9?lakePins:s===10?cubes:snow).map(([name,x,z])=>[x,z,name,0])}
function found(p,s,i){return seen.has(s+':'+i)||s===7&&p.voyage.nyFound.includes('|'+i+'|')}
export function counts(p){let s=p.at.space,q=pins(s);return q.filter((_,i)=>found(p,s,i)).length+' / '+q.length}
const plate='background:linear-gradient(125deg,#192f42ed,#091220ef);border:1px solid #88c8e766;border-radius:5px;',abs='position:absolute;',center='display:flex;align-items:center;justify-content:center;'
let terrain,glassMap
function removeTerrain(){if(terrain)destroy(terrain);if(glassMap)destroy(glassMap);terrain=glassMap=null}
export function chart(p,n){if(p.voyage.mode!==5&&terrain)removeTerrain();let v=p.voyage,a=p.at,s=a.space;if(!regions[s])s=worlds[v.destination-1]?.space||1
 let bond=s===stage007,list=pins(s),dist=i=>Math.hypot(list[i][0]-a.x,list[i][1]-a.z),closest=0
 if(v.mode===3||v.mode===5)list.forEach((q,i)=>{if(dist(i)<dist(closest))closest=i;if(dist(i)<38)seen.add(s+':'+i)})
 if(guide)guide.style='display:none';if(v.mode!==5){if(view?.root)leaveGlass(view.root);view=null;if(v.mode===3&&way?.s===s){let i=way.i;if(dist(i)<15){way=null;return}if(!guide)guide=box('');let [X,Z,T]=list[i];guide.style=abs+plate+'left:50%;top:9%;transform:translateX(-50%);padding:8px;font:bold 12px Arial;color:white;pointer-events:none;';guide.text=['↑','↗','→','↘','↓','↙','←','↖'][(8+Math.round((Math.atan2(X-a.x,a.z-Z)+mainCamera.rotation.y)*4/Math.PI))%8]+' '+T+' • '+Math.round(dist(i))+' m'}return}
 let [x,y,w,h]=canvas.safeArea,t=w<h,m=pointer.touch,pad=!!v.padCheck.label,[cx,cz,L]=regions[s],art=bond?{}:relief(s);art.draw?.()
 if(!view)view={yaw:0,tilt:.83,pan:false,i:closest,z:1,dx:0,dy:0,f:0,keys:[]};let r=view,k=r.keys.find(q=>q[1].press.pressed)?.[0],mission=i=>LevelManager.missions.find(o=>o.start?.[0]===s&&o.start[1]===list[i][0]&&o.start[2]===list[i][1]),exit=()=>{removeTerrain();if(r.root)leaveGlass(r.root);view=null;cue(2);return 0}
 if(n.back||n.pause||v.map.pressed||k==='close')return exit()
 if(v.pageRight.pressed||v.pageLeft.pressed||typeof k==='string'&&k.startsWith('filter')){r.f=typeof k==='string'?+k.slice(6):(r.f+(v.pageRight.pressed?1:3))%4;cue()}
 let ids=list.map((_,i)=>i).filter(i=>s===22?r.f===1?i<3:r.f===2?i>=3:true:s===21?r.f===1?i===dc.length||dc[i].category==="OWL":r.f!==2:bond?(r.f===2?i>=15:r.f===1?i<15:true):r.f===2?mission(i):r.f===1?!mission(i):true)
 if(!ids.includes(r.i))r.i=ids[0]??-1
 if(typeof k==='number')r.i=k
 let step=n.left||n.up||k==='prev'?-1:n.right||n.down||k==='next'?1:0
 if(step&&ids.length){r.i=ids[(ids.indexOf(r.i)+step+ids.length)%ids.length];cue()}
 let i=r.i,q=list[i],mis=q&&mission(i),[X,Z,T,R]=q||[cx,cz,'No markers',0]
 if(q&&(k==='way'||v.info.pressed||v.quick.pressed||s===11&&v.fight.pressed)){way={s,i};return exit()}
 if(q&&(k==='go'||n.ok)&&!v.seat&&!p.deck){let u=X,b=Z;if(s===9){u+=i===6?21:0;b+=i===6?-5:23;R=i===6?1.34:0}if(s===10)b+=[62,9,11,22,6,8,8,12,7,8][i]||0;if(s===7){unthread(p);R=i===53||i===54?Math.PI:0}
 p.at=bond||s===22||s===21?[s,u,q[4],b]:s===7?(i===51?[7,-9009,7.22,166]:cityStops[i].door):[s,u,s===11?5:column(u,b,s)+1.15,b];p.rotation.y=R;p.motion.move.x=p.motion.move.z=p.motion.move.vy=0;mainCamera.eye.look.turn=s===11&&i===3?-2.12:s===7&&i===49?-.56:R;if(s===21){p.mogoReset=true;if(p.ringState)p.ringState.fly=false;if(p.solar)p.solar.fly=false}mainCamera.eye.look.tilt=s===21&&q[4]>2200?.41:s===22&&i===0?.412:s===22&&i===2?.54:s===7&&i===52?.32:0;way=null;return exit()}
 let W=w*(t?.9:.695),H=h*(t?.455:.715),D=Math.min(W*.96,H*(bond?1.67:1.3)),scale=r.z
 r.z=Math.min(12,Math.max(.75,r.z*Math.exp(-pointer.wheel*.0018+(k==='+'?.28:k==='-'?-.28:0)+(v.rt.held?.028:v.lt.held?-.028:0))))
 r.dx*=r.z/scale;r.dy*=r.z/scale
 if(bond&&r.z<=1&&scale>1)r.dx=r.dy=0
 if(k==='pan')r.pan=!r.pan
 if(k==='reset'){r.yaw=0;r.tilt=.83;r.dx=r.dy=0;r.z=1}
 if(pointer.down&&r.drag){let dx=pointer.x-r.px,dy=pointer.y-r.py;if(r.pan||pointer.buttons===2){r.dx+=dx;r.dy+=dy}else{r.yaw+=dx*.008;r.tilt=Math.min(1.56,Math.max(.19,r.tilt-dy*.007))}}r.drag=pointer.down;r.px=pointer.x;r.py=pointer.y
 let C=Math.cos(r.yaw),S=Math.sin(r.yaw),B=Math.sin(r.tilt),A=Math.cos(r.tilt)
 function projectMap(x,z,h){return [C*x+S*z,B*(C*z-S*x)-A*h]}
 let mx=(X-cx)/L,my=(Z-cz)/L*8/11-sample(s,X,Z);if(step&&(!bond||r.z>1.04)){let [du,dv]=projectMap(mx,(Z-cz)/L,sample(s,X,Z));r.dx=-du*D*r.z;r.dy=-dv*D*r.z}
 let sig=[s,w,h,i,r.f,m,pad,r.pan,art.url,!!v.seat].join();if(sig!==r.sig){if(r.root)destroy(r.root);r.sig=sig;r.keys=[];let nodes=[],pinsUI=[],button=(id,txt,style)=>{let b=box(style+(typeof id==='string'?';font-weight:500;cursor:pointer;&:hover{color:#b7f7ff}':''),txt,[],true);r.keys.push([id,b]);return b},rect=(a,b,c,d)=>abs+`left:${a}px;top:${b}px;width:${c}px;height:${d}px;`,f=Math.max(11,Math.min(17,h/47,w/34))
 nodes.push(box(abs+'left:4%;top:3%;font-size:1.35em;font-weight:900;','DIMENSIONAL MAP  //  '+(worlds.find(o=>o.space===s)?.name||(bond?'007 • JAMES BOND':'WORLD')).toUpperCase()))
 ;['ALL MARKERS','OWLs',s===22?'AREAS':bond?'HUBS':'LBO MISSIONS','FAST TRAVEL'].forEach((a,j)=>nodes.push(button('filter'+j,a,rect(w*.03+j*W*.237,h*.087,W*.232,h*.058)+center+`font-size:.9em;color:${r.f===j?'white':'#91acbf'};border-bottom:2px solid ${r.f===j?'#88ffff':'#294355'};`)))
 let image=art.url?`url("${art.url}") center/100% 100% no-repeat`:'none';r.image=image;r.land=box('');pinsUI.push(r.land);r.mark=[]
 for(let j of ids){let [u,b]=list[j],pin=button(j,mission(j)?'★':r.f===3?'↗':bond&&j>=15?'•':'◇','');pinsUI.push(pin);r.mark.push([pin,(u-cx)/L,(b-cz)/L,j,sample(s,u,b)])}
 r.player=box('','▲');pinsUI.push(r.player);nodes.push(box(rect(0,h*.16,W,H)+'overflow:hidden;','',pinsUI))
 let left=t?w*.04:w*.7,top=t?h*.63:h*.205,cw=t?w*.92:w*.255,ch=t?h*.254:h*.61
 nodes.push(box(rect(left,top,cw,ch)+plate+'border-left:2px solid #9decff;overflow:hidden;','',[
 bond?box(abs+center+`right:0;top:0;width:${t?33:100}%;height:${t?60:29}%;background:repeating-linear-gradient(90deg,#85e9ff10 0 1px,transparent 1px 20px),repeating-linear-gradient(#85e9ff10 0 1px,transparent 1px 20px),linear-gradient(110deg,#0b2847,#1a546b);border-bottom:1px solid #85e9ff55;color:#fff0cb;letter-spacing:.13em;white-space:pre;text-align:center;line-height:1.7;`,q?'007   /   '+String(i+1).padStart(2,'0')+'\n'+Math.round(q[4]-1.15)+' M  ASL':''):box(abs+`right:0;top:0;width:${t?33:100}%;height:${t?60:bond?30:37}%;background:${image};background-size:300%;background-position:${50+mx*150}% ${50+my*165}%;opacity:.72;`),box(abs+`left:6%;top:${t?8:bond?32:38}%;width:${t?63:90}%;color:#91e4ff;font-size:.91em;white-space:pre-line;`,q?(mis?'LBO MISSION':bond&&i>=15?'TRAVEL HUB':s===22&&i>=3?i>=10?'REGION':'AREA':'OWL LANDMARK')+'  /  '+(found(p,s,i)?'DISCOVERED':'UNEXPLORED')+(bond?'\n':'\n\n')+T+'  •  '+Math.round(dist(i))+' m'+(mis?'\n'+(v.cleared&(1<<(mis.id-1))?'COMPLETE':mis.id===2&&!(v.cleared&1)?'LOCKED':'AVAILABLE'):''):T),button('prev','◀',abs+center+'bottom:6%;left:1%;width:17%;height:20%;'),button('next','▶',abs+center+'bottom:6%;right:1%;width:17%;height:20%;'),button('go',v.seat||p.deck?'EXIT VEHICLE':q?(m?'':v.ok.label+'  ')+'FAST TRAVEL':'—',abs+center+plate+'bottom:6%;left:18%;width:64%;height:20%;background:#205775;')]))
 nodes.push(commands(v,[['close','Close','M','Touchpad'],['pan',r.pan?'Pan':'Orbit'],['reset','Reset'],['-','−'],!t&&[null,'Zoom','Scroll','L2 / R2'],['+','+'],['way','Waypoint','I','□',true]],(k,b)=>r.keys.push([k,b]),'left:0;right:0;bottom:0;height:9%;'))
 r.root=box(rect(x,y,w,h)+`font:700 ${f}px Arial;color:#ecfbff;background:transparent;z-index:55;`,'',nodes);present('map',r.root)}
 let d=D*r.z,u=W/2+r.dx,b=H/2+r.dy;r.land.style='display:none'
 if(!terrain||terrain.topo!==s){removeTerrain();terrain=spawn({topo:s,at:[14,0,0,0],size:[1,1,1],rotation:[0,0,0],passable:true});glassMap=spawn({topoScreen:[0,0,1,1],at:[0,0,0,0],size:[1,1,1],passable:true})}
 glassMap.at=[0,canvas.width/2,canvas.height/2,0];glassMap.size=[canvas.width,canvas.height,1];glassMap.topoScreen=[x/canvas.width,(y+h*.16)/canvas.height,W/canvas.width,H/canvas.height]
 terrain.rotation=[r.tilt,0,0];terrain.rotation.z=0;terrain.at=[14,r.dx/W*16/9,-r.dy/H,0];terrain.size=[d/W*16/9,d/H,1];terrain.rotation.y=r.yaw
 for(let [pin,ax,az,j,alt] of r.mark){let [px,py]=projectMap(ax,az,alt);if(s===21&&j===dc.length){pin.text="◉  MOGO";pin.style=abs+center+"top:5%;right:6%;background:#042123ec;border:1px solid #55ffbf;color:#8affca;border-radius:22px;padding:10px;cursor:pointer;z-index:6;";continue}if(bond){let hub=j>=15,size=j===i?28:hub?15:21,color=j===i?'#fff':hub?'#ffcf87':'#91efff'
  pin.style=abs+center+`left:${u+d*px}px;top:${b+d*py}px;transform:translate(-50%,-50%);width:${size}px;height:${size}px;border-radius:50%;border:1px solid ${color};color:${color};background:${j===i?'#ba463e':'#071b2e'};box-shadow:0 0 0 2px #01102177,0 0 9px #63efff66;font:bold ${hub?13:17}px Arial;cursor:pointer;z-index:${j===i?3:hub?1:2};&:hover{z-index:5;background:#186588;}`;continue}
 pin.style=abs+center+`left:${u+d*px}px;top:${b+d*py}px;transform:translate(-50%,-50%);width:${j===i?31:23}px;aspect-ratio:1;border-radius:50%;border:1px solid #91efff;background:${j===i?'#934eaa':'#102e44'};box-shadow:0 0 9px #63efff77;font:bold 17px Arial;cursor:pointer;z-index:${j===i?3:1};`
 }
 if(s===21)dispatchPlot(projectMap,sample,cx,cz,L,u,b,d,W,H)
 let [xx,zz]=projectMap((a.x-cx)/L,(a.z-cz)/L,sample(s,a.x,a.z));r.player.style=abs+`left:${u+d*xx}px;top:${b+d*zz}px;color:cyan;transform:translate(-50%,-50%) rotate(${-p.rotation.y-r.yaw}rad);font-size:21px;z-index:4;pointer-events:none;text-shadow:0 0 6px #00cfff;`;return -1}
