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
const islandStops=[[0,1,'Menemsha Harbor',0,'⚓'],[370,153,'Downtown Amity',0,'★'],[380,85,'The Pond & Bridge',0],[482,158,'Chappaquiddick',-.45],[326,266,'The Boy and The Blood',-1.57,'★'],[211,266,'First Light',-1.57,'★'],[-71,266,'Welcome sign',-2.5],[-167,235,'Gay Head Cliffs',1.22],[111,119,'State Forest',0],[310,-75,'North Bluff',0]]
let root,marks,arrow,selected,signature,go,exit,title,url
const X=x=>(x+280)/860,Y=z=>(z+200)/600
function print(){let c=new OffscreenCanvas(1720,1200),g=c.getContext('2d');g.scale(2,2);g.translate(280,200);g.fillStyle='#153b4b';g.fillRect(-280,-200,860,600);g.strokeStyle='#99dbed29';g.lineWidth=.55;for(let i=-300;i<=600;i+=40){g.beginPath();g.moveTo(i,-200);g.lineTo(i,400);g.moveTo(-280,i);g.lineTo(580,i);g.stroke()}function line(points,color,w,fill){g.beginPath();for(let [x,z] of points)g.lineTo(x,z);if(fill){g.closePath();g.fillStyle=fill;g.fill()}g.strokeStyle=color;g.lineWidth=w;g.lineJoin='round';g.stroke()}
for(let shape of [coast,spit]){line(shape,'#1d4e5c',32,'#819d84');line(shape,'#286378',19,'#879d74');line(shape,'#f1d598',5,'#829770')}for(let [x,z,a,b] of ponds){g.beginPath();g.ellipse(x,z,a,b,0,0,7);g.fillStyle='#246074';g.fill()}for(let r of roads)line(r,'#fff0cd',4);g.setLineDash([3,4]);for(let p of paths)line(p,'#d8cc96',2);g.fillStyle='#72b4ca';g.font='italic 19px serif';g.fillText('A T L A N T I C    O C E A N',90,370);g.fillText('↑ N',505,-130);c.convertToBlob().then(f=>url=URL.createObjectURL(f))}
print()
function box(style,text='',children=[],press=false){return spawn({style:style+(press?touchFX:''),text,children,...(press?{press:{}}:{})})}
import {atlas} from './nyAtlas'
import {blockMap} from './blockMap'
export function chart(p,n){let win=holiday(p,n);if(win!==undefined)return win;let mc=blockMap(p,n);if(mc!==undefined)return mc;let l=lakeMap(p,n);if(l!==undefined)return l;if(p.at.x< -1500&&p.voyage.mode===5)return atlas(p,n);let v=p.voyage;if(v.mode!==5){if(root)destroy(root);root=null;return}let realm=p.at.x>950,stops=realm?valleyStops:islandStops;let [x,y,w,h]=canvas.safeArea,W=Math.min(w*.96,(h-202)*1.433),H=W/1.433,sig=[realm,w,h,url,v.ok.label,stops[4][2]].join();if(!root||sig!==signature){if(root)destroy(root);else selected=v.mode===5&&!realm&&p.findCase?p.findCase:0;p.findCase=false;signature=sig;marks=stops.map(([x,z])=>{let w=worlds[realm?1:0],story=LevelManager.missions.some(m=>m.start&&m.start[0]===w.space&&m.start[1]===x&&m.start[2]===z),size=Math.max(20,Math.min(49,W*.059)),art=story&&crest(w,size,'top:96%;');return box('','',art?[art]:[],true)});arrow=box('','▲');let button='padding:11px 16px;box-shadow:inset 0 -4px #031c3066,0 2px #9e875a;background:#205060;border-left:6px solid #efb765;cursor:pointer;';go=box(button+'background:#b53120;','',[hint(v.lt.label?'✕':'Enter','Fast travel')],true);exit=box(button,'',[hint(v.lt.label?'○':'Esc','Close')],true);title=box('font:900 clamp(14px,2vw,26px) Arial;color:#fff1cb;border-left:.8em solid #dc482a;padding-left:.56em;');root=box(enter()+';position:absolute;inset:0;background:repeating-radial-gradient(circle at 88% 34%,transparent 0 32px,#7eeafa14 33px 34px),linear-gradient(145deg,#081528,#125464);display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px;font:bold 14px sans-serif;','',[frame(),heading('WORLD MAP'),box('position:absolute;top:8%;left:5%;font:bold 12px Arial;color:#ffc980;',realm?'ARTISANS':'AMITY ISLAND'),box(`position:relative;width:${W}px;height:${H}px;border-radius:5px;border:3px double #f7d497;box-shadow:0 0 0 4px #092133,0 0 0 6px #b79253,0 12px 40px #0006;background:${realm?'radial-gradient(ellipse at 66% 39%,#51bfd4 0 5%,transparent 6%),linear-gradient(transparent 37%,#58b9d8 38% 40%,transparent 41%),radial-gradient(circle at center,#c8ae72 0 9%,transparent 10%),radial-gradient(ellipse,#6d994f 38%,#366740 71%,#725284)':`url('${url}') center/cover`}`,'',[...marks,arrow]),box('display:flex;gap:10px;','',[exit,go]),title])}
if(n.right||n.down||n.left||n.up)selected=(selected+(n.left||n.up?stops.length-1:1))%stops.length
let pos=(a,b)=>`position:absolute;left:${realm?50+(a-1200)*.46:100*X(a)}%;top:${realm?50+b*.49:100*Y(b)}%;transform:translate(-50%,-50%);`
marks.forEach((m,i)=>{let [a,b,name,,icon]=stops[i];if(m.press.pressed){cue();selected=i};m.style=pos(a,b)+`background:${i===selected?'#b73a33':'#102535'};border:2px solid ${icon?'#ffd77b':'#fff9'};padding:6px;border-radius:4px;font:bold ${Math.max(9,Math.min(16,W/62))}px sans-serif;cursor:pointer;white-space:nowrap;`;if(!realm&&(i===4||i===5)){m.style+=`transform:translate(${i===4?'-17%':'-85%'},5px);padding:4px;white-space:pre;text-align:center;`;m.text='★ '+(i===4?'02':'01')+'  '+(i===4&&W<650?'The Boy and\nThe Blood':name)}else {if(!realm&&i===1)m.style+='transform:translate(-87%,-50%);';if(!realm&&i===7)m.style+='transform:translate(-50%,-78%);';m.text=(icon||'•')+' '+(W<520?i+1:name)}})
arrow.style=pos(p.at.x,p.at.z)+`color:#43ffce;font:bold 22px sans-serif;text-shadow:0 1px 4px black;pointer-events:none;rotate:${-p.rotation.y}rad;`
let [a,b,name,r]=stops[selected];title.text=(W>560?realm?'ARTISANS   /   ':'AMITY ISLAND     /     ':'')+(selected+1)+'/'+stops.length+'   /   '+name+(realm?'':!selected?' · Quint’s Shack':selected===1?' · Police':selected===4&&W>760?' · Amity Beach':'');pickTone(go.press.pressed?"ok":exit.press.pressed||v.map.pressed?"back":undefined,n);if(n.back||n.pause||v.map.pressed||exit.press.pressed)return 0;if(go.press.pressed||n.ok){p.at=[realm?4:1,a,column(a,b,realm?4:1)+1.15,b];p.rotation.y=r;for(let c of having('eye')){c.eye.look.turn=r;c.eye.look.tilt=0}p.motion.move.x=p.motion.move.z=p.motion.move.vy=0;return 0}return -1}

const valleyStops=[[1200,9,'Central Plaza',0],[1200,-47,'Artisans Castle',0],[1227,28,'Hedge Maze',-1.57],[1135,-10,'Portal Terrace',0],[1268,55,'Balloonist Overlook',2.35],[1238,-14,'Waterfall Brook',0],[1148,57,'Captain’s Ruins',3.14]]
import {owls as cityStops} from './marvel'
export function closestStop(p){
 let v=p.voyage,a=v.seat?.at||p.deck?.boat?.at||p.at,dist=Infinity,best
 if(v.destination===6||v.destination===5||v.destination===4)return null;if(v.destination===3){
 for(let o of cityStops){let d=Math.hypot(a.x-o.door[1],a.z-o.door[3]);if(d<dist){dist=d;best={at:o.door,name:o.name,r:0}}}
 return best
 }
 let realm=v.destination===2,space=realm?4:1
 for(let [x,z,name,r] of realm?valleyStops:islandStops){let d=Math.hypot(a.x-x,a.z-z);if(d<dist){dist=d;best={at:[space,x,column(x,z,space)+1.15,z],name,r}}}return best
}
