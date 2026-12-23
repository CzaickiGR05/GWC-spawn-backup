import {miniature} from "./commuter"
import {badgeRC} from './toyCar'
let toyBadge;badgeRC().then(u=>{toyBadge=u;sig='' }).catch(()=>{})
let planeBadge;miniature().then(url=>{planeBadge=url;sig=""}).catch(()=>{})
import {touchFX,focusFX,enter,wheelFX} from './kinetic'
import {cue,pickTone} from './menuTone'
import {fleet,allowed} from './fleet'
import {cast} from './catalog'
const field=spawn({text:'',textInput:{},style:'display:none'})
const names=['All','Land','Water','Air','★ Saved','Recent']
let root,buttons=[],sig='',tab=0,idx=0,all=[],hits=[],query=null,stars=[],recent=[]
const clean=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
export function remember(p,id){recent=[id,...recent.filter(i=>i!==id)].slice(0,24);p.motorList.recent=JSON.stringify(recent)}
function read(s){try{let a=JSON.parse(s);return Array.isArray(a)?a:[]}catch{return []}}
export function show(p,wet){p.showroom=true;field.text='';tab=idx=0;query=null;stars=read(p.motorList.stars);recent=read(p.motorList.recent);all=fleet.filter(o=>allowed(p,o.id)).map(o=>({...o,key:clean([o.name,cast[o.hero].name,cast[o.hero].universe,o.id===42?'air airplane plane aircraft turboprop n821pk':o.id===40?'land iron cart railcar':o.id===26?'land scooter bike motorcycle vespa primavera cvt':o.id===24?'land motorcycle bike cruiser':o.sea?'water boat':o.id===8?'land car buggy':'land car police'].join(' '))})).sort((a,b)=>Number(b.sea===wet)-Number(a.sea===wet)||a.name.localeCompare(b.name))}
export function close(p){p.showroom=false;for(let [b,a] of buttons)if(a==='focus')destroy(b);if(root)destroy(root);root=null;sig='';buttons=[];field.textInput.focused=false;field.style='display:none'}
export function catalog(p,n){let v=p.voyage,focus=field.textInput.focused,action=buttons.find(([b])=>b.press.pressed)?.[1], [x,y,w,h]=canvas.safeArea,W=Math.min(610,w-24),H=Math.min(210+55*Math.min(7,Math.max(2,all.length)),h-18),L=x+(w-W)/2,T=y+(h-H)/2,rows=Math.max(1,Math.floor((H-210)/55))
pickTone(action??(pointer.wheel?'scroll':undefined),n);if(action==='close'||n.pause||!focus&&(n.back||v.open.pressed)){close(p);return null}
if(action==='focus'||!focus&&n.search)field.textInput.focused=true
if(focus&&n.ok){field.textInput.focused=false;return null}
if(!focus&&(n.left||n.right)||action?.startsWith('tab')){tab=action?.startsWith('tab')?Number(action.slice(3)):(tab+(n.right?1:names.length-1))%names.length;idx=0;query=null}
let q=clean(field.text);if(query!==q){query=q;let terms=q.split(' ');hits=all.filter(o=>(!tab||tab===1&&!o.sea&&o.id!==42||tab===2&&o.sea||tab===3&&o.id===42||tab===4&&stars.includes(o.id)||tab===5&&recent.includes(o.id))&&terms.every(t=>o.key.includes(t)));if(tab===5)hits.sort((a,b)=>recent.indexOf(a.id)-recent.indexOf(b.id));idx=0;sig=''}
if(!focus){idx+=n.down?1:n.up?-1:0;if(pointer.wheel)idx+=Math.sign(pointer.wheel)*rows}
if(action==='next'||action==='prev')idx+=action==='next'?rows:-rows
idx=Math.max(0,Math.min(idx,hits.length-1));if(action?.startsWith('save')||!focus&&n.info&&hits.length){let id=action?.startsWith('save')?+action.slice(4):hits[idx].id;stars=stars.includes(id)?stars.filter(i=>i!==id):[id,...stars];p.motorList.stars=JSON.stringify(stars);query=null;sig=''}
if(action?.startsWith('go')||!focus&&n.ok&&hits.length){let id=action?+action.slice(2):hits[idx].id;close(p);return id}
const first=!root;let key=['fleetSheet',tab,idx,q,w,h,x,y,focus].join(':');if(key===sig)return null;sig=key;for(let [b,a] of buttons)if(a==='focus')destroy(b);if(root)destroy(root);buttons=[]
function box(style,text,act,children=[]){let b=spawn({style:'display:flex;align-items:center;color:#eaf6ff;font:bold 14px Arial;'+style,text,children,...(act?{press:{}}:{})});if(act)buttons.push([b,act]);return b}
const btn=touchFX+';justify-content:center;background: #173340;border:1px solid #648094;box-shadow:inset 0 -3px #00132177;border-radius:0;cursor:pointer;height:34px;&:hover{background:#375466;}'
let start=Math.floor(idx/rows)*rows,content=[box('width:100%;justify-content:space-between;height:34px','',null,[box('font:italic 1000 21px Arial;letter-spacing:1px;color:#ffe2a1;text-shadow:0 2px #8f2424','VU GARAGE'),box('color:#ecc987',`${hits.length} available`),box(btn+'width:34px','×','close')]),box('height:42px',''),box('gap:4px;width:100%','',null,names.map((s,i)=>box(btn+'flex:1;font-size:'+(W<430?10:13)+'px;'+(tab===i?'background:#ffcf86;color:#0b202c':''),s,'tab'+i)))]
for(let j=start;j<Math.min(start+rows,hits.length);j++){let o=hits[j];content.push(box((first?enter(j-start,1):j===idx?focusFX:'')+`;width:100%;height:48px;border-radius:0;background:${idx===j?'#ac311f':'#173341'};border:1px solid ${j===idx?'#f1c984':'#ffffff17'}`,'',null,[badge(o,box),box('flex:1;align-items:flex-start;flex-direction:column;padding-left:6px;cursor:pointer;gap:3px;height:100%;justify-content:center;&:hover{background:#ffffff15}','','go'+o.id,[box('',o.name),box('font:12px Arial;color:#bbd0da',o.id===26?`Land  /  ${cast[o.hero].name}  ·  CVT${W>=416&&!pointer.touch?'   ·   '+v.horn.label+' Horn':''}`:`${o.id===42?'Air':o.sea?'Water':'Land'}   /   ${cast[o.hero].name}`)]),box('width:50px;justify-content:center;font-size:23px;color:#ffda88;cursor:pointer',stars.includes(o.id)?'★':'☆','save'+o.id)]))}
if(!hits.length)content.push(box('height:42px;color:#adc3ce',tab===4&&!q?'Star a vehicle to save it here.':'No matching vehicles'))
content.push(box('width:100%;justify-content:space-between;margin-top:auto','',null,[box(btn+'width:40px','‹','prev'),box('font:12px Arial',`${1+Math.floor(idx/rows)} / ${Math.max(1,Math.ceil(hits.length/rows))}     ${pointer.touch?'Tap to preview':v.info.label+' Save   ·   '+v.ok.label+' Preview'}`),box(btn+'width:40px','›','next')]))
root=box((first?enter(0,1):'')+`;position:absolute;z-index:80;left:${L}px;top:${T}px;width:${W}px;height:${H}px;background:repeating-linear-gradient(115deg,#77ccff08 0 4px,transparent 5px 10px),#081d28;border:2px solid #cfad76;border-top:6px solid #ed493a;border-radius:0;box-shadow:0 14px 60px #02101dcc;padding:14px;gap:7px;flex-direction:column`,'',null,content)
field.style=`position:absolute;z-index:90;left:${L+16}px;top:${T+56}px;width:${W-32}px;height:40px;background:#081827;border:1px solid #578696;border-radius:3px;padding:9px;color:white;font:16px Arial;`
if(!q&&!focus)buttons.push([spawn({style:`position:absolute;z-index:91;left:${L+18}px;top:${T+57}px;width:${W-38}px;height:37px;color:#b1cbd8;padding:9px;font:14px Arial;cursor:text`,text:'Search vehicle, character or franchise',press:{}}),'focus'])
return null}
function badge(o,box){if(o.id===44)return box(`width:58px;height:40px;margin-left:5px;background:center/contain no-repeat url("${toyBadge||''}")`,"","go44");
 if(o.id===42&&planeBadge)return box(`width:58px;height:40px;margin-left:5px;background:center/contain no-repeat url("${planeBadge}")`,"","go42")
 const pieces=[],ivory='#f6ebce',glass='#265368',gold='#efaf56',ink='#081825',trim='#91b8c6'
 function part(x,y,w,h,col,r=0,angle=0){pieces.push({style:`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${col};border-radius:${r}px;transform:rotate(${angle}deg)`})}
 if(o.id===42){part(2,16,53,9,ivory,6);part(4,22,46,2,'#4376de');part(44,7,9,12,'#4376de',2,25);part(16,14,28,4,trim,3);part(18,15,14,6,'#335acc',3);part(16,9,2,17,ink)}else if(o.id===40){
  part(9,23,40,5,ink,2)
  for(let x of [10,36]){part(x,23,12,12,ink,5);part(x+2,25,8,8,trim,4);part(x+4,27,4,4,ink,2)}
  part(6,9,46,16,'#445362',2);part(7,10,44,12,'linear-gradient(#bfcbd3,#84919c)',1)
  part(5,6,48,5,'#dce8ef',1);part(7,7,44,3,ink,1);part(6,11,46,2,'#748494')
  for(let x of [9,47])for(let y of [14,19])part(x,y,2,2,'#455666',1)
  part(13,14,2,7,'#d6dee3');part(43,14,2,7,'#d6dee3');part(21,16,16,2,'#93a1ad')
 }else if(o.id===30){part(3,16,52,14,'#225336',3);part(13,6,42,20,'#285940',3);part(14,8,13,9,glass,2);part(30,8,17,17,'linear-gradient(#2673cb 50%,#a4d4ff 50%)',10);part(32,14,13,2,gold);part(2,24,54,3,trim);for(let x of [8,39]){part(x,22,13,13,ink,8);part(x+3,25,7,7,trim,5)}}else if(o.id===26){
 // Step-through profile, chrome-edged shield and swept pontoon.
 const paint='linear-gradient(#ff9390,#f42339 26%,#be0426 78%,#71081e)',chrome='linear-gradient(white,#92adbf 65%,#466078)',black='#091420'
 part(4,34,50,3,'#01091499',2)
 for(let x of [13,45]){
  part(x-7,22,14,14,black,7);part(x-4.5,24.5,9,9,chrome,5);part(x-3.5,25.5,7,7,glass,4)
  for(let i=0;i<5;i++){let a=i*72,r=a*Math.PI/180;part(x+1.9*Math.sin(r)-.6,27-1.9*Math.cos(r),1.2,4,ivory,1,a)}
 }
 part(12,19,3,11,chrome,2,12);part(4,19,17,6,paint,5,-8);part(9,18,6,1.5,chrome,1,-8)
 part(15,8,7,19,chrome,4,-16);part(15,9,6,17,paint,3,-16);part(15,12,2,6,ivory,1,-16)
 part(18,25,21,4,paint,2);part(20,24,16,2,black,1);part(20,27,12,1,chrome,1)
 part(29,16,12,12,paint,4,12);part(50,16,4,5,gold,2);part(32,15,22,12,paint,6,4)
 part(36,17,13,1,'#ffaaa2',1,4);part(35,24,17,1,chrome,1);part(34,27,17,4,chrome,2,-7)
 part(27,12,24,5,black,3,3);part(28,12,22,1,trim,1,3)
 part(18,3,1.4,6,chrome,1,29);part(19,1,5,4,chrome,3);part(11,6,10,6,paint,3)
 part(10,6,4,6,chrome,2);part(10,7,3,4,'#fffad3',2);part(18,8,7,2,black,1);part(20,10,5,1,chrome,1,12)
 }else if(o.id===24){for(let x of [4,35]){part(x,19,17,17,'#101313',10);part(x+3,22,11,11,'#9b9d85',8);part(x+5,24,7,7,'#353d34',6)}part(10,17,24,5,'#87905d',3,12);part(22,21,11,8,'#848580',3);part(25,12,15,8,'#99a370',4,-17);part(38,7,3,23,'#b5b794',2,-23);part(9,15,10,12,'#935431',2);part(14,13,12,3,'#63381e',2);part(31,6,8,2,'#d6ceaa');part(31,14,4,4,'white',1,45)}else if(o.id===16){
 const steel='#c4dce1',red='#a52431',coal='#111620'
 part(3,25,51,4,coal,2);part(6,26,42,2,steel,1)
 part(5,14,4,13,steel,2);part(6,15,3,10,red,1);part(3,19,3,4,ivory,2)
 for(let x of [13,18]){part(x,13,2,6,steel);part(x-1,12,4,2,ivory,1)}
 part(10,17,13,7,red,2);part(11,17,10,2,'#ff4b2f',1)
 for(let i=0;i<4;i++)part(12+i*3,19,1,6,steel,1,-23)
 part(26,7,2,10,steel,1,-16);part(28,8,2,8,'#72bace',1,-16)
 part(35,11,7,7,red,3,10);part(22,15,31,13,coal,3);part(40,13,14,12,coal,5)
 part(23,15,26,1,gold);part(23,17,4,8,'#ffbb28',1)
 for(let [y,w,a] of [[17,10,-8],[20,15,-6],[23,9,8]]){part(25,y,w,2,'#ff4a1d',1,a);part(25,y,w*.62,2,'#ff9621',1,a)}
 part(17,26,21,2,steel,1);part(52,17,2,3,'#ff4542',1)
 for(let [x,y,r] of [[11,28,7],[45,26,9]]){for(let [d,c] of [[0,'#070c15'],[2,ivory],[4,'#861a2b'],[5,steel]])part(x-r+d,y-r+d,2*(r-d),2*(r-d),c,r);part(x-1,y-2,2,2,'white',1)}
 }else if(o.id===8){
 const blue='#279fe9',edge='#85dcff',red='#ef3545',web='#51172a'
 part(4,33,50,3,'#020d19',3)
 part(18,8,2,12,blue,1,25);part(20,8,5,2,edge,1);part(21,10,1,8,ivory,1,25)
 part(37,6,3,15,blue,2,-8);part(36,6,7,3,blue,2);part(41,6,2,14,edge,1,-12)
 part(22,14,2,7,ink,1,-45);part(22,11,2,7,edge,1,30)
 part(30,10,6,12,gold,3,10);part(30,11,3,9,'#ffdc78',2,10);part(34,15,11,6,gold,2)
 part(6,21,46,8,'#1368a9',4);part(3,19,51,6,blue,3);part(20,26,18,2,edge,1)
 part(18,19,22,4,red,1);for(let x=21;x<39;x+=5)part(x,19,1,4,web,1,-17)
 part(5,14,6,5,ink,2);part(5,15,2,4,'#ffed99',1)
 for(let [x,y,r] of [[13,27,8],[44,26,9]]){
 part(x-r-2,y-r-3,2*r+4,11,red,6);part(x-r-1,y-r-2,2*r+2,1,'#ff9390',1)
 for(let i=-1;i<=1;i++)part(x+i*5,y-r-3,1,6,web,1,i*32)
 part(x-r-1,y-r-1,2*r+2,2*r+2,ink,r+1)
 for(let [d,c] of [[r-2,'#177d9d'],[4,edge],[3,blue],[2,red]])part(x-d,y-d,d*2,d*2,c,d)
 }
 part(3,21,4,2,ivory,1);part(52,19,3,3,'#ff805a',1)
 }else if(o.sea){
 part(28,2,2,25,gold);part(20,5,17,1,ivory);part(41,2,1,25,trim,0,-48);part(16,8,1,17,trim,0,27);part(25,1,7,2,ivory,1);part(17,14,21,11,ivory,1);part(15,13,25,2,gold,1);for(let i=0;i<3;i++)part(19+i*6,16,5,5,glass,1);part(7,23,46,8,'#ab6243',3);part(5,21,49,3,ivory,1);part(4,20,15,4,ivory,1,13);part(9,27,43,3,ink,1);part(5,31,47,2,'#76d3da',2);part(20,35,28,1,trim,1)
 }else{
 const ochre='#eaa022',chrome='#e3edf2'
 part(5,33,49,3,'#020d19',3)
 part(19,10,2,10,ochre,1,32);part(21,10,5,1,ochre);part(22,11,1,7,'#b7deed',0,32)
 for(let x of [26,39]){part(x,15,5,6,'#965131',1);part(x+2,12,3,7,'#b67240',1,-10)}
 part(32,9,2,11,ink);part(34,9,2,11,ink,0,-18);part(30,8,7,2,chrome,1);part(31,5,5,4,'#ff3925',2);part(32,6,2,1,'#ffb489',1)
 part(6,24,46,6,ink,1);part(3,17,52,11,ochre,2);part(4,19,50,6,ivory);part(4,18,50,1,'#ffda78');part(20,19,1,8,'#af8437');part(34,19,1,8,'#af8437');part(30,18,3,1,ink);part(19,14,3,3,chrome,1);part(2,19,4,4,chrome,1);part(3,20,2,2,'#fffacc');part(52,20,3,4,'#e0372a');part(1,25,56,2,trim,1)
 pieces.push({text:'POLICE',style:'position:absolute;left:21px;top:20px;font:bold 3.4px Arial;color:#292931'})
 for(let x of [7,40]){part(x-1,22,14,11,chrome,6);part(x,23,12,12,'#0a0e17',6);part(x+3,26,6,6,trim,4);part(x+4,27,4,4,ink,2);part(x+5,28,2,2,chrome,1)}
 }
 return box('position:relative;width:58px;height:40px;margin-left:5px;cursor:pointer;background:#04152166;border-radius:4px','','go'+o.id,pieces)
}
